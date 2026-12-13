#!/usr/bin/env node
/**
 * Motion3D Zero-Dependency CLI (for DeepSeek Harness & Skills-first Agents)
 * Search all 417+ live assets (108 3D works + 309 video skills, bilingual EN/ZH ranked search with synonyms) and
 * install all free MIT assets (zero API key) or Pro assets (with MOTION3D_API_KEY) without requiring MCP.
 *
 * Usage:
 *   node scripts/motion3d_cli.mjs search --type work --free --query "暗黑风3D首屏"
 *   node scripts/motion3d_cli.mjs search --type skill --free --query "抖音竖屏短视频"
 *   node scripts/motion3d_cli.mjs detail stratum-echo
 *   node scripts/motion3d_cli.mjs install stratum-echo --dir ./my-hero
 *   node scripts/motion3d_cli.mjs install acoustic-waveform-reveal --dir ./my-video
 *   node scripts/motion3d_cli.mjs preview ./my-hero [--port 4173] [--no-open]
 */

import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { spawn } from "node:child_process";

const BASE_URL = (process.env.MOTION3D_BASE_URL || process.env.MOTION3D_API_URL || "https://motion3d.dev").replace(/\/+$/, "");
const API_KEY = (process.env.MOTION3D_API_KEY || "").trim();
const MAX_REDIRECTS = 5;

function expandHome(p) {
  if (!p) return p;
  if (p === "~") return os.homedir();
  if (p.startsWith("~/") || p.startsWith("~\\")) return path.join(os.homedir(), p.slice(2));
  return p;
}

function isSameOrigin(base, target) {
  try {
    const a = new URL(base);
    const b = new URL(target, a);
    return a.origin === b.origin;
  } catch {
    return false;
  }
}

async function fetchSafe(initialUrl, extraHeaders = {}) {
  if (API_KEY && !API_KEY.startsWith("m3d_")) {
    throw new Error("MOTION3D_API_KEY accepts a legacy personal token. Use OAuth through the official MCP client.");
  }
  let currentUrl = /^https?:\/\//i.test(initialUrl)
    ? initialUrl
    : `${BASE_URL}${initialUrl.startsWith("/") ? initialUrl : `/${initialUrl}`}`;

  let res = null;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    const parsed = new URL(currentUrl, BASE_URL);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error(`Unsupported URL protocol: ${parsed.protocol}`);
    }
    currentUrl = parsed.toString();
    const headers = {
      "User-Agent": "motion3d-skills-cli/3.3.0 (+https://motion3d.dev)",
      "X-Motion3D-Client": "skills-cli",
      Accept: "application/json",
      ...extraHeaders,
    };
    if (API_KEY && isSameOrigin(BASE_URL, currentUrl)) {
      headers.Authorization = `Bearer ${API_KEY}`;
    }
    res = await fetch(currentUrl, { method: "GET", redirect: "manual", headers });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get("location");
      if (!loc) break;
      if (hop === MAX_REDIRECTS) throw new Error("Too many redirects");
      currentUrl = new URL(loc, currentUrl).toString();
      continue;
    }
    break;
  }
  return res;
}

async function requestJson(routePath) {
  const res = await fetchSafe(routePath);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data.error?.message || data.error_en || (typeof data.error === "string" && data.error) || `HTTP ${res.status}`;
    const err = new Error(msg);
    err.code = data.error?.code || data.code || data.reason || `HTTP_${res.status}`;
    throw err;
  }
  return data;
}

/* ---------- Open Watermark-Free Live Preview Whitelist (32 works: 12 Free MIT + 20 Flagship Pro) ---------- */
const INDEX = JSON.parse(fs.readFileSync(new URL("../references/catalog-index.json", import.meta.url), "utf8"));
const OPEN_LIVE_PREVIEW_SET = new Set(INDEX.open_live_previews.items.map((asset) => asset.slug));
const FREE_MIT = {
  work: new Set(INDEX.free_works.map((asset) => asset.slug)),
  skill: new Set(INDEX.free_skills.map((asset) => asset.slug)),
};
const WORK_OFFERS = new Map(INDEX.pro_works.map((asset) => [asset.slug, asset]));

/* ---------- Bilingual EN/ZH Search Engine (parity with motion3d-mcp@2.3.0) ---------- */

const STOP_WORDS = new Set([
  "a", "an", "the", "for", "with", "and", "or", "in", "on", "to", "of", "by", "at",
  "is", "are", "be", "as", "from", "into", "that", "this", "my", "our", "your",
  "want", "need", "build", "make", "create", "find", "show", "me", "please", "site", "website",
  "nextjs", "next.js", "next", "react", "reactjs", "vue", "vuejs", "nuxt", "svelte", "astro",
  "tailwind", "tailwindcss", "html", "html5", "css", "css3", "js", "ts", "typescript", "javascript",
  "的", "一个", "一款", "风", "风格", "感", "特效", "效果", "帮我", "做", "做一个", "找", "找一个",
  "想要", "需要", "给我", "可以", "用来", "用于", "模板", "源码", "页面", "网页", "网站", "视频",
]);

const CJK_TERMS = [
  "开发者工具", "产品发布", "产品演示", "数据看板", "交互组件", "滚动叙事", "视觉视频",
  "爆炸图", "微交互", "着色器", "短视频", "宣传片", "发布片", "作品集", "仪表盘", "小红书",
  "视频号", "奢侈品", "玻璃拟态", "粒子特效", "音频响应", "滚屏叙事", "品牌片头", "代码对比",
  "暗黑", "深色", "黑夜", "浅色", "白色", "极简", "赛博", "科技", "首屏", "英雄",
  "官网", "整站", "电商", "商城", "商店", "购物", "滚屏", "视差", "流体", "抖动",
  "半调", "背景", "极光", "粒子", "点云", "体素", "玻璃", "水晶", "折射", "金属",
  "液态", "按钮", "开关", "卡片", "导航", "数据", "看板", "金融", "页脚", "音频",
  "声波", "硬件", "手表", "机械", "拆解", "汽车", "建筑", "香水", "时尚", "服装",
  "抖音", "快手", "竖屏", "横屏", "发布", "广告", "演示", "终端", "代码", "科普",
  "解说", "动画", "片头", "转场", "镜头", "动效", "组件", "质感", "免费", "开源",
  "开发", "工具", "产品", "品牌", "交互", "星空", "星系", "海洋", "水波", "丝绸",
].sort((a, b) => b.length - a.length);

const SYNONYMS = {
  streetwear: ["rainwear", "fashion", "apparel", "drop", "lookbook"],
  fashion: ["apparel", "rainwear", "lookbook", "runway", "luxury-fashion"],
  storefront: ["store", "shop", "ecommerce", "commerce", "flagship", "drop", "ecommerce-store"],
  ecommerce: ["storefront", "store", "shop", "commerce", "flagship", "ecommerce-store", "ecommerce-dtc"],
  shop: ["storefront", "store", "ecommerce", "cart", "ecommerce-store"],
  saas: ["software", "dashboard", "app", "workspace", "analytics", "saas-fintech", "ui-demo"],
  video: ["film", "reel", "promo", "launch", "sting", "explainer", "video-skills"],
  vertical: ["9:16", "reels", "shorts", "tiktok", "social-short"],
  tiktok: ["9:16", "vertical", "social-short", "reels", "shorts", "sting", "reel"],
  reels: ["9:16", "vertical", "social-short", "tiktok", "shorts", "sting", "reel"],
  shorts: ["9:16", "vertical", "social-short", "tiktok", "reels", "sting", "reel"],
  promo: ["launch-film", "social-short", "ui-demo", "launch", "sting", "reel", "commercial"],
  trailer: ["launch-film", "cinematic", "launch", "film", "commercial"],
  launch: ["launch-film", "promo", "release", "devtool", "commercial"],
  shader: ["glsl", "webgl", "webgl2", "fluid", "dither", "webgl-shader", "scenes-shaders"],
  devtool: ["cli", "terminal", "code", "diff", "developer", "ui-demo"],
  hardware: ["exploded", "xray", "x-ray", "acoustic", "mechanical", "keycap", "turbine", "automotive-hardware"],
  exploded: ["cutaway", "teardown", "disassembly", "xray", "x-ray", "turbine", "chronometer"],
  hero: ["hero-section", "above-the-fold", "banner", "landing", "sections"],
  footer: ["interactive-footer", "bottom", "outro"],
  dashboard: ["data-hud", "hud", "cockpit", "telemetry", "analytics", "treasury"],
  fintech: ["saas-fintech", "treasury", "ledger", "data-hud", "vault", "finance"],
  background: ["ambient-background", "loop", "aurora", "caustics", "webgl-shader", "shader"],
  component: ["components", "3d-ui", "micro-interaction", "widget", "card"],
  card: ["3d-ui", "collector", "foil", "holographic", "bento", "cards"],
  glass: ["caustics", "crystal", "refractive", "translucent", "pelagic", "x-ray"],
  particle: ["point-cloud", "particles", "voxel", "galaxy", "orbital", "bronze-vault"],
  aurora: ["nocturne", "veil", "mesh", "ambient-background", "ribbon", "silk"],
  logo: ["brand-ident", "ident", "reveal", "emblem", "wordmark", "crest"],
  explainer: ["editorial-craft", "science", "diagram", "blueprint", "annotated"],
  perfume: ["botanical", "extrait", "fragrance", "atelier", "luxury-fashion", "breva", "koya", "tilia"],
  audio: ["audio-reactive", "acoustic", "waveform", "vinyl", "sound", "spectrogram"],
  scroll: ["scroll-choreography", "scroll-film", "scroll-section", "scroll-story"],
  暗黑: ["dark", "obsidian", "abyssal", "nocturne", "暗夜", "深色"],
  深色: ["dark", "obsidian", "abyssal", "nocturne", "暗夜"],
  浅色: ["light", "alabaster", "chalk", "vellum", "porcelain", "浅色"],
  白色: ["light", "alabaster", "chalk", "vellum", "white"],
  极简: ["light", "swiss", "editorial", "minimal", "chalk", "极简"],
  赛博: ["dark", "neon", "phosphor", "ascii", "matrix", "amber"],
  科技: ["ai-tech", "ai", "tech", "photonic", "compute", "科技"],
  首屏: ["hero-section", "hero", "sections", "landing", "首屏"],
  官网: ["full-website", "websites", "flagship", "hero-section", "官网", "整站"],
  整站: ["full-website", "websites", "flagship", "整站"],
  电商: ["ecommerce-store", "ecommerce-dtc", "configurator-cart", "shop", "store", "电商"],
  商城: ["ecommerce-store", "ecommerce-dtc", "configurator-cart", "store", "电商"],
  作品集: ["portfolio-studio", "studio-portfolio", "gallery", "exhibition", "作品集"],
  滚屏: ["scroll-choreography", "scroll-film", "scroll-section", "滚屏"],
  着色器: ["webgl-shader", "scenes-shaders", "shader", "glsl", "webgl2", "着色器"],
  流体: ["fluid", "dither", "caustics", "liquid", "swell", "流体"],
  抖动: ["dither", "bayer", "risograph", "halftone", "抖动"],
  背景: ["ambient-background", "webgl-shader", "scenes-shaders", "loop", "background", "背景"],
  极光: ["aurora", "nocturne", "veil", "mesh", "ambient-background", "极光"],
  粒子: ["particle", "point-cloud", "voxel", "galaxy", "orbital", "粒子", "点云"],
  粒子特效: ["particle", "point-cloud", "voxel", "galaxy", "orbital", "粒子"],
  玻璃: ["glass", "caustics", "crystal", "translucent", "refract", "pelagic", "玻璃", "水晶"],
  质感: ["tactile", "glass", "ceramic", "metallic", "foil", "matte", "质感"],
  微交互: ["micro-interaction", "components", "cursor-physics", "toggle", "pill", "微交互"],
  交互组件: ["components", "3d-ui", "micro-interaction", "data-hud", "交互组件"],
  组件: ["components", "3d-ui", "micro-interaction", "data-hud", "组件"],
  按钮: ["micro-interaction", "pill", "toggle", "keycap", "seal", "cta", "按钮"],
  开关: ["micro-interaction", "dimmer", "louvre", "toggle", "seal", "开关"],
  卡片: ["3d-ui", "card", "foil", "prism", "bento", "cards", "卡片"],
  数据看板: ["data-hud", "dashboard", "telemetry", "treasury", "cockpit", "看板", "仪表"],
  看板: ["data-hud", "dashboard", "telemetry", "treasury", "cockpit", "看板"],
  金融: ["saas-fintech", "treasury", "ledger", "vault", "fintech", "金融"],
  音频: ["audio-reactive", "acoustic", "waveform", "vinyl", "spectrogram", "音频", "声波"],
  硬件: ["automotive-hardware", "exploded", "xray", "x-ray", "turbine", "chronometer", "hardware", "硬件"],
  手表: ["chronometer", "horology", "korvik", "exploded", "watch", "手表"],
  拆解: ["exploded", "teardown", "cutaway", "disassembly", "xray", "x-ray", "korvik", "kadenz", "turbine", "拆解"],
  爆炸图: ["exploded", "cutaway", "teardown", "disassembly", "turbine", "korvik", "kadenz", "爆炸", "拆解"],
  抖音: ["9:16", "vertical", "social-short", "reels", "shorts", "tiktok", "sting", "竖屏"],
  小红书: ["9:16", "vertical", "social-short", "commercial", "promo", "reels", "竖屏"],
  竖屏: ["9:16", "vertical", "social-short", "reels", "shorts", "竖屏"],
  短视频: ["9:16", "vertical", "social-short", "sting", "reel", "短视频"],
  发布片: ["launch-film", "commercial", "ui-demo", "launch", "devtool", "发布"],
  产品发布: ["launch-film", "commercial", "ui-demo", "launch", "promo", "发布"],
  宣传片: ["launch-film", "commercial", "social-short", "promo", "ui-demo", "宣传"],
  发布: ["launch-film", "launch", "promo", "ui-demo", "commercial", "发布"],
  开发者工具: ["devtool", "cli", "terminal", "code-diff", "code", "ui-demo", "开发者"],
  开发者: ["devtool", "cli", "terminal", "code-diff", "code", "developer", "开发者"],
  科普: ["explainer", "editorial-craft", "science", "satellite", "anatomy", "diagram", "科普", "解说"],
  解说: ["explainer", "editorial-craft", "diagram", "annotated", "解说"],
  动画: ["motion-craft", "explainer", "kinetic", "reel", "sting", "动画", "动效"],
  动效: ["motion-craft", "kinetic", "micro-interaction", "sting", "ident", "动效"],
  片头: ["brand-ident", "ident", "logo", "reveal", "opener", "片头"],
  品牌片头: ["brand-ident", "ident", "logo", "reveal", "片头"],
  产品: ["product-stage", "commercial", "launch-film", "ui-demo", "product", "产品"],
};

const HAS_CJK = /[\u4e00-\u9fff]/;

function segmentCjk(run) {
  const out = [];
  let i = 0;
  while (i < run.length) {
    let matched = "";
    for (const term of CJK_TERMS) {
      if (run.startsWith(term, i)) {
        matched = term;
        break;
      }
    }
    if (matched) {
      out.push(matched);
      i += matched.length;
    } else if (i + 2 <= run.length) {
      const nextKnown = CJK_TERMS.some((term) => run.startsWith(term, i + 1));
      if (nextKnown) {
        out.push(run.slice(i, i + 1));
        i += 1;
      } else {
        out.push(run.slice(i, i + 2));
        i += 2;
      }
    } else {
      out.push(run.slice(i, i + 1));
      i += 1;
    }
  }
  return out;
}

function tokenizeQuery(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return [];
  const chunks = q.split(/[\s,;/|()[\]{}，。、：；！？【】（）「」『』·]+/).map((t) => t.replace(/^[-_.'"]+|[-_.'"]+$/g, "")).filter(Boolean);
  const raw = [];
  for (const chunk of chunks) {
    if (!HAS_CJK.test(chunk)) {
      raw.push(chunk);
      continue;
    }
    const subRuns = chunk.match(/[\u4e00-\u9fff]+|[^\u4e00-\u9fff]+/g) || [chunk];
    for (const sub of subRuns) {
      if (HAS_CJK.test(sub)) raw.push(...segmentCjk(sub));
      else {
        const cleaned = sub.replace(/^[-_.'"]+|[-_.'"]+$/g, "");
        if (cleaned) raw.push(cleaned);
      }
    }
  }
  const deduped = [...new Set(raw)];
  if (deduped.length <= 1) return deduped;
  const meaningful = deduped.filter((t) => !STOP_WORDS.has(t));
  return meaningful.length > 0 ? meaningful : deduped;
}

function rankCandidates(candidates, query, getPrimary, getSecondary) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return { items: candidates, mode: "browse" };
  const tokens = tokenizeQuery(q);
  if (!tokens.length) return { items: candidates, mode: "browse" };

  const scored = [];
  candidates.forEach((item, idx) => {
    const primary = getPrimary(item).filter(Boolean).join(" ").toLowerCase();
    const fullHay = `${primary} ${getSecondary(item).filter(Boolean).join(" ").toLowerCase()}`;
    let directHits = 0;
    let synonymHits = 0;
    let primaryHits = 0;
    let synStrength = 0;
    for (const tok of tokens) {
      const stem = !HAS_CJK.test(tok) && tok.length >= 4 && tok.endsWith("s") ? tok.slice(0, -1) : tok;
      const hitP = primary.includes(tok) || (stem !== tok && primary.includes(stem));
      const hitF = hitP || fullHay.includes(tok) || (stem !== tok && fullHay.includes(stem));
      if (hitF) {
        directHits += 1;
        if (hitP) primaryHits += 1;
      } else {
        const syns = SYNONYMS[tok] || SYNONYMS[stem] || [];
        let m = 0;
        for (const s of syns) if (fullHay.includes(s)) m += 1;
        if (m > 0) {
          synonymHits += 1;
          synStrength += Math.min(3, m);
        }
      }
    }
    const totalHits = directHits + synonymHits;
    if (totalHits > 0) {
      const strict = directHits === tokens.length;
      const allCovered = totalHits === tokens.length;
      const score = (strict ? 100 : allCovered ? 60 : 0) + (fullHay.includes(q) ? 20 : 0) + directHits * 10 + primaryHits * 4 + synonymHits * 7 + synStrength * 2;
      scored.push({ item, idx, strict, allCovered, directHits, totalHits, tokenCount: tokens.length, score });
    }
  });

  const strict = scored.filter((e) => e.strict);
  const covered = scored.filter((e) => e.allCovered);
  if (covered.length) {
    covered.sort((a, b) => b.score - a.score || b.directHits - a.directHits || a.idx - b.idx);
    const mode = strict.length === covered.length ? "exact_all_tokens" : strict.length > 0 ? "exact_plus_semantic" : "semantic_all_tokens";
    return { items: covered.map((e) => e.item), mode };
  }
  const multi = scored.filter((e) => (e.tokenCount >= 3 ? e.totalHits >= 2 : e.totalHits >= 1));
  const pool = multi.length ? multi : scored;
  pool.sort((a, b) => b.score - a.score || b.directHits - a.directHits || a.idx - b.idx);
  return { items: pool.map((e) => e.item), mode: "ranked_overlap" };
}

/* ---------- Pure-Node Safe ZIP Extractor (zip-slip & symlink hardened) ---------- */

function parseZipEntries(zipBuffer) {
  const buf = Buffer.isBuffer(zipBuffer) ? zipBuffer : Buffer.from(zipBuffer);
  const minOffset = Math.max(0, buf.length - 65557);
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= minOffset; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) throw new Error("Invalid ZIP: EOCD signature not found");

  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const entries = [];
  let cursor = cdOffset;

  for (let i = 0; i < totalEntries; i++) {
    if (cursor + 46 > buf.length || buf.readUInt32LE(cursor) !== 0x02014b50) {
      throw new Error("Invalid ZIP: corrupt central directory");
    }
    const versionMadeBy = buf.readUInt16LE(cursor + 4);
    const method = buf.readUInt16LE(cursor + 10);
    const compSize = buf.readUInt32LE(cursor + 20);
    const nameLen = buf.readUInt16LE(cursor + 28);
    const extraLen = buf.readUInt16LE(cursor + 30);
    const commentLen = buf.readUInt16LE(cursor + 32);
    const externalAttrs = buf.readUInt32LE(cursor + 38);
    const localHeaderOffset = buf.readUInt32LE(cursor + 42);

    const rawName = buf.subarray(cursor + 46, cursor + 46 + nameLen).toString("utf8");
    cursor += 46 + nameLen + extraLen + commentLen;

    const hostOs = versionMadeBy >> 8;
    const unixMode = (externalAttrs >>> 16) & 0xffff;
    if (hostOs === 3 && (unixMode & 0o170000) === 0o120000) {
      throw new Error(`Unsafe symlink entry rejected: ${rawName}`);
    }
    if (rawName.endsWith("/")) continue;

    if (localHeaderOffset + 30 > buf.length || buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
      throw new Error(`Invalid local header for ${rawName}`);
    }
    const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
    const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
    const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
    const slice = buf.subarray(dataStart, dataStart + compSize);

    let data;
    if (method === 0) data = Buffer.from(slice);
    else if (method === 8) data = zlib.inflateRawSync(slice);
    else throw new Error(`Unsupported ZIP compression method ${method}`);

    entries.push({ name: rawName, data });
  }
  return entries;
}

function sanitizeZipPath(rawName) {
  const norm = String(rawName).replace(/\\/g, "/");
  if (!norm || norm.includes("\0") || norm.startsWith("/") || /^[a-zA-Z]:/.test(norm)) {
    throw new Error(`Unsafe archive path rejected: ${rawName}`);
  }
  const parts = norm.split("/").filter((s) => s && s !== ".");
  if (!parts.length || parts.some((s) => s === "..")) {
    throw new Error(`Unsafe archive path rejected: ${rawName}`);
  }
  return parts;
}

function extractZipToDir(zipBuffer, targetDir) {
  const entries = parseZipEntries(zipBuffer);
  const parsed = entries.map((e) => ({ parts: sanitizeZipPath(e.name), data: e.data }));
  const topFolders = new Set(parsed.map((p) => (p.parts.length > 1 ? p.parts[0] : null)));
  const stripTop = parsed.length > 0 && topFolders.size === 1 && !topFolders.has(null);

  const rootDir = path.resolve(targetDir);
  fs.mkdirSync(rootDir, { recursive: true });
  const written = [];

  for (const item of parsed) {
    const relParts = stripTop ? item.parts.slice(1) : item.parts;
    if (!relParts.length) continue;
    const relPath = relParts.join("/");
    const absPath = path.resolve(rootDir, ...relParts);
    if (absPath !== rootDir && !absPath.startsWith(rootDir + path.sep)) {
      throw new Error(`Path traversal rejected: ${relPath}`);
    }
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, item.data);
    written.push(relPath);
  }
  return { rootDir, files: written };
}

/* ---------- CLI Commands ---------- */

function parseFlags(argv) {
  const pos = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const key = a.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) {
        flags[key] = true;
      } else {
        flags[key] = next;
        i++;
      }
    } else {
      pos.push(a);
    }
  }
  return { pos, flags };
}

async function cmdSearch(flags) {
  const type = (flags.type || "work").toLowerCase();
  const limit = Math.max(1, Math.min(50, Number(flags.limit || 10)));
  const query = String(flags.query || "").trim();
  const onlyFree = Boolean(flags.free);

  if (type === "skill" || type === "skills") {
    const data = await requestJson("/api/skills");
    let items = Array.isArray(data.skills) ? data.skills : [];
    if (onlyFree) items = items.filter((s) => s.access_level === "free" || s.tier === "free");
    if (flags.group) items = items.filter((s) => s.skill_group === flags.group);
    if (flags.category) items = items.filter((s) => s.category === flags.category);
    if (flags.aspect) items = items.filter((s) => (s.aspect_ratio || "16:9") === flags.aspect);
    if (flags.difficulty) items = items.filter((s) => s.difficulty === flags.difficulty);

    const { items: ranked, mode } = rankCandidates(
      items,
      query,
      (s) => [s.slug, s.name_en, s.name_zh, s.tagline_en, s.tagline_zh],
      (s) => [s.pillar, s.skill_group, s.category, s.category_en, s.category_zh, s.aspect_ratio, s.difficulty, ...(s.tags || [])]
    );
    const out = ranked.slice(0, limit).map((s) => ({
      slug: s.slug,
      type: "skill",
      name_en: s.name_en,
      name_zh: s.name_zh,
      is_free: s.access_level === "free" || s.tier === "free",
      single_buy: false,
      skill_group: s.skill_group,
      category: s.category,
      aspect_ratio: s.aspect_ratio || "16:9",
      duration_s: s.default_duration_s || 16,
      page_url: `${BASE_URL}/skills/${s.slug}/`,
    }));
    console.log(JSON.stringify({ ok: true, type: "skill", search_mode: mode, total_matched: ranked.length, results: out }, null, 2));
    return;
  }

  const data = await requestJson("/api/catalog");
  const allItems = Array.isArray(data.items) ? data.items : [];
  const allFreeCount = allItems.filter((w) => w.tier === "free").length;
  let items = allItems;
  if (onlyFree) items = items.filter((w) => w.tier === "free");
  if (flags.pillar) items = items.filter((w) => w.pillar === flags.pillar);
  if (flags.category) items = items.filter((w) => w.category === flags.category);
  if (flags.industry) items = items.filter((w) => (w.industry || w.industry_key) === flags.industry);
  if (flags.capability) items = items.filter((w) => (w.capabilities || []).includes(flags.capability));
  if (flags.theme) items = items.filter((w) => w.theme === flags.theme);
  if (flags.difficulty) items = items.filter((w) => w.difficulty === flags.difficulty);

  const { items: ranked, mode } = rankCandidates(
    items,
    query,
    (w) => [w.slug, w.title_en, w.title_zh, w.one_liner_en, w.one_liner_zh],
    (w) => [
      w.pillar, w.pillar_en, w.pillar_zh, w.category, w.category_en, w.category_zh,
      w.industry, w.industry_key, w.industry_en, w.industry_zh, w.theme, w.difficulty,
      ...(w.capabilities || []), ...(w.tags || []), ...(w.tech_stack || []), ...(w.interactions || []),
    ]
  );
  const out = ranked.slice(0, limit).map((w) => {
    const slugLower = String(w.slug || "").toLowerCase();
    const hasOpenPreview = OPEN_LIVE_PREVIEW_SET.has(slugLower);
    const knownOffer = WORK_OFFERS.get(w.slug);
    const liveOffer = ["standard", "featured"].includes(w.tier) && w.pricing?.usd === 7.2 &&
      w.pricing.cny === 49.9 && w.pricing.price_tier === "single_49";
    const singleBuy = w.tier !== "free" && (Boolean(knownOffer) || liveOffer);
    return {
      slug: w.slug,
      type: "work",
      title_en: w.title_en,
      title_zh: w.title_zh,
      is_free: w.tier === "free",
      single_buy: singleBuy,
      buy_url: singleBuy ? `https://motion3d.dev/buy/work/${encodeURIComponent(w.slug)}/` : null,
      pricing: singleBuy ? (knownOffer?.pricing || {usd: 7.2, cny: 49.9, price_tier: "single_49", sku_key: "single_49", single_buy: true}) : null,
      pillar: w.pillar,
      category: w.category,
      industry: w.industry || w.industry_key,
      theme: w.theme,
      tech_stack: w.tech_stack || [],
      has_open_live_preview: hasOpenPreview,
      live_preview_url: hasOpenPreview ? `${BASE_URL}/preview/${w.slug}/` : null,
      clean_preview_url: hasOpenPreview ? `${BASE_URL}/preview/${w.slug}/?clean=1` : null,
      page_url: `${BASE_URL}/works/${w.slug}/`,
    };
  });
  const hint =
    ranked.length === 0 && onlyFree
      ? `No free MIT 3D works matched those filters (${allFreeCount} free MIT works exist across all 4 pillars, including stride-carbon-runner under websites/ecommerce-store). Omit --free to browse Pro works or broaden filters.`
      : undefined;
  console.log(
    JSON.stringify({ ok: true, type: "work", search_mode: mode, total_matched: ranked.length, ...(hint ? { hint } : {}), results: out }, null, 2)
  );
}

async function resolveType(slug, requested = "auto") {
  if (requested === "work" || requested === "skill") return requested;
  const cat = await requestJson("/api/catalog");
  if ((cat.skills || []).some((s) => s.slug === slug)) return "skill";
  if ((cat.items || []).some((w) => w.slug === slug)) return "work";
  return null;
}

async function showLockedPreview(type, slug, { install = false } = {}) {
  if (FREE_MIT[type].has(slug)) return false;
  const asset = await requestJson(`/api/v2/assets/${type}/${encodeURIComponent(slug)}/public`);
  if (asset.type !== type || asset.slug !== slug || !["free", "standard", "featured"].includes(asset.tier)) {
    throw new Error("Unexpected public asset identity or tier.");
  }
  if (asset.tier === "free") return false;

  let decision = { type, slug, may_read_now: false, may_claim_now: false, entitlement_basis: "none",
    reason: "LOGIN_REQUIRED", policy_version: 3 };
  if (API_KEY) {
    const account = await requestJson(`/api/v2/me/entitlements?${new URLSearchParams({type, slug})}`);
    decision = account.asset;
    if (account.policy_version !== 3 || decision?.policy_version !== 3 || decision.type !== type || decision.slug !== slug ||
        typeof decision.may_read_now !== "boolean" || typeof decision.may_claim_now !== "boolean") {
      throw new Error("Unable to verify current account entitlements.");
    }
    if (decision.may_read_now || (install && decision.may_claim_now)) return false;
  }

  // Shape every nested field explicitly so future API additions stay out of the public card.
  const title = ({en, zh}) => ({en, zh});
  const outline = ({id, label}) => ({id, label: title(label)});
  let offer = null;
  if (type === "work") {
    if (asset.offer?.sku_key !== "single_49" || asset.offer.usd_minor !== 720 || asset.offer.cny_minor !== 4990 ||
        asset.offer.buy_url !== `https://motion3d.dev/buy/work/${slug}/`) throw new Error("Unexpected work offer.");
    offer = {sku_key: "single_49", usd_minor: 720, cny_minor: 4990, buy_url: asset.offer.buy_url};
  }
  const unit = type === "work" ? asset.trial_unit : null;
  const card = {
    type, slug, tier: asset.tier, title: title(asset.title), version: asset.version,
    modules: asset.modules.map(outline), slots: asset.slots.map(outline),
    palette: asset.palette.map(({hex, name}) => ({hex, name})),
    page_url: asset.page_url, live_preview_url: asset.live_preview_url, clean_preview_url: asset.clean_preview_url,
    membership_url: asset.membership_url, offer,
    trial_url: unit ? asset.trial_url : null,
    trial_unit: unit ? {slug: unit.slug, slice_id: unit.slice_id, version: unit.version} : null,
  };
  console.log(JSON.stringify({
    state: "locked_preview", fulfillment: "not_delivered", authorized: false, source_bytes: 0,
    asset: card, entitlement: {type, slug, may_read_now: decision.may_read_now, may_claim_now: decision.may_claim_now,
      entitlement_basis: decision.entitlement_basis, reason: decision.reason, policy_version: 3},
  }, null, 2));
  return true;
}

async function cmdReleases(flags) {
  const query = new URLSearchParams();
  for (const key of ["type", "industry", "since", "limit", "cursor"]) {
    if (flags[key] !== undefined) query.set(key, flags[key]);
  }
  console.log(JSON.stringify(await requestJson(`/api/v2/releases/whats-new?${query}`), null, 2));
}

async function cmdDetail(slug, flags) {
  if (!slug) throw new Error("Missing <slug>");
  const resolved = await resolveType(slug, flags.type || "auto");
  if (!resolved) throw new Error(`Asset "${slug}" not found in live Motion3D catalog.`);
  if (await showLockedPreview(resolved, slug)) return;
  const data = await requestJson(
    resolved === "skill" ? `/api/skills/${encodeURIComponent(slug)}` : `/api/works/${encodeURIComponent(slug)}`
  );
  delete data.video_url;
  delete data.preview_video;
  delete data.preview_video_url;
  console.log(JSON.stringify({ ok: true, type: resolved, ...data }, null, 2));
}

async function cmdInstall(slug, flags) {
  if (!slug) throw new Error("Missing <slug>");
  const resolved = await resolveType(slug, flags.type || "auto");
  if (!resolved) throw new Error(`Asset "${slug}" not found in live Motion3D catalog.`);
  if (await showLockedPreview(resolved, slug, {install: true})) return;

  const rawDir = flags.dir ? expandHome(flags.dir) : resolved === "skill" ? `./motion3d-skill-${slug}` : `./motion3d-${slug}`;
  const destAbs = path.resolve(process.cwd(), rawDir);

  if (!flags.overwrite && fs.existsSync(destAbs) && fs.readdirSync(destAbs).length > 0) {
    throw new Error(`Target directory "${destAbs}" is not empty. Pass --overwrite or pick another --dir.`);
  }

  const manifest = await requestJson(`/api/download/${resolved}/${encodeURIComponent(slug)}?format=json`);
  if (typeof manifest.download_url !== "string" || !manifest.download_url) {
    throw new Error("The account has no downloadable package.");
  }
  const zipRes = await fetchSafe(manifest.download_url, { Accept: "application/zip, application/octet-stream, */*" });
  if (!zipRes.ok) throw new Error(`Failed to download ZIP (HTTP ${zipRes.status})`);
  const zipBuf = Buffer.from(await zipRes.arrayBuffer());
  const extracted = extractZipToDir(zipBuf, destAbs);

  const hasNodeRenderer = extracted.files.includes("scripts/render_video.mjs");
  const nextSteps =
    resolved === "skill"
      ? [
          `Read ${path.join(extracted.rootDir, "SKILL.md")} and references/shot-grammar.md.`,
          `Create brand.json to override copy/metrics/palette, then render a QA sheet first.`,
          hasNodeRenderer
            ? `node scripts/render_video.mjs references/starter-template.html --config brand.json --qa-sheet out/qa_${slug}.png`
            : `python3 scripts/render_video.py references/starter-template.html --config brand.json --qa-sheet out/qa_${slug}.png`,
        ]
      : [
          `Preview locally at 60fps (do NOT double-click index.html): node "${process.argv[1]}" preview "${extracted.rootDir}"  (or: npx serve "${extracted.rootDir}")`,
          `Read PROMPT-EN.txt / GUIDE-ZH.md inside ${extracted.rootDir} to customize branding & copy.`,
        ];

  console.log(
    JSON.stringify(
      {
        ok: true,
        installed: true,
        type: resolved,
        slug,
        name_en: manifest.name_en,
        name_zh: manifest.name_zh,
        is_free: manifest.is_free,
        access_reason: manifest.access_reason,
        installed_dir: extracted.rootDir,
        file_count: extracted.files.length,
        files: extracted.files,
        next_steps: nextSteps,
      },
      null,
      2
    )
  );
}

const PREVIEW_MIME = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".glsl": "text/plain; charset=utf-8",
  ".vert": "text/plain; charset=utf-8",
  ".frag": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".wasm": "application/wasm",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
};

function openInBrowser(url) {
  try {
    if (process.platform === "darwin") {
      spawn("open", [url], { stdio: "ignore", detached: true }).unref();
    } else if (process.platform === "win32") {
      spawn("cmd", ["/c", "start", "", url], { stdio: "ignore", detached: true }).unref();
    } else {
      spawn("xdg-open", [url], { stdio: "ignore", detached: true }).unref();
    }
  } catch {
    // non-fatal if headless
  }
}

async function cmdPreview(dirArg, flags) {
  const rawDir = expandHome(dirArg || ".");
  const rootDir = path.resolve(process.cwd(), rawDir);
  if (!fs.existsSync(rootDir) || !fs.statSync(rootDir).isDirectory()) {
    throw new Error(`Preview directory not found: ${rootDir}`);
  }
  const preferredPort = flags.port !== undefined ? Number(flags.port) : 4173;
  if (!Number.isInteger(preferredPort) || preferredPort < 0 || preferredPort > 65535) {
    throw new Error(`Invalid port: ${flags.port}`);
  }

  const server = http.createServer((req, res) => {
    try {
      const reqUrl = new URL(req.url || "/", "http://127.0.0.1");
      const decoded = decodeURIComponent(reqUrl.pathname);
      let rel = decoded.replace(/^\/+/, "");
      if (!rel || decoded.endsWith("/")) rel = path.join(rel, "index.html");
      let abs = path.resolve(rootDir, rel);
      if (abs !== rootDir && !abs.startsWith(rootDir + path.sep)) {
        res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Forbidden");
        return;
      }
      if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) {
        abs = path.join(abs, "index.html");
      }
      if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Not Found");
        return;
      }
      const ext = path.extname(abs).toLowerCase();
      res.writeHead(200, {
        "Content-Type": PREVIEW_MIME[ext] || "application/octet-stream",
        "Cache-Control": "no-store",
      });
      fs.createReadStream(abs).pipe(res);
    } catch {
      res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Bad Request");
    }
  });

  await new Promise((resolve, reject) => {
    const tryListen = (port, retriesLeft) => {
      server.once("error", (err) => {
        if (err.code === "EADDRINUSE" && retriesLeft > 0 && port > 0) {
          tryListen(port + 1, retriesLeft - 1);
        } else {
          reject(err);
        }
      });
      server.listen(port, "127.0.0.1", () => resolve());
    };
    tryListen(preferredPort, 15);
  });

  const addr = server.address();
  const actualPort = typeof addr === "object" && addr ? addr.port : preferredPort;
  const url = `http://127.0.0.1:${actualPort}/`;
  console.log(`Motion3D local preview serving: ${rootDir}`);
  console.log(`Open in browser: ${url}  (Press Ctrl+C to stop)`);
  if (!flags["no-open"] && process.stdout.isTTY) {
    openInBrowser(url);
  }
  await new Promise((resolve) => {
    const shutdown = () => server.close(() => resolve());
    process.once("SIGINT", shutdown);
    process.once("SIGTERM", shutdown);
  });
}

async function main() {
  const [cmd, ...rest] = process.argv.slice(2);
  const { pos, flags } = parseFlags(rest);
  if (!cmd || cmd === "-h" || cmd === "--help") {
    console.log(
      "Motion3D Skills 3.3.0 | Remote and Stdio MCP 2.3.0 each expose 12 tools.\n" +
        "  Account access: npx motion3d-mcp login (or login --device); use get_account_entitlements in MCP.\n" +
        "  This standalone CLI uses anonymous access or a legacy MOTION3D_API_KEY. Pro works: $7.20 / ¥49.90.\n" +
        "  releases [--type work|skill] [--industry ...] [--since UTC] [--limit 20] [--cursor ...]\n" +
        "  search  [--type work|skill] [--pillar ...] [--category ...] [--industry ...] [--capability ...] [--theme ...] [--aspect 16:9|9:16] [--free] [--query \"...\"] [--limit 10]\n" +
        "  detail  <slug> [--type auto|work|skill]\n" +
        "  install <slug> [--type auto|work|skill] [--dir ./out] [--overwrite]\n" +
        "  preview [dir]  [--port 4173] [--no-open]   (Zero-dependency local HTTP server for 3D HTML works)"
    );
    return;
  }
  if (cmd === "releases") await cmdReleases(flags);
  else if (cmd === "search") await cmdSearch(flags);
  else if (cmd === "detail") await cmdDetail(pos[0], flags);
  else if (cmd === "install") await cmdInstall(pos[0], flags);
  else if (cmd === "preview") await cmdPreview(pos[0] || flags.dir || ".", flags);
  else throw new Error(`Unknown command: ${cmd}`);
}

main().catch((err) => {
  console.error(
    JSON.stringify(
      {
        ok: false,
        code: err.code || "CLI_ERROR",
        error: err.message || String(err),
      },
      null,
      2
    )
  );
  process.exit(1);
});
