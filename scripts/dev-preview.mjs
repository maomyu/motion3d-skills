#!/usr/bin/env node
/**
 * Motion3D Interactive First-Run Welcome Studio & Offline Starter Gallery
 * Zero external npm dependencies — requires Node 18+, zero `npm install`.
 *
 * Usage:
 *   npm run dev                    (auto-opens browser on http://127.0.0.1:3000)
 *   node scripts/dev-preview.mjs --no-open
 *   node scripts/dev-preview.mjs --check
 */

import assert from "node:assert/strict";
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const ROUTES = {
  "/mori-desk-foldable": path.join(ROOT, "skills/mori-desk-foldable-promo"),
  "/dither-tide": path.join(ROOT, "skills/dither-tide-shader/references/demo"),
  "/code-diff-launch": path.join(ROOT, "skills/code-diff-devtool-launch/references/starter-template.html"),
  "/vertical-velocity": path.join(ROOT, "skills/vertical-velocity-sting/references/starter-template.html"),
  "/image-to-3d-hero": path.join(ROOT, "skills/image-to-3d-hero/references/depth-parallax-hero-template.html"),
  "/dual-cinema": path.join(ROOT, "skills/threejs-dual-cinema/references/dual-cinema-starter.html"),
  "/ai-glb-hero": path.join(ROOT, "skills/ai-glb-to-webgpu/references/webgpu-glb-hero.html"),
  "/neural-cloth": path.join(ROOT, "skills/neural-cloth-physics/references"),
};

const DESIGN_SKILLS_REQUIRED = [
  "extract-design-md",
  "threejs-60fps-craft",
  "web-taste-100-audit",
  "image-to-3d-hero",
  "threejs-dual-cinema",
  "webgpu-tsl-blocks",
  "ai-glb-to-webgpu",
  "neural-cloth-physics",
];

const RUNNABLE_STARTERS_REQUIRED = [
  "skills/mori-desk-foldable-promo/index.html",
  "skills/threejs-dual-cinema/references/dual-cinema-starter.html",
  "skills/threejs-dual-cinema/references/render-4k-mp4.mjs",
  "skills/webgpu-tsl-blocks/references/tsl-starter-scene.mjs",
  "skills/ai-glb-to-webgpu/references/optimize-ai-glb.sh",
  "skills/ai-glb-to-webgpu/references/webgpu-glb-hero.html",
  "skills/neural-cloth-physics/references/cloth-dual-solver.js",
  "skills/neural-cloth-physics/references/cloth-preview.html",
  "skills/neural-cloth-physics/references/THIRD_PARTY_NOTICE.txt",
  "skills/image-to-3d-hero/references/depth-parallax-hero-template.html",
  "skills/code-diff-devtool-launch/references/starter-template.html",
  "skills/vertical-velocity-sting/references/starter-template.html",
];

const SHOWCASE_DIR = path.join(ROOT, "assets/showcase");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".glsl": "text/plain; charset=utf-8",
  ".vert": "text/plain; charset=utf-8",
  ".frag": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};

if (process.argv.includes("--check")) {
  const index = JSON.parse(fs.readFileSync(path.join(ROOT, "skills/motion3d/references/catalog-index.json"), "utf8"));
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.equal(index.schema_version, pkg.version);
  assert.equal(index.mcp_server, "npx -y motion3d-mcp@2.7.0");
  assert.equal(index.mcp_tools_count, 17);
  assert.equal(index.mcp_remote_tools_count, 13);
  assert.ok(index.mcp_cli_commands.includes("login"));
  assert.ok(index.mcp_cli_commands.includes("setup-video"));
  const toolSet = (transport) => new Set(index.mcp_tools[transport]);
  assert.equal(index.mcp_tools.stdio.length, 17);
  assert.equal(toolSet("stdio").size, 17);
  assert.equal(index.mcp_tools.remote.length, 13);
  assert.equal(toolSet("remote").size, 13);
  for (const transport of ["stdio", "remote"]) {
    assert.ok(toolSet(transport).has("get_account_entitlements"));
    assert.ok(toolSet(transport).has("extract_brand_dna"));
  }
  const videoTools = new Set(["video_list_styles", "video_setup_runtime", "video_render_short", "video_check_job"]);
  for (const vt of videoTools) assert.ok(toolSet("stdio").has(vt));
  const shared = index.mcp_tools.stdio.filter(name => name !== "install_motion3d_asset" && !videoTools.has(name));
  assert.equal(shared.length, 12);
  assert.deepEqual(toolSet("remote"), new Set([...shared, "get_motion3d_install_package"]));

  const bySlug = rows => new Set(rows.map(row => row.slug));
  const workSlugs = bySlug([...index.free_works, ...index.pro_works]);
  assert.equal(workSlugs.size, 120);
  assert.equal(index.pro_works.length, 108);
  assert.equal(index.free_works.length, 12);
  for (const item of [...index.free_works, ...index.pro_works]) {
    const paid = index.pro_works.includes(item);
    assert.equal(item.single_buy, paid);
    assert.equal(item.allow_single_buy, paid);
    assert.equal(item.sku_key, paid ? "single_49" : null);
    assert.equal(item.price_tier, paid ? "single_49" : "free");
    assert.deepEqual(item.pricing, {cny: paid ? 49.9 : 0, usd: paid ? 7.2 : 0,
      price_tier: item.price_tier, sku_key: item.sku_key, single_buy: paid});
    if (paid) assert.equal(item.buy_url, `https://motion3d.dev/buy/work/${item.slug}/`);
  }
  assert.deepEqual(new Set(index.open_live_previews.free_mit_slugs), bySlug(index.free_works));
  const proPreviewSlugs = new Set(index.open_live_previews.pro_flagship_slugs);
  assert.equal(proPreviewSlugs.size, 108);
  for (const slug of proPreviewSlugs) assert.ok(workSlugs.has(slug));
  assert.deepEqual(bySlug(index.open_live_previews.items), workSlugs);
  assert.equal(bySlug(index.open_live_previews.items).size, 120);
  assert.deepEqual(index.video_skill_purchase, {single_buy: false, free: 42, membership_only: 268});
  assert.equal(index.free_skills.length, 42);
  assert.equal(index.free_skills[0].slug, "mori-desk-foldable-promo");
  assert.ok(index.free_skills.every(s => s.single_buy === false));
  assert.equal(index.tsl_blocks.length, 14);
  assert.equal(index.free_design_skills.length, 8);
  assert.deepEqual(new Set(Object.keys(index.public_palettes.work)), workSlugs);
  assert.equal(Object.keys(index.public_palettes.skill).length, 310);
  for (const group of Object.values(index.public_palettes)) {
    for (const swatches of Object.values(group)) {
      assert.ok(swatches.length <= 8);
      assert.equal(swatches.length, new Set(swatches.map(s => s.hex)).size);
      for (const swatch of swatches) {
        assert.deepEqual(Object.keys(swatch).sort(), ["hex", "name"]);
        assert.match(swatch.hex, /^#[0-9A-F]{6}$/);
        assert.ok(swatch.name === null || (typeof swatch.name === "string" && swatch.name.length <= 80));
      }
    }
  }
  console.log("[verify] Catalog v3.5.0: 120 works, 310 skills (42 free, #1 mori-desk-foldable-promo), 108 single-work offers, 120 open previews, 17 local / 13 remote MCP tools.");
  for (const [route, target] of Object.entries(ROUTES)) {
    if (!fs.existsSync(target)) {
      console.error(`[verify] Missing route target for ${route}: ${target}`);
      process.exit(1);
    }
  }
  for (const img of ["stratum-echo.webp", "turbine-cutaway.webp", "voxel-galaxy.webp"]) {
    const fp = path.join(SHOWCASE_DIR, img);
    if (!fs.existsSync(fp)) {
      console.error(`[verify] Missing showcase asset: ${fp}`);
      process.exit(1);
    }
  }
  for (const slug of ["motion3d", "mori-desk-foldable-promo", "cinema-breakdown-reel", "dither-tide-shader", "code-diff-devtool-launch", "vertical-velocity-sting", ...DESIGN_SKILLS_REQUIRED]) {
    for (const rel of ["SKILL.md", "LICENSE", "agents/openai.yaml"]) {
      const fp = path.join(ROOT, "skills", slug, rel);
      if (!fs.existsSync(fp)) {
        console.error(`[verify] Missing MIT skill asset: ${fp}`);
        process.exit(1);
      }
    }
  }
  const CDN_RE = /https?:\/\/(?:unpkg\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|esm\.sh|cdn\.skypack\.dev|cdn\.tailwindcss\.com)/i;
  for (const rel of RUNNABLE_STARTERS_REQUIRED) {
    const fp = path.join(ROOT, rel);
    if (!fs.existsSync(fp)) {
      console.error(`[verify] Missing runnable starter: ${fp}`);
      process.exit(1);
    }
    const content = fs.readFileSync(fp, "utf8");
    if (CDN_RE.test(content)) {
      console.error(`[verify] External CDN link found in offline starter: ${rel}`);
      process.exit(1);
    }
  }
  console.log("[verify] All 14 MIT skills, 8 local starter preview routes, 8 MIT craft/pipeline skills & 12 offline starters verified OK.");
  process.exit(0);
}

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
    for (const name of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge"]) {
      const hit = which(name);
      if (hit) return hit;
    }
  }
  return candidates.find((p) => p && fs.existsSync(p)) || null;
}

function getEnvStatus() {
  const major = Number((process.versions.node || "0").split(".")[0]) || 0;
  const hasWebSocket = typeof globalThis.WebSocket === "function";
  const chrome = detectSystemChrome();
  const ffmpeg = which("ffmpeg");
  const ffmpegInstall =
    process.platform === "darwin"
      ? "brew install ffmpeg"
      : process.platform === "win32"
        ? "winget install Gyan.FFmpeg"
        : "sudo apt-get install -y ffmpeg";
  return {
    node: process.version,
    node22Ready: major >= 22 && hasWebSocket,
    chromeReady: Boolean(chrome),
    ffmpegReady: Boolean(ffmpeg),
    mp4Ready: Boolean(chrome && hasWebSocket && ffmpeg),
    ffmpegInstall,
    platform: process.platform,
  };
}

function buildIndexHtml(envInfo) {
  const envJson = JSON.stringify(envInfo).replace(/</g, "\\u003c");
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Motion3D Skills — 交互式新手体验馆 / Local Starter Studio</title>
<style>
  :root {
    color-scheme: dark;
    --bg: #07090f;
    --panel: #0e1320;
    --panel-2: #121829;
    --line: rgba(255, 255, 255, 0.11);
    --fg: #f3f6fc;
    --muted: #98a4be;
    --accent: #38bdf8;
    --ok: #22c55e;
    --warn: #f59e0b;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    font-family: system-ui, "PingFang SC", "Inter", "Helvetica Neue", sans-serif;
    background: var(--bg);
    color: var(--fg);
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }
  .page { max-width: 1180px; margin: 0 auto; padding: 24px 20px 64px; }

  /* Hero with live WebGL2 shader backdrop */
  .hero {
    position: relative;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid var(--line);
    margin-bottom: 24px;
    background: #0c0c0d;
  }
  .hero-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    pointer-events: none;
    opacity: 0.72;
  }
  .hero-scrim {
    position: relative;
    z-index: 1;
    padding: 26px 28px 24px;
    background: linear-gradient(105deg, rgba(7, 9, 15, 0.92) 0%, rgba(7, 9, 15, 0.78) 58%, rgba(7, 9, 15, 0.45) 100%);
  }
  .hero-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 14px;
  }
  .brand-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 11px;
    border-radius: 999px;
    background: rgba(14, 19, 32, 0.85);
    border: 1px solid rgba(56, 189, 248, 0.35);
    font-size: 11.5px;
    font-weight: 600;
    color: #bae6fd;
  }
  .pulse-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--ok);
    box-shadow: 0 0 10px var(--ok);
  }
  .lang-btn {
    appearance: none;
    border: 1px solid rgba(255, 255, 255, 0.2);
    background: rgba(14, 19, 32, 0.85);
    color: var(--fg);
    border-radius: 999px;
    padding: 5px 12px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }
  .lang-btn:hover { border-color: var(--accent); }
  .hero h1 { margin: 0 0 8px; font-size: clamp(22px, 3vw, 31px); letter-spacing: -0.02em; line-height: 1.22; }
  .hero p.lead { margin: 0 0 16px; max-width: 740px; color: #cbd5e1; font-size: 14px; }

  .env-strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
  }
  .env-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 10px;
    border-radius: 8px;
    font-size: 12px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    background: rgba(10, 14, 24, 0.88);
    border: 1px solid var(--line);
  }
  .env-chip.ok { border-color: rgba(34, 197, 94, 0.45); color: #86efac; }
  .env-chip.warn { border-color: rgba(245, 158, 11, 0.45); color: #fcd34d; }

  .sec-title {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin: 0 0 12px;
  }
  .sec-title h2 { margin: 0; font-size: 17px; }
  .sec-title span { font-size: 12.5px; color: var(--muted); }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
    margin-bottom: 26px;
  }
  @media (max-width: 960px) { .grid { grid-template-columns: 1fr; } }

  .card {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: border-color 150ms ease, transform 150ms ease;
  }
  .card:hover { border-color: rgba(56, 189, 248, 0.55); transform: translateY(-2px); }
  .card.flagship { border-color: rgba(56, 189, 248, 0.25); }

  .stage {
    position: relative;
    height: 212px;
    background: #05070b;
    overflow: hidden;
    border-bottom: 1px solid var(--line);
  }
  .stage img.cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 320ms ease;
  }
  .card:hover .stage img.cover { transform: scale(1.03); }
  .stage iframe {
    position: absolute;
    top: 50%;
    left: 50%;
    border: 0;
    pointer-events: none;
    transform-origin: center center;
  }
  .stage.live-interactive iframe { pointer-events: auto; }
  .stage-badge {
    position: absolute;
    left: 10px;
    bottom: 10px;
    z-index: 2;
    padding: 3px 9px;
    border-radius: 999px;
    background: rgba(7, 9, 15, 0.86);
    border: 1px solid rgba(255, 255, 255, 0.18);
    font-size: 10.5px;
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    color: #e2e8f0;
  }
  .stage-badge.hot {
    background: rgba(37, 99, 235, 0.88);
    border-color: rgba(147, 197, 253, 0.55);
    color: #ffffff;
  }

  .card-body { padding: 15px 16px 16px; display: flex; flex-direction: column; flex: 1; }
  .card-body h3 { margin: 0 0 6px; font-size: 16px; }
  .card-body p { margin: 0 0 12px; font-size: 13px; color: var(--muted); flex: 1; }
  .prompt-preview {
    background: rgba(0, 0, 0, 0.34);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-left: 3px solid var(--accent);
    border-radius: 7px;
    padding: 8px 10px;
    font-size: 12px;
    color: #dbeafe;
    margin-bottom: 12px;
  }
  .actions { display: flex; gap: 8px; flex-wrap: wrap; }
  .btn {
    appearance: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
    padding: 8px 12px;
    border-radius: 9px;
    font-size: 12.5px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: 1px solid var(--line);
    background: var(--panel-2);
    color: var(--fg);
    transition: background 120ms ease, border-color 120ms ease;
  }
  .btn:hover { border-color: var(--accent); background: #19223a; }
  .btn.primary {
    background: #2563eb;
    border-color: #3b82f6;
    color: #ffffff;
  }
  .btn.primary:hover { background: #1d4ed8; }

  /* Compact offline live preview strip */
  .offline-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
    margin-bottom: 24px;
  }
  @media (max-width: 960px) { .offline-grid { grid-template-columns: 1fr; } }
  .offline-card {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 14px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .offline-card .stage { height: 170px; }
  .offline-body { padding: 12px 14px 14px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
  .offline-body h4 { margin: 0; font-size: 14px; }
  .offline-body p { margin: 0; font-size: 12px; color: var(--muted); flex: 1; }

  .next-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }
  @media (max-width: 820px) { .next-grid { grid-template-columns: 1fr; } }
  .next-card {
    background: var(--panel);
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 16px 18px;
  }
  .next-card h3 { margin: 0 0 6px; font-size: 14.5px; }
  .next-card p { margin: 0 0 10px; font-size: 12.5px; color: var(--muted); }
  pre {
    margin: 0 0 10px;
    padding: 10px 12px;
    border-radius: 8px;
    background: #05070c;
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    font-size: 11.5px;
    white-space: pre-wrap;
    word-break: break-word;
    overflow-x: auto;
    color: #e2e8f0;
  }
  .tip { font-size: 12px; color: #93c5fd; margin: 0; }
</style>
</head>
<body>
<div class="page">
  <header class="hero">
    <iframe class="hero-bg" src="/dither-tide/" title="Live Dither Tide WebGL2 Backdrop" loading="eager"></iframe>
    <div class="hero-scrim">
      <div class="hero-bar">
        <span class="brand-pill"><span class="pulse-dot"></span><span data-i18n="pill">Motion3D v3.3 本地体验馆 · 53 套免费 MIT + 8 套工艺 Skills + 26 个免费 Shadcn 区块 · 零 Key</span></span>
        <button class="lang-btn" id="langToggle" type="button">Switch to English</button>
      </div>
      <h1 data-i18n="title">Motion3D 已跑通！先看全场最震撼的 3 套免费效果</h1>
      <p class="lead" data-i18n="lead">顶部流动的背景是内置 60fps WebGL2 着色器实时渲染出来的。下面先挑了全库最出片的 3 套永久免费 MIT 王牌（3D 水晶官网首屏 + 3D 硬件爆炸图大片 + 3D 体素星系视觉片），复制 1 句话发给你的 AI 就能在 60 秒内改出你自己的版本。</p>
      <div class="env-strip" id="envStrip"></div>
    </div>
  </header>

  <div class="sec-title">
    <h2 data-i18n="secTopTitle">精选 Top 3 最具视觉冲击力的免费 MIT 王牌（免登录 · 一句话装到你项目）</h2>
    <span data-i18n="secTopSub">均支持 MCP 或内置 CLI 免费匿名安装 · 可商用免署名</span>
  </div>

  <section class="grid">
    <!-- Top 1: Stratum Echo -->
    <article class="card flagship">
      <div class="stage">
        <span class="stage-badge hot" data-i18n="f1Badge">Top 1 · 3D 官网首屏 · Three.js</span>
        <img class="cover" src="/assets/showcase/stratum-echo.webp" alt="Stratum Echo 3D Crystal Hero" />
      </div>
      <div class="card-body">
        <h3 data-i18n="f1Title">1. Stratum Echo — 暗黑 3D 水晶晶格首屏</h3>
        <p data-i18n="f1Desc">深海暗黑 Three.js 3D 水晶核心 + 右下实时点云球 + 交互预约弹窗。AI / 硬科技产品直接换上中文名和标语就是旗舰官网。</p>
        <div class="prompt-preview" id="prompt-f1"></div>
        <div class="actions">
          <a class="btn primary" href="https://motion3d.dev/preview/stratum-echo/?clean=1" target="_blank" rel="noopener" data-i18n="live60">60fps 在线体验 ↗</a>
          <button class="btn copy-btn" data-copy-id="prompt-f1" type="button" data-i18n="copyPrompt">复制给 AI 立刻安装</button>
        </div>
      </div>
    </article>

    <!-- Top 2: 3D Turbine Cutaway -->
    <article class="card flagship">
      <div class="stage">
        <span class="stage-badge hot" data-i18n="f2Badge">Top 2 · 3D 硬件拆解大片 · 16:9</span>
        <img class="cover" src="/assets/showcase/turbine-cutaway.webp" alt="3D Turbine Cutaway Exploded Hardware Film" />
      </div>
      <div class="card-body">
        <h3 data-i18n="f2Title">2. 3D 硬件剖面爆炸图大片（18s 1080p）</h3>
        <p data-i18n="f2Desc">航空涡扇级 3D 剖面拆解 + 发光双转子轴 + 精密工程标注线。非常适合硬件、机器人、芯片或硬核科普产品发布片，本地零费用导 MP4。</p>
        <div class="prompt-preview" id="prompt-f2"></div>
        <div class="actions">
          <a class="btn primary" href="https://motion3d.dev/skills/turbine-cutaway-exploded-view/" target="_blank" rel="noopener" data-i18n="previewFilm">预览动态成片 ↗</a>
          <button class="btn copy-btn" data-copy-id="prompt-f2" type="button" data-i18n="copyPrompt">复制给 AI 立刻安装</button>
        </div>
      </div>
    </article>

    <!-- Top 3: 3D Voxel Terrain Galaxy -->
    <article class="card flagship">
      <div class="stage">
        <span class="stage-badge hot" data-i18n="f3Badge">Top 3 · 3D 体素星系大片 · 16:9</span>
        <img class="cover" src="/assets/showcase/voxel-galaxy.webp" alt="3D Voxel Terrain Wave & Particle Galaxy Reel" />
      </div>
      <div class="card-body">
        <h3 data-i18n="f3Title">3. 3D 体素波浪与粒子星系视觉片（15s）</h3>
        <p data-i18n="f3Desc">电影级程序化 3D 体素波浪地形 + 能量脉冲粒子星系，自带时间码取景框质感。非常适合品牌片头、AI 算力或发布会开场视觉。</p>
        <div class="prompt-preview" id="prompt-f3"></div>
        <div class="actions">
          <a class="btn primary" href="https://motion3d.dev/skills/voxel-terrain-galaxy-reel/" target="_blank" rel="noopener" data-i18n="previewFilm">预览动态成片 ↗</a>
          <button class="btn copy-btn" data-copy-id="prompt-f3" type="button" data-i18n="copyPrompt">复制给 AI 立刻安装</button>
        </div>
      </div>
    </article>
  </section>

  <div class="sec-title">
    <h2 data-i18n="secOffTitle">本仓库已内置：7 条 100% 离线实时互动路由（零联网立刻体验）</h2>
    <span data-i18n="secOffSub">已自动定格高潮画面 · 支持直接打开 /dual-cinema/、/ai-glb-hero/、/neural-cloth/、/image-to-3d-hero/</span>
  </div>

  <section class="offline-grid">
    <!-- Offline 1: Dither Tide -->
    <article class="offline-card">
      <div class="stage live-interactive">
        <span class="stage-badge">WebGL2 · 60fps · React</span>
        <iframe src="/dither-tide/" style="width:640px;height:400px;transform:translate(-50%,-50%) scale(0.62);" title="Dither Tide Preview"></iframe>
      </div>
      <div class="offline-body">
        <h4 data-i18n="o1Title">Dither Tide 四色流体着色器（鼠标可互动）</h4>
        <p data-i18n="o1Desc">在画面里滑动鼠标或点击看实时波纹，附带零依赖 React/Next.js 组件。</p>
        <div class="actions">
          <a class="btn primary" href="/dither-tide/" target="_blank" data-i18n="openFull">全屏互动 ↗</a>
          <button class="btn copy-btn" data-copy-key="o1Prompt" type="button" data-i18n="copyShort">复制提示词</button>
        </div>
      </div>
    </article>

    <!-- Offline 2: Code Diff Peak Frame -->
    <article class="offline-card">
      <div class="stage">
        <span class="stage-badge">16:9 · 20s · Code Diff</span>
        <iframe id="iframeCodeDiff" src="/code-diff-launch/?capture=1" style="width:1920px;height:1080px;transform:translate(-50%,-50%) scale(0.21);" title="Code Diff Peak Preview"></iframe>
      </div>
      <div class="offline-body">
        <h4 data-i18n="o2Title">Code-Diff 开发者工具发布片（离线直渲）</h4>
        <p data-i18n="o2Desc">暗黑磨砂代码 Diff 工作台 + 3 张数据卡 + CLI 安装定版，适合开源/SaaS 工具。</p>
        <div class="actions">
          <a class="btn primary" href="/code-diff-launch/" target="_blank" data-i18n="openScrub">拖动时间轴 ↗</a>
          <button class="btn copy-btn" data-copy-key="o2Prompt" type="button" data-i18n="copyShort">复制提示词</button>
        </div>
      </div>
    </article>

    <!-- Offline 3: Vertical Velocity Obsidian-Volt Peak Frame -->
    <article class="offline-card">
      <div class="stage">
        <span class="stage-badge" data-i18n="o3Badge">9:16 · 暗黑荧光 · 抖音/小红书</span>
        <iframe id="iframeVertical" src="/vertical-velocity-dark/?capture=1" style="width:1080px;height:1920px;transform:translate(-50%,-50%) scale(0.19);" title="Vertical Velocity Neon Preview"></iframe>
      </div>
      <div class="offline-body">
        <h4 data-i18n="o3Title">Vertical Velocity 9:16 暗黑荧光快闪片</h4>
        <p data-i18n="o3Desc">内置 obsidian-volt 深炭+荧光黄绿配色，专为抖音/小红书/Reels 竖屏信息流设计。</p>
        <div class="actions">
          <a class="btn primary" href="/vertical-velocity/" target="_blank" data-i18n="openScrub">拖动时间轴 ↗</a>
          <button class="btn copy-btn" data-copy-key="o3Prompt" type="button" data-i18n="copyShort">复制提示词</button>
        </div>
      </div>
    </article>
  </section>

  <div class="actions" style="margin:-10px 0 24px;">
    <a class="btn" href="/dual-cinema/" target="_blank">/dual-cinema/ · 4K 影院 + Take Control ↗</a>
    <a class="btn" href="/ai-glb-hero/" target="_blank">/ai-glb-hero/ · AI GLB 审计影棚 ↗</a>
    <a class="btn" href="/neural-cloth/" target="_blank">/neural-cloth/ · 60fps 神经布料 ↗</a>
    <a class="btn" href="/image-to-3d-hero/" target="_blank">/image-to-3d-hero/ · 2.5D 深度视差 ↗</a>
  </div>

  <div class="sec-title">
    <h2 data-i18n="sec2Title">下一步：接入你的 AI 工具（免注册 · 零 API Key 解锁 53 套免费 MIT + 8 套工艺 Skills + 26 个 Shadcn 区块）</h2>
    <span data-i18n="sec2Sub">接完后直接输入 /motion3d:quickstart_demo，或访问 motion3d.dev/studio/?mode=ai</span>
  </div>

  <section class="next-grid">
    <div class="next-card">
      <h3 data-i18n="mcpCardTitle">Cursor / Cherry Studio (DeepSeek) / Trae / Antigravity</h3>
      <p data-i18n="mcpCardDesc">打开软件「设置 → MCP → 添加 / 导入 JSON」，原样粘贴下面 7 行即可（不需要 API Key）：</p>
      <pre id="mcpJson">{
  "mcpServers": {
    "motion3d": {
      "command": "npx",
      "args": ["-y", "motion3d-mcp"]
    }
  }
}</pre>
      <button class="btn copy-btn" data-copy-id="mcpJson" type="button" data-i18n="copyJson">一键复制 MCP JSON</button>
    </div>

    <div class="next-card">
      <h3 data-i18n="cmdCardTitle">Claude Code 一行接入 &amp; 3 秒生成首张视频分镜图</h3>
      <p data-i18n="cmdCardDesc">想立刻实测本地离线渲染？复制下方单行命令，3–8 秒就在当前目录生成一张 6 格预览图：</p>
      <pre id="qaCmd">node skills/vertical-velocity-sting/scripts/render_video.mjs skills/vertical-velocity-sting/references/starter-template.html --qa-sheet out/demo_qa.png</pre>
      <div class="actions">
        <button class="btn copy-btn" data-copy-id="qaCmd" type="button" data-i18n="copyQa">复制 3 秒试跑命令</button>
        <button class="btn copy-btn" data-copy-text="npx motion3d-mcp setup claude-code" type="button" data-i18n="copySetup">复制一行 MCP Setup</button>
        <button class="btn copy-btn" data-copy-text="claude mcp add motion3d -- npx -y motion3d-mcp" type="button" data-i18n="copyClaude">复制 Claude Code 命令</button>
      </div>
      <p class="tip" style="margin-top:10px" data-i18n="audioTip">提示：本地导出 MP4 默认为静音高清母版，方便发抖音/小红书直接叠热门音乐；下载的 3D 网页请勿直接双击 index.html，使用本地预览打开。</p>
    </div>
  </section>
</div>

<script>
(() => {
  const ENV = ${envJson};
  const COPY = {
    zh: {
      pill: "Motion3D v3.3 本地体验馆 · 53 套免费 MIT + 8 套 MIT 3D/WebGPU 工艺 Skills + 26 个免费 Shadcn 区块 · 零 Key",
      title: "Motion3D 已跑通！先看全场最震撼的 3 套免费效果",
      lead: "顶部流动的背景是内置 60fps WebGL2 着色器实时渲染出来的。下面先挑了全库最出片的 3 套永久免费 MIT 王牌（3D 水晶官网首屏 + 3D 硬件爆炸图大片 + 3D 体素星系视觉片），复制 1 句话发给你的 AI 就能在 60 秒内改出你自己的版本。",
      secTopTitle: "精选 Top 3 最具视觉冲击力的免费 MIT 王牌（免登录 · 一句话装到你项目）",
      secTopSub: "均支持 MCP 或内置 CLI 免费匿名安装 · 可商用免署名",
      f1Badge: "Top 1 · 3D 官网首屏 · Three.js",
      f1Title: "1. Stratum Echo — 暗黑 3D 水晶晶格首屏",
      f1Desc: "深海暗黑 Three.js 3D 水晶核心 + 右下实时点云球 + 交互预约弹窗。AI / 硬科技产品换上中文名和标语就是旗舰官网。",
      f1Prompt: "帮我用 motion3d 安装免费 3D 首屏 stratum-echo 到 ./hero，把标题、品牌名和标语改成我的产品「星穹算力」，检查无报错并告诉我怎么在本地打开 60fps 预览。",
      f2Badge: "Top 2 · 3D 硬件拆解大片 · 16:9",
      f2Title: "2. 3D 硬件剖面爆炸图大片（18s 1080p）",
      f2Desc: "航空涡扇级 3D 剖面拆解 + 发光双转子轴 + 精密工程标注线。非常适合硬件、机器人、芯片或硬核科普产品发布片，本地零费用导 MP4。",
      f2Prompt: "帮我用 motion3d 安装免费的 3D 硬件爆炸图视频技能 turbine-cutaway-exploded-view 到 ./hardware-video，按我的产品「AeroCore X1」改好配置，先生成 6 格预览图 ./out/qa.png 给我看。",
      f3Badge: "Top 3 · 3D 体素星系大片 · 16:9",
      f3Title: "3. 3D 体素波浪与粒子星系视觉片（15s）",
      f3Desc: "电影级程序化 3D 体素波浪地形 + 能量脉冲粒子星系，自带时间码取景框质感。非常适合品牌片头、AI 算力或发布会开场视觉。",
      f3Prompt: "帮我用 motion3d 安装免费的 3D 体素星系视频技能 voxel-terrain-galaxy-reel 到 ./galaxy-video，改成我的品牌名「NEBULA」并先生成 6 格预览图 ./out/qa.png，满意再导 1080p MP4。",
      live60: "60fps 在线体验 ↗",
      previewFilm: "预览动态成片 ↗",
      copyPrompt: "复制给 AI 立刻安装",
      secOffTitle: "本仓库已内置：7 条 100% 离线实时互动路由（零联网立刻体验）",
      secOffSub: "已自动定格高潮画面 · 下方按钮还可直达 /dual-cinema/、/ai-glb-hero/、/neural-cloth/、/image-to-3d-hero/",
      o1Title: "Dither Tide 四色流体着色器（鼠标可互动）",
      o1Desc: "在预览窗里滑动鼠标或点击看实时波纹，自带零依赖 React / Next.js 组件。",
      o1Prompt: "帮我用 motion3d 的 dither-tide-shader，把 60fps 交互式流体着色器作为背景接入我的首页（React / Next.js 或纯 HTML）。",
      o2Title: "Code-Diff 开发者工具发布片（离线直渲）",
      o2Desc: "暗黑磨砂代码 Diff 工作台 + 3 张数据卡 + CLI 安装定版，适合开源 / SaaS 工具。",
      o2Prompt: "帮我用 motion3d 的 code-diff-devtool-launch，为我的工具「MyCLI」定制 brand.json，先出 6 格图 ./out/qa.png 再导 1080p MP4。",
      o3Badge: "9:16 · 暗黑荧光 · 抖音/小红书",
      o3Title: "Vertical Velocity 9:16 暗黑荧光快闪片",
      o3Desc: "内置 obsidian-volt 深炭 + 荧光黄绿配色，专为抖音 / 小红书 / Reels 竖屏信息流设计。",
      o3Prompt: "帮我用 motion3d 的 vertical-velocity-sting（obsidian-volt 暗黑荧光配色），给我的 App「光年笔记」生成 ./out/qa.png 和 1080×1920 视频 ./out/promo.mp4。",
      openFull: "全屏互动 ↗",
      openScrub: "拖动时间轴 ↗",
      copyShort: "复制提示词",
      copied: "已复制 ✓",
      sec2Title: "下一步：接入你的 AI 工具（免注册 · 零 API Key 解锁 53 套免费 MIT + 8 套工艺 Skills + 26 个 Shadcn 区块）",
      sec2Sub: "支持 npx motion3d-mcp setup <agent> 一行接入，或打开 motion3d.dev/zh/studio/?mode=ai",
      mcpCardTitle: "Cursor / Cherry Studio (DeepSeek) / Trae / Antigravity",
      mcpCardDesc: "打开软件「设置 → MCP → 添加 / 导入 JSON」，原样粘贴下面 7 行即可（或运行 npx motion3d-mcp setup cursor）：",
      copyJson: "一键复制 MCP JSON",
      cmdCardTitle: "一行 MCP Setup & 3 秒生成首张视频分镜图",
      cmdCardDesc: "想立刻实测本地离线渲染？复制下方单行命令，3–8 秒就在当前目录生成一张 6 格预览图：",
      copyQa: "复制 3 秒试跑命令",
      copySetup: "复制一行 MCP Setup",
      copyClaude: "复制 Claude Code 命令",
      audioTip: "提示：本地导出 MP4 默认为静音高清母版，方便发抖音/小红书直接叠热门音乐；下载的 3D 网页请勿直接双击 index.html，使用本地预览打开。",
      envNodeOk: "Node " + ENV.node + " ✔（支持免 Python 渲染）",
      envNodeWarn: "Node " + ENV.node + "（3D 网页可用；导视频建议升 Node 22+）",
      envChromeOk: "Chrome / Edge ✔ 已就绪",
      envChromeWarn: "未检测到 Chrome / Edge（导视频需要）",
      envFfmpegOk: "FFmpeg ✔ 可直出 1080p MP4",
      envFfmpegWarn: "未装 FFmpeg（点此复制安装命令：" + ENV.ffmpegInstall + "）",
    },
    en: {
      pill: "Motion3D v3.3 Local Studio · 53 Free MIT Assets + 8 Craft Skills + 26 Free Shadcn Blocks · Zero Key",
      title: "Motion3D is live! Start with our 3 most jaw-dropping free MIT effects",
      lead: "The moving fluid backdrop above is rendered live at 60fps by our built-in WebGL2 shader. Below are our 3 most eye-catching free MIT highlights (3D Crystal Hero + 3D Hardware Exploded Cutaway + 3D Voxel Galaxy) — copy any 1-sentence prompt into your AI to customize it in 60 seconds.",
      secTopTitle: "Top 3 Most Eye-Catching Free MIT Showcases (Zero Key · 1-Prompt Install)",
      secTopSub: "Anonymous free install via MCP or built-in CLI · Commercial use & client handoff OK",
      f1Badge: "Top 1 · 3D Website Hero · Three.js",
      f1Title: "1. Stratum Echo — Abyssal 3D Crystal Hero",
      f1Desc: "Dark bathymetric Three.js 3D crystal centerpiece + live telemetry point-cloud sphere + modal. Drop in your brand name for an instant flagship AI landing page.",
      f1Prompt: "Use motion3d to install the free 3D hero stratum-echo into ./hero, customize the title and copy for my product 'NebulaGrid', verify zero errors, and tell me how to preview it at 60fps.",
      f2Badge: "Top 2 · 3D Hardware Cutaway · 16:9",
      f2Title: "2. 3D Turbine Cutaway & Exploded Film (18s)",
      f2Desc: "Aerospace-grade 3D exploded hardware cutaway with glowing dual-spool shafts & engineering callouts. Ideal for hardware, robotics, or deep-tech launches — $0 local MP4 render.",
      f2Prompt: "Use motion3d to install the free 3D cutaway video skill turbine-cutaway-exploded-view into ./hardware-video, customize it for 'AeroCore X1', and render a 6-frame ./out/qa.png first.",
      f3Badge: "Top 3 · 3D Voxel Galaxy · 16:9",
      f3Title: "3. 3D Voxel Terrain Wave & Particle Galaxy (15s)",
      f3Desc: "Cinema-grade procedural 3D voxel wave terrain morphing into a luminous particle galaxy with broadcast timecode HUD. Built for brand openers and keynote reveals.",
      f3Prompt: "Use motion3d to install the free 3D voxel galaxy skill voxel-terrain-galaxy-reel into ./galaxy-video, rebrand it to 'NEBULA', render ./out/qa.png first, then export 1080p MP4.",
      live60: "Live 60fps Demo ↗",
      previewFilm: "Preview Film ↗",
      copyPrompt: "Copy Prompt to Install",
      secOffTitle: "Bundled 100% Offline Interactive Routes (7 Live Starters, Zero Network)",
      secOffSub: "Auto-staged at peak frames — plus quick links below to /dual-cinema/, /ai-glb-hero/, /neural-cloth/, /image-to-3d-hero/",
      o1Title: "Dither Tide 60fps Fluid Shader (Interactive)",
      o1Desc: "Move your mouse or click inside the card for live ripples; includes zero-dep React/Next.js component.",
      o1Prompt: "Use motion3d's dither-tide-shader to add an interactive 60fps WebGL2 fluid background to my homepage (React/Next.js or HTML).",
      o2Title: "Code-Diff Devtool Launch Film (Offline MP4)",
      o2Desc: "Floating dark terminal + syntax diff workbench + 3 proof cards + CLI endplate.",
      o2Prompt: "Use motion3d's code-diff-devtool-launch to build a custom brand.json for 'MyCLI', render ./out/qa.png first, then export 1080p MP4.",
      o3Badge: "9:16 · Obsidian Volt · Reels/TikTok",
      o3Title: "Vertical Velocity 9:16 Dark Neon Sting",
      o3Desc: "Built-in obsidian-volt carbon & neon volt palette tailored for Reels, TikTok, and Shorts.",
      o3Prompt: "Use motion3d's vertical-velocity-sting (obsidian-volt palette) for 'LightYear' to render ./out/qa.png and 1080x1920 ./out/promo.mp4.",
      openFull: "Open Fullscreen ↗",
      openScrub: "Scrub Timeline ↗",
      copyShort: "Copy Prompt",
      copied: "Copied ✓",
      sec2Title: "Next Step: Connect Your AI Tool (Zero Key for 53 Free MIT + 8 Craft Skills + 26 Shadcn Blocks)",
      sec2Sub: "Run npx motion3d-mcp setup <agent> or open motion3d.dev/studio/?mode=ai",
      mcpCardTitle: "Cursor / Cherry Studio / Trae / Antigravity",
      mcpCardDesc: "Open Settings → MCP → Add / Import JSON and paste these 7 lines (or run npx motion3d-mcp setup cursor):",
      copyJson: "Copy MCP JSON",
      cmdCardTitle: "1-Line MCP Setup & 3-Second Storyboard Test",
      cmdCardDesc: "Test local video rendering right now — run this single line to render a 6-frame storyboard in ~5s:",
      copyQa: "Copy 3s QA Command",
      copySetup: "Copy 1-Line MCP Setup",
      copyClaude: "Copy Claude Code Cmd",
      audioTip: "Tip: Local MP4 renders are silent visual masters by default so you can add trending music in Reels/TikTok/CapCut. Never double-click downloaded 3D index.html files — always serve over HTTP.",
      envNodeOk: "Node " + ENV.node + " ✔ (Zero-Python CDP ready)",
      envNodeWarn: "Node " + ENV.node + " (3D Web OK; upgrade to Node 22+ for zero-Python MP4)",
      envChromeOk: "Chrome / Edge ✔ Ready",
      envChromeWarn: "Chrome / Edge not found (needed for MP4)",
      envFfmpegOk: "FFmpeg ✔ Ready for 1080p MP4",
      envFfmpegWarn: "FFmpeg missing (click to copy: " + ENV.ffmpegInstall + ")",
    },
  };

  let lang = (navigator.language || "").toLowerCase().startsWith("zh") ? "zh" : "en";

  // Seek offline video starter iframes straight to their peak visual moment (never boring Frame 0!)
  function seekIframe(id, tSec) {
    const el = document.getElementById(id);
    if (!el) return;
    const apply = () => {
      try {
        const r = el.contentWindow && el.contentWindow.__KINO_RENDER__;
        if (r && typeof r.seek === "function") r.seek(tSec);
      } catch {}
    };
    el.addEventListener("load", () => {
      apply();
      setTimeout(apply, 120);
    });
    apply();
  }
  seekIframe("iframeCodeDiff", 4.65);
  seekIframe("iframeVertical", 3.05);

  function renderLang() {
    const t = COPY[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    document.getElementById("prompt-f1").textContent = t.f1Prompt;
    document.getElementById("prompt-f2").textContent = t.f2Prompt;
    document.getElementById("prompt-f3").textContent = t.f3Prompt;
    document.getElementById("langToggle").textContent = lang === "zh" ? "Switch to English" : "切换为简体中文";

    const strip = document.getElementById("envStrip");
    strip.innerHTML = "";
    const items = [
      { ok: ENV.node22Ready, text: ENV.node22Ready ? t.envNodeOk : t.envNodeWarn },
      { ok: ENV.chromeReady, text: ENV.chromeReady ? t.envChromeOk : t.envChromeWarn },
      { ok: ENV.ffmpegReady, text: ENV.ffmpegReady ? t.envFfmpegOk : t.envFfmpegWarn, copy: ENV.ffmpegReady ? null : ENV.ffmpegInstall },
    ];
    for (const item of items) {
      const chip = document.createElement(item.copy ? "button" : "span");
      chip.className = "env-chip " + (item.ok ? "ok" : "warn");
      chip.textContent = item.text;
      if (item.copy) {
        chip.type = "button";
        chip.style.cursor = "pointer";
        chip.addEventListener("click", () => copyText(item.copy, chip));
      }
      strip.appendChild(chip);
    }
  }

  async function copyText(text, btn) {
    const prev = btn.textContent;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = COPY[lang].copied;
      setTimeout(() => { btn.textContent = prev; }, 1400);
    } catch {
      btn.textContent = prev;
    }
  }

  document.getElementById("langToggle").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    renderLang();
  });

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-copy-id");
      const key = btn.getAttribute("data-copy-key");
      const raw = btn.getAttribute("data-copy-text");
      const text = id
        ? (document.getElementById(id)?.textContent || "")
        : key
          ? (COPY[lang][key] || "")
          : (raw || "");
      copyText(text.trim(), btn);
    });
  });

  renderLang();
})();
</script>
</body>
</html>`;
}

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(filePath).pipe(res);
}

function openBrowser(url) {
  try {
    if (process.platform === "darwin") {
      spawn("open", [url], { stdio: "ignore", detached: true }).unref();
    } else if (process.platform === "win32") {
      spawn("cmd", ["/c", "start", "", url], { stdio: "ignore", detached: true }).unref();
    } else {
      spawn("xdg-open", [url], { stdio: "ignore", detached: true }).unref();
    }
  } catch {}
}

const envSnapshot = getEnvStatus();
const INDEX_HTML = buildIndexHtml(envSnapshot);

const preferredPort = Number(process.env.PORT || 3000);
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/" || urlPath === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    res.end(INDEX_HTML);
    return;
  }
  if (urlPath === "/api/env") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify(envSnapshot, null, 2));
    return;
  }

  if (urlPath.startsWith("/assets/showcase/")) {
    const rel = urlPath.slice("/assets/showcase/".length);
    const resolved = path.resolve(SHOWCASE_DIR, rel);
    if (resolved.startsWith(SHOWCASE_DIR + path.sep) && fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      sendFile(res, resolved);
      return;
    }
  }

  if (urlPath === "/image-to-3d-hero" || urlPath === "/image-to-3d-hero/") {
    sendFile(res, ROUTES["/image-to-3d-hero"]);
    return;
  }
  if (urlPath === "/dual-cinema" || urlPath === "/dual-cinema/") {
    sendFile(res, ROUTES["/dual-cinema"]);
    return;
  }
  if (urlPath === "/ai-glb-hero" || urlPath === "/ai-glb-hero/") {
    sendFile(res, ROUTES["/ai-glb-hero"]);
    return;
  }
  if (urlPath === "/neural-cloth") {
    res.writeHead(302, { Location: "/neural-cloth/" });
    res.end();
    return;
  }
  if (urlPath.startsWith("/neural-cloth/")) {
    const rel = urlPath.slice("/neural-cloth/".length) || "cloth-preview.html";
    const baseDir = ROUTES["/neural-cloth"];
    const resolved = path.resolve(baseDir, rel);
    if (!resolved.startsWith(baseDir + path.sep) && resolved !== baseDir) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      sendFile(res, resolved);
      return;
    }
  }
  if (urlPath === "/code-diff-launch" || urlPath === "/code-diff-launch/") {
    sendFile(res, ROUTES["/code-diff-launch"]);
    return;
  }
  if (urlPath === "/vertical-velocity" || urlPath === "/vertical-velocity/") {
    sendFile(res, ROUTES["/vertical-velocity"]);
    return;
  }
  if (urlPath === "/vertical-velocity-dark" || urlPath === "/vertical-velocity-dark/") {
    const raw = fs.readFileSync(ROUTES["/vertical-velocity"], "utf8");
    const injected = raw.replace(
      "</head>",
      '<script>window.__KINO_CONFIG_OVERRIDE__={palette:"obsidian-volt"};</script></head>'
    );
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    res.end(injected);
    return;
  }
  if (urlPath === "/dither-tide") {
    res.writeHead(302, { Location: "/dither-tide/" });
    res.end();
    return;
  }
  if (urlPath.startsWith("/dither-tide/")) {
    const rel = urlPath.slice("/dither-tide/".length) || "index.html";
    const baseDir = ROUTES["/dither-tide"];
    const resolved = path.resolve(baseDir, rel);
    if (!resolved.startsWith(baseDir + path.sep) && resolved !== baseDir) {
      res.writeHead(403);
      res.end("Forbidden");
      return;
    }
    if (fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      sendFile(res, resolved);
      return;
    }
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not Found");
});

function listenWithFallback(port, retriesLeft) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && retriesLeft > 0) {
      listenWithFallback(port + 1, retriesLeft - 1);
    } else {
      console.error("Failed to start preview server:", err.message || err);
      process.exit(1);
    }
  });
  server.listen(port, "127.0.0.1", () => {
    const actualPort = server.address().port;
    const baseUrl = `http://127.0.0.1:${actualPort}`;
    console.log(`\n  Motion3D Skills v3.3 Welcome Studio running at ${baseUrl}\n`);
    console.log(`  - Interactive Welcome Studio: ${baseUrl}/`);
    console.log(`  - WebGL2 60fps Shader:        ${baseUrl}/dither-tide/`);
    console.log(`  - Dual Cinema (4K + Hero):    ${baseUrl}/dual-cinema/`);
    console.log(`  - AI GLB Studio & Auditor:    ${baseUrl}/ai-glb-hero/`);
    console.log(`  - Neural Cloth Dual Solver:   ${baseUrl}/neural-cloth/`);
    console.log(`  - Image-to-3D 2.5D Hero:      ${baseUrl}/image-to-3d-hero/`);
    console.log(`  - 16:9 Launch Film HTML:      ${baseUrl}/code-diff-launch/`);
    console.log(`  - 9:16 Social Sting:          ${baseUrl}/vertical-velocity/`);
    console.log(`  - Local MP4 Renderer Ready:   ${envSnapshot.mp4Ready ? "YES (Node CDP + FFmpeg)" : "Partial (run npm run doctor)"}\n`);
    if (!process.argv.includes("--no-open") && process.stdout.isTTY) {
      openBrowser(baseUrl);
    }
  });
}

listenWithFallback(preferredPort, 15);
