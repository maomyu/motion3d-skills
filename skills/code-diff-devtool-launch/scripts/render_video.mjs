#!/usr/bin/env node
/**
 * Motion3D Universal Deterministic HTML-to-Video Renderer (Zero-Python Node.js)
 * Drives any starter-template.html implementing window.__KINO_RENDER__.seek(t)
 * frame by frame in headless Chrome/Chromium and pipes lossless PNG frames into
 * FFmpeg for 100% deterministic MP4 / WebM / GIF / QA contact sheets.
 *
 * Browser engine resolution (zero-friction):
 *   1. Uses `playwright` or `playwright-core` if installed in Node
 *   2. Otherwise connects directly to your local Google Chrome / Chromium / Edge
 *      via built-in Chrome DevTools Protocol (CDP) using native Node WebSocket
 *      (Node 22+) — ZERO `npm install` and ZERO Python required!
 *
 * Usage:
 *   node scripts/render_video.mjs --check-env
 *   node scripts/render_video.mjs references/starter-template.html --qa-sheet out/qa.png
 *   node scripts/render_video.mjs references/starter-template.html --config brand.json --out out/launch.mp4
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

function which(cmd) {
  const tool = process.platform === "win32" ? "where" : "which";
  const res = spawnSync(tool, [cmd], { encoding: "utf8" });
  if (res.status !== 0) return null;
  const first = (res.stdout || "").split(/\r?\n/).find((l) => l.trim());
  return first ? first.trim() : null;
}

function detectSystemChrome() {
  const envPath = process.env.MOTION3D_CHROME_PATH || process.env.CHROME_PATH;
  if (envPath && fs.existsSync(envPath)) return envPath;

  const candidates = [];
  if (process.platform === "darwin") {
    candidates.push(
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Chromium.app/Contents/MacOS/Chromium",
      "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary"
    );
  } else if (process.platform === "win32") {
    const pf = process.env.PROGRAMFILES || "C:\\Program Files";
    const pf86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
    const local = process.env.LOCALAPPDATA || "";
    candidates.push(
      path.join(pf, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf86, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(local, "Google", "Chrome", "Application", "chrome.exe"),
      path.join(pf, "Microsoft", "Edge", "Application", "msedge.exe"),
      path.join(pf86, "Microsoft", "Edge", "Application", "msedge.exe")
    );
  } else {
    for (const name of [
      "google-chrome",
      "google-chrome-stable",
      "chromium",
      "chromium-browser",
      "microsoft-edge",
      "brave-browser",
    ]) {
      const hit = which(name);
      if (hit) return hit;
    }
  }

  for (const p of candidates) {
    if (p && fs.existsSync(p)) return p;
  }
  return null;
}

function ffmpegInstallHint() {
  if (process.platform === "darwin") return "brew install ffmpeg";
  if (process.platform === "win32") return "winget install Gyan.FFmpeg";
  return "sudo apt-get update && sudo apt-get install -y ffmpeg";
}

async function tryLoadPlaywright() {
  for (const pkg of ["playwright", "playwright-core"]) {
    try {
      const mod = await import(pkg);
      return { name: pkg, chromium: mod.chromium || mod.default?.chromium };
    } catch {
      // keep searching
    }
  }
  return null;
}

function parseArgs(argv) {
  const args = {
    html: null,
    checkEnv: false,
    json: false,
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
    fps: null,
    duration: null,
    scale: 1.0,
    crf: 18,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check-env") args.checkEnv = true;
    else if (a === "--json") args.json = true;
    else if (a === "--out") args.out = argv[++i];
    else if (a === "--qa-sheet") args.qaSheet = argv[++i];
    else if (a === "--flicker-audit") args.flickerAudit = argv[++i];
    else if (a === "--flicker-frames") args.flickerFrames = Math.max(8, Math.min(64, Number(argv[++i]) || 32));
    else if (a === "--flicker-start") args.flickerStart = Number(argv[++i]);
    else if (a === "--flicker-threshold") args.flickerThreshold = Number(argv[++i]) || 28;
    else if (a === "--stills-dir") args.stillsDir = argv[++i];
    else if (a === "--still-times") args.stillTimes = argv[++i];
    else if (a === "--config") args.config = argv[++i];
    else if (a === "--pass") {
      const p = String(argv[++i] || "beauty").toLowerCase();
      if (!["beauty", "clay", "depth", "normal"].includes(p)) {
        console.error(`ERROR: Invalid --pass "${p}". Expected one of: beauty, clay, depth, normal`);
        process.exit(1);
      }
      args.pass = p;
    }
    else if (a === "--fps") args.fps = Number(argv[++i]);
    else if (a === "--duration") args.duration = Number(argv[++i]);
    else if (a === "--scale") args.scale = Number(argv[++i]);
    else if (a === "--crf") args.crf = Number(argv[++i]);
    else if (a === "-h" || a === "--help") {
      console.log(
        "Usage: node scripts/render_video.mjs <composition.html> [--config brand.json] [--pass beauty|clay|depth|normal] [--qa-sheet qa.png] [--flicker-audit heat.png] [--out out.mp4] [--stills-dir dir] [--check-env]"
      );
      process.exit(0);
    } else if (!a.startsWith("-") && !args.html) {
      args.html = a;
    } else {
      console.error(`ERROR: Unknown argument: ${a}`);
      process.exit(1);
    }
  }
  return args;
}

async function checkEnvironment() {
  const pw = await tryLoadPlaywright();
  const systemChrome = detectSystemChrome();
  const hasWebSocket = typeof globalThis.WebSocket === "function";
  const ffmpegPath = which("ffmpeg");

  let engine = null;
  if (pw) engine = `${pw.name}`;
  else if (systemChrome && hasWebSocket) engine = "zero-dep-cdp";

  const fixes = [];
  if (!engine) {
    if (!systemChrome) {
      fixes.push("Install Google Chrome / Chromium (or run: npm i -D playwright && npx playwright install chromium)");
    } else if (!hasWebSocket) {
      fixes.push("Upgrade Node to v22+ for zero-dependency Chrome CDP, or run: npm i -D playwright-core");
    }
  }
  if (!ffmpegPath) {
    fixes.push(`Install FFmpeg for MP4/WebM/GIF & QA sheet export: ${ffmpegInstallHint()}`);
  }

  return {
    runtime: "node",
    node: process.version,
    os: process.platform,
    native_websocket: hasWebSocket,
    playwright_package: pw ? pw.name : null,
    system_chrome_path: systemChrome,
    selected_engine: engine,
    browser_ready: Boolean(engine),
    ffmpeg_path: ffmpegPath,
    ffmpeg_ready: Boolean(ffmpegPath),
    can_render_stills: Boolean(engine),
    can_render_qa_sheet: Boolean(engine && ffmpegPath),
    can_render_mp4: Boolean(engine && ffmpegPath),
    fixes,
  };
}

function printEnvReport(info, asJson) {
  if (asJson) {
    console.log(JSON.stringify(info, null, 2));
  } else {
    console.log("Motion3D Video Renderer Environment Check (Node.js)");
    console.log(`  Node.js:              ${info.node} (${info.os})`);
    console.log(`  Playwright (Node):    ${info.playwright_package || "not installed (optional)"}`);
    console.log(`  System Chrome/Edge:   ${info.system_chrome_path || "not detected"}`);
    console.log(`  Selected engine:      ${info.selected_engine || "NONE"}`);
    console.log(`  FFmpeg:               ${info.ffmpeg_path || "MISSING"}`);
    console.log(`  Ready for stills:     ${info.can_render_stills ? "YES" : "NO"}`);
    console.log(`  Ready for QA sheet:   ${info.can_render_qa_sheet ? "YES" : "NO"}`);
    console.log(`  Ready for 1080p MP4:  ${info.can_render_mp4 ? "YES" : "NO"}`);
    if (info.fixes.length) {
      console.log("\nNext steps to fix missing prerequisites:");
      info.fixes.forEach((f, idx) => console.log(`  ${idx + 1}. ${f}`));
    }
  }
  return info.can_render_mp4 ? 0 : 1;
}

/**
 * Zero-dependency headless Chrome driver via built-in CDP & native Node WebSocket (Node 22+).
 */
async function createCdpSession({ chromePath, fileUrl, initJs, consoleErrors }) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "m3d-cdp-"));
  const chromeArgs = [
    "--headless=new",
    "--remote-debugging-port=0",
    `--user-data-dir=${userDataDir}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-background-networking",
    "--disable-extensions",
    "--hide-scrollbars",
    "--mute-audio",
    "--use-gl=angle",
    "--enable-webgl",
    "--enable-unsafe-webgpu",
    "--ignore-gpu-blocklist",
    "--window-size=1920,1080",
    "about:blank",
  ];

  const proc = spawn(chromePath, chromeArgs, { stdio: ["ignore", "pipe", "pipe"] });

  const wsUrl = await new Promise((resolve, reject) => {
    let stderrBuf = "";
    const timer = setTimeout(() => {
      reject(new Error(`Timed out waiting for Chrome DevTools endpoint.\n${stderrBuf}`));
    }, 15000);

    const onData = (chunk) => {
      stderrBuf += chunk.toString("utf8");
      const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (m) {
        clearTimeout(timer);
        resolve(m[1].trim());
      }
    };
    proc.stderr.on("data", onData);
    proc.once("exit", (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited prematurely (code ${code}).\n${stderrBuf}`));
    });
  });

  const ws = new WebSocket(wsUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", (e) => reject(new Error(`CDP WebSocket error: ${e.message || e}`)), { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const eventListeners = new Map();
  let wsClosed = false;

  const rejectAllPending = (reason) => {
    if (wsClosed) return;
    wsClosed = true;
    const err = reason instanceof Error ? reason : new Error(String(reason || "CDP connection closed"));
    for (const { reject } of pending.values()) {
      try {
        reject(err);
      } catch {}
    }
    pending.clear();
  };

  ws.addEventListener("close", () => rejectAllPending("CDP WebSocket closed"));
  ws.addEventListener("error", (e) => rejectAllPending(`CDP WebSocket error: ${e?.message || "closed"}`));
  proc.once("exit", (code) => rejectAllPending(`Chrome exited (code ${code})`));

  ws.addEventListener("message", (evt) => {
    const msg = JSON.parse(typeof evt.data === "string" ? evt.data : evt.data.toString());
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(`CDP ${msg.error.code}: ${msg.error.message}`));
      else resolve(msg.result);
    } else if (msg.method) {
      if (msg.method === "Runtime.exceptionThrown") {
        const desc = msg.params?.exceptionDetails?.exception?.description || msg.params?.exceptionDetails?.text || "Unknown exception";
        consoleErrors.push(`PAGEERROR: ${desc}`);
      } else if (msg.method === "Runtime.consoleAPICalled" && msg.params?.type === "error") {
        const text = (msg.params.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
        consoleErrors.push(`CONSOLE_ERR: ${text}`);
      }
      const list = eventListeners.get(msg.method);
      if (list) {
        for (const fn of [...list]) fn(msg.params, msg.sessionId);
      }
    }
  });

  const send = (method, params = {}, sessionId = undefined) =>
    new Promise((resolve, reject) => {
      if (wsClosed || ws.readyState !== 1) {
        reject(new Error(`CDP WebSocket is not open (cannot send ${method})`));
        return;
      }
      const id = nextId++;
      pending.set(id, { resolve, reject });
      const payload = { id, method, params };
      if (sessionId) payload.sessionId = sessionId;
      try {
        ws.send(JSON.stringify(payload));
      } catch (err) {
        pending.delete(id);
        reject(err);
      }
    });

  const waitEvent = (method, timeoutMs = 30000) =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        cleanup();
        reject(new Error(`Timed out waiting for CDP event ${method}`));
      }, timeoutMs);
      const handler = (params) => {
        cleanup();
        resolve(params);
      };
      const cleanup = () => {
        clearTimeout(timer);
        const set = eventListeners.get(method);
        if (set) set.delete(handler);
      };
      if (!eventListeners.has(method)) eventListeners.set(method, new Set());
      eventListeners.get(method).add(handler);
    });

  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });

  await send("Page.enable", {}, sessionId);
  await send("Runtime.enable", {}, sessionId);
  await send(
    "Emulation.setDeviceMetricsOverride",
    { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false },
    sessionId
  );
  await send("Page.addScriptToEvaluateOnNewDocument", { source: initJs }, sessionId);

  const loadPromise = waitEvent("Page.loadEventFired", 30000);
  await send("Page.navigate", { url: fileUrl }, sessionId);
  await loadPromise;
  await new Promise((r) => setTimeout(r, 150));

  async function evaluate(expression) {
    const res = await send(
      "Runtime.evaluate",
      { expression, returnByValue: true, awaitPromise: true },
      sessionId
    );
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || "Evaluation error");
    }
    return res.result?.value;
  }

  async function setViewport(width, height) {
    await send(
      "Emulation.setDeviceMetricsOverride",
      { width, height, deviceScaleFactor: 1, mobile: false },
      sessionId
    );
    await new Promise((r) => setTimeout(r, 80));
  }

  async function capturePng() {
    const { data } = await send(
      "Page.captureScreenshot",
      { format: "png", fromSurface: true, optimizeForSpeed: true },
      sessionId
    );
    return Buffer.from(data, "base64");
  }

  async function close() {
    const exitPromise =
      proc.exitCode === null
        ? new Promise((resolve) => {
            const timer = setTimeout(resolve, 2000);
            proc.once("exit", () => {
              clearTimeout(timer);
              resolve();
            });
          })
        : Promise.resolve();
    try {
      await Promise.race([
        send("Browser.close").catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ]);
    } catch {}
    rejectAllPending("CDP session closing");
    try {
      ws.close();
    } catch {}
    try {
      if (proc.exitCode === null) proc.kill("SIGTERM");
    } catch {}
    await exitPromise;
    try {
      if (proc.exitCode === null) proc.kill("SIGKILL");
    } catch {}
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
    } catch {}
  }

  return { evaluate, setViewport, capturePng, close, engine: "zero-dep-cdp" };
}

async function createPlaywrightSession({ pw, fileUrl, initJs, consoleErrors }) {
  const launchArgs = ["--use-gl=angle", "--enable-webgl", "--ignore-gpu-blocklist"];
  let browser;
  try {
    browser = await pw.chromium.launch({ headless: true, args: launchArgs });
  } catch (err) {
    const sysChrome = detectSystemChrome();
    if (!sysChrome) throw err;
    browser = await pw.chromium.launch({ headless: true, executablePath: sysChrome, args: launchArgs });
  }

  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on("pageerror", (err) => consoleErrors.push(`PAGEERROR: ${err}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`CONSOLE_ERR: ${msg.text()}`);
  });
  await page.addInitScript(initJs);
  await page.goto(fileUrl, { waitUntil: "load", timeout: 30000 });
  await page.waitForTimeout(150);

  return {
    engine: pw.name,
    evaluate: (expr) => page.evaluate(`(${expr})`),
    setViewport: async (width, height) => {
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(80);
    },
    capturePng: () => page.screenshot({ type: "png" }),
    close: () => browser.close(),
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (args.checkEnv) {
    const env = await checkEnvironment();
    process.exit(printEnvReport(env, args.json));
  }

  if (!args.html) {
    console.error("ERROR: Missing HTML path. Pass <composition.html> or run with --check-env.");
    process.exit(1);
  }

  const htmlPath = path.resolve(args.html);
  if (!fs.existsSync(htmlPath)) {
    console.error(`ERROR: HTML file not found: ${htmlPath}`);
    process.exit(1);
  }

  if (!args.out && !args.qaSheet && !args.stillsDir && !args.flickerAudit) {
    console.error("ERROR: Specify at least one of --out, --qa-sheet, --flicker-audit, or --stills-dir");
    process.exit(1);
  }

  const ffmpeg = which("ffmpeg");
  if ((args.out || args.qaSheet || args.flickerAudit) && !ffmpeg) {
    console.error(
      `ERROR: ffmpeg not found in PATH.\nInstall with: ${ffmpegInstallHint()}\n` +
        "Tip: You can still export individual PNG frames without FFmpeg via --stills-dir out/stills"
    );
    process.exit(1);
  }

  const configOverride = args.config ? JSON.parse(fs.readFileSync(path.resolve(args.config), "utf8")) : null;
  const mergedConfig = Object.assign({}, configOverride || {}, { renderPass: args.pass });
  let initJs = `window.__HEADLESS_CAPTURE__ = true;\nwindow.__KINO_PASS__ = ${JSON.stringify(args.pass)};\nwindow.__KINO_CONFIG_OVERRIDE__ = ${JSON.stringify(mergedConfig)};`;

  const fileUrl = `${pathToFileURL(htmlPath).toString()}?capture=1&pass=${encodeURIComponent(args.pass)}`;
  const consoleErrors = [];

  const pw = await tryLoadPlaywright();
  const sysChrome = detectSystemChrome();
  let session;
  if (pw) {
    session = await createPlaywrightSession({ pw, fileUrl, initJs, consoleErrors });
  } else if (sysChrome && typeof globalThis.WebSocket === "function") {
    session = await createCdpSession({ chromePath: sysChrome, fileUrl, initJs, consoleErrors });
  } else {
    console.error(
      "ERROR: No browser automation engine available.\n" +
        "Options:\n" +
        "  1. Use Node 22+ with Google Chrome installed (zero npm installs needed)\n" +
        "  2. Or install Playwright: npm i -D playwright && npx playwright install chromium\n" +
        "  3. Or use Python renderer: python3 scripts/render_video.py --check-env"
    );
    process.exit(1);
  }

  try {
    const meta = await session.evaluate(`(() => {
      const r = window.__KINO_RENDER__ || {};
      const el = document.documentElement;
      return {
        width: Number(r.width || el.dataset.width || 1920),
        height: Number(r.height || el.dataset.height || 1080),
        fps: Number(r.fps || el.dataset.fps || 30),
        duration: Number(r.duration || el.dataset.duration || 10),
        hasSeek: typeof (r.seek || window.__seek) === 'function'
      };
    })()`);

    if (!meta || !meta.hasSeek) {
      console.error("ERROR: HTML page does not expose window.__KINO_RENDER__.seek(t) or window.__seek(t)");
      process.exitCode = 2;
      return;
    }

    const nativeWidth = Math.max(2, Math.floor(Math.round(meta.width) / 2) * 2);
    const nativeHeight = Math.max(2, Math.floor(Math.round(meta.height) / 2) * 2);
    const outWidth = Math.max(2, Math.floor(Math.round(nativeWidth * args.scale) / 2) * 2);
    const outHeight = Math.max(2, Math.floor(Math.round(nativeHeight * args.scale) / 2) * 2);
    const fps = args.fps || Math.round(meta.fps);
    const duration = args.duration || Number(meta.duration);

    // Keep browser viewport at native template size so fixed-px DOM layouts NEVER crop on --scale < 1
    if (nativeWidth !== 1920 || nativeHeight !== 1080) {
      await session.setViewport(nativeWidth, nativeHeight);
    }

    if (args.pass && args.pass !== "beauty") {
      await session.evaluate(`(() => { if (typeof window.__KINO_RENDER__?.setPass === 'function') window.__KINO_RENDER__.setPass(${JSON.stringify(args.pass)}); })()`);
    }

    const scaleNote = outWidth !== nativeWidth || outHeight !== nativeHeight ? ` (scaled output ${outWidth}x${outHeight})` : "";
    const passNote = args.pass && args.pass !== "beauty" ? ` [pass=${args.pass}]` : "";
    console.log(
      `Loaded ${path.basename(htmlPath)} via ${session.engine} -> ${nativeWidth}x${nativeHeight}${scaleNote}${passNote} @ ${fps}fps, duration=${duration.toFixed(2)}s`
    );

    const seekAndCapture = async (t) => {
      await session.evaluate(`(window.__KINO_RENDER__?.seek || window.__seek)(${t.toFixed(6)})`);
      return session.capturePng();
    };

    if (args.qaSheet || args.stillsDir) {
      const times = args.stillTimes
        ? args.stillTimes
            .split(",")
            .map((x) => Number(x.trim()))
            .filter((n) => Number.isFinite(n))
        : [0.0, 0.15, 0.35, 0.55, 0.78, 0.96].map((f) => Number((duration * f).toFixed(3)));

      const tmpDir = args.stillsDir ? path.resolve(args.stillsDir) : fs.mkdtempSync(path.join(os.tmpdir(), "kino_stills_"));
      fs.mkdirSync(tmpDir, { recursive: true });

      for (let idx = 0; idx < times.length; idx++) {
        const ts = times[idx];
        const png = await seekAndCapture(ts);
        const fp = path.join(tmpDir, `frame_${String(idx).padStart(2, "0")}_${ts.toFixed(2)}s.png`);
        fs.writeFileSync(fp, png);
      }

      if (args.qaSheet) {
        const qaOut = path.resolve(args.qaSheet);
        fs.mkdirSync(path.dirname(qaOut), { recursive: true });
        const cols = 3;
        const rows = Math.ceil(times.length / cols);
        const res = spawnSync(
          ffmpeg,
          [
            "-y",
            "-v",
            "error",
            "-pattern_type",
            "glob",
            "-i",
            path.join(tmpDir, "frame_*.png"),
            "-vf",
            `scale=640:-2,tile=${cols}x${rows}:padding=8:color=0x111111`,
            "-frames:v",
            "1",
            qaOut,
          ],
          { stdio: "inherit" }
        );
        if (res.status !== 0) {
          throw new Error(`ffmpeg QA sheet exited with code ${res.status}`);
        }
        console.log(`Saved QA contact sheet: ${args.qaSheet}`);
      }

      if (!args.stillsDir) {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    }

    if (args.flickerAudit) {
      const nFrames = Math.max(8, Math.min(64, args.flickerFrames || 32));
      const auditFps = Math.min(fps, 24);
      const spanSec = nFrames / auditFps;
      const defaultStart = Math.max(0.2, Math.min(duration - spanSec - 0.1, duration * 0.28));
      const startSec = Number.isFinite(args.flickerStart) ? Math.max(0, args.flickerStart) : defaultStart;
      const threshold = args.flickerThreshold || 28;
      const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "kino_flicker_"));
      try {
        for (let i = 0; i < nFrames; i++) {
          const ts = Math.min(duration, startSec + i / auditFps);
          const png = await seekAndCapture(ts);
          fs.writeFileSync(path.join(tmpDir, `f_${String(i).padStart(3, "0")}.png`), png);
        }
        const aW = 640;
        const aH = Math.max(180, Math.round((aW * nativeHeight) / nativeWidth / 2) * 2);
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
        if (dec.status !== 0 || !dec.stdout?.length) throw new Error("ffmpeg raw decode failed during --flicker-audit");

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
        for (let f = 1; f < actualFrames - 1; f++) {
          const dPrevMean = frameMeans[f] - frameMeans[f - 1];
          const dNextMean = frameMeans[f + 1] - frameMeans[f];
          if (Math.abs(dPrevMean) > 20 && Math.abs(dNextMean) > 20 && Math.sign(dPrevMean) === -Math.sign(dNextMean)) {
            singleFrameFlash = true;
          }
          if (Math.abs(dPrevMean) > 16 && Math.abs(dNextMean) < 6) continue;
          const l0 = lumas[f - 1], l1 = lumas[f], l2 = lumas[f + 1];
          for (let p = 0; p < pxCount; p++) {
            const dPrev = l1[p] - l0[p];
            const dNext = l2[p] - l1[p];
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

        const midLum = lumas[Math.floor(actualFrames / 2)];
        const heatRgb = Buffer.alloc(pxCount * 3);
        for (let p = 0; p < pxCount; p++) {
          const base = midLum[p] * 0.28;
          const norm = Math.min(1.0, maxOsc[p] / Math.max(threshold * 1.4, 1));
          let hr = 0, hg = 0, hb = 0;
          if (norm > 0.08) {
            if (norm < 0.35) { const u = (norm - 0.08) / 0.27; hr = 90 * u; hg = 20 * u; hb = 180 * u; }
            else if (norm < 0.7) { const u = (norm - 0.35) / 0.35; hr = 90 + 165 * u; hg = 20 + 95 * u; hb = 180 * (1 - u); }
            else { const u = (norm - 0.7) / 0.3; hr = 255; hg = 115 + 140 * u; hb = 210 * u; }
          }
          const mixA = Math.min(0.92, norm * 1.25);
          heatRgb[p * 3] = Math.min(255, Math.round(base * (1 - mixA) + hr * mixA));
          heatRgb[p * 3 + 1] = Math.min(255, Math.round(base * (1 - mixA) + hg * mixA));
          heatRgb[p * 3 + 2] = Math.min(255, Math.round(base * (1 - mixA) + hb * mixA));
        }

        const outHeat = path.resolve(args.flickerAudit);
        fs.mkdirSync(path.dirname(outHeat), { recursive: true });
        const enc = spawnSync(
          ffmpeg,
          ["-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${aW}x${aH}`, "-i", "-", "-frames:v", "1", outHeat],
          { input: heatRgb }
        );
        if (enc.status !== 0) throw new Error("ffmpeg heatmap PNG encode failed");

        const verdict = singleFrameFlash || hotRatioPct > 1.5 ? "FAIL" : hotRatioPct > 0.35 || p99 > threshold * 0.85 ? "WARN" : "PASS";
        console.log(JSON.stringify({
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
        }, null, 2));
        if (verdict === "FAIL") process.exitCode = 4;
      } finally {
        fs.rmSync(tmpDir, { recursive: true, force: true });
      }
    }

    if (args.out) {
      const outPath = path.resolve(args.out);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      const totalFrames = Math.max(1, Math.round(duration * fps));
      const ext = path.extname(outPath).toLowerCase();

      let ffArgs;
      const scaleFilter = outWidth !== nativeWidth || outHeight !== nativeHeight ? `scale=${outWidth}:${outHeight}:flags=lanczos` : null;
      if (ext === ".webm") {
        ffArgs = [
          "-y", "-v", "error",
          "-f", "image2pipe", "-vcodec", "png", "-r", String(fps), "-i", "-",
          ...(scaleFilter ? ["-vf", scaleFilter] : []),
          "-c:v", "libvpx-vp9", "-crf", String(args.crf + 8), "-b:v", "0",
          "-pix_fmt", "yuv420p", outPath,
        ];
      } else if (ext === ".gif") {
        ffArgs = [
          "-y", "-v", "error",
          "-f", "image2pipe", "-vcodec", "png", "-r", String(fps), "-i", "-",
          "-vf", "fps=15,scale=640:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse",
          outPath,
        ];
      } else {
        ffArgs = [
          "-y", "-v", "error",
          "-f", "image2pipe", "-vcodec", "png", "-r", String(fps), "-i", "-",
          ...(scaleFilter ? ["-vf", scaleFilter] : []),
          "-c:v", "libx264", "-preset", "medium", "-crf", String(args.crf),
          "-pix_fmt", "yuv420p", "-movflags", "+faststart", outPath,
        ];
      }

      const ffProc = spawn(ffmpeg, ffArgs, { stdio: ["pipe", "inherit", "inherit"] });
      const exitPromise = new Promise((resolve, reject) => {
        ffProc.once("error", reject);
        ffProc.once("close", resolve);
      });

      try {
        for (let i = 0; i < totalFrames; i++) {
          const t = Math.min(duration, i / fps);
          const png = await seekAndCapture(t);
          if (!ffProc.stdin.write(png)) {
            await new Promise((r) => ffProc.stdin.once("drain", r));
          }
          if ((i + 1) % Math.max(1, fps * 3) === 0 || i + 1 === totalFrames) {
            console.log(`  rendered ${i + 1}/${totalFrames} frames (${Math.round(((i + 1) / totalFrames) * 100)}%)`);
          }
        }
      } finally {
        ffProc.stdin.end();
      }

      const ret = await exitPromise;
      if (ret !== 0) {
        console.error(`ERROR: ffmpeg exited with code ${ret}`);
        process.exitCode = ret;
        return;
      }
      const mb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
      console.log(`Rendered video: ${args.out} (${mb} MB)`);
    }
  } finally {
    await session.close();
  }

  if (consoleErrors.length) {
    console.error(`WARNINGS (${consoleErrors.length} console/page errors):`);
    for (const e of consoleErrors.slice(0, 10)) console.error(`  ${e}`);
    process.exit(3);
  }
}

main().catch((err) => {
  console.error("ERROR:", err?.message || err);
  process.exit(1);
});
