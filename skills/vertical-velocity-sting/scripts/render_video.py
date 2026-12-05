#!/usr/bin/env python3
"""
Motion3D Universal Deterministic HTML-to-Video Renderer
Drives any starter-template.html implementing window.__KINO_RENDER__.seek(t)
frame by frame in headless Chromium (Playwright) and pipes lossless PNG frames
directly into FFmpeg for 100% deterministic MP4 / WebM / GIF / QA contact sheets.

Usage:
  # Render full MP4
  python3 scripts/render_video.py references/starter-template.html --out out.mp4

  # Export QA contact sheet (6 frames across timeline) for visual review
  python3 scripts/render_video.py references/starter-template.html --qa-sheet qa.png

  # Override brand/copy/palette via JSON file without editing HTML
  python3 scripts/render_video.py references/starter-template.html --config brand.json --out brand.mp4
"""
from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


def parse_args():
    ap = argparse.ArgumentParser(description="Deterministic frame-by-frame HTML video renderer")
    ap.add_argument("html", type=Path, help="Path to HTML composition implementing window.__seek(t)")
    ap.add_argument("--out", type=Path, default=None, help="Output video path (.mp4, .webm, or .gif)")
    ap.add_argument("--qa-sheet", type=Path, default=None, help="Output 3x2 visual QA contact sheet PNG")
    ap.add_argument("--stills-dir", type=Path, default=None, help="Optional dir to export individual still frames")
    ap.add_argument("--still-times", default=None, help="Comma-separated timestamps in seconds (e.g. 0,2.5,8,14)")
    ap.add_argument("--config", type=Path, default=None, help="Optional JSON file to override window.__KINO_CONFIG_OVERRIDE__")
    ap.add_argument("--fps", type=int, default=None, help="Override FPS")
    ap.add_argument("--duration", type=float, default=None, help="Override duration in seconds")
    ap.add_argument("--scale", type=float, default=1.0, help="Viewport scale factor (e.g. 0.5 for fast draft)")
    ap.add_argument("--crf", type=int, default=18, help="H.264 CRF quality (lower=higher quality, default 18)")
    return ap.parse_args()


def main():
    args = parse_args()
    html_path = args.html.resolve()
    if not html_path.is_file():
        print(f"ERROR: HTML file not found: {html_path}", file=sys.stderr)
        sys.exit(1)

    if not args.out and not args.qa_sheet and not args.stills_dir:
        print("ERROR: Specify at least one of --out, --qa-sheet, or --stills-dir", file=sys.stderr)
        sys.exit(1)

    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print(
            "ERROR: Playwright is not installed in this Python interpreter.\n"
            "Install it with: pip install playwright && playwright install chromium",
            file=sys.stderr,
        )
        sys.exit(1)

    ffmpeg = shutil.which("ffmpeg")
    if (args.out or args.qa_sheet) and not ffmpeg:
        print("ERROR: ffmpeg not found in PATH", file=sys.stderr)
        sys.exit(1)

    config_override = None
    if args.config:
        config_override = json.loads(args.config.read_text(encoding="utf-8"))

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"])
        context = browser.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page = context.new_page()

        console_errors = []
        page.on("pageerror", lambda err: console_errors.append(f"PAGEERROR: {err}"))
        page.on("console", lambda msg: console_errors.append(f"CONSOLE_ERR: {msg.text}") if msg.type == "error" else None)

        init_js = "window.__HEADLESS_CAPTURE__ = true;"
        if config_override is not None:
            init_js += f"\nwindow.__KINO_CONFIG_OVERRIDE__ = {json.dumps(config_override)};"
        page.add_init_script(init_js)

        file_url = html_path.as_uri() + "?capture=1"
        page.goto(file_url, wait_until="load", timeout=30000)
        page.wait_for_timeout(150)

        meta = page.evaluate("""() => {
            const r = window.__KINO_RENDER__ || {};
            const el = document.documentElement;
            return {
                width: Number(r.width || el.dataset.width || 1920),
                height: Number(r.height || el.dataset.height || 1080),
                fps: Number(r.fps || el.dataset.fps || 30),
                duration: Number(r.duration || el.dataset.duration || 10),
                hasSeek: typeof (r.seek || window.__seek) === 'function'
            };
        }""")

        if not meta["hasSeek"]:
            print("ERROR: HTML page does not expose window.__KINO_RENDER__.seek(t) or window.__seek(t)", file=sys.stderr)
            browser.close()
            sys.exit(2)

        width = max(2, int(round(meta["width"] * args.scale)) // 2 * 2)
        height = max(2, int(round(meta["height"] * args.scale)) // 2 * 2)
        fps = args.fps or int(meta["fps"])
        duration = args.duration or float(meta["duration"])

        if width != 1920 or height != 1080:
            page.set_viewport_size({"width": width, "height": height})
            page.wait_for_timeout(80)

        print(f"Loaded {html_path.name} -> {width}x{height} @ {fps}fps, duration={duration:.2f}s", flush=True)

        def seek_and_capture(t: float) -> bytes:
            page.evaluate(f"(window.__KINO_RENDER__?.seek || window.__seek)({t:.6f})")
            return page.screenshot(type="png")

        # 1. Optional stills or QA 3x2 sheet
        if args.qa_sheet or args.stills_dir:
            if args.still_times:
                times = [float(x.strip()) for x in args.still_times.split(",") if x.strip()]
            else:
                # 6 representative moments: poster(0), 15%, 35%, 55%, 78%, near-end(96%)
                times = [round(duration * frac, 3) for frac in (0.0, 0.15, 0.35, 0.55, 0.78, 0.96)]

            tmp_dir = args.stills_dir if args.stills_dir else Path(tempfile.mkdtemp(prefix="kino_stills_"))
            tmp_dir.mkdir(parents=True, exist_ok=True)
            still_files = []
            for idx, ts in enumerate(times):
                png = seek_and_capture(ts)
                fp = tmp_dir / f"frame_{idx:02d}_{ts:.2f}s.png"
                fp.write_bytes(png)
                still_files.append(fp)

            if args.qa_sheet:
                args.qa_sheet.parent.mkdir(parents=True, exist_ok=True)
                cols = 3
                rows = math.ceil(len(still_files) / cols)
                cmd = [
                    ffmpeg, "-y", "-v", "error",
                    "-pattern_type", "glob", "-i", str(tmp_dir / "frame_*.png"),
                    "-vf", f"scale=640:-2,tile={cols}x{rows}:padding=8:color=0x111111",
                    "-frames:v", "1", str(args.qa_sheet)
                ]
                subprocess.run(cmd, check=True)
                print(f"Saved QA contact sheet: {args.qa_sheet}", flush=True)

            if not args.stills_dir:
                shutil.rmtree(tmp_dir, ignore_errors=True)

        # 2. Optional full video render
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            total_frames = max(1, int(round(duration * fps)))
            ext = args.out.suffix.lower()

            if ext == ".webm":
                ff_cmd = [
                    ffmpeg, "-y", "-v", "error",
                    "-f", "image2pipe", "-vcodec", "png", "-r", str(fps), "-i", "-",
                    "-c:v", "libvpx-vp9", "-crf", str(args.crf + 8), "-b:v", "0",
                    "-pix_fmt", "yuv420p", str(args.out)
                ]
            elif ext == ".gif":
                ff_cmd = [
                    ffmpeg, "-y", "-v", "error",
                    "-f", "image2pipe", "-vcodec", "png", "-r", str(fps), "-i", "-",
                    "-vf", "fps=15,scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse",
                    str(args.out)
                ]
            else:
                ff_cmd = [
                    ffmpeg, "-y", "-v", "error",
                    "-f", "image2pipe", "-vcodec", "png", "-r", str(fps), "-i", "-",
                    "-c:v", "libx264", "-preset", "medium", "-crf", str(args.crf),
                    "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(args.out)
                ]

            proc = subprocess.Popen(ff_cmd, stdin=subprocess.PIPE)
            assert proc.stdin is not None
            try:
                for i in range(total_frames):
                    t = min(duration, i / fps)
                    png = seek_and_capture(t)
                    proc.stdin.write(png)
                    if (i + 1) % max(1, fps * 3) == 0 or i + 1 == total_frames:
                        print(f"  rendered {i+1}/{total_frames} frames ({(i+1)/total_frames*100:.0f}%)", flush=True)
            finally:
                proc.stdin.close()
                ret = proc.wait()
            if ret != 0:
                print(f"ERROR: ffmpeg exited with code {ret}", file=sys.stderr)
                browser.close()
                sys.exit(ret)
            print(f"Rendered video: {args.out} ({args.out.stat().st_size / (1024*1024):.2f} MB)", flush=True)

        browser.close()

    if console_errors:
        print(f"WARNINGS ({len(console_errors)} console/page errors):", file=sys.stderr)
        for e in console_errors[:10]:
            print(" ", e, file=sys.stderr)
        sys.exit(3)


if __name__ == "__main__":
    main()
