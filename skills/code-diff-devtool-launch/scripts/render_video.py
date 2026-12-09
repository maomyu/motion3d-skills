#!/usr/bin/env python3
"""
Motion3D Universal Deterministic HTML-to-Video Renderer (Python)
Drives any starter-template.html implementing window.__KINO_RENDER__.seek(t)
frame by frame in headless Chromium (Playwright) and pipes lossless PNG frames
directly into FFmpeg for 100% deterministic MP4 / WebM / GIF / QA contact sheets.

Zero-friction features:
  - `--check-env` preflight diagnostics (human or `--json` for AI agents)
  - Automatic fallback to system Chrome / Edge / Brave if Playwright Chromium
    has not been downloaded yet
  - Pillow (PIL) fallback for `--qa-sheet` when FFmpeg is not installed yet

Usage:
  # Check local render environment first
  python3 scripts/render_video.py --check-env

  # Export QA contact sheet (6 frames across timeline) for visual review
  python3 scripts/render_video.py references/starter-template.html --qa-sheet out/qa.png

  # Override brand/copy/palette via JSON file and render full 1080p MP4
  python3 scripts/render_video.py references/starter-template.html --config brand.json --out out/brand.mp4
"""
from __future__ import annotations

import argparse
import json
import math
import os
import platform
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path


def detect_system_chrome() -> str | None:
    """Find an existing local Chrome/Chromium/Edge/Brave binary for fallback launch."""
    env_bin = os.environ.get("MOTION3D_CHROME_PATH") or os.environ.get("CHROME_PATH")
    if env_bin and Path(env_bin).is_file():
        return env_bin

    system = platform.system().lower()
    candidates: list[str] = []
    if system == "darwin":
        candidates = [
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Chromium.app/Contents/MacOS/Chromium",
            "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
            "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
            "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary",
        ]
    elif system == "windows":
        local_app = os.environ.get("LOCALAPPDATA", "")
        prog_files = os.environ.get("PROGRAMFILES", r"C:\Program Files")
        prog_x86 = os.environ.get("PROGRAMFILES(X86)", r"C:\Program Files (x86)")
        candidates = [
            os.path.join(prog_files, "Google", "Chrome", "Application", "chrome.exe"),
            os.path.join(prog_x86, "Google", "Chrome", "Application", "chrome.exe"),
            os.path.join(local_app, "Google", "Chrome", "Application", "chrome.exe"),
            os.path.join(prog_files, "Microsoft", "Edge", "Application", "msedge.exe"),
            os.path.join(prog_x86, "Microsoft", "Edge", "Application", "msedge.exe"),
        ]
    else:
        for cmd in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "brave-browser"):
            found = shutil.which(cmd)
            if found:
                return found

    for path_str in candidates:
        if path_str and Path(path_str).is_file():
            return path_str
    return None


def ffmpeg_install_hint() -> str:
    system = platform.system().lower()
    if system == "darwin":
        return "brew install ffmpeg"
    if system == "windows":
        return "winget install Gyan.FFmpeg"
    return "sudo apt-get update && sudo apt-get install -y ffmpeg"


def check_environment() -> dict:
    """Inspect Python, Playwright, Chromium/system Chrome, FFmpeg, and Pillow."""
    info: dict = {
        "runtime": "python",
        "python": platform.python_version(),
        "os": platform.system(),
        "playwright_installed": False,
        "playwright_chromium_path": None,
        "playwright_chromium_ready": False,
        "system_chrome_path": detect_system_chrome(),
        "browser_ready": False,
        "ffmpeg_path": shutil.which("ffmpeg"),
        "ffmpeg_ready": False,
        "pillow_ready": False,
        "can_render_stills": False,
        "can_render_qa_sheet": False,
        "can_render_mp4": False,
        "fixes": [],
    }

    info["ffmpeg_ready"] = bool(info["ffmpeg_path"])

    try:
        import PIL  # noqa: F401
        info["pillow_ready"] = True
    except ImportError:
        info["pillow_ready"] = False

    try:
        from playwright.sync_api import sync_playwright  # noqa: F401
        info["playwright_installed"] = True
        try:
            with sync_playwright() as p:
                exe = p.chromium.executable_path
                info["playwright_chromium_path"] = exe
                info["playwright_chromium_ready"] = bool(exe and Path(exe).is_file())
        except Exception:
            info["playwright_chromium_ready"] = False
    except ImportError:
        info["playwright_installed"] = False

    info["browser_ready"] = bool(
        info["playwright_installed"] and (info["playwright_chromium_ready"] or info["system_chrome_path"])
    )
    info["can_render_stills"] = info["browser_ready"]
    info["can_render_qa_sheet"] = info["browser_ready"] and (info["ffmpeg_ready"] or info["pillow_ready"])
    info["can_render_mp4"] = info["browser_ready"] and info["ffmpeg_ready"]

    if not info["playwright_installed"]:
        info["fixes"].append(
            "Install Python Playwright: pip install playwright && python3 -m playwright install chromium "
            "(or use zero-Python Node renderer: node scripts/render_video.mjs --check-env)"
        )
    elif not info["playwright_chromium_ready"] and not info["system_chrome_path"]:
        info["fixes"].append("Download Chromium browser: python3 -m playwright install chromium")

    if not info["ffmpeg_ready"]:
        info["fixes"].append(f"Install FFmpeg for MP4/WebM/GIF export: {ffmpeg_install_hint()}")

    return info


def print_env_report(info: dict, as_json: bool = False) -> int:
    if as_json:
        print(json.dumps(info, indent=2))
    else:
        def badge(ok: bool) -> str:
            return "OK" if ok else "MISSING"

        print("Motion3D Video Renderer Environment Check (Python)")
        print(f"  Python:               {info['python']} ({info['os']})")
        print(f"  Playwright package:   {badge(info['playwright_installed'])}")
        print(f"  Playwright Chromium:  {badge(info['playwright_chromium_ready'])}")
        print(f"  System Chrome/Edge:   {info['system_chrome_path'] or 'not detected'}")
        print(f"  FFmpeg:               {info['ffmpeg_path'] or 'MISSING'}")
        print(f"  Ready for QA sheet:   {'YES' if info['can_render_qa_sheet'] else 'NO'}")
        print(f"  Ready for 1080p MP4:  {'YES' if info['can_render_mp4'] else 'NO'}")
        if info["fixes"]:
            print("\nNext steps to fix missing prerequisites:")
            for idx, fix in enumerate(info["fixes"], 1):
                print(f"  {idx}. {fix}")
    return 0 if info["can_render_mp4"] else 1


def stitch_qa_sheet_with_pillow(still_files: list[Path], out_path: Path, cols: int = 3, pad: int = 8) -> None:
    from PIL import Image

    imgs = [Image.open(fp).convert("RGB") for fp in still_files]
    try:
        target_w = 640
        resized = []
        for im in imgs:
            h = max(2, int(round(im.height * (target_w / im.width))) // 2 * 2)
            resized.append(im.resize((target_w, h), Image.Resampling.LANCZOS))
        cell_w = target_w
        cell_h = max(im.height for im in resized)
        rows = math.ceil(len(resized) / cols)
        sheet_w = cols * cell_w + (cols + 1) * pad
        sheet_h = rows * cell_h + (rows + 1) * pad
        canvas = Image.new("RGB", (sheet_w, sheet_h), (17, 17, 17))
        for idx, im in enumerate(resized):
            r, c = divmod(idx, cols)
            x = pad + c * (cell_w + pad)
            y = pad + r * (cell_h + pad)
            canvas.paste(im, (x, y))
        out_path.parent.mkdir(parents=True, exist_ok=True)
        canvas.save(out_path, format="PNG")
    finally:
        for im in imgs:
            im.close()


def launch_browser(playwright_ctx):
    launch_args = ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"]
    try:
        return playwright_ctx.chromium.launch(headless=True, args=launch_args)
    except Exception as primary_err:
        sys_chrome = detect_system_chrome()
        if sys_chrome:
            print(
                f"Playwright Chromium unavailable; falling back to system browser: {sys_chrome}",
                file=sys.stderr,
            )
            return playwright_ctx.chromium.launch(
                headless=True,
                executable_path=sys_chrome,
                args=launch_args,
            )
        print(
            "ERROR: Could not launch Playwright Chromium and no system Chrome/Edge was found.\n"
            "Run: python3 -m playwright install chromium\n"
            f"Details: {primary_err}",
            file=sys.stderr,
        )
        sys.exit(1)


def parse_args():
    ap = argparse.ArgumentParser(description="Deterministic frame-by-frame HTML video renderer")
    ap.add_argument("html", type=Path, nargs="?", help="Path to HTML composition implementing window.__KINO_RENDER__.seek(t)")
    ap.add_argument("--check-env", action="store_true", help="Check local Playwright, browser, and FFmpeg availability and exit")
    ap.add_argument("--json", action="store_true", help="Emit JSON output (for use with --check-env)")
    ap.add_argument("--out", type=Path, default=None, help="Output video path (.mp4, .webm, or .gif)")
    ap.add_argument("--qa-sheet", type=Path, default=None, help="Output 3x2 visual QA contact sheet PNG")
    ap.add_argument("--stills-dir", type=Path, default=None, help="Optional dir to export individual still frames")
    ap.add_argument("--still-times", default=None, help="Comma-separated timestamps in seconds (e.g. 0,2.5,8,14)")
    ap.add_argument("--config", type=Path, default=None, help="Optional JSON file to override window.__KINO_CONFIG_OVERRIDE__")
    ap.add_argument("--pass", dest="render_pass", choices=["beauty", "clay", "depth", "normal"], default="beauty", help="Render pass: beauty (default), clay (anti-bleed matte), depth (linear), or normal (view-space)")
    ap.add_argument("--fps", type=int, default=None, help="Override FPS")
    ap.add_argument("--duration", type=float, default=None, help="Override duration in seconds")
    ap.add_argument("--scale", type=float, default=1.0, help="Viewport scale factor (e.g. 0.5 for fast draft)")
    ap.add_argument("--crf", type=int, default=18, help="H.264 CRF quality (lower=higher quality, default 18)")
    return ap.parse_args()


def main():
    args = parse_args()

    if args.check_env:
        sys.exit(print_env_report(check_environment(), as_json=args.json))

    if not args.html:
        print("ERROR: Missing HTML path. Pass <composition.html> or run with --check-env.", file=sys.stderr)
        sys.exit(1)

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
            "Fix (Python): pip install playwright && python3 -m playwright install chromium\n"
            "Zero-Python alternative (Node 22+ + Chrome): node scripts/render_video.mjs "
            f"{args.html} ...",
            file=sys.stderr,
        )
        sys.exit(1)

    ffmpeg = shutil.which("ffmpeg")
    if args.out and not ffmpeg:
        print(
            f"ERROR: ffmpeg not found in PATH (required for {args.out.suffix or '.mp4'} video encoding).\n"
            f"Install with: {ffmpeg_install_hint()}",
            file=sys.stderr,
        )
        sys.exit(1)

    has_pillow = False
    if args.qa_sheet and not ffmpeg:
        try:
            import PIL  # noqa: F401
            has_pillow = True
        except ImportError:
            print(
                "ERROR: ffmpeg not found in PATH (and Pillow is not installed for fallback QA sheet stitching).\n"
                f"Install FFmpeg with: {ffmpeg_install_hint()}\n"
                "Or export individual PNGs without FFmpeg via: --stills-dir out/stills",
                file=sys.stderr,
            )
            sys.exit(1)

    config_override = None
    if args.config:
        config_override = json.loads(args.config.read_text(encoding="utf-8"))

    with sync_playwright() as p:
        browser = launch_browser(p)
        context = browser.new_context(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        page = context.new_page()

        console_errors = []
        page.on("pageerror", lambda err: console_errors.append(f"PAGEERROR: {err}"))
        page.on("console", lambda msg: console_errors.append(f"CONSOLE_ERR: {msg.text}") if msg.type == "error" else None)

        merged_cfg = dict(config_override or {})
        merged_cfg["renderPass"] = args.render_pass
        init_js = (
            "window.__HEADLESS_CAPTURE__ = true;\n"
            f"window.__KINO_PASS__ = {json.dumps(args.render_pass)};\n"
            f"window.__KINO_CONFIG_OVERRIDE__ = {json.dumps(merged_cfg)};"
        )
        page.add_init_script(init_js)

        file_url = html_path.as_uri() + f"?capture=1&pass={args.render_pass}"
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

        native_width = max(2, int(round(meta["width"])) // 2 * 2)
        native_height = max(2, int(round(meta["height"])) // 2 * 2)
        out_width = max(2, int(round(native_width * args.scale)) // 2 * 2)
        out_height = max(2, int(round(native_height * args.scale)) // 2 * 2)
        fps = args.fps or int(meta["fps"])
        duration = args.duration or float(meta["duration"])

        # Keep browser viewport at native template size so fixed-px DOM layouts NEVER crop on --scale < 1
        if native_width != 1920 or native_height != 1080:
            page.set_viewport_size({"width": native_width, "height": native_height})
            page.wait_for_timeout(80)

        if args.render_pass != "beauty":
            page.evaluate(f"if (typeof window.__KINO_RENDER__?.setPass === 'function') window.__KINO_RENDER__.setPass({json.dumps(args.render_pass)});")

        scale_note = f" (scaled output {out_width}x{out_height})" if (out_width != native_width or out_height != native_height) else ""
        pass_note = f" [pass={args.render_pass}]" if args.render_pass != "beauty" else ""
        print(f"Loaded {html_path.name} -> {native_width}x{native_height}{scale_note}{pass_note} @ {fps}fps, duration={duration:.2f}s", flush=True)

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
                if ffmpeg:
                    cols = 3
                    rows = math.ceil(len(still_files) / cols)
                    cmd = [
                        ffmpeg, "-y", "-v", "error",
                        "-pattern_type", "glob", "-i", str(tmp_dir / "frame_*.png"),
                        "-vf", f"scale=640:-2,tile={cols}x{rows}:padding=8:color=0x111111",
                        "-frames:v", "1", str(args.qa_sheet)
                    ]
                    subprocess.run(cmd, check=True)
                elif has_pillow:
                    stitch_qa_sheet_with_pillow(still_files, args.qa_sheet)
                print(f"Saved QA contact sheet: {args.qa_sheet}", flush=True)

            if not args.stills_dir:
                shutil.rmtree(tmp_dir, ignore_errors=True)

        # 2. Optional full video render
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            total_frames = max(1, int(round(duration * fps)))
            ext = args.out.suffix.lower()

            scale_vf = ["-vf", f"scale={out_width}:{out_height}:flags=lanczos"] if (out_width != native_width or out_height != native_height) else []
            if ext == ".webm":
                ff_cmd = [
                    ffmpeg, "-y", "-v", "error",
                    "-f", "image2pipe", "-vcodec", "png", "-r", str(fps), "-i", "-",
                    *scale_vf,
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
                    *scale_vf,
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
