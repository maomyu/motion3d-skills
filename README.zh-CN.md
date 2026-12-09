<div align="center">

[English](README.md) · **简体中文**

# Motion3D Skills v3.2（`motion3d-skills`）

**面向 AI 编程助手的新一代 WebGPU + TSL + 神经布料物理 + 3DGS 空间门户 + 双端 4K 60fps 预告片开源技能库——接上 Claude Code、Cursor、ChatGPT、DeepSeek 或 Antigravity 后，直接说中文即可落地 60fps 3D 首屏、把 40MB AI 模型压成 1MB、零费用直出 4K/1080p MP4（零外链 CDN、无需 API Key）。**

[![Version](https://img.shields.io/badge/Version-3.0.0-0ea5e9.svg)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![Remote MCP](https://img.shields.io/badge/Remote_MCP-mcp.motion3d.dev-0284c7.svg)](https://mcp.motion3d.dev/)
[![Offline Skills](https://img.shields.io/badge/离线_MIT_技能-12_套开箱即用-2563eb.svg)](#仓库内置-12-套离线-mit-技能清单)
[![Shadcn Blocks](https://img.shields.io/badge/免费_Shadcn_区块-20_个_%40motion3d-16a34a.svg)](#20-个永久免费-motion3d-shadcn-区块12-套作品--8-套-tsl-区块)
[![Live Catalog](https://img.shields.io/badge/实时全库-417%2B_套资产-7c3aed.svg)](https://motion3d.dev/zh/)

[观看 20 秒 1080p 60fps 示范片](https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4) · [中文官网](https://motion3d.dev/zh/) · [免费画廊](https://motion3d.dev/zh/free/) · [309 套视频技能](https://motion3d.dev/zh/skills/) · [8 套免费 3D 工艺 Skills](https://motion3d.dev/zh/assets/agent-skills/) · [11 款免费在线 3D 工具](https://motion3d.dev/zh/tools/)

</div>

---

## Motion3D Skills v3.2 核心升级（WebGPU/TSL + AI 视频一码三端交付）

v3.2 在四大 WebGPU 工程技能基础上新增 **`--pass beauty|clay|depth|normal` 一码三端交付**，配套 **26 个免费 `@motion3d` Shadcn 区块**（12 套作品 + 14 套 TSL 着色器）、**11 款免费在线 3D 工具**（含 AI 视频 3D 运镜预演生成器、4K 电影录制器、GLB 压缩影棚与 3DGS 传送门）及 **`motion3d-mcp`（7 大工具）** 实时检索全库 **`417+` 套资产**：

| 技术前沿 | 新增 / 升级技能 | 解决的核心工程痛点（均附 100% 离线可运行源码） |
|---|---|---|
| **1. 单代码双交付 4K 影院** | [`threejs-dual-cinema`](skills/threejs-dual-cinema/SKILL.md) *(新增)* | 一套确定性 Three.js/WebGPU/WebGL2 代码（`window.__KINO_RENDER__.seek(t)`，`max_diff === 0`）：既能用 Playwright + FFmpeg **零成本直出 4K/1080p 60fps 电影预告片**（体积光、景深焦点切换、卡点剪辑、零 AI 畸变文字），又能点击 **「Take Control」** 秒变 60fps 交互 3D 官网首屏。 |
| **2. WebGPU + TSL 节点着色器** | [`webgpu-tsl-blocks`](skills/webgpu-tsl-blocks/SKILL.md) *(新增)* | Three.js r187+ `WebGPURenderer` + `three/tsl` 实战库，彻底淘汰脆弱的 GLSL 字符串与 `onBeforeCompile`：液态玻璃折射、Fast GTAO 接触阴影、选择性 HDR 泛光、Curl-Noise Compute 粒子、全息薄膜、噪声溶解 + GLSL→TSL 迁移表 + 8 个 `@motion3d/tsl-*` 一键安装。 |
| **3. AI 3D 模型 40MB→1MB** | [`ai-glb-to-webgpu`](skills/ai-glb-to-webgpu/SKILL.md) *(新增)* | 把 **Tripo / Meshy / Hunyuan3D / Rodin** 导出的 15–40MB 臃肿模型压至 **`~1.0 MB`** 60fps 移动端首屏（`gltf-transform` Meshopt + 1024px WebP/KTX2 脚本、A–D 预算分级、居中落地归一化、5 套影棚灯箱预设 + [零登录在线 GLB 压缩器](https://motion3d.dev/tools/glb-viewer-and-compressor/)）。 |
| **4. WebGPU 神经布料物理** | [`neural-cloth-physics`](skills/neural-cloth-physics/SKILL.md) *(新增)* | 60fps 互动丝绸、高定垂坠与充气包装首屏：融合 **Apache-2.0 NeDO（~26KB FP16 WebGPU WGSL Compute 迭代势能求解器）** 架构模式 + 零依赖 **`24×24` 子步 WebGL2 XPBD 降级求解器**与球体/光标碰撞截断（附合规 `THIRD_PARTY_NOTICE.txt`）。 |
| **5. WebGL2 + WebGPU 双栈铁律** | [`threejs-60fps-craft`](skills/threejs-60fps-craft/SKILL.md) *(v3.0)* | 完整保留 7 条 WebGL2 铁律，并新增 **WebGPU + TSL 体积与生命周期铁律**：实测对比 `three.module.js`（`126.4 KB gz`）vs `three.webgpu.js`（`258.5 KB gz`）vs 未摇树 `three.webgpu.nodes.js`（**`458.6 KB gz`**），强制摇树或 Poster-First 动态导入保证首屏 JS `<= 220 KB gz`、`await renderer.init()` 防竞态泄漏与 Compute 着色器 WebGL2 降级。 |

---

## 第一步：一行命令接入你的 AI 工具（免登录 · 零 API Key）

```bash
# 方式 A：安装全部 12 套离线 MIT 技能（总路由 + 3 套起步模板 + 8 套 WebGPU/3D 工程技能）
npx skills add maomyu/motion3d-skills

# 方式 B：Claude Code 一行接入本地 MCP（motion3d-mcp@2.0.0，检索全库 417+ 套并自动解压）
claude mcp add motion3d -- npx -y motion3d-mcp

# 方式 C：免安装远程 HTTP MCP（适合 ChatGPT 网页版或快速查库）
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp
```

**Cursor / Cherry Studio（DeepSeek）/ Trae / Windsurf / Antigravity 图形界面接法：**
打开软件 **设置 → MCP → 添加 / 导入 JSON**，原样粘贴以下 7 行即可（无需 API Key）：

```json
{
  "mcpServers": {
    "motion3d": {
      "command": "npx",
      "args": ["-y", "motion3d-mcp"]
    }
  }
}
```

<details>
<summary>🔓 已有 Motion3D Pro / 终身版会员，想解锁全库 417+ 套资产？（点此展开填 API Key）</summary>

1. 登录 [motion3d.dev/zh/](https://motion3d.dev/zh/) → 头像 → **API Token（MCP / CLI）** → 生成 `m3d_...` 令牌。
2. 在 `"motion3d"` 对象里补一行 `"env": { "MOTION3D_API_KEY": "m3d_你的真实令牌" }`，或在 Claude Code 中运行：
   ```bash
   claude mcp add motion3d -e MOTION3D_API_KEY=m3d_你的真实令牌 -- npx -y motion3d-mcp
   ```
</details>

---

## 第二步：10 秒本地零依赖预览全部 7 个互动样板

```bash
git clone https://github.com/maomyu/motion3d-skills.git && cd motion3d-skills && npm run dev
```

打开 `http://127.0.0.1:3000` 即可直接体验（免 `npm install`）：
- `/dual-cinema/` — 单代码双交付：4K 预告片时间轴 + 点击 **Take Control** 自由 3D 旋转
- `/ai-glb-hero/` — 本地拖拽 GLB 2.0 审计器（A–D 分级）+ 5 套影棚灯箱预设
- `/neural-cloth/` — 60fps 实时丝绸 / 天鹅绒 / 充气锡箔布料物理互动
- `/image-to-3d-hero/` — 单图转 60fps 离线 WebGL2 2.5D 深度视差首屏
- `/dither-tide/`、`/code-diff-launch/`、`/vertical-velocity/` — 流体着色器与横/竖屏离线成片起步包

运行 `npm run verify` 一键校验全部 12 套技能完整性与零外链合规；运行 `npm run doctor` 自检本机 Chrome / FFmpeg 渲染环境。

---

## 26 个永久免费 `@motion3d` Shadcn 区块（12 套作品 + 14 套 TSL 区块）

React / Next.js / Vite 项目一行命令直接安装（免登录、免 API Key）：

```bash
npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json
npx shadcn@latest add https://motion3d.dev/r/tsl-liquid-glass.json
```

- **12 套免费 3D / WebGL 作品**：`stratum-echo`、`dither-tide`、`halftone-swell`、`pelagic-glass`、`noctis-loom`、`nocturne-veil`、`solaia-louvre`、`cairn-seal`、`maren-desk`、`stride-carbon-runner`、`tactile-3d-dock` 及 v3.0 免费首屏上新。
- **14 套免费 WebGPU + TSL 影棚区块**：`tsl-liquid-glass-card`、`tsl-fast-gtao-stage`（XeGTAO）、`tsl-chromatic-bloom-hero`（8-Pass Bloom）、`tsl-softbox-shadow`、`tsl-newton-ssr`、`tsl-taau-upscaler`、`tsl-motion-blur`、`tsl-strand-physics`、`tsl-reaction-diffusion`、`tsl-curl-fluid-compute`、`tsl-holo-foil`、`tsl-noise-dissolve`、`tsl-anisotropic-brushed`、`tsl-fresnel-caustics`。

---

## 免费与付费透明清单（全库 `417+` 套实时资产 · `motion3d-mcp@2.0.0`）

| 分类 | 永久免费 MIT（免登录） | 全库总数 | 覆盖范围 | 在线入口 |
|---|---:|---:|---|---|
| **3D 网站 / 首屏 / 组件 / 着色器** (`work`) | **12 套作品 + 14 套 TSL** | **108+** | 3D 整站、首屏、交互组件、WebGL2/WebGPU/TSL 着色器与 3DGS | [作品画廊](https://motion3d.dev/zh/templates/) |
| **视觉视频技能** (`video-skills`) | **41+ 套免费** | **309** | 商业发布片 / UI 演示 / 品牌片头 / 9:16 竖屏短视频 / 科普解说 / 镜头包 | [视频技能库](https://motion3d.dev/zh/skills/) |
| **MIT 3D 与 WebGPU 工艺技能** (`agent-skills-other`) | **8 套全免费** | **8** | `threejs-60fps-craft` v3.1 · `threejs-dual-cinema` v3.2（一码三端 `--pass`） · `webgpu-tsl-blocks` · `ai-glb-to-webgpu` · `neural-cloth-physics` · `extract-design-md` · `web-taste-100-audit` · `image-to-3d-hero` | [Agent Skills](https://motion3d.dev/zh/assets/agent-skills/) |
| **免费在线 3D 工具** (`browser-tools`) | **11 款全免费** | **11** | [AI 视频 3D 运镜生成器](https://motion3d.dev/zh/tools/3d-camera-previs/)、[4K 电影录制器](https://motion3d.dev/zh/tools/4k-cinema-recorder/)、[GLB 预览与压缩器](https://motion3d.dev/zh/tools/glb-viewer-and-compressor/)、[WebGL 首屏生成](https://motion3d.dev/zh/tools/webgl-hero-generator/)、[3D 展台](https://motion3d.dev/zh/tools/3d-showcase-mockup/)、[VFX 序列帧](https://motion3d.dev/zh/tools/vfx-flipbook-generator/)、[3D 配置器](https://motion3d.dev/zh/tools/3d-product-configurator-builder/)、[Shopify 3D 嵌入](https://motion3d.dev/zh/tools/shopify-3d-embed-generator/)、[3D 电商 TCO 计算器](https://motion3d.dev/zh/tools/3d-ecommerce-tco-calculator/)、[神经布料实验室](https://motion3d.dev/zh/tools/neural-cloth-hero-lab/)、[3DGS 空间门户](https://motion3d.dev/zh/tools/3dgs-portal-hero-builder/) | [在线工具箱](https://motion3d.dev/zh/tools/) |

---

## 仓库内置 12 套离线 MIT 技能清单

1. [`skills/motion3d`](skills/motion3d/SKILL.md) — v3.0 总调度路由 + 本地索引 + 零 MCP CLI
2. [`skills/threejs-60fps-craft`](skills/threejs-60fps-craft/SKILL.md) — WebGL2 & WebGPU/TSL 双栈 60fps 性能铁律（v3.0）
3. [`skills/threejs-dual-cinema`](skills/threejs-dual-cinema/SKILL.md) — 单代码双交付：4K 60fps 预告片 + Take Control 交互 3D 首屏 *(NEW)*
4. [`skills/webgpu-tsl-blocks`](skills/webgpu-tsl-blocks/SKILL.md) — Three.js r187+ WebGPU & TSL 节点着色器实战库 *(NEW)*
5. [`skills/ai-glb-to-webgpu`](skills/ai-glb-to-webgpu/SKILL.md) — Tripo / Meshy / Hunyuan3D / Rodin 40MB→1MB 压缩与影棚首屏 *(NEW)*
6. [`skills/neural-cloth-physics`](skills/neural-cloth-physics/SKILL.md) — NeDO FP16 WGSL Compute + WebGL2 XPBD 双引擎布料物理 *(NEW)*
7. [`skills/extract-design-md`](skills/extract-design-md/SKILL.md) — 参考网页/截图 → 严谨 `DESIGN.md` 规范提取
8. [`skills/web-taste-100-audit`](skills/web-taste-100-audit/SKILL.md) — 100 分去 AI 味与移动端 390px 溢出审计
9. [`skills/image-to-3d-hero`](skills/image-to-3d-hero/SKILL.md) — 单图转 60fps 离线 WebGL2 2.5D 深度视差首屏
10. [`skills/code-diff-devtool-launch`](skills/code-diff-devtool-launch/SKILL.md) — 16:9 20s 开发者工具发布片离线起步包
11. [`skills/vertical-velocity-sting`](skills/vertical-velocity-sting/SKILL.md) — 9:16 12s 抖音/小红书竖屏快闪片离线起步包
12. [`skills/dither-tide-shader`](skills/dither-tide-shader/SKILL.md) — 60fps 四色有序抖动 WebGL2 流体着色器（React + 原生）

---

## 更多链接

- **英文完整文档**：[README.md](README.md)
- **官方 MCP 仓库**：[maomyu/motion3d-mcp](https://github.com/maomyu/motion3d-mcp)（v2.0.0）
- **开源协议**：[MIT License](LICENSE)（`neural-cloth-physics` 附带 Apache-2.0 `THIRD_PARTY_NOTICE.txt`）
