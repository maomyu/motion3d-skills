#!/usr/bin/env node
/**
 * Motion3D Dual Cinema — 4K / 1080p 60fps Deterministic MP4 Renderer
 * Drives any HTML scene implementing window.__KINO_RENDER__.seek(t) via Playwright
 * (with automatic zero-dependency Chrome CDP fallback on Node 22+) and pipes lossless
 * PNG frames straight into FFmpeg at $0 cloud cost.
 *
 * Also supports `--verify-determinism` to prove `max_diff === 0` across non-sequential seek(t).
 *
 * Usage:
 *   node render-4k-mp4.mjs --check-env
 *   node render-4k-mp4.mjs dual-cinema-starter.html --verify-determinism
 *   node render-4k-mp4.mjs dual-cinema-starter.html --qa-sheet out/qa.png
 *   node render-4k-mp4.mjs dual-cinema-starter.html --flicker-audit out/flicker-heatmap.png --flicker-frames 32
 *   node render-4k-mp4.mjs dual-cinema-starter.html --4k --fps 60 --out out/trailer-4k.mp4
 *   node render-4k-mp4.mjs dual-cinema-starter.html --pass clay --verify-determinism
 *   node render-4k-mp4.mjs dual-cinema-starter.html --pass depth --width 1280 --height 720 --fps 24 --out out/shot-depth.mp4
 *   node render-4k-mp4.mjs dual-cinema-starter.html --1080p --fps 60 --config brand.json --out out/trailer-1080p.mp4
 */

import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";

function which(cmd) {
  const tool = process.platform === "win32" ? "where" : "which";
  const res = spawnSync(tool, [cmd], { encoding: "utf8" });
  if (res.status !== 0) return null;
  const line = (res.stdout || "").split(/\r?\n/).find((l) => l.trim());
  return line ? line.trim() : null;
}

function detectChrome() {
  const envPath = process.env.MOTION3D_CHROME_PATH || process.env.CHROME_PATH;
  if (envPath && fs.existsSync(envPath)) return envPath;
  const candidates = [];
  if (process.platform === "darwin") {
    candidates.push(
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"
    );
  } else if (process.platform === "win32") {
    const pf = process.env.PROGRAMFILES || "C:\\Program Files";
    const pf86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
    const local = process.env.LOCALAPPDATA || "";
    candidates.push(
      path.join(pf, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf86, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(local, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf, "Microsoft", "Edge", "Application", "msedge.exe")
    );
  } else {
    for (const bin of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"]) {
      const hit = which(bin);
      if (hit) return hit;
    }
  }
  return candidates.find((p) => p && fs.existsSync(p)) || null;
}

async function tryLoadPlaywright() {
  for (const pkg of ["playwright", "playwright-core"]) {
    try {
      const mod = await import(pkg);
      return { name: pkg, chromium: mod.chromium || mod.default?.chromium };
    } catch {
      // fallback to next option
    }
  }
  return null;
}

function parseArgs(argv) {
  const opts = {
    html: null,
    checkEnv: false,
    verifyDeterminism: false,
    out: null,
    qaSheet: null,
    flickerAudit: null,
    flickerFrames: 32,
    flickerStart: null,
    flickerThreshold: 28,
    stillsDir: null,
    stillTimes: null,
    config: null,
    pass: "beauty",
    width: null,
    height: null,
    fps: 60,
    duration: null,
    crf: 16,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check-env") opts.checkEnv = true;
    else if (a === "--verify-determinism") opts.verifyDeterminism = true;
    else if (a === "--4k") { opts.width = 3840; opts.height = 2160; }
    else if (a === "--1080p") { opts.width = 1920; opts.height = 1080; }
    else if (a === "--width") opts.width = Number(argv[++i]);
    else if (a === "--height") opts.height = Number(argv[++i]);
    else if (a === "--fps") opts.fps = Number(argv[++i]);
    else if (a === "--duration") opts.duration = Number(argv[++i]);
    else if (a === "--crf") opts.crf = Number(argv[++i]);
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--qa-sheet") opts.qaSheet = argv[++i];
    else if (a === "--flicker-audit") opts.flickerAudit = argv[++i];
    else if (a === "--flicker-frames") opts.flickerFrames = Math.max(8, Math.min(64, Number(argv[++i]) || 32));
    else if (a === "--flicker-start") opts.flickerStart = Number(argv[++i]);
    else if (a === "--flicker-threshold") opts.flickerThreshold = Number(argv[++i]) || 28;
    else if (a === "--stills-dir") opts.stillsDir = argv[++i];
    else if (a === "--still-times") opts.stillTimes = argv[++i];
    else if (a === "--config") opts.config = argv[++i];
    else if (a === "--pass") {
      const p = String(argv[++i] || "beauty").toLowerCase();
      if (!["beauty", "clay", "depth", "normal"].includes(p)) {
        console.error(`Invalid --pass value "${p}". Expected one of: beauty, clay, depth, normal`);
        process.exit(1);
      }
      opts.pass = p;
    }
    else if (a === "-h" || a === "--help") {
      console.log(
        "Usage: node render-4k-mp4.mjs <scene.html> [--4k | --1080p] [--fps 60] [--pass beauty|clay|depth|normal] [--config brand.json] [--verify-determinism] [--qa-sheet out/qa.png] [--flicker-audit out/flicker.png --flicker-frames 32] [--stills-dir out/stills] [--out out/trailer.mp4] [--check-env]"
      );
      process.exit(0);
    } else if (!a.startsWith("-") && !opts.html) {
      opts.html = a;
    } else {
      console.error(`Unknown argument: ${a}`);
      process.exit(1);
    }
  }
  return opts;
}

function startLocalServer(rootDir) {
  const MIME = {
    ".html": "text/html; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".mjs": "application/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".glb": "model/gltf-binary",
    ".webp": "image/webp",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
  };
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const full = path.resolve(rootDir, "." + cleanPath);
      if (!full.startsWith(rootDir) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end("Not Found");
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream", "Cache-Control": "no-store" });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });
}

class CDPDriver {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
  }
  async connect() {
    await new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.addEventListener("open", () => resolve());
      this.ws.addEventListener("error", (err) => reject(err));
      this.ws.addEventListener("message", (ev) => {
        const msg = JSON.parse(String(ev.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { res, rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message || "CDP error"));
          else res(msg.result);
        }
      });
    });
  }
  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() {
    try { this.ws?.close(); } catch {}
  }
}

async function openCaptureSession(url, width, height, configOverride, renderPass = "beauty") {
  const mergedOverride = Object.assign({}, configOverride || {}, { renderPass });
  const initJs = `window.__HEADLESS_CAPTURE__ = true; window.__KINO_PASS__ = ${JSON.stringify(renderPass)}; window.__KINO_CONFIG_OVERRIDE__ = ${JSON.stringify(mergedOverride)};`;
  const pw = await tryLoadPlaywright();

  if (pw?.chromium) {
    const browser = await pw.chromium.launch({
      headless: true,
      args: ["--use-gl=angle", "--enable-webgl", "--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
    });
    const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
    await context.addInitScript(initJs);
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForFunction(() => Boolean(window.__KINO_RENDER__ && typeof window.__KINO_RENDER__.seek === "function"));
    await page.evaluate((p) => { if (typeof window.__KINO_RENDER__?.setPass === "function") window.__KINO_RENDER__.setPass(p); }, renderPass);
    const meta = await page.evaluate(() => ({
      width: window.__KINO_RENDER__.width,
      height: window.__KINO_RENDER__.height,
      fps: window.__KINO_RENDER__.fps,
      duration: window.__KINO_RENDER__.duration,
    }));
    return {
      engine: pw.name,
      meta,
      async seekAndCapture(tSec) {
        await page.evaluate(async (t) => {
          await window.__KINO_RENDER__.seek(t);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
        }, tSec);
        return await page.screenshot({ type: "png" });
      },
      async close() { await browser.close(); },
    };
  }

  // Zero-dependency Chrome CDP fallback (Node 22+)
  const chrome = detectChrome();
  if (!chrome || typeof globalThis.WebSocket !== "function") {
    throw new Error("Neither Playwright nor Node 22+ WebSocket + Chrome/Edge is available. Run --check-env.");
  }
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "m3d-dual-cinema-"));
  const port = 9222 + Math.floor(Math.random() * 600);
  const proc = spawn(
    chrome,
    [
      "--headless=new",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-timer-throttling",
      "--enable-webgl",
      "--enable-unsafe-webgpu",
      "--ignore-gpu-blocklist",
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let targetWs = null;
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const pageTarget = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (pageTarget) { targetWs = pageTarget.webSocketDebuggerUrl; break; }
    } catch {}
    await new Promise((r) => setTimeout(r, 120));
  }
  if (!targetWs) {
    proc.kill("SIGKILL");
    throw new Error("Timed out connecting to headless Chrome CDP.");
  }

  const cdp = new CDPDriver(targetWs);
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
  await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: initJs });
  await cdp.send("Page.navigate", { url });
  await new Promise((r) => setTimeout(r, 150));

  let meta = null;
  for (let i = 0; i < 80; i++) {
    const evalRes = await cdp.send("Runtime.evaluate", {
      expression: "window.__KINO_RENDER__ && typeof window.__KINO_RENDER__.seek === 'function' ? JSON.stringify({width:window.__KINO_RENDER__.width,height:window.__KINO_RENDER__.height,fps:window.__KINO_RENDER__.fps,duration:window.__KINO_RENDER__.duration}) : ''",
      returnByValue: true,
    });
    if (evalRes?.result?.value) {
      meta = JSON.parse(evalRes.result.value);
      break;
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  if (!meta) throw new Error("Scene did not expose window.__KINO_RENDER__.seek(t).");

  // Apply requested render pass if controller supports setPass()
  await cdp.send("Runtime.evaluate", {
    expression: `if (typeof window.__KINO_RENDER__?.setPass === 'function') window.__KINO_RENDER__.setPass(${JSON.stringify(renderPass)});`,
  });

  // Wait for fonts & initial compositor settle
  await cdp.send("Runtime.evaluate", {
    expression: "(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))",
    awaitPromise: true,
  });

  return {
    engine: "zero-dep-cdp",
    meta,
    async seekAndCapture(tSec) {
      await cdp.send("Runtime.evaluate", {
        expression: `Promise.resolve(window.__KINO_RENDER__.seek(${Number(tSec)})).then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))))`,
        awaitPromise: true,
      });
      const shot = await cdp.send("Page.captureScreenshot", { format: "png", fromSurface: true, optimizeForSpeed: true });
      return Buffer.from(shot.data, "base64");
    },
    async close() {
      const exitPromise =
        proc.exitCode === null
          ? new Promise((resolve) => {
              const timer = setTimeout(resolve, 2000);
              proc.once("exit", () => { clearTimeout(timer); resolve(); });
            })
          : Promise.resolve();
      cdp.close();
      try { if (proc.exitCode === null) proc.kill("SIGTERM"); } catch {}
      await exitPromise;
      try { if (proc.exitCode === null) proc.kill("SIGKILL"); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } catch {}
    },
  };
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));
  const pw = await tryLoadPlaywright();
  const chrome = detectChrome();
  const ffmpeg = which("ffmpeg");

  if (opts.checkEnv) {
    const engine = pw ? pw.name : chrome && typeof globalThis.WebSocket === "function" ? "zero-dep-cdp" : null;
    const status = {
      node: process.version,
      engine: engine || "MISSING",
      chrome: chrome || "not detected",
      ffmpeg: ffmpeg || "MISSING",
      readyFor4kMp4: Boolean(engine && ffmpeg),
    };
    console.log(JSON.stringify(status, null, 2));
    process.exit(status.readyFor4kMp4 ? 0 : 1);
  }

  if (!opts.html) {
    console.error("Error: supply an HTML file path, or run with --check-env.");
    process.exit(1);
  }

  const absHtml = path.resolve(opts.html);
  const configOverride = opts.config ? JSON.parse(fs.readFileSync(path.resolve(opts.config), "utf8")) : {};
  const width = opts.width || 1920;
  const height = opts.height || 1080;

  const { server, port } = await startLocalServer(path.dirname(absHtml));
  const url = `http://127.0.0.1:${port}/${encodeURIComponent(path.basename(absHtml))}?capture=1&pass=${encodeURIComponent(opts.pass)}`;
  const session = await openCaptureSession(url, width, height, configOverride, opts.pass);

  try {
    const duration = opts.duration || session.meta.duration || 12.0;
    const fps = opts.fps || session.meta.fps || 60;

    if (opts.verifyDeterminism) {
      const probeT = Math.min(4.2, duration * 0.35);
      const frameA = await session.seekAndCapture(probeT);
      await session.seekAndCapture(Math.min(duration - 0.5, duration * 0.82));
      const frameB = await session.seekAndCapture(probeT);
      const identical = Buffer.compare(frameA, frameB) === 0;
      const maxDiff = identical ? 0 : 1;
      console.log(JSON.stringify({ engine: session.engine, pass: opts.pass, width, height, probeT, max_diff: maxDiff, pass_ok: identical, ok: identical }, null, 2));
      if (!identical) process.exitCode = 2;
    }

    if (opts.qaSheet) {
      if (!ffmpeg) throw new Error("FFmpeg is required for --qa-sheet.");
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "m3d-qa-"));
      const stamps = [0.4, 2.2, 4.2, 6.8, 8.6, Math.max(0.1, duration - 0.5)];
      for (let i = 0; i < stamps.length; i++) {
        const png = await session.seekAndCapture(Math.min(duration, stamps[i]));
        fs.writeFileSync(path.join(tmpDir, `f${i}.png`), png);
      }
      fs.mkdirSync(path.dirname(path.resolve(opts.qaSheet)), { recursive: true });
      const res = spawnSync(
        ffmpeg,
        ["-y", "-i", path.join(tmpDir, "f%d.png"), "-filter_complex", "scale=640:-1,tile=3x2:padding=8:color=0x0b0e16", path.resolve(opts.qaSheet)],
        { stdio: "inherit" }
      );
      fs.rmSync(tmpDir, { recursive: true, force: true });
      if (res.status !== 0) throw new Error("FFmpeg QA sheet failed.");
      console.log(`[dual-cinema] Wrote 3x2 QA sheet → ${opts.qaSheet}`);
    }

    if (opts.stillsDir) {
      const outDir = path.resolve(opts.stillsDir);
      fs.mkdirSync(outDir, { recursive: true });
      const times = opts.stillTimes
        ? opts.stillTimes.split(",").map((x) => Number(x.trim())).filter(Number.isFinite)
        : [0.8, 3.6, 6.8, 10.2].map((t) => Math.min(duration, t));
      for (let i = 0; i < times.length; i++) {
        const png = await session.seekAndCapture(times[i]);
        fs.writeFileSync(path.join(outDir, `still_${String(i).padStart(2, "0")}_${times[i].toFixed(2)}s.png`), png);
      }
      console.log(`[dual-cinema] Wrote ${times.length} stills → ${opts.stillsDir}`);
    }

    if (opts.flickerAudit) {
      if (!ffmpeg) throw new Error("FFmpeg is required for --flicker-audit.");
      const nFrames = Math.max(8, Math.min(64, opts.flickerFrames || 32));
      const auditFps = Math.min(fps, 24);
      const spanSec = nFrames / auditFps;
      const defaultStart = Math.max(0.2, Math.min(duration - spanSec - 0.1, duration * 0.28));
      const startSec = Number.isFinite(opts.flickerStart) ? Math.max(0, opts.flickerStart) : defaultStart;
      const threshold = opts.flickerThreshold || 28;
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "m3d-flicker-"));
      try {
        for (let i = 0; i < nFrames; i++) {
          const ts = Math.min(duration, startSec + i / auditFps);
          const png = await session.seekAndCapture(ts);
          fs.writeFileSync(path.join(tmpDir, `f_${String(i).padStart(3, "0")}.png`), png);
        }

        // Decode stepped frames to scaled RGB24 raw video for exact second-order temporal flicker analysis
        const aW = 640;
        const aH = Math.max(180, Math.round((aW * height) / width / 2) * 2);
        const dec = spawnSync(
          ffmpeg,
          [
            "-v", "error",
            "-framerate", String(auditFps),
            "-i", path.join(tmpDir, "f_%03d.png"),
            "-vf", `scale=${aW}:${aH}:flags=area`,
            "-f", "rawvideo",
            "-pix_fmt", "rgb24",
            "-",
          ],
          { maxBuffer: aW * aH * 3 * (nFrames + 2) }
        );
        if (dec.status !== 0 || !dec.stdout?.length) throw new Error("FFmpeg raw decode failed during --flicker-audit.");

        const frameStride = aW * aH * 3;
        const pxCount = aW * aH;
        const actualFrames = Math.floor(dec.stdout.length / frameStride);
        const lumas = [];
        const frameMeans = [];
        for (let f = 0; f < actualFrames; f++) {
          const off = f * frameStride;
          const lum = new Float32Array(pxCount);
          let sum = 0;
          for (let p = 0; p < pxCount; p++) {
            const b = off + p * 3;
            const y = 0.2126 * dec.stdout[b] + 0.7152 * dec.stdout[b + 1] + 0.0722 * dec.stdout[b + 2];
            lum[p] = y;
            sum += y;
          }
          lumas.push(lum);
          frameMeans.push(sum / pxCount);
        }

        const maxOsc = new Float32Array(pxCount);
        const maxAccel = new Float32Array(pxCount);
        let totalAccelSum = 0;
        let totalAccelSamples = 0;
        let singleFrameFlash = false;
        const cutThreshold = 20.0;

        for (let f = 1; f < actualFrames - 1; f++) {
          const dPrevMean = frameMeans[f] - frameMeans[f - 1];
          const dNextMean = frameMeans[f + 1] - frameMeans[f];
          // Single-frame flash signature: sharp luminance jump up AND immediate drop back down
          if (Math.abs(dPrevMean) > cutThreshold && Math.abs(dNextMean) > cutThreshold && Math.sign(dPrevMean) === -Math.sign(dNextMean)) {
            singleFrameFlash = true;
          }
          // Skip deliberate hard shot cuts (one-way mean shift) so cut frames don't masquerade as shader flicker
          const isHardCut = Math.abs(dPrevMean) > 16 && Math.abs(dNextMean) < 6;
          if (isHardCut) continue;

          const l0 = lumas[f - 1], l1 = lumas[f], l2 = lumas[f + 1];
          for (let p = 0; p < pxCount; p++) {
            const dPrev = l1[p] - l0[p];
            const dNext = l2[p] - l1[p];
            // Sign-reversing temporal oscillation isolates true flicker/fireflies/strobes from smooth monotonic camera sweeps
            const osc = dPrev * dNext < 0 ? Math.min(Math.abs(dPrev), Math.abs(dNext)) : 0;
            if (osc > maxOsc[p]) maxOsc[p] = osc;
            const accel = Math.abs(dNext - dPrev) * 0.5;
            if (accel > maxAccel[p]) maxAccel[p] = accel;
            totalAccelSum += accel;
          }
          totalAccelSamples += pxCount;
        }

        const sorted = Float32Array.from(maxOsc).sort();
        const p99 = sorted[Math.min(pxCount - 1, Math.floor(pxCount * 0.99))];
        const maxVal = sorted[pxCount - 1] || 0;
        let hotPixels = 0;
        for (let p = 0; p < pxCount; p++) if (maxOsc[p] > threshold) hotPixels++;
        const hotRatioPct = (hotPixels / pxCount) * 100;
        const meanAccel = totalAccelSamples ? totalAccelSum / totalAccelSamples : 0;

        // Render Inferno/Thermal Flicker Heatmap PNG overlaid onto darkened mid-frame geometry
        const midLum = lumas[Math.floor(actualFrames / 2)];
        const heatRgb = Buffer.alloc(pxCount * 3);
        for (let p = 0; p < pxCount; p++) {
          const base = midLum[p] * 0.28;
          const norm = Math.min(1.0, maxOsc[p] / Math.max(threshold * 1.4, 1));
          let hr = 0, hg = 0, hb = 0;
          if (norm > 0.08) {
            if (norm < 0.35) {
              const u = (norm - 0.08) / 0.27;
              hr = 90 * u; hg = 20 * u; hb = 180 * u;
            } else if (norm < 0.7) {
              const u = (norm - 0.35) / 0.35;
              hr = 90 + 165 * u; hg = 20 + 95 * u; hb = 180 * (1 - u);
            } else {
              const u = (norm - 0.7) / 0.3;
              hr = 255; hg = 115 + 140 * u; hb = 210 * u;
            }
          }
          const mixA = Math.min(0.92, norm * 1.25);
          heatRgb[p * 3] = Math.min(255, Math.round(base * (1 - mixA) + hr * mixA));
          heatRgb[p * 3 + 1] = Math.min(255, Math.round(base * (1 - mixA) + hg * mixA));
          heatRgb[p * 3 + 2] = Math.min(255, Math.round(base * (1 - mixA) + hb * mixA));
        }

        const outHeat = path.resolve(opts.flickerAudit);
        fs.mkdirSync(path.dirname(outHeat), { recursive: true });
        const enc = spawnSync(
          ffmpeg,
          ["-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${aW}x${aH}`, "-i", "-", "-frames:v", "1", outHeat],
          { input: heatRgb }
        );
        if (enc.status !== 0) throw new Error("FFmpeg heatmap PNG encode failed.");

        const verdict = singleFrameFlash || hotRatioPct > 1.5 ? "FAIL" : hotRatioPct > 0.35 || p99 > threshold * 0.85 ? "WARN" : "PASS";
        const report = {
          mode: "flicker-audit",
          metric: "sign-reversing-oscillation",
          engine: session.engine,
          frames_analyzed: actualFrames,
          start_sec: Number(startSec.toFixed(3)),
          audit_fps: auditFps,
          analysis_resolution: `${aW}x${aH}`,
          threshold_luma: threshold,
          mean_temporal_accel: Number(meanAccel.toFixed(3)),
          p99_flicker_luma: Number(p99.toFixed(2)),
          max_flicker_luma: Number(maxVal.toFixed(2)),
          hot_pixel_ratio_pct: Number(hotRatioPct.toFixed(4)),
          single_frame_flash_detected: singleFrameFlash,
          verdict,
          heatmap_path: outHeat,
        };
        console.log(JSON.stringify(report, null, 2));
        if (verdict === "FAIL") process.exitCode = 4;
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    }

    if (opts.out) {
      if (!ffmpeg) throw new Error("FFmpeg is required for MP4 export.");
      fs.mkdirSync(path.dirname(path.resolve(opts.out)), { recursive: true });
      const totalFrames = Math.max(1, Math.round(duration * fps));
      const outPath = path.resolve(opts.out);
      const isWebm = path.extname(outPath).toLowerCase() === ".webm";
      console.log(`[dual-cinema] Rendering ${totalFrames} frames (${width}x${height} @ ${fps}fps, pass=${opts.pass}, engine=${session.engine}) → ${opts.out}`);

      const ffArgs = isWebm
        ? ["-y", "-f", "image2pipe", "-vcodec", "png", "-r", String(fps), "-i", "-", "-c:v", "libvpx-vp9", "-crf", String(opts.crf + 8), "-b:v", "0", "-pix_fmt", "yuv420p", outPath]
        : ["-y", "-f", "image2pipe", "-vcodec", "png", "-r", String(fps), "-i", "-", "-c:v", "libx264", "-preset", "medium", "-crf", String(opts.crf), "-pix_fmt", "yuv420p", "-movflags", "+faststart", outPath];

      const ff = spawn(ffmpeg, ffArgs, { stdio: ["pipe", "inherit", "inherit"] });

      for (let i = 0; i < totalFrames; i++) {
        const t = i / fps;
        const png = await session.seekAndCapture(t);
        if (!ff.stdin.write(png)) {
          await new Promise((r) => ff.stdin.once("drain", r));
        }
        if (i % fps === 0 || i === totalFrames - 1) {
          process.stdout.write(`\r[dual-cinema] Frame ${i + 1}/${totalFrames} (${((i + 1) / totalFrames * 100).toFixed(1)}%)`);
        }
      }
      ff.stdin.end();
      const exitCode = await new Promise((resolve) => ff.on("close", resolve));
      process.stdout.write("\n");
      if (exitCode !== 0) throw new Error(`FFmpeg exited with code ${exitCode}`);
      console.log(`[dual-cinema] Export complete → ${opts.out}`);
    }
  } finally {
    await session.close();
    server.close();
  }
}

run().catch((err) => {
  console.error("[dual-cinema] ERROR:", err.message || err);
  process.exit(1);
});
