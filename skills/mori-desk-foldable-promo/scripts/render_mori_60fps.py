#!/usr/bin/env python3
"""
Portable 60fps Deterministic Renderer for Mori (mori-desk-foldable-promo)
Renders 1,800 exact frames (30.0s @ 60fps, 1920x1080 BT.709) using WebGL2 RGBA16F
16-sample/10-sample linear-light GPU optical motion blur and muxes the bundled
CC0-1.0 108 BPM brass soundtrack (audio/mori_master_30s.m4a).

Usage:
  python3 scripts/render_mori_60fps.py --skin warm-oak --out out/mori_1080p60.mp4
"""
from __future__ import annotations

import argparse
import http.server
import os
import socketserver
import subprocess
import threading
from pathlib import Path
from playwright.sync_api import sync_playwright

FPS = 60
DURATION = 30.0
TOTAL_FRAMES = int(round(FPS * DURATION))
ULTRA_FAST = [(2.22, 2.70), (8.02, 9.05), (10.68, 11.26), (15.55, 16.67)]
MEDIUM_BLUR = [(0.00, 2.22), (2.70, 3.35), (9.72, 10.68), (11.26, 14.44), (17.75, 18.25), (19.15, 19.65), (20.55, 21.05), (21.94, 26.65)]

def blur_samples(t: float) -> int:
    for a, b in ULTRA_FAST:
        if a <= t <= b:
            return 16
    for a, b in MEDIUM_BLUR:
        if a <= t <= b:
            return 10
    return 1

def main() -> None:
    root = Path(__file__).resolve().parent.parent
    ap = argparse.ArgumentParser()
    ap.add_argument("--skin", default="warm-oak", help="One of 8 studio desk skin IDs")
    ap.add_argument("--audio", default=str(root / "audio" / "mori_master_30s.m4a"))
    ap.add_argument("--out", default=str(root / "out" / "mori_desk_foldable_1080p60.mp4"))
    args = ap.parse_args()

    out_path = Path(args.out).resolve()
    out_path.parent.mkdir(parents=True, exist_ok=True)

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **kw):
            super().__init__(*a, directory=str(root), **kw)
        def log_message(self, *a):
            pass

    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    ffmpeg_cmd = [
        "ffmpeg", "-y",
        "-f", "image2pipe", "-vcodec", "png", "-r", str(FPS), "-i", "-",
    ]
    has_audio = Path(args.audio).is_file()
    if has_audio:
        ffmpeg_cmd += ["-i", args.audio]
    ffmpeg_cmd += [
        "-c:v", "libx264", "-profile:v", "high", "-level:v", "4.2",
        "-pix_fmt", "yuv420p", "-crf", "16", "-preset", "medium",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
        "-movflags", "+faststart",
    ]
    if has_audio:
        ffmpeg_cmd += ["-c:a", "copy", "-shortest"]
    ffmpeg_cmd.append(str(out_path))

    proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE)
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True, args=["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"])
            page = browser.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
            page.add_init_script("window.__HEADLESS_CAPTURE__ = true;")
            page.goto(f"http://127.0.0.1:{port}/index.html?skin={args.skin}", wait_until="networkidle")
            page.wait_for_function("window.__MORI_READY__ === true", timeout=30000)
            for frame in range(TOTAL_FRAMES):
                t = frame / FPS
                samples = blur_samples(t)
                if samples > 1:
                    page.evaluate("([t, s]) => window.__KINO_RENDER__.seekBlurred(t, 0.40/60, s)", [t, samples])
                else:
                    page.evaluate("(t) => window.__KINO_RENDER__.seek(t)", t)
                png = page.screenshot(type="png")
                proc.stdin.write(png)
            browser.close()
    finally:
        proc.stdin.close()
        rc = proc.wait()
        httpd.shutdown()
        if rc != 0:
            raise SystemExit(rc)
    print(f"Rendered {TOTAL_FRAMES} frames -> {out_path}")

if __name__ == "__main__":
    main()
