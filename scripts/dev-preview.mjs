#!/usr/bin/env node
/**
 * Zero-dependency local preview server for all bundled MIT Motion3D starters.
 * Run: `npm run dev` (requires Node 18+, zero `npm install` needed).
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const ROUTES = {
  "/dither-tide": path.join(ROOT, "skills/dither-tide-shader/references/demo"),
  "/code-diff-launch": path.join(ROOT, "skills/code-diff-devtool-launch/references/starter-template.html"),
  "/vertical-velocity": path.join(ROOT, "skills/vertical-velocity-sting/references/starter-template.html"),
};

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
  ".mp4": "video/mp4",
};

if (process.argv.includes("--check")) {
  for (const [route, target] of Object.entries(ROUTES)) {
    if (!fs.existsSync(target)) {
      console.error(`[verify] Missing route target for ${route}: ${target}`);
      process.exit(1);
    }
  }
  console.log("[verify] All 3 local starter preview routes verified OK.");
  process.exit(0);
}

const INDEX_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Motion3D Skills — Local Offline Starter Gallery</title>
<style>
  :root { color-scheme: dark; --bg:#080a0f; --card:#101521; --line:#232c42; --fg:#f2f6ff; --muted:#97a3bf; --acc:#5eead4; }
  * { box-sizing:border-box; }
  body { margin:0; font-family:ui-sans-serif,system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--fg); line-height:1.6; }
  main { max-width:960px; margin:0 auto; padding:48px 24px 72px; }
  h1 { font-size:32px; margin:0 0 8px; }
  p.lead { color:var(--muted); margin:0 0 28px; }
  .grid { display:grid; gap:16px; grid-template-columns:repeat(auto-fit,minmax(270px,1fr)); }
  .card { display:block; text-decoration:none; color:inherit; background:var(--card); border:1px solid var(--line); border-radius:14px; padding:20px; transition:border-color .15s, transform .15s; }
  .card:hover { border-color:var(--acc); transform:translateY(-2px); }
  .tag { display:inline-block; font-size:11px; text-transform:uppercase; letter-spacing:.06em; color:var(--acc); margin-bottom:8px; }
  .card h2 { font-size:18px; margin:0 0 6px; }
  .card p { font-size:14px; color:var(--muted); margin:0; }
  code { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; background:#06080d; padding:2px 6px; border-radius:6px; font-size:12px; }
  .box { margin-top:28px; padding:16px 20px; border:1px solid var(--line); border-radius:12px; background:#0b0f18; font-size:13px; color:var(--muted); }
</style>
</head>
<body>
<main>
  <h1>Motion3D Skills — Local Starter Gallery</h1>
  <p class="lead">Zero-dependency offline previews of all bundled MIT WebGL2 &amp; HTML-to-MP4 starters.</p>
  <div class="grid">
    <a class="card" href="/dither-tide/">
      <span class="tag">WebGL2 / GLSL · 60fps</span>
      <h2>Dither Tide Shader</h2>
      <p>4-color 4&times;4 Bayer ordered-dither fluid background with live cursor physics. Ready for React &amp; vanilla HTML.</p>
    </a>
    <a class="card" href="/code-diff-launch/">
      <span class="tag">16:9 · 20s · seek(t) MP4</span>
      <h2>Code-Diff Devtool Launch</h2>
      <p>Architectural developer-tool &amp; CLI launch film starter. Deterministic Playwright/CDP + FFmpeg 1080p MP4 export.</p>
    </a>
    <a class="card" href="/vertical-velocity/">
      <span class="tag">9:16 · 12s · seek(t) MP4</span>
      <h2>Vertical Velocity Sting</h2>
      <p>High-key vertical SaaS UI motion sting for Reels, Shorts &amp; X with macro card push-ins and tabular metric rolls.</p>
    </a>
  </div>
  <div class="box">
    <strong>Remote MCP (zero-install):</strong> <code>https://mcp.motion3d.dev/mcp</code><br />
    <strong>Render 1080p MP4 locally ($0/render):</strong> <code>node skills/code-diff-devtool-launch/scripts/render_video.mjs skills/code-diff-devtool-launch/references/starter-template.html --out out/launch.mp4</code>
  </div>
</main>
</body>
</html>`;

function sendFile(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream", "Cache-Control": "no-store" });
  fs.createReadStream(filePath).pipe(res);
}

const port = Number(process.env.PORT || 3000);
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  if (urlPath === "/" || urlPath === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(INDEX_HTML);
    return;
  }

  if (urlPath === "/code-diff-launch" || urlPath === "/code-diff-launch/") {
    sendFile(res, ROUTES["/code-diff-launch"]);
    return;
  }
  if (urlPath === "/vertical-velocity" || urlPath === "/vertical-velocity/") {
    sendFile(res, ROUTES["/vertical-velocity"]);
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

server.listen(port, "127.0.0.1", () => {
  console.log(`\n  Motion3D Skills local gallery running at http://127.0.0.1:${port}\n`);
  console.log(`  - WebGL2 60fps Shader:   http://127.0.0.1:${port}/dither-tide/`);
  console.log(`  - 16:9 Launch Film HTML: http://127.0.0.1:${port}/code-diff-launch/`);
  console.log(`  - 9:16 Social Sting:     http://127.0.0.1:${port}/vertical-velocity/\n`);
});
