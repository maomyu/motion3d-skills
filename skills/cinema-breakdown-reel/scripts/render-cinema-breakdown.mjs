#!/usr/bin/env node
/**
 * Cinema Breakdown Reel — Deterministic Ultra HD 60fps MP4 Renderer
 *
 * Drives any live Three.js Dual Cinema scene implementing window.__KINO_RENDER__
 * without modifying a single byte of the source scene:
 *   - Acts 1–3: Frame-exact seek(sceneT) capture with optional C1 timeWarp & 2D Plan micro-push
 *   - Act 4   : Deterministic virtual-clock (dt = 1/fps) generic action interpreter driving real
 *               pointer drags, UI clicks, 2D plan room hovers/clicks, and smooth camera settle
 *   - Ephemeral top-left Swiss frosted nameplate (WCAG AAA across all passes, safe from Plan scale & mobile scrub bar)
 *   - Compliant H.264 VBV encode (L4.2 maxrate 18M/bufsize 24M for Full HD, L5.2 maxrate 45M for 4K60, bt709, +faststart)
 *   - Optional automated 180-deg rear-elevation & 390x844 mobile zero-overflow audit captures
 *
 * Supports Playwright OR zero-dependency Node 22+ Chrome CDP + FFmpeg. MIT License.
 */

import fs from "node:fs";
import http from "node:http";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn, spawnSync } from "node:child_process";

const __FILENAME = fileURLToPath(import.meta.url);
const __DIRNAME = path.dirname(__FILENAME);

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
      // fallback
    }
  }
  return null;
}

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on("error", reject);
    srv.listen(0, "127.0.0.1", () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

function checkPythonDeps() {
  const py = which("python3") || which("python");
  if (!py) return { python: null, numpy: false, pillow: false, pyyaml: false };
  const probe = spawnSync(
    py,
    ["-c", "import json, importlib.util as u; print(json.dumps({k: bool(u.find_spec(k)) for k in ['numpy','PIL','yaml']}))"],
    { encoding: "utf8" }
  );
  if (probe.status !== 0) return { python: py, numpy: false, pillow: false, pyyaml: false };
  try {
    const parsed = JSON.parse((probe.stdout || "{}").trim());
    return {
      python: py,
      numpy: Boolean(parsed.numpy),
      pillow: Boolean(parsed.PIL),
      pyyaml: Boolean(parsed.yaml),
    };
  } catch {
    return { python: py, numpy: false, pillow: false, pyyaml: false };
  }
}

function buildGenericDefaultChoreography() {
  return {
    id: "generic-dual-cinema",
    title: "3D CINEMA BREAKDOWN",
    duration: 18.0,
    fps: 60,
    canvasSelector: null,
    planCanvasSelector: null,
    rearAuditView: "rear-audit",
    rearAuditTime: 15.0,
    takeControlStartSec: 13.8,
    burstAFrame: 618,
    burstBFrame: 840,
    plannedHardCutsSec: [2.5],
    hudFade: {
      startSec: 13.5,
      endSec: 13.82,
      baseTopPx: 28,
      topShiftPx: 70,
      selectors: [],
    },
    timeWarp: [],
    planMicroPush: [],
    chapters: [
      { start: 0.0, end: 2.5, index: "01 · HERO HOOK", sub: "REAL-TIME 3D SCENE" },
      { start: 2.5, end: 7.0, index: "02 · SPATIAL STRUCTURE", sub: "PLAN · WIREFRAME · CLEAN CLAY" },
      { start: 7.0, end: 13.5, index: "03 · OPTICS & LIGHTING", sub: "DEPTH · NORMAL · PBR MATERIALS" },
      { start: 13.5, end: 17.1, index: "04 · REAL-TIME 60FPS · TAKE CONTROL", sub: "LIVE INTERACTIVE WEBGL" },
      { start: 17.1, end: 18.1, index: "60 FPS REAL-TIME WEBGL", sub: "DUAL CINEMA PIPELINE", isEndplate: true },
    ],
    act4Actions: [
      { type: "cursorEnter", start: 13.5, end: 13.8, fromNorm: [0.34, 0.60], toNorm: [0.42, 0.52] },
      { type: "drag", start: 13.8, end: 15.6, fromNorm: [0.42, 0.52], toNorm: [0.58, 0.50], ripple: true, rippleTone: "light" },
      { type: "drag", start: 15.8, end: 17.0, fromNorm: [0.58, 0.50], toNorm: [0.46, 0.52], ripple: false },
      { type: "cursorExit", start: 17.05, end: 17.45, toNorm: [0.64, 0.80] },
    ],
  };
}

function parseArgs(argv) {
  const opts = {
    checkEnv: false,
    sceneDir: null,
    url: null,
    entry: "index.html",
    choreography: null,
    resolution: "1920x1080",
    width: 1920,
    height: 1080,
    fps: null,
    duration: null,
    crf: null,
    preset: "medium",
    audio: null,
    out: null,
    auditDir: null,
    skipAudits: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--check-env") opts.checkEnv = true;
    else if (a === "--scene-dir" || a === "--dir") opts.sceneDir = argv[++i];
    else if (a === "--url") opts.url = argv[++i];
    else if (a === "--entry") opts.entry = argv[++i];
    else if (a === "--choreography") opts.choreography = argv[++i];
    else if (a === "--resolution") opts.resolution = argv[++i];
    else if (a === "--4k") opts.resolution = "3840x2160";
    else if (a === "--fps") opts.fps = Number(argv[++i]);
    else if (a === "--duration") opts.duration = Number(argv[++i]);
    else if (a === "--crf") opts.crf = Number(argv[++i]);
    else if (a === "--preset") opts.preset = argv[++i];
    else if (a === "--audio") opts.audio = argv[++i];
    else if (a === "--out") opts.out = argv[++i];
    else if (a === "--audit-dir") opts.auditDir = argv[++i];
    else if (a === "--skip-audits") opts.skipAudits = true;
    else if (a === "-h" || a === "--help") {
      console.log(
        "Usage: node render-cinema-breakdown.mjs (--scene-dir <dir> | --url <http-url>) --out <file.mp4> [--choreography <json>] [--audio <wav>] [--resolution 1920x1080|3840x2160] [--fps 60] [--duration 18.0] [--crf 17] [--audit-dir <dir>] [--check-env]"
      );
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${a}`);
      process.exit(1);
    }
  }

  const m = String(opts.resolution).match(/^(\d+)x(\d+)$/i);
  if (!m) {
    console.error(`Invalid --resolution "${opts.resolution}". Expected WxH (e.g. 1920x1080 or 3840x2160).`);
    process.exit(1);
  }
  opts.width = Number(m[1]);
  opts.height = Number(m[2]);
  return opts;
}

function startStaticServer(rootDir) {
  const absRoot = path.resolve(rootDir);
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
    ".wasm": "application/wasm",
  };
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const rel = cleanPath === "/" ? "/index.html" : cleanPath;
      const full = path.resolve(absRoot, "." + rel);
      const insideRoot = full === absRoot || full.startsWith(absRoot + path.sep);
      if (!insideRoot || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end("Not Found");
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

function appendQueryParams(rawUrl, pairs) {
  const u = new URL(rawUrl);
  for (const [k, v] of Object.entries(pairs)) {
    u.searchParams.set(k, String(v));
  }
  return u.toString();
}

function buildVirtualClockInitScript() {
  return `(() => {
    const origRaf = window.requestAnimationFrame.bind(window);
    const origCaf = window.cancelAnimationFrame.bind(window);
    const origPerfNow = performance.now.bind(performance);
    let virtualMode = false;
    let virtualNowMs = 0;
    let nextId = 100000;
    const queue = new Map();

    window.__CBR_ORIG_RAF__ = origRaf;
    window.__CBR_CLOCK__ = {
      enable(startMs) {
        virtualMode = true;
        virtualNowMs = Number(startMs) || 0;
        queue.clear();
      },
      disable() {
        virtualMode = false;
        queue.clear();
      },
      isActive() {
        return virtualMode;
      },
      now() {
        return virtualMode ? virtualNowMs : origPerfNow();
      },
      step(dtMs) {
        virtualNowMs += dtMs;
        const callbacks = Array.from(queue.entries());
        queue.clear();
        for (const [, cb] of callbacks) {
          try {
            cb(virtualNowMs);
          } catch (err) {
            console.error("[CBR virtual-clock]", err);
          }
        }
        return { now: virtualNowMs, ran: callbacks.length };
      },
      pending() {
        return queue.size;
      },
    };

    performance.now = function () {
      return virtualMode ? virtualNowMs : origPerfNow();
    };
    window.requestAnimationFrame = function (cb) {
      if (!virtualMode) return origRaf(cb);
      const id = nextId++;
      queue.set(id, cb);
      return id;
    };
    window.cancelAnimationFrame = function (id) {
      if (queue.has(id)) {
        queue.delete(id);
        return;
      }
      return origCaf(id);
    };

    const origSetCap = Element.prototype.setPointerCapture;
    const origRelCap = Element.prototype.releasePointerCapture;
    if (origSetCap) {
      Element.prototype.setPointerCapture = function (id) {
        try { return origSetCap.call(this, id); } catch { return undefined; }
      };
    }
    if (origRelCap) {
      Element.prototype.releasePointerCapture = function (id) {
        try { return origRelCap.call(this, id); } catch { return undefined; }
      };
    }
  })();`;
}

function buildDirectorOverlayScript(choreography, width, height, fps) {
  return `(() => {
    const CHOREO = ${JSON.stringify(choreography)};
    const W = ${Number(width)};
    const H = ${Number(height)};
    const FPS = ${Number(fps)};
    const SCALE = W / 1920;

    const baseTop = (CHOREO.hudFade?.baseTopPx ?? 28) * SCALE;
    const shiftTop = (CHOREO.hudFade?.topShiftPx ?? 70) * SCALE;

    const style = document.createElement("style");
    style.id = "__cbr_style__";
    style.textContent = \`
      #__cbr_caption__ {
        position: fixed;
        left: \${Math.round(32 * SCALE)}px;
        top: \${Math.round(baseTop)}px;
        z-index: 9000;
        pointer-events: none;
        user-select: none;
        transition: none !important;
        background: rgba(18, 16, 14, 0.78);
        backdrop-filter: blur(\${Math.round(10 * SCALE)}px);
        -webkit-backdrop-filter: blur(\${Math.round(10 * SCALE)}px);
        color: #F7F4EE;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: \${Math.max(2, Math.round(3 * SCALE))}px;
        padding: \${Math.round(8 * SCALE)}px \${Math.round(15 * SCALE)}px;
        box-shadow: 0 \${Math.round(6 * SCALE)}px \${Math.round(24 * SCALE)}px rgba(10, 9, 8, 0.24);
        max-width: 58vw;
      }
      #__cbr_caption__ .cbr-index {
        font-family: "SF Mono", "JetBrains Mono", Menlo, ui-monospace, monospace;
        font-size: \${(14 * SCALE).toFixed(2)}px;
        font-weight: 600;
        letter-spacing: 0.14em;
        line-height: 1.3;
        text-transform: uppercase;
        white-space: nowrap;
        color: #F7F4EE;
      }
      #__cbr_caption__ .cbr-sub {
        font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
        font-size: \${(11 * SCALE).toFixed(2)}px;
        font-weight: 400;
        letter-spacing: 0.10em;
        line-height: 1.35;
        margin-top: \${Math.round(3 * SCALE)}px;
        text-transform: uppercase;
        white-space: nowrap;
        color: rgba(247, 244, 238, 0.80);
      }
      #__cbr_cursor__ {
        position: fixed;
        top: 0;
        left: 0;
        width: \${Math.round(28 * SCALE)}px;
        height: \${Math.round(28 * SCALE)}px;
        z-index: 9500;
        pointer-events: none;
        opacity: 0;
        transform: translate3d(-100px, -100px, 0);
        filter: drop-shadow(0 \${Math.round(3 * SCALE)}px \${Math.round(7 * SCALE)}px rgba(12, 10, 8, 0.34));
        will-change: transform, opacity;
      }
      #__cbr_ripple__ {
        position: fixed;
        top: 0;
        left: 0;
        width: \${Math.round(44 * SCALE)}px;
        height: \${Math.round(44 * SCALE)}px;
        border-radius: 50%;
        border: \${Math.max(1.6, 1.9 * SCALE).toFixed(2)}px solid rgba(247, 244, 238, 0.94);
        box-shadow: 0 0 \${Math.round(8 * SCALE)}px rgba(15, 13, 11, 0.28);
        z-index: 9400;
        pointer-events: none;
        opacity: 0;
        transform: translate3d(-100px, -100px, 0) translate(-50%, -50%) scale(0.2);
      }
      #__cbr_ripple__.tone-dark {
        border-color: rgba(26, 24, 21, 0.86);
        box-shadow: 0 0 \${Math.round(6 * SCALE)}px rgba(247, 244, 238, 0.55);
      }
      body.cbr-capturing * {
        scroll-behavior: auto !important;
      }
    \`;
    document.head.appendChild(style);
    document.body.classList.add("cbr-capturing");

    // Disable CSS transitions on configured HUD selectors for frame-exact determinism
    const hudSpecs = Array.isArray(CHOREO.hudFade?.selectors) ? CHOREO.hudFade.selectors : [];
    if (hudSpecs.length > 0) {
      const hudCss = hudSpecs.map((s) => \`body.cbr-capturing \${s.selector} { transition: none !important; }\`).join("\\n");
      const hs = document.createElement("style");
      hs.textContent = hudCss;
      document.head.appendChild(hs);
    }

    const capEl = document.createElement("div");
    capEl.id = "__cbr_caption__";
    capEl.innerHTML = '<div class="cbr-index"></div><div class="cbr-sub"></div>';
    document.body.appendChild(capEl);
    const capIndexEl = capEl.querySelector(".cbr-index");
    const capSubEl = capEl.querySelector(".cbr-sub");

    const cursorEl = document.createElement("div");
    cursorEl.id = "__cbr_cursor__";
    cursorEl.innerHTML = \`
      <svg viewBox="0 0 28 28" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 3.2L4.5 22.8L9.8 17.6L14.1 25.0L16.9 23.4L12.7 16.0L20.6 15.8L4.5 3.2Z"
              fill="#171513" stroke="#FAF8F3" stroke-width="1.55" stroke-linejoin="round"/>
      </svg>
    \`;
    document.body.appendChild(cursorEl);

    const rippleEl = document.createElement("div");
    rippleEl.id = "__cbr_ripple__";
    document.body.appendChild(rippleEl);

    function clamp01(x) { return Math.max(0, Math.min(1, x)); }
    function smoothstep(a, b, x) {
      const u = clamp01((x - a) / Math.max(1e-6, b - a));
      return u * u * (3 - 2 * u);
    }
    function easeOutCubic(x) {
      const u = clamp01(x);
      return 1 - Math.pow(1 - u, 3);
    }
    function lerp(a, b, u) { return a + (b - a) * u; }

    function resolveMainCanvas() {
      const sel = CHOREO.canvasSelector;
      const el = sel ? document.querySelector(sel) : (document.getElementById("scene-canvas") || document.querySelector("canvas"));
      if (!el) {
        throw new Error(\`Cinema Breakdown Renderer: target WebGL canvas not found (selector=\${sel || "auto"})\`);
      }
      return el;
    }

    function resolveTarget(selector) {
      if (!selector) return resolveMainCanvas();
      return document.querySelector(selector) || resolveMainCanvas();
    }

    function mapVideoToSceneTime(t) {
      const warps = Array.isArray(CHOREO.timeWarp) ? CHOREO.timeWarp : [];
      for (const w of warps) {
        if (t >= w.videoStart && t <= w.videoEnd) {
          const u = smoothstep(w.videoStart, w.videoEnd, t);
          return lerp(w.sceneStart, w.sceneEnd, u);
        }
      }
      if (warps.length > 0 && t > warps[warps.length - 1].videoEnd) {
        return warps[warps.length - 1].sceneEnd;
      }
      return t;
    }

    function applyPlanMicroPush(t, forceReset = false) {
      const sel = CHOREO.planCanvasSelector;
      if (!sel) return;
      const planEl = document.querySelector(sel);
      if (!planEl) return;
      if (forceReset) {
        planEl.style.transform = "";
        return;
      }
      const pushes = Array.isArray(CHOREO.planMicroPush) ? CHOREO.planMicroPush : [];
      for (const p of pushes) {
        if (t >= p.start && t <= p.end) {
          const u = clamp01((t - p.start) / Math.max(1e-6, p.end - p.start));
          const sc = lerp(p.scaleFrom ?? 1.0, p.scaleTo ?? 1.03, u);
          planEl.style.transformOrigin = "50% 50%";
          planEl.style.transform = \`scale(\${sc.toFixed(5)})\`;
          return;
        }
      }
      planEl.style.transform = "";
    }

    function setCaptionAt(t, hudAlpha) {
      const chapters = CHOREO.chapters || [];
      let active = chapters[0] || null;
      for (const ch of chapters) {
        if (t >= ch.start && t < ch.end) {
          active = ch;
          break;
        }
      }
      if (!active) {
        capEl.style.opacity = "0";
        return;
      }
      capIndexEl.textContent = active.index || "";
      capSubEl.textContent = active.sub || "";
      capEl.style.top = \`\${lerp(baseTop, shiftTop, hudAlpha).toFixed(2)}px\`;

      const fadeIn = active.start <= 0.001 ? 1.0 : smoothstep(active.start, active.start + 0.14, t);
      const fadeOut = active.isEndplate ? 1.0 : (1.0 - smoothstep(active.end - 0.10, active.end, t));
      capEl.style.opacity = (fadeIn * fadeOut).toFixed(4);
    }

    function setHudAlpha(alpha) {
      const a = clamp01(alpha);
      for (const spec of hudSpecs) {
        const el = document.querySelector(spec.selector);
        if (!el) continue;
        if (spec.respectHiddenClass && el.classList.contains(spec.respectHiddenClass)) {
          el.style.opacity = "0";
          continue;
        }
        if (spec.respectVisibleClass && !el.classList.contains(spec.respectVisibleClass)) {
          el.style.opacity = "0";
          continue;
        }
        el.style.opacity = a.toFixed(4);
        if (typeof spec.slideY === "number" && spec.slideY !== 0) {
          const dy = (1 - a) * spec.slideY * SCALE;
          el.style.transform = \`translate3d(0, \${dy.toFixed(2)}px, 0)\`;
        }
      }
    }

    function getElCenter(selector, fallbackNorm) {
      const el = selector ? document.querySelector(selector) : null;
      if (el) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5, el };
        }
      }
      const fn = fallbackNorm || [0.5, 0.5];
      return { x: fn[0] * W, y: fn[1] * H, el: null };
    }

    function firePointer(target, type, x, y, buttons) {
      if (!target) return;
      target.dispatchEvent(new PointerEvent(type, {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        pointerType: "mouse",
        isPrimary: true,
        clientX: x,
        clientY: y,
        button: 0,
        buttons,
      }));
    }

    function fireClickAt(target, x, y) {
      if (!target) return;
      target.dispatchEvent(new MouseEvent("click", {
        bubbles: true,
        cancelable: true,
        clientX: x,
        clientY: y,
        button: 0,
      }));
    }

    const actions = Array.isArray(CHOREO.act4Actions) ? CHOREO.act4Actions : [];
    const actionState = actions.map(() => ({
      started: false,
      ended: false,
      clicked: false,
      originX: null,
      originY: null,
      cachedTarget: null,
    }));

    const state = {
      hudRevealed: false,
      clockEnabled: false,
      cursorX: -100,
      cursorY: -100,
      cursorOpacity: 0,
      cursorPressed: false,
      ripples: [],
    };

    function pushRipple(x, y, t, tone = "light") {
      state.ripples.push({ x, y, t0: t, tone });
    }

    function renderCursorAndRipple(t) {
      const sc = state.cursorPressed ? 0.90 : 1.0;
      cursorEl.style.opacity = clamp01(state.cursorOpacity).toFixed(4);
      cursorEl.style.transform = \`translate3d(\${(state.cursorX - 4 * SCALE).toFixed(2)}px, \${(state.cursorY - 3 * SCALE).toFixed(2)}px, 0) scale(\${sc.toFixed(3)})\`;

      let activeR = null;
      for (let i = state.ripples.length - 1; i >= 0; i--) {
        const rp = state.ripples[i];
        const age = t - rp.t0;
        if (age >= 0 && age <= 0.36) {
          activeR = { ...rp, u: age / 0.36 };
          break;
        }
      }
      if (activeR) {
        const s = lerp(0.24, 1.32, easeOutCubic(activeR.u));
        const op = (1 - activeR.u) * (1 - activeR.u) * 0.92;
        rippleEl.classList.toggle("tone-dark", activeR.tone === "dark");
        rippleEl.style.opacity = op.toFixed(4);
        rippleEl.style.transform = \`translate3d(\${activeR.x.toFixed(2)}px, \${activeR.y.toFixed(2)}px, 0) translate(-50%, -50%) scale(\${s.toFixed(3)})\`;
      } else {
        rippleEl.style.opacity = "0";
      }
    }

    const hudFadeStart = CHOREO.hudFade?.startSec ?? 13.4;
    const hudFadeEnd = CHOREO.hudFade?.endSec ?? 13.72;
    const tcStart = CHOREO.takeControlStartSec ?? 13.7;

    window.__CBR_DIRECTOR__ = {
      async renderFrame(frameIdx) {
        const t = frameIdx / FPS;

        // Smoothly reveal real page HUD when entering Take Control window
        if (t >= hudFadeStart && !state.hudRevealed) {
          state.hudRevealed = true;
          if (typeof window.__KINO_RENDER__?.setHudVisible === "function") {
            window.__KINO_RENDER__.setHudVisible(true);
          }
          // Pre-cache DOM button positions once visible
          actions.forEach((act, idx) => {
            if (act.type === "click" && act.selector) {
              actionState[idx].cachedTarget = getElCenter(act.selector, act.fallbackNorm);
            }
          });
        }

        const hudAlpha = state.hudRevealed ? smoothstep(hudFadeStart, hudFadeEnd, t) : 0.0;
        setCaptionAt(t, hudAlpha);
        if (state.hudRevealed) setHudAlpha(hudAlpha);

        // Acts 1–3 (+ HUD fade-in glide up to tcStart): pure deterministic seek(sceneT)
        if (t < tcStart - 0.0005) {
          const sceneT = mapVideoToSceneTime(t);
          window.__KINO_RENDER__.seek(sceneT);
          applyPlanMicroPush(t, false);

          // Handle cursorEnter actions occurring during HUD fade-in before virtual clock starts
          state.cursorPressed = false;
          for (let i = 0; i < actions.length; i++) {
            const act = actions[i];
            if (act.type === "cursorEnter" && t >= act.start && t <= act.end) {
              const u = smoothstep(act.start, act.end, t);
              state.cursorX = lerp(act.fromNorm[0] * W, act.toNorm[0] * W, u);
              state.cursorY = lerp(act.fromNorm[1] * H, act.toNorm[1] * H, u);
              state.cursorOpacity = smoothstep(act.start, act.start + 0.14, t);
            }
          }
          renderCursorAndRipple(t);
          return { mode: "seek", t, sceneT };
        }

        // Act 4: Deterministic Virtual Clock (dt = 1/FPS) executing generic choreography actions
        if (!state.clockEnabled) {
          state.clockEnabled = true;
          const handoffSceneT = mapVideoToSceneTime(tcStart);
          window.__KINO_RENDER__.seek(handoffSceneT);
          window.__CBR_CLOCK__.enable(tcStart * 1000.0);
        }

        state.cursorPressed = false;
        let resetPlanBeforeClick = false;

        for (let i = 0; i < actions.length; i++) {
          const act = actions[i];
          const st = actionState[i];

          if (act.type === "drag") {
            const target = resolveTarget(act.targetSelector);
            const p0 = { x: act.fromNorm[0] * W, y: act.fromNorm[1] * H };
            const p1 = { x: act.toNorm[0] * W, y: act.toNorm[1] * H };
            if (typeof act.moveStart === "number" && t >= act.moveStart && t < act.start) {
              if (st.originX === null) {
                st.originX = state.cursorX > 0 ? state.cursorX : p0.x;
                st.originY = state.cursorY > 0 ? state.cursorY : p0.y;
              }
              const u = smoothstep(act.moveStart, act.start, t);
              if (!act.hideCursor) {
                state.cursorX = lerp(st.originX, p0.x, u);
                state.cursorY = lerp(st.originY, p0.y, u);
                state.cursorOpacity = 1.0;
              }
            } else if (t >= act.start && t <= act.end) {
              const u = smoothstep(act.start, act.end, t);
              const px = lerp(p0.x, p1.x, u);
              const py = lerp(p0.y, p1.y, u);
              if (!act.hideCursor) {
                state.cursorX = px;
                state.cursorY = py;
                state.cursorOpacity = 1.0;
                state.cursorPressed = true;
              }
              if (!st.started) {
                st.started = true;
                firePointer(target, "pointerdown", px, py, 1);
                if (act.ripple) pushRipple(px, py, t, act.rippleTone || "light");
              } else {
                firePointer(target, "pointermove", px, py, 1);
              }
            } else if (t > act.end && st.started && !st.ended) {
              st.ended = true;
              firePointer(target, "pointerup", p1.x, p1.y, 0);
            }
          } else if (act.type === "click") {
            const tgt = st.cachedTarget || getElCenter(act.selector, act.fallbackNorm);
            if (typeof act.moveStart === "number" && t >= act.moveStart && t < act.clickAt) {
              if (st.originX === null) {
                st.originX = state.cursorX > 0 ? state.cursorX : tgt.x;
                st.originY = state.cursorY > 0 ? state.cursorY : tgt.y;
              }
              const u = smoothstep(act.moveStart, act.clickAt, t);
              state.cursorX = lerp(st.originX, tgt.x, u);
              state.cursorY = lerp(st.originY, tgt.y, u);
              state.cursorOpacity = 1.0;
            }
            if (t >= act.clickAt && !st.clicked) {
              st.clicked = true;
              state.cursorX = tgt.x;
              state.cursorY = tgt.y;
              state.cursorOpacity = 1.0;
              const btn = act.selector ? document.querySelector(act.selector) : null;
              if (btn) btn.click();
              if (typeof act.setTimeOfDay === "number" && typeof window.__KINO_RENDER__?.setTimeOfDay === "function") {
                window.__KINO_RENDER__.setTimeOfDay(act.setTimeOfDay);
              }
              pushRipple(tgt.x, tgt.y, t, act.rippleTone || "dark");
            }
            if (t >= act.clickAt && t < act.clickAt + 0.08) {
              state.cursorPressed = true;
            }
          } else if (act.type === "hover") {
            if (t >= act.start && t < act.end && Array.isArray(act.waypointsNorm) && act.waypointsNorm.length >= 2) {
              const target = resolveTarget(act.targetSelector);
              const pts = act.waypointsNorm;
              const segs = pts.length - 1;
              const uTotal = clamp01((t - act.start) / Math.max(1e-6, act.end - act.start));
              const scaled = uTotal * segs;
              const idx = Math.min(segs - 1, Math.floor(scaled));
              const uSeg = smoothstep(0, 1, scaled - idx);
              const px = lerp(pts[idx][0] * W, pts[idx + 1][0] * W, uSeg);
              const py = lerp(pts[idx][1] * H, pts[idx + 1][1] * H, uSeg);
              state.cursorX = px;
              state.cursorY = py;
              state.cursorOpacity = 1.0;
              firePointer(target, "pointermove", px, py, 0);
            }
          } else if (act.type === "clickPoint") {
            if (t >= act.clickAt && !st.clicked) {
              st.clicked = true;
              resetPlanBeforeClick = true;
              applyPlanMicroPush(t, true);
              const target = resolveTarget(act.targetSelector);
              const px = act.pointNorm[0] * W;
              const py = act.pointNorm[1] * H;
              state.cursorX = px;
              state.cursorY = py;
              state.cursorOpacity = 1.0;
              const prevView = window.__KINO_RENDER__?.getStats?.()?.view;
              fireClickAt(target, px, py);
              const nextView = window.__KINO_RENDER__?.getStats?.()?.view;
              if (act.fallbackSelector && prevView && nextView === prevView) {
                const fb = document.querySelector(act.fallbackSelector);
                if (fb) fb.click();
              }
              if (typeof act.setTimeOfDay === "number" && typeof window.__KINO_RENDER__?.setTimeOfDay === "function") {
                window.__KINO_RENDER__.setTimeOfDay(act.setTimeOfDay);
              }
              pushRipple(px, py, t, act.rippleTone || "dark");
            }
            if (t >= act.clickAt && t < act.clickAt + 0.08) {
              state.cursorPressed = true;
            }
          } else if (act.type === "cursorExit") {
            if (t >= act.start) {
              if (st.originX === null) {
                st.originX = state.cursorX;
                st.originY = state.cursorY;
              }
              const u = smoothstep(act.start, act.end, t);
              state.cursorX = lerp(st.originX, act.toNorm[0] * W, u);
              state.cursorY = lerp(st.originY, act.toNorm[1] * H, u);
              state.cursorOpacity = 1.0 - u;
            }
          }
        }

        if (!resetPlanBeforeClick) applyPlanMicroPush(t, false);

        const stepRes = window.__CBR_CLOCK__.step(1000.0 / FPS);
        renderCursorAndRipple(t);
        if (state.hudRevealed) setHudAlpha(hudAlpha);
        return { mode: "virtual-clock", t, stepRes };
      },
    };
  })();`;
}

class CDPDriver {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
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
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const fn of this.listeners.get(msg.method)) fn(msg.params);
        }
      });
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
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

async function launchBrowserSession({ url, width, height, deviceScaleFactor = 1, mobile = false, initJs = "" }) {
  const pw = await tryLoadPlaywright();
  if (pw?.chromium) {
    const browser = await pw.chromium.launch({
      headless: true,
      args: ["--use-gl=angle", "--enable-webgl", "--enable-unsafe-webgpu", "--ignore-gpu-blocklist"],
    });
    const context = await browser.newContext({
      viewport: { width, height },
      deviceScaleFactor,
      isMobile: mobile,
      hasTouch: mobile,
    });
    if (initJs) await context.addInitScript(initJs);
    const page = await context.newPage();
    const consoleErrors = [];
    page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });
    page.on("pageerror", (e) => consoleErrors.push(String(e)));
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForFunction(() => Boolean(window.__KINO_RENDER__ && typeof window.__KINO_RENDER__.seek === "function"), { timeout: 20000 });
    await page.evaluate(() =>
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(
        () => new Promise((r) => (window.__CBR_ORIG_RAF__ || requestAnimationFrame)(() => (window.__CBR_ORIG_RAF__ || requestAnimationFrame)(r)))
      )
    );
    return {
      engine: pw.name,
      consoleErrors,
      async evaluate(js) { return await page.evaluate(js); },
      async screenshotPng() { return await page.screenshot({ type: "png" }); },
      async close() { await browser.close(); },
    };
  }

  const chrome = detectChrome();
  if (!chrome || typeof globalThis.WebSocket !== "function") {
    throw new Error("Neither Playwright nor Node 22+ WebSocket + Chrome/Chromium/Edge is available.");
  }
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "m3d-cbr-"));
  const port = await getFreePort();
  const proc = spawn(
    chrome,
    [
      "--headless=new",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-timer-throttling",
      "--disable-renderer-backgrounding",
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
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const pageTarget = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (pageTarget) { targetWs = pageTarget.webSocketDebuggerUrl; break; }
    } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  if (!targetWs) {
    proc.kill("SIGKILL");
    throw new Error("Timed out connecting to headless Chrome CDP.");
  }

  const cdp = new CDPDriver(targetWs);
  await cdp.connect();
  const consoleErrors = [];
  cdp.on("Runtime.exceptionThrown", (p) => {
    const desc = p?.exceptionDetails?.exception?.description || p?.exceptionDetails?.text || "Runtime exception";
    consoleErrors.push(desc);
  });
  cdp.on("Runtime.consoleAPICalled", (p) => {
    if (p?.type === "error") {
      const txt = (p.args || []).map((a) => a.value ?? a.description ?? "").join(" ");
      consoleErrors.push(txt || "Console error");
    }
  });

  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor,
    mobile,
  });
  if (initJs) {
    await cdp.send("Page.addScriptToEvaluateOnNewDocument", { source: initJs });
  }
  await cdp.send("Page.navigate", { url });

  let ready = false;
  for (let i = 0; i < 120; i++) {
    const res = await cdp.send("Runtime.evaluate", {
      expression: "Boolean(window.__KINO_RENDER__ && typeof window.__KINO_RENDER__.seek === 'function')",
      returnByValue: true,
    });
    if (res?.result?.value === true) { ready = true; break; }
    await new Promise((r) => setTimeout(r, 100));
  }
  if (!ready) {
    cdp.close();
    proc.kill("SIGKILL");
    throw new Error("Timed out waiting for window.__KINO_RENDER__.seek(t).");
  }

  await cdp.send("Runtime.evaluate", {
    expression: `(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => new Promise(r => (window.__CBR_ORIG_RAF__ || requestAnimationFrame)(() => (window.__CBR_ORIG_RAF__ || requestAnimationFrame)(r))))`,
    awaitPromise: true,
  });

  return {
    engine: "zero-dep-cdp",
    consoleErrors,
    async evaluate(js) {
      const res = await cdp.send("Runtime.evaluate", {
        expression: js,
        awaitPromise: true,
        returnByValue: true,
      });
      if (res?.exceptionDetails) {
        throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text || "Eval error");
      }
      return res?.result?.value;
    },
    async screenshotPng() {
      const shot = await cdp.send("Page.captureScreenshot", {
        format: "png",
        fromSurface: true,
        optimizeForSpeed: true,
      });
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

async function captureRear180Audit(baseUrl, outPath, choreo) {
  const viewName = choreo.rearAuditView || "rear-audit";
  const hour = choreo.rearAuditTime ?? 15.2;
  const url = appendQueryParams(baseUrl, { capture: 1, hud: 0, view: viewName, time: hour });
  const session = await launchBrowserSession({ url, width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
  try {
    const stats = await session.evaluate(`(() => {
      window.__KINO_RENDER__.setHudVisible?.(false);
      window.__KINO_RENDER__.setView?.(${JSON.stringify(viewName)});
      window.__KINO_RENDER__.setTimeOfDay?.(${Number(hour)});
      return new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(window.__KINO_RENDER__.getStats?.() || {}))));
    })()`);
    const png = await session.screenshotPng();
    fs.writeFileSync(outPath, png);
    return {
      path: outPath,
      view: viewName,
      hour,
      consoleErrors: session.consoleErrors,
      stats,
    };
  } finally {
    await session.close();
  }
}

async function captureMobile390Audit(baseUrl, outPath) {
  const url = appendQueryParams(baseUrl, { capture: 1 });
  const session = await launchBrowserSession({ url, width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  try {
    const audit = await session.evaluate(`(() => {
      return new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          const vw = window.innerWidth;
          const sw = document.documentElement.scrollWidth;
          const overflowEls = [];
          const all = document.querySelectorAll("body *");
          for (const el of all) {
            const st = getComputedStyle(el);
            if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) < 0.02) continue;
            const r = el.getBoundingClientRect();
            if (r.width <= 0 || r.height <= 0) continue;
            if (r.right > vw + 1.0 || r.left < -1.0) {
              overflowEls.push({
                tag: el.tagName,
                id: el.id || "",
                cls: String(el.className || "").slice(0, 60),
                left: Number(r.left.toFixed(1)),
                right: Number(r.right.toFixed(1)),
              });
            }
          }
          resolve({
            innerWidth: vw,
            innerHeight: window.innerHeight,
            scrollWidth: sw,
            overflowCount: overflowEls.length,
            overflowSample: overflowEls.slice(0, 8),
            stats: window.__KINO_RENDER__.getStats?.() || {},
          });
        }));
      });
    })()`);
    const png = await session.screenshotPng();
    fs.writeFileSync(outPath, png);
    return {
      path: outPath,
      ...audit,
      consoleErrors: session.consoleErrors,
    };
  } finally {
    await session.close();
  }
}

async function run() {
  const opts = parseArgs(process.argv.slice(2));
  const pw = await tryLoadPlaywright();
  const chrome = detectChrome();
  const ffmpeg = which("ffmpeg");
  const ffprobe = which("ffprobe");
  const pyDeps = checkPythonDeps();

  if (opts.checkEnv) {
    const engine = pw ? pw.name : chrome && typeof globalThis.WebSocket === "function" ? "zero-dep-cdp" : null;
    const ready = Boolean(engine && ffmpeg && ffprobe && pyDeps.python && pyDeps.numpy && pyDeps.pillow);
    const status = {
      node: process.version,
      scriptDir: __DIRNAME,
      engine: engine || "MISSING",
      chrome: chrome || "not detected",
      ffmpeg: ffmpeg || "MISSING",
      ffprobe: ffprobe || "MISSING",
      python: pyDeps.python || "MISSING",
      python_numpy: pyDeps.numpy,
      python_pillow: pyDeps.pillow,
      python_pyyaml: pyDeps.pyyaml,
      readyForUltraHd60fps: ready,
    };
    console.log(JSON.stringify(status, null, 2));
    process.exit(ready ? 0 : 1);
  }

  if ((!opts.sceneDir && !opts.url) || !opts.out) {
    console.error("Error: supply (--scene-dir <dir> | --url <http-url>) and --out <file.mp4> (or run --check-env).");
    process.exit(1);
  }
  if (!ffmpeg) {
    console.error("Error: ffmpeg not found on PATH.");
    process.exit(1);
  }

  let choreo = buildGenericDefaultChoreography();
  if (opts.choreography) {
    const choreoPath = path.resolve(opts.choreography);
    if (!fs.existsSync(choreoPath)) {
      console.error(`Error: choreography file not found: ${choreoPath}`);
      process.exit(1);
    }
    choreo = JSON.parse(fs.readFileSync(choreoPath, "utf8"));
  }

  if (opts.audio) {
    const absAudio = path.resolve(opts.audio);
    if (!fs.existsSync(absAudio)) {
      console.error(`Error: specified --audio file does not exist: ${absAudio}`);
      process.exit(1);
    }
  }

  const duration = opts.duration ?? choreo.duration ?? 18.0;
  const fps = opts.fps ?? choreo.fps ?? 60;
  const crf = opts.crf ?? 17;
  const totalFrames = Math.round(duration * fps);

  let server = null;
  let baseUrl = opts.url;
  if (!baseUrl) {
    const started = await startStaticServer(opts.sceneDir);
    server = started.server;
    baseUrl = `http://127.0.0.1:${started.port}/${encodeURIComponent(opts.entry)}`;
  }

  const captureUrl = appendQueryParams(baseUrl, { capture: 1, hud: 0 });
  const outPath = path.resolve(opts.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const hasAudio = Boolean(opts.audio);

  // Dynamic H.264 Level & strict VBV bitrate ceilings (X <= 25 Mbps & hardware decoder safe!)
  const isAboveFullHd = opts.width > 1920 || opts.height > 1080;
  const h264Level = isAboveFullHd ? "5.2" : "4.2";
  const maxrate = isAboveFullHd ? "42M" : "15M";
  const bufsize = isAboveFullHd ? "48M" : "12M";
  const gop = Math.max(30, Math.round(fps * 2));
  const keyintMin = Math.max(15, Math.round(fps));

  const tStart = Date.now();
  console.log(
    `[cinema-breakdown-reel] Rendering ${totalFrames} frames (${opts.width}x${opts.height} @ ${fps}fps, H.264 High@L${h264Level}, CRF ${crf}, VBV maxrate=${maxrate}/bufsize=${bufsize}, GOP=${gop}) -> ${outPath}`
  );

  const session = await launchBrowserSession({
    url: captureUrl,
    width: opts.width,
    height: opts.height,
    deviceScaleFactor: 1,
    mobile: false,
    initJs: buildVirtualClockInitScript(),
  });

  try {
    await session.evaluate(buildDirectorOverlayScript(choreo, opts.width, opts.height, fps));

    const ffArgs = [
      "-y",
      "-hide_banner",
      "-loglevel", "error",
      "-f", "image2pipe",
      "-vcodec", "png",
      "-framerate", String(fps),
      "-i", "-",
    ];
    if (hasAudio) {
      ffArgs.push("-i", path.resolve(opts.audio));
    }
    ffArgs.push(
      "-map", "0:v:0",
      ...(hasAudio ? ["-map", "1:a:0"] : []),
      "-r", String(fps),
      "-fps_mode", "cfr",
      "-c:v", "libx264",
      "-preset", opts.preset,
      "-crf", String(crf),
      "-maxrate", maxrate,
      "-bufsize", bufsize,
      "-g", String(gop),
      "-keyint_min", String(keyintMin),
      "-sc_threshold", "0",
      "-bf", "2",
      "-profile:v", "high",
      "-level:v", h264Level,
      "-pix_fmt", "yuv420p",
      "-vf", "scale=out_color_matrix=bt709:out_range=tv,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv",
      "-x264-params", "colorprim=bt709:transfer=bt709:colormatrix=bt709",
      "-colorspace", "bt709",
      "-color_primaries", "bt709",
      "-color_trc", "bt709",
      "-color_range", "tv",
      ...(hasAudio ? ["-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-ac", "2", "-shortest"] : []),
      "-movflags", "+faststart",
      outPath
    );

    const ff = spawn(ffmpeg, ffArgs, { stdio: ["pipe", "inherit", "inherit"] });
    let ffErr = null;
    ff.on("error", (e) => { ffErr = e; });

    for (let f = 0; f < totalFrames; f++) {
      await session.evaluate(`window.__CBR_DIRECTOR__.renderFrame(${f}).then(() => new Promise(r => window.__CBR_ORIG_RAF__(() => window.__CBR_ORIG_RAF__(r))))`);
      const png = await session.screenshotPng();
      if (!ff.stdin.write(png)) {
        await new Promise((r) => ff.stdin.once("drain", r));
      }
      if (f % fps === 0 || f === totalFrames - 1) {
        const pct = (((f + 1) / totalFrames) * 100).toFixed(1);
        const sec = (f / fps).toFixed(2);
        const elapsed = ((Date.now() - tStart) / 1000).toFixed(1);
        process.stdout.write(`\r[cinema-breakdown-reel] Frame ${f + 1}/${totalFrames} (t=${sec}s · ${pct}% · ${elapsed}s elapsed)`);
      }
    }
    process.stdout.write("\n");
    ff.stdin.end();
    const exitCode = await new Promise((resolve) => ff.on("close", resolve));
    if (ffErr) throw ffErr;
    if (exitCode !== 0) throw new Error(`FFmpeg exited with code ${exitCode}`);

    const renderConsoleErrors = [...session.consoleErrors];
    await session.close();

    if (opts.auditDir && !opts.skipAudits) {
      const auditDir = path.resolve(opts.auditDir);
      fs.mkdirSync(auditDir, { recursive: true });
      console.log("[cinema-breakdown-reel] Capturing 180-deg rear elevation audit & 390x844 mobile zero-overflow audit...");
      const rearRes = await captureRear180Audit(baseUrl, path.join(auditDir, "rear_180_audit.png"), choreo);
      const mobileRes = await captureMobile390Audit(baseUrl, path.join(auditDir, "mobile_390_audit.png"));
      const auditSummary = {
        engine: session.engine,
        videoOut: outPath,
        width: opts.width,
        height: opts.height,
        fps,
        totalFrames,
        h264Level,
        maxrate,
        bufsize,
        gop,
        renderConsoleErrors,
        elapsedSec: Number(((Date.now() - tStart) / 1000).toFixed(2)),
        rear180: rearRes,
        mobile390: mobileRes,
      };
      fs.writeFileSync(path.join(auditDir, "audit_meta.json"), JSON.stringify(auditSummary, null, 2));
    }

    const totalSec = ((Date.now() - tStart) / 1000).toFixed(1);
    console.log(`[cinema-breakdown-reel] Done in ${totalSec}s -> ${outPath}`);
    if (renderConsoleErrors.length > 0) {
      console.warn("[cinema-breakdown-reel] Render console errors:", renderConsoleErrors);
    }
  } finally {
    try { await session.close(); } catch {}
    if (server) server.close();
  }
}

run().catch((err) => {
  console.error("[cinema-breakdown-reel] ERROR:", err?.message || err);
  process.exit(1);
});
