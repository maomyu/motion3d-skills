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
 *   node render-4k-mp4.mjs dual-cinema-starter.html --4k --fps 60 --out out/trailer-4k.mp4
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
    config: null,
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
    else if (a === "--config") opts.config = argv[++i];
    else if (a === "-h" || a === "--help") {
      console.log(
        "Usage: node render-4k-mp4.mjs <scene.html> [--4k | --1080p] [--fps 60] [--config brand.json] [--verify-determinism] [--qa-sheet out/qa.png] [--out out/trailer.mp4] [--check-env]"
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

async function openCaptureSession(url, width, height, configOverride) {
  const initJs = `window.__HEADLESS_CAPTURE__ = true; window.__KINO_CONFIG_OVERRIDE__ = ${JSON.stringify(configOverride || {})};`;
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
  const url = `http://127.0.0.1:${port}/${encodeURIComponent(path.basename(absHtml))}?capture=1`;
  const session = await openCaptureSession(url, width, height, configOverride);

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
      console.log(JSON.stringify({ engine: session.engine, width, height, probeT, max_diff: maxDiff, pass: identical }, null, 2));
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

    if (opts.out) {
      if (!ffmpeg) throw new Error("FFmpeg is required for MP4 export.");
      fs.mkdirSync(path.dirname(path.resolve(opts.out)), { recursive: true });
      const totalFrames = Math.max(1, Math.round(duration * fps));
      console.log(`[dual-cinema] Rendering ${totalFrames} frames (${width}x${height} @ ${fps}fps, engine=${session.engine}) → ${opts.out}`);

      const ff = spawn(
        ffmpeg,
        [
          "-y",
          "-f", "image2pipe",
          "-vcodec", "png",
          "-r", String(fps),
          "-i", "-",
          "-c:v", "libx264",
          "-preset", "medium",
          "-crf", String(opts.crf),
          "-pix_fmt", "yuv420p",
          "-movflags", "+faststart",
          path.resolve(opts.out),
        ],
        { stdio: ["pipe", "inherit", "inherit"] }
      );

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
