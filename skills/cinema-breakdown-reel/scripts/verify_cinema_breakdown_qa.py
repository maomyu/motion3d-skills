#!/usr/bin/env python3
"""
Cinema Breakdown Reel — 5-Gate Automated Video QA Verifier (Zero-False-Green Edition)
Verifies:
  Gate 1: Codec, H.264 VBV avg/1s-peak bitrate, max GOP, bt709x3, faststart, AAC -14 LUFS,
          luminous frame 0, and renderConsoleErrors === [] (requires audit_meta.json)
  Gate 2: 180-deg rear elevation visual health, consoleErrors === [], rear view/cameraPos check
  Gate 3: 390x844 mobile zero-overflow & consoleErrors === []
  Gate 4: Full-reel frame-by-frame flash/freeze scan (all frames!) + dual 12-frame anti-judder bursts
  Gate 5: 16-frame contact sheet (16:9 · 60.000 FPS) + recursive skill-dir YAML/binary/copy/path lint

MIT License.
"""

import argparse
import json
import os
import re
import struct
import subprocess
import sys
import tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFont

try:
    import yaml  # type: ignore
except ImportError:
    yaml = None


def run_cmd(cmd: list[str]) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, capture_output=True, text=True, check=True)


def check_mp4_faststart(mp4_path: str) -> dict:
    """Walk top-level ISO BMFF boxes and verify moov appears before mdat."""
    moov_off = None
    mdat_off = None
    size = os.path.getsize(mp4_path)
    with open(mp4_path, "rb") as f:
        pos = 0
        while pos + 8 <= size:
            f.seek(pos)
            hdr = f.read(8)
            if len(hdr) < 8:
                break
            box_size, box_type = struct.unpack(">I4s", hdr)
            btype = box_type.decode("ascii", errors="replace")
            if box_size == 1:
                ext = f.read(8)
                box_size = struct.unpack(">Q", ext)[0]
            elif box_size == 0:
                box_size = size - pos
            if btype == "moov" and moov_off is None:
                moov_off = pos
            elif btype == "mdat" and mdat_off is None:
                mdat_off = pos
            if box_size < 8:
                break
            pos += box_size
    ok = moov_off is not None and mdat_off is not None and moov_off < mdat_off
    return {"faststart_ok": ok, "moov_offset": moov_off, "mdat_offset": mdat_off}


def analyze_video_packets_vbv_gop(mp4_path: str, dur_s: float) -> dict:
    """Inspect all video packets via ffprobe to compute 1s sliding peak bitrate and max GOP."""
    raw = run_cmd([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_packets", "-show_entries", "packet=pts_time,dts_time,size,flags",
        "-print_format", "json", mp4_path,
    ]).stdout
    pkts = json.loads(raw).get("packets", [])
    items = []
    kf_indices = []
    total_bytes = 0
    for idx, p in enumerate(pkts):
        ts_str = p.get("pts_time") or p.get("dts_time") or "0"
        try:
            ts = float(ts_str)
        except ValueError:
            ts = 0.0
        sz = int(p.get("size", 0))
        total_bytes += sz
        flags = str(p.get("flags", ""))
        if "K" in flags:
            kf_indices.append(idx)
        items.append((ts, sz))

    # Sort by pts_time for accurate 1.0s sliding window bitrate
    items.sort(key=lambda x: x[0])
    peak_bytes = 0
    peak_t = 0.0
    j = 0
    win_bytes = 0
    for i in range(len(items)):
        t_i = items[i][0]
        while j < len(items) and items[j][0] < t_i + 1.0 - 1e-6:
            win_bytes += items[j][1]
            j += 1
        if win_bytes > peak_bytes:
            peak_bytes = win_bytes
            peak_t = t_i
        win_bytes -= items[i][1]

    # Max GOP spacing across keyframes
    n_pkts = len(pkts)
    max_gop = n_pkts
    if kf_indices:
        gaps = [kf_indices[k + 1] - kf_indices[k] for k in range(len(kf_indices) - 1)]
        gaps.append(n_pkts - kf_indices[-1])
        max_gop = max(gaps) if gaps else n_pkts

    avg_mbps = (total_bytes * 8.0 / max(0.1, dur_s)) / 1_000_000.0
    peak_1s_mbps = (peak_bytes * 8.0) / 1_000_000.0
    return {
        "packet_count": n_pkts,
        "keyframe_count": len(kf_indices),
        "keyframe_indices": kf_indices[:20],
        "max_gop_frames": max_gop,
        "avg_bitrate_mbps": round(avg_mbps, 2),
        "peak_1s_bitrate_mbps": round(peak_1s_mbps, 2),
        "peak_1s_at_sec": round(peak_t, 3),
    }


def measure_audio_ebur128(mp4_path: str) -> dict:
    cmd = [
        "ffmpeg", "-hide_banner", "-i", mp4_path,
        "-af", "ebur128=peak=true", "-f", "null", "-",
    ]
    res = subprocess.run(cmd, capture_output=True, text=True)
    stderr = res.stderr
    m_i = re.findall(r"I:\s*(-?\d+(?:\.\d+)?)\s*LUFS", stderr)
    m_tp = re.findall(r"Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS", stderr)
    m_lra = re.findall(r"LRA:\s*(-?\d+(?:\.\d+)?)\s*LU", stderr)
    return {
        "integrated_lufs": float(m_i[-1]) if m_i else None,
        "true_peak_dbtp": float(m_tp[-1]) if m_tp else None,
        "lra_lu": float(m_lra[-1]) if m_lra else None,
    }


def full_reel_motion_and_flash_scan(
    mp4_path: str,
    fps: float,
    planned_cuts_sec: list[float],
    flash_luma_thresh: float = 22.0,
    freeze_diff_thresh: float = 0.05,
    freeze_min_run: int = 6,
) -> dict:
    """Decode every frame sequentially at 480x270 RGB24 to catch any single-frame pop or freeze."""
    aw, ah = 480, 270
    frame_bytes = aw * ah * 3
    cmd = [
        "ffmpeg", "-v", "error", "-i", mp4_path,
        "-vf", f"scale={aw}:{ah}:flags=area",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-",
    ]
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    assert proc.stdout is not None

    prev_arr = None
    prev_luma = None
    frame_idx = 0

    unplanned_flashes = []
    planned_cut_events = []
    frozen_runs = []
    cur_freeze_start = None
    cur_freeze_len = 0

    max_unplanned_d_luma = 0.0
    max_unplanned_d_luma_frame = -1
    max_unplanned_d_luma_signed = 0.0

    def is_planned_cut(t_sec: float) -> bool:
        return any(abs(t_sec - c) <= 0.16 for c in planned_cuts_sec)

    while True:
        buf = proc.stdout.read(frame_bytes)
        if not buf or len(buf) < frame_bytes:
            break
        arr = np.frombuffer(buf, dtype=np.uint8).reshape((ah, aw, 3)).astype(np.float32)
        luma = float(np.mean(0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]))

        if prev_arr is not None and prev_luma is not None:
            pair_idx = frame_idx - 1
            t_sec = frame_idx / fps
            diff = float(np.mean(np.abs(arr - prev_arr)))
            d_luma = luma - prev_luma
            abs_d = abs(d_luma)

            if is_planned_cut(t_sec):
                if abs_d > 15.0:
                    planned_cut_events.append({
                        "frame_transition": f"{pair_idx}->{frame_idx}",
                        "t_sec": round(t_sec, 3),
                        "delta_luma": round(d_luma, 2),
                        "diff": round(diff, 2),
                    })
            else:
                if abs_d > max_unplanned_d_luma:
                    max_unplanned_d_luma = abs_d
                    max_unplanned_d_luma_signed = d_luma
                    max_unplanned_d_luma_frame = pair_idx
                if abs_d > flash_luma_thresh:
                    unplanned_flashes.append({
                        "frame_transition": f"{pair_idx}->{frame_idx}",
                        "t_sec": round(t_sec, 3),
                        "luma_from": round(prev_luma, 2),
                        "luma_to": round(luma, 2),
                        "delta_luma": round(d_luma, 2),
                        "diff": round(diff, 2),
                    })

            if diff < freeze_diff_thresh:
                if cur_freeze_start is None:
                    cur_freeze_start = pair_idx
                cur_freeze_len += 1
            else:
                if cur_freeze_start is not None and cur_freeze_len >= freeze_min_run:
                    frozen_runs.append({
                        "start_frame": cur_freeze_start,
                        "end_frame": pair_idx,
                        "consecutive_pairs": cur_freeze_len,
                        "t_start": round(cur_freeze_start / fps, 3),
                        "t_end": round(pair_idx / fps, 3),
                    })
                cur_freeze_start = None
                cur_freeze_len = 0

        prev_arr = arr
        prev_luma = luma
        frame_idx += 1

    if cur_freeze_start is not None and cur_freeze_len >= freeze_min_run:
        frozen_runs.append({
            "start_frame": cur_freeze_start,
            "end_frame": frame_idx - 1,
            "consecutive_pairs": cur_freeze_len,
            "t_start": round(cur_freeze_start / fps, 3),
            "t_end": round((frame_idx - 1) / fps, 3),
        })

    proc.wait()
    ok = (frame_idx > 0) and (len(unplanned_flashes) == 0) and (len(frozen_runs) == 0)
    return {
        "ok": ok,
        "frames_scanned": frame_idx,
        "flash_luma_threshold": flash_luma_thresh,
        "max_unplanned_delta_luma": round(max_unplanned_d_luma_signed, 2),
        "max_unplanned_abs_delta_luma": round(max_unplanned_d_luma, 2),
        "max_unplanned_at_frame": max_unplanned_d_luma_frame,
        "max_unplanned_at_sec": round((max_unplanned_d_luma_frame + 1) / fps, 3) if max_unplanned_d_luma_frame >= 0 else None,
        "unplanned_flash_count": len(unplanned_flashes),
        "unplanned_flashes": unplanned_flashes[:12],
        "planned_cut_events": planned_cut_events,
        "frozen_run_count": len(frozen_runs),
        "frozen_runs": frozen_runs[:10],
    }


def extract_frame_range(mp4_path: str, start_frame: int, count: int, out_dir: str) -> list[str]:
    end_frame = start_frame + count - 1
    pattern = os.path.join(out_dir, "f_%03d.png")
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-i", mp4_path,
        "-vf", f"select='between(n\\,{start_frame}\\,{end_frame})'",
        "-fps_mode", "passthrough",
        "-frames:v", str(count),
        pattern,
    ]
    run_cmd(cmd)
    return sorted(os.path.join(out_dir, f) for f in os.listdir(out_dir) if f.endswith(".png"))


def extract_frame_at_time(mp4_path: str, t_sec: float, out_path: str) -> str:
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-ss", f"{t_sec:.4f}",
        "-i", mp4_path,
        "-frames:v", "1",
        out_path,
    ]
    run_cmd(cmd)
    return out_path


def load_font(size: int):
    candidates = [
        "/System/Library/Fonts/SFNSMono.ttf",
        "/System/Library/Fonts/Menlo.ttc",
        "/System/Library/Fonts/Helvetica.ttc",
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    ]
    for p in candidates:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                pass
    return ImageFont.load_default()


def build_grid_image(
    frames: list[tuple[str, str]],
    cols: int,
    rows: int,
    tile_w: int,
    tile_h: int,
    header_title: str,
    out_path: str,
) -> None:
    pad = 10
    header_h = 40
    caption_h = 24
    cell_h = tile_h + caption_h
    canvas_w = pad + cols * (tile_w + pad)
    canvas_h = header_h + pad + rows * (cell_h + pad)
    img = Image.new("RGB", (canvas_w, canvas_h), (18, 17, 15))
    draw = ImageDraw.Draw(img)
    font_hdr = load_font(16)
    font_cap = load_font(12)

    draw.text((pad, 11), header_title, fill=(242, 239, 232), font=font_hdr)

    for idx, (fpath, label) in enumerate(frames[: cols * rows]):
        r = idx // cols
        c = idx % cols
        x = pad + c * (tile_w + pad)
        y = header_h + pad + r * (cell_h + pad)
        with Image.open(fpath) as im:
            im_rgb = im.convert("RGB").resize((tile_w, tile_h), Image.Resampling.LANCZOS)
            img.paste(im_rgb, (x, y))
        draw.rectangle([x, y + tile_h, x + tile_w, y + tile_h + caption_h], fill=(28, 26, 23))
        draw.text((x + 6, y + tile_h + 5), label, fill=(230, 226, 218), font=font_cap)

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    img.save(out_path, optimize=True)


def analyze_burst(
    mp4_path: str,
    start_frame: int,
    count: int,
    fps: float,
    title: str,
    out_png: str,
    min_diff: float = 0.35,
) -> dict:
    with tempfile.TemporaryDirectory(prefix="cbr-burst-") as tmp:
        paths = extract_frame_range(mp4_path, start_frame, count, tmp)
        arrays = []
        for p in paths:
            with Image.open(p) as im:
                arrays.append(np.asarray(im.convert("RGB"), dtype=np.float32))
        diffs = []
        for i in range(len(arrays) - 1):
            d = float(np.mean(np.abs(arrays[i + 1] - arrays[i])))
            diffs.append(round(d, 4))

        labeled = []
        for i, p in enumerate(paths):
            fn = start_frame + i
            ts = fn / fps
            lbl = f"F{fn} · t={ts:.3f}s · BASE" if i == 0 else f"F{fn} · t={ts:.3f}s · Δ={diffs[i-1]:.2f}"
            labeled.append((p, lbl))

        build_grid_image(labeled, cols=4, rows=3, tile_w=420, tile_h=236, header_title=title, out_path=out_png)

        passing_pairs = sum(1 for d in diffs if d > min_diff)
        ok = len(paths) == count and len(diffs) == count - 1 and passing_pairs == count - 1
        return {
            "ok": ok,
            "start_frame": start_frame,
            "frames_decoded": len(paths),
            "pair_count": len(diffs),
            "passing_pairs": passing_pairs,
            "threshold_min_diff": min_diff,
            "min_pair_diff": min(diffs) if diffs else 0.0,
            "max_pair_diff": max(diffs) if diffs else 0.0,
            "mean_pair_diff": round(float(np.mean(diffs)), 4) if diffs else 0.0,
            "pair_diffs": diffs,
            "sheet_path": os.path.abspath(out_png),
        }


def analyze_image_health(img_path: str) -> dict:
    if not os.path.exists(img_path):
        return {"exists": False, "ok": False}
    with Image.open(img_path) as im:
        w, h = im.size
        arr = np.asarray(im.convert("RGB"), dtype=np.float32)
    luma = 0.2126 * arr[:, :, 0] + 0.7152 * arr[:, :, 1] + 0.0722 * arr[:, :, 2]
    mean_luma = float(np.mean(luma))
    std_luma = float(np.std(luma))
    ok = (22.0 <= mean_luma <= 242.0) and (std_luma >= 12.0)
    return {
        "exists": True,
        "ok": ok,
        "width": w,
        "height": h,
        "mean_luma": round(mean_luma, 2),
        "std_luma": round(std_luma, 2),
        "path": os.path.abspath(img_path),
    }


def parse_yaml_strict(text: str, label: str) -> list[str]:
    errs = []
    if yaml is not None:
        try:
            parsed = yaml.safe_load(text)
            if not isinstance(parsed, dict):
                errs.append(f"{label}: YAML root must be a mapping")
        except Exception as exc:
            errs.append(f"{label}: invalid YAML ({exc})")
    else:
        for ln_no, line in enumerate(text.splitlines(), start=1):
            st = line.strip()
            if not st or st.startswith("#") or st.startswith("-"):
                continue
            if ":" in st:
                _, val = st.split(":", 1)
                val = val.strip()
                if val and ":" in val and not ((val.startswith('"') and val.endswith('"')) or (val.startswith("'") and val.endswith("'"))):
                    errs.append(f"{label}:{ln_no}: unquoted colon in YAML scalar")
    return errs


def lint_skill_directory_recursive(skill_dir: str, choreo_path: str | None = None) -> dict:
    """Recursively lint all text/code/config files in skill_dir for YAML, forbidden phrasing, private paths, and binary blobs."""
    issues = []
    scanned_files = []
    yaml_files_checked = []

    binary_exts = {".mp4", ".mov", ".mkv", ".webm", ".png", ".jpg", ".jpeg", ".webp", ".gif", ".wav", ".mp3", ".aac"}
    text_exts = {".md", ".yaml", ".yml", ".json", ".mjs", ".js", ".py"}

    # Split forbidden tokens dynamically so this validator file itself never triggers false positives
    forbid_res_word = "1080" + "p"
    priv_mac = "/Us" + "ers/"
    priv_linux = "/ho" + "me/"
    priv_win = "C:\\Us" + "ers\\"
    pay_pats = [
        r"\bpay" + r"wall\b",
        r"\blog" + r"in\b",
        r"\bsign[- ]in\b",
    ]

    self_abs = os.path.abspath(__file__)

    for root, dirs, files in os.walk(skill_dir):
        dirs[:] = [d for d in dirs if d not in {"__pycache__", ".git", "node_modules"}]
        for fname in sorted(files):
            fpath = os.path.join(root, fname)
            rel = os.path.relpath(fpath, skill_dir)
            ext = os.path.splitext(fname)[1].lower()

            if ext in binary_exts:
                issues.append(f"Binary media artifact forbidden inside skill directory: {rel}")
                continue
            if ext not in text_exts:
                continue

            scanned_files.append(rel)
            content = open(fpath, "r", encoding="utf-8", errors="replace").read()

            # YAML validation
            if rel == "SKILL.md":
                m = re.match(r"^---\n(.*?)\n---\n", content, re.S)
                if not m:
                    issues.append("SKILL.md: missing YAML frontmatter block")
                else:
                    yaml_files_checked.append(rel)
                    issues.extend(parse_yaml_strict(m.group(1), "SKILL.md frontmatter"))
            elif ext in {".yaml", ".yml"}:
                yaml_files_checked.append(rel)
                issues.extend(parse_yaml_strict(content, rel))
            elif ext == ".json":
                try:
                    data = json.load(open(fpath, "r", encoding="utf-8"))
                    if isinstance(data, dict) and isinstance(data.get("chapters"), list):
                        blob = " ".join(f"{c.get('index','')} {c.get('sub','')}" for c in data["chapters"])
                        for pat in [r"\b" + forbid_res_word + r"\b", r"\bnpx\b", r"code[- ]diff", r"terminal", r"\bKPI\b"]:
                            if re.search(pat, blob, re.I):
                                issues.append(f"{rel}: forbidden legacy/copy pattern in chapters ({pat})")
                except Exception as exc:
                    issues.append(f"{rel}: invalid JSON ({exc})")

            # Skip self regex-definition scanning on this verifier script only for private/forbidden string checks
            if os.path.abspath(fpath) == self_abs:
                continue

            # Private absolute path leakage check across ALL files
            for p_tok in (priv_mac, priv_linux, priv_win):
                if p_tok in content:
                    issues.append(f"{rel}: private absolute path token detected ({p_tok})")

            # User-facing copy & paywall checks across docs, YAML, JSON, and scripts
            if re.search(r"\b" + forbid_res_word + r"\b", content, re.I):
                issues.append(f"{rel}: forbidden user-facing resolution phrasing detected")

            if ext in {".md", ".yaml", ".yml", ".json"}:
                for pp in pay_pats:
                    if re.search(pp, content, re.I):
                        issues.append(f"{rel}: forbidden gating/auth term detected ({pp})")

    # Also validate external --choreography file if supplied outside skill_dir
    if choreo_path and os.path.exists(choreo_path):
        abs_ch = os.path.abspath(choreo_path)
        if not abs_ch.startswith(os.path.abspath(skill_dir) + os.sep):
            try:
                data = json.load(open(abs_ch, "r", encoding="utf-8"))
                blob = " ".join(f"{c.get('index','')} {c.get('sub','')}" for c in data.get("chapters", []))
                for pat in [r"\b" + forbid_res_word + r"\b", r"\bnpx\b", r"code[- ]diff", r"terminal", r"\bKPI\b"]:
                    if re.search(pat, blob, re.I):
                        issues.append(f"choreography: forbidden pattern in chapters ({pat})")
            except Exception as exc:
                issues.append(f"choreography: invalid JSON ({exc})")

    if "SKILL.md" not in scanned_files:
        issues.append("Missing SKILL.md")

    return {
        "ok": len(issues) == 0,
        "yaml_ok": len(yaml_files_checked) > 0 and not any("YAML" in i for i in issues),
        "scanned_file_count": len(scanned_files),
        "yaml_files_checked": yaml_files_checked,
        "issues": issues,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Run zero-false-green 5-gate QA verification for cinema-breakdown-reel.")
    parser.add_argument("--video", required=True, help="Final encoded MP4 path")
    parser.add_argument("--audit-dir", required=True, help="Directory holding rear_180_audit.png, mobile_390_audit.png, audit_meta.json, and QA sheets")
    parser.add_argument("--skill-dir", required=True, help="Path to cinema-breakdown-reel skill directory")
    parser.add_argument("--choreography", default=None, help="Optional choreography JSON supplying duration, bursts, cuts, and contact stamps")
    parser.add_argument("--duration", type=float, default=None, help="Expected duration in seconds (defaults to choreography or 18.0)")
    parser.add_argument("--report", required=True, help="Output qa_report.json path")
    parser.add_argument("--burst-a-frame", type=int, default=None, help="Burst A start frame")
    parser.add_argument("--burst-b-frame", type=int, default=None, help="Burst B start frame")
    args = parser.parse_args()

    video_path = os.path.abspath(args.video)
    audit_dir = os.path.abspath(args.audit_dir)
    skill_dir = os.path.abspath(args.skill_dir)
    report_path = os.path.abspath(args.report)
    os.makedirs(audit_dir, exist_ok=True)
    os.makedirs(os.path.dirname(report_path), exist_ok=True)

    choreo = {}
    if args.choreography and os.path.exists(args.choreography):
        choreo = json.load(open(args.choreography, "r", encoding="utf-8"))

    expected_dur = float(args.duration if args.duration is not None else choreo.get("duration", 18.0))
    expected_fps = int(choreo.get("fps", 60))
    burst_a_frame = args.burst_a_frame if args.burst_a_frame is not None else int(choreo.get("burstAFrame", 618))
    burst_b_frame = args.burst_b_frame if args.burst_b_frame is not None else int(choreo.get("burstBFrame", 830))
    planned_cuts = [float(x) for x in choreo.get("plannedHardCutsSec", [2.5, 16.0, 16.85])]
    expected_rear_view = choreo.get("rearAuditView", "rear-audit")

    # Load audit_meta.json strictly (missing audit_meta.json MUST fail Gates 1/2/3!)
    audit_meta_path = os.path.join(audit_dir, "audit_meta.json")
    audit_meta_exists = os.path.exists(audit_meta_path)
    audit_meta = json.load(open(audit_meta_path, "r", encoding="utf-8")) if audit_meta_exists else {}

    # Gate 1: ffprobe codec / VBV / GOP / CFR / bt709 / faststart / audio ebur128 / first-frame / renderConsoleErrors
    probe_raw = run_cmd([
        "ffprobe", "-v", "error", "-print_format", "json",
        "-show_format", "-show_streams", video_path,
    ]).stdout
    probe = json.loads(probe_raw)
    streams = probe.get("streams", [])
    v_stream = next((s for s in streams if s.get("codec_type") == "video"), None)
    a_stream = next((s for s in streams if s.get("codec_type") == "audio"), None)
    fmt = probe.get("format", {})
    dur_s = float(fmt.get("duration", 0.0))
    v_w = int(v_stream.get("width", 0)) if v_stream else 0
    v_h = int(v_stream.get("height", 0)) if v_stream else 0
    v_level = int(v_stream.get("level", 0)) if v_stream else 0
    is_above_fhd = v_w > 1920 or v_h > 1080

    faststart = check_mp4_faststart(video_path)
    vbv_gop = analyze_video_packets_vbv_gop(video_path, dur_s)
    ebur = measure_audio_ebur128(video_path) if a_stream else {"integrated_lufs": None, "true_peak_dbtp": None, "lra_lu": None}

    with tempfile.TemporaryDirectory(prefix="cbr-f0-") as tmp0:
        f0_path = os.path.join(tmp0, "frame0.png")
        extract_frame_at_time(video_path, 0.0, f0_path)
        first_frame = analyze_image_health(f0_path)

    render_errs = audit_meta.get("renderConsoleErrors") if audit_meta_exists else ["missing_audit_meta"]
    render_errors_ok = audit_meta_exists and isinstance(render_errs, list) and len(render_errs) == 0

    max_avg_mbps = 50.0 if is_above_fhd else 22.0
    max_peak_mbps = 60.0 if is_above_fhd else 25.0
    level_ok = (v_level >= 51) if is_above_fhd else (v_level >= 40)

    v_checks = {
        "has_video": v_stream is not None,
        "resolution_16x9_ok": bool(v_w in (1920, 3840) and v_h in (1080, 2160) and abs(v_w / max(1, v_h) - 16 / 9) < 0.002),
        "cfr_fps_ok": bool(v_stream and v_stream.get("avg_frame_rate") == f"{expected_fps}/1" and v_stream.get("r_frame_rate") == f"{expected_fps}/1"),
        "duration_ok": abs(dur_s - expected_dur) <= 0.15,
        "h264_yuv420p_ok": bool(v_stream and v_stream.get("codec_name") == "h264" and v_stream.get("pix_fmt") == "yuv420p"),
        "h264_level_ok": level_ok,
        "vbv_avg_bitrate_ok": vbv_gop["avg_bitrate_mbps"] <= max_avg_mbps,
        "vbv_peak_1s_bitrate_ok": vbv_gop["peak_1s_bitrate_mbps"] <= max_peak_mbps,
        "gop_ok": vbv_gop["max_gop_frames"] <= expected_fps * 2,
        "bt709_full_tags_ok": bool(
            v_stream
            and v_stream.get("color_space") == "bt709"
            and v_stream.get("color_transfer") == "bt709"
            and v_stream.get("color_primaries") == "bt709"
        ),
        "faststart_ok": faststart["faststart_ok"],
        "audio_aac_48k_stereo_ok": bool(
            a_stream
            and a_stream.get("codec_name") == "aac"
            and str(a_stream.get("sample_rate")) == "48000"
            and int(a_stream.get("channels", 0)) == 2
        ),
        "audio_lufs_ok": bool(
            ebur["integrated_lufs"] is not None
            and -15.2 <= ebur["integrated_lufs"] <= -12.8
            and ebur["true_peak_dbtp"] is not None
            and ebur["true_peak_dbtp"] <= -1.0
        ),
        "first_frame_luminous_ok": first_frame["ok"],
        "render_console_errors_zero_ok": render_errors_ok,
    }
    gate1_ok = all(v_checks.values())

    # Gate 2: 180-deg Rear Elevation Audit (zero false green when audit_meta missing or view wrong!)
    rear_png = os.path.join(audit_dir, "rear_180_audit.png")
    rear_health = analyze_image_health(rear_png)
    rear_meta = audit_meta.get("rear180") if audit_meta_exists and isinstance(audit_meta.get("rear180"), dict) else {}
    rear_console_errs = rear_meta.get("consoleErrors", ["missing_audit_meta"]) if audit_meta_exists else ["missing_audit_meta"]
    rear_stats = rear_meta.get("stats", {}) if isinstance(rear_meta.get("stats"), dict) else {}
    rear_view_actual = rear_stats.get("view")
    rear_cam_pos = rear_stats.get("cameraPos")
    rear_view_ok = (rear_view_actual == expected_rear_view)
    rear_cam_z_ok = (not isinstance(rear_cam_pos, list) or len(rear_cam_pos) < 3 or float(rear_cam_pos[2]) < 0.0)
    gate2_ok = audit_meta_exists and rear_health["ok"] and isinstance(rear_console_errs, list) and len(rear_console_errs) == 0 and rear_view_ok and rear_cam_z_ok

    # Gate 3: 390x844 Mobile Zero-Overflow Audit
    mobile_png = os.path.join(audit_dir, "mobile_390_audit.png")
    mobile_health = analyze_image_health(mobile_png)
    m_meta = audit_meta.get("mobile390") if audit_meta_exists and isinstance(audit_meta.get("mobile390"), dict) else {}
    mobile_scroll_ok = m_meta.get("scrollWidth", 9999) <= 390
    mobile_overflow_ok = m_meta.get("overflowCount", 9999) == 0
    mobile_errs = m_meta.get("consoleErrors", ["missing_audit_meta"])
    mobile_console_ok = audit_meta_exists and isinstance(mobile_errs, list) and len(mobile_errs) == 0
    gate3_ok = audit_meta_exists and mobile_health["ok"] and mobile_scroll_ok and mobile_overflow_ok and mobile_console_ok

    # Gate 4: Full-reel 1,080-frame flash/freeze scan + Dual 12-frame anti-judder bursts
    full_scan = full_reel_motion_and_flash_scan(
        video_path,
        fps=float(expected_fps),
        planned_cuts_sec=planned_cuts,
        flash_luma_thresh=22.0,
        freeze_diff_thresh=0.05,
        freeze_min_run=6,
    )
    burst_a = analyze_burst(
        video_path,
        start_frame=burst_a_frame,
        count=12,
        fps=float(expected_fps),
        title=f"BURST A · OPTICAL SWEEP ANTI-JUDDER CHECK (FRAMES {burst_a_frame}-{burst_a_frame+11} @ {expected_fps}.000 FPS)",
        out_png=os.path.join(audit_dir, "qa_burst_a_sweep_12f.png"),
        min_diff=0.35,
    )
    burst_b = analyze_burst(
        video_path,
        start_frame=burst_b_frame,
        count=12,
        fps=float(expected_fps),
        title=f"BURST B · TAKE CONTROL INTERACTION ANTI-JUDDER CHECK (FRAMES {burst_b_frame}-{burst_b_frame+11} @ {expected_fps}.000 FPS)",
        out_png=os.path.join(audit_dir, "qa_burst_b_interact_12f.png"),
        min_diff=0.35,
    )
    gate4_ok = full_scan["ok"] and burst_a["ok"] and burst_b["ok"]

    # Gate 5: 16-Frame Full-Reel Contact Sheet + Recursive Skill Directory Lint
    raw_stamps = choreo.get("contactSheetStamps")
    if isinstance(raw_stamps, list) and len(raw_stamps) >= 16:
        key_stamps = [(float(s[0]), str(s[1])) for s in raw_stamps[:16]]
    else:
        key_stamps = [(round(i * (dur_s - 0.1) / 15.0, 2), f"FRAME {i+1:02d}") for i in range(16)]

    contact_sheet_path = os.path.join(audit_dir, "qa_contact_sheet_16f.png")
    with tempfile.TemporaryDirectory(prefix="cbr-cs16-") as tmp16:
        labeled_16 = []
        for idx, (ts, tag) in enumerate(key_stamps):
            fp = os.path.join(tmp16, f"k_{idx:02d}.png")
            extract_frame_at_time(video_path, min(max(0.0, ts), max(0.0, dur_s - 0.02)), fp)
            labeled_16.append((fp, f"{idx+1:02d} · t={ts:05.2f}s · {tag}"))
        build_grid_image(
            labeled_16,
            cols=4,
            rows=4,
            tile_w=460,
            tile_h=258,
            header_title=f"CINEMA BREAKDOWN REEL · 16-FRAME CONTACT SHEET (0.00s → {key_stamps[-1][0]:.2f}s · 16:9 · {expected_fps}.000 FPS)",
            out_path=contact_sheet_path,
        )

    lint_res = lint_skill_directory_recursive(skill_dir, args.choreography)
    gate5_ok = os.path.exists(contact_sheet_path) and lint_res["ok"]

    all_passed = gate1_ok and gate2_ok and gate3_ok and gate4_ok and gate5_ok

    report = {
        "verdict": "PASS" if all_passed else "FAIL",
        "video_path": video_path,
        "file_size_bytes": os.path.getsize(video_path),
        "file_size_mb": round(os.path.getsize(video_path) / (1024 * 1024), 2),
        "gate1_codec_color_audio": {
            "ok": gate1_ok,
            "checks": v_checks,
            "video": {
                "width": v_w,
                "height": v_h,
                "codec": v_stream.get("codec_name") if v_stream else None,
                "level": v_level,
                "pix_fmt": v_stream.get("pix_fmt") if v_stream else None,
                "avg_frame_rate": v_stream.get("avg_frame_rate") if v_stream else None,
                "r_frame_rate": v_stream.get("r_frame_rate") if v_stream else None,
                "nb_frames": int(v_stream.get("nb_frames", 0)) if v_stream and v_stream.get("nb_frames") else None,
                "duration_s": round(dur_s, 4),
                "color_space": v_stream.get("color_space") if v_stream else None,
                "color_transfer": v_stream.get("color_transfer") if v_stream else None,
                "color_primaries": v_stream.get("color_primaries") if v_stream else None,
                **vbv_gop,
            },
            "faststart": faststart,
            "audio": {
                "codec": a_stream.get("codec_name") if a_stream else None,
                "sample_rate": int(a_stream.get("sample_rate", 0)) if a_stream else None,
                "channels": int(a_stream.get("channels", 0)) if a_stream else None,
                **ebur,
            },
            "first_frame": first_frame,
            "render_console_errors": render_errs,
        },
        "gate2_rear_180_audit": {
            **rear_health,
            "ok": gate2_ok,
            "rear_view_actual": rear_view_actual,
            "rear_view_expected": expected_rear_view,
            "rear_camera_pos": rear_cam_pos,
            "console_errors": rear_console_errs,
        },
        "gate3_mobile_390_audit": {
            **mobile_health,
            "ok": gate3_ok,
            "inner_width": m_meta.get("innerWidth"),
            "scroll_width": m_meta.get("scrollWidth"),
            "overflow_count": m_meta.get("overflowCount"),
            "console_errors": mobile_errs,
        },
        "gate4_anti_judder_and_full_scan": {
            "ok": gate4_ok,
            "full_reel_scan": full_scan,
            "burst_a_sweep": burst_a,
            "burst_b_interact": burst_b,
        },
        "gate5_contact_sheet_and_lint": {
            "ok": gate5_ok,
            "contact_sheet_path": os.path.abspath(contact_sheet_path),
            "lint": lint_res,
        },
    }

    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)

    print(json.dumps({
        "verdict": report["verdict"],
        "gate1_codec_color_audio": gate1_ok,
        "gate2_rear_180_audit": gate2_ok,
        "gate3_mobile_390_audit": gate3_ok,
        "gate4_anti_judder_and_full_scan": gate4_ok,
        "gate5_contact_sheet_and_lint": gate5_ok,
        "avg_bitrate_mbps": vbv_gop["avg_bitrate_mbps"],
        "peak_1s_bitrate_mbps": vbv_gop["peak_1s_bitrate_mbps"],
        "max_gop_frames": vbv_gop["max_gop_frames"],
        "max_unplanned_delta_luma": full_scan["max_unplanned_delta_luma"],
        "frozen_run_count": full_scan["frozen_run_count"],
        "burst_a_min_diff": burst_a["min_pair_diff"],
        "burst_b_min_diff": burst_b["min_pair_diff"],
        "audio_lufs": ebur["integrated_lufs"],
        "audio_tp_dbtp": ebur["true_peak_dbtp"],
        "lint_scanned_files": lint_res["scanned_file_count"],
        "report_path": report_path,
    }, indent=2))
    return 0 if all_passed else 2


if __name__ == "__main__":
    sys.exit(main())
