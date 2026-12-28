<div align="center">

[English](README.md) · **简体中文**

# Motion3D Skills v3.5（`motion3d-skills`）

**面向 AI 编程助手的新一代 3D 官网与 60fps 商业宣传片开源技能库（14 套全离线 MIT 技能，含全新 Mori 30 秒 60fps 实木桌面 3D 折叠屏 App 旗舰大片 `mori-desk-foldable-promo`）——接上 Claude Code、Cursor、ChatGPT、DeepSeek 或 Antigravity 后，直接说中文即可落地 60fps 3D 首屏、把 40MB AI 模型压成 1MB、零费用直出 4K/1080p 有声 MP4（零外链 CDN、无需 API Key）。**

[![Version](https://img.shields.io/badge/Version-3.5.0-0ea5e9.svg)](package.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![Remote MCP](https://img.shields.io/badge/Remote_MCP-mcp.motion3d.dev-0284c7.svg)](https://mcp.motion3d.dev/)
[![Offline Skills](https://img.shields.io/badge/离线_MIT_技能-14_套开箱即用-2563eb.svg)](#仓库内置-14-套离线-mit-技能清单)
[![Shadcn Blocks](https://img.shields.io/badge/免费_Shadcn_区块-26_个_%40motion3d-16a34a.svg)](#26-个永久免费-motion3d-shadcn-区块12-套作品--14-套-tsl-区块)
[![Live Catalog](https://img.shields.io/badge/实时全库-430_套资产-7c3aed.svg)](https://motion3d.dev/zh/)

[观看 20 秒 1080p 60fps 示范片](https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4) · [统一工作台 / AI 两步接入](https://motion3d.dev/zh/studio/?mode=ai) · [中文官网](https://motion3d.dev/zh/) · [免费画廊](https://motion3d.dev/zh/free/) · [310 套视频技能](https://motion3d.dev/zh/skills/) · [8 套免费 3D 工艺 Skills](https://motion3d.dev/zh/assets/agent-skills/) · [13 款免费在线 3D 工具](https://motion3d.dev/zh/tools/) · [MCP v2.7 配置](https://motion3d.dev/zh/mcp/)

</div>

---

## Motion3D Skills v3.5

3.5.0 版正式开源 **`mori-desk-foldable-promo`**（30.0s 60fps 纯离线 Three.js r187 实木桌面 3D 折叠屏 App 宣传片，含 16 采样 GPU 线性光动态模糊、8 套桌面皮肤与 108 BPM CC0-1.0 铜管原声）并同步对齐 **`motion3d-mcp@2.7.0`**（本地 **17 工具** / 远程 **13 工具**，站内 **430 套资产**：120 套 3D 官网 + 310 套视频 Skills）。仓内的 **14 套 MIT 技能**覆盖以下制作流程：

| 技术前沿 | 新增 / 升级技能 | 解决的核心工程痛点（均附 100% 离线可运行源码） |
|---|---|---|
| **0. 3D 折叠屏商业宣传片** | [`mori-desk-foldable-promo`](skills/mori-desk-foldable-promo/SKILL.md) *(v5.0 · 新增)* | **30.0s @ 60fps 实木桌面 3D 折叠屏 App 大片**：纯离线 Three.js r187 WebGL2，含真实 3D 折叠铰链展开、钛合金手机、3D 浮空交互卡片、**16 采样 `RGBA16F` GPU 线性光动态模糊**、**8 套通过 WCAG 实测的桌面皮肤**与 **108 BPM CC0-1.0 铜管原声母带**（附完整 `MUSIC_LICENSE_PROVENANCE.json` 与 `beat_grid.json`）。 |
| **1. 一码三端 4K 影院** | [`threejs-dual-cinema`](skills/threejs-dual-cinema/SKILL.md) *(v3.2)* | 一套确定性 Three.js r187+ WebGPU/TSL / WebGL2 代码（`window.__KINO_RENDER__.seek(t)`，`max_diff === 0` + `--pass beauty\|clay\|depth\|normal` + `--flicker-audit` + 可选纯 MIT `animejs@^5.0.1`）：同时交付 **60fps「Take Control」交互 3D 首屏**、**零成本 4K/1080p 60fps H.264 MP4 预告片**，以及 **AI 视频防透底素模/深度/法线运镜母带**。 |
| **2. WebGPU + TSL 节点着色器** | [`webgpu-tsl-blocks`](skills/webgpu-tsl-blocks/SKILL.md) *(v3.1)* | Three.js r187+ `WebGPURenderer` + `three/tsl` 实战库，彻底淘汰脆弱的 GLSL 字符串与 `onBeforeCompile`：覆盖 **14 个免费 MIT `@motion3d/tsl-*` Shadcn 区块**（Zone A 零 Compute：液态玻璃、XeGTAO、`8-Pass Bloom`、Newton SSR、TAAU、全息薄膜、噪声溶解、体积丁达尔、涟漪折射；Zone B Compute：柔光箱阴影、运动模糊、Curl 粒子、软绳物理、反应扩散）+ 可选纯 MIT `animejs@^5.0.1` + GLSL→TSL 迁移表。 |
| **3. AI 3D 模型 40MB→1MB + `.bake`** | [`ai-glb-to-webgpu`](skills/ai-glb-to-webgpu/SKILL.md) *(v3.1)* | 把 **Tripo / Meshy / Hunyuan3D / Rodin** 导出的 15–40MB 臃肿模型压至 **`~1.0 MB`** 60fps 移动端首屏（`gltf-transform` Meshopt + 1024px WebP/KTX2 脚本、A–D 预算分级、居中落地归一化、v3.1 刚体 **`.bake` 预烘焙多弹跳间接光与接触阴影**、5 套影棚灯箱预设 + [零登录在线 GLB 压缩器](https://motion3d.dev/tools/glb-viewer-and-compressor/)）。 |
| **4. WebGPU 神经布料物理** | [`neural-cloth-physics`](skills/neural-cloth-physics/SKILL.md) *(v3.0)* | 60fps 互动丝绸、高定垂坠与充气包装首屏：融合 **Apache-2.0 NeDO（~26KB FP16 WebGPU WGSL Compute 迭代势能求解器）** 架构模式 + 零依赖 **`24×24` 子步 WebGL2 XPBD 降级求解器**与球体/光标碰撞截断（附合规 `THIRD_PARTY_NOTICE.txt`）。 |
| **5. WebGL2 + WebGPU 双栈铁律** | [`threejs-60fps-craft`](skills/threejs-60fps-craft/SKILL.md) *(v3.1 · 40 项清单)* | 完整保留 7 条 WebGL2 铁律，并新增 **`GPUTierDetector` 四档硬件自动分级**（`desktop`/`mobile`/`weak`/`fallback`）与 **WebGPU + TSL 体积与生命周期铁律**：实测对比 `three.module.js`（`126.4 KB gz`）vs `three.webgpu.js`（`258.5 KB gz`）vs 未摇树 `three.webgpu.js + three.tsl.js`（**`464.8 KB gz`**），强制摇树或 Poster-First 动态导入保证首屏 JS `<= 220 KB gz`、`await renderer.init()` + `await renderer.compileAsync()` 防竞态与白闪、Compute 着色器 WebGL2 降级。 |

---

## 第一步：一行命令接入你的 AI 工具（免登录 · 零 API Key）

```bash
# 方式 A：安装全部 13 套离线 MIT 技能（总路由 + 4 套起步模板含 cinema-breakdown-reel + 8 套 WebGPU/3D 工程技能）
npx skills add maomyu/motion3d-skills

# 方式 A2：原生 Claude Code Plugin 插件市场一键安装（在 Claude Code 会话内执行）
/plugin marketplace add maomyu/motion3d-skills
/plugin install motion3d-skills@motion3d-skills

# 方式 B：一行自动配置本地 MCP（motion3d-mcp@2.5.0 · 16 本地 / 12 远程工具 · 自动合并并生成 .bak 备份）
npx motion3d-mcp setup claude-code   # 支持：claude-code | cursor | codex | windsurf | antigravity | cline

# 方式 C：Claude Code 直连本地 Stdio 或免安装远程 HTTP MCP
claude mcp add motion3d -- npx -y motion3d-mcp
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp
```

想要可视化两步引导？直接打开 **[motion3d.dev/zh/studio/?mode=ai](https://motion3d.dev/zh/studio/?mode=ai)** 复制对应客户端的配置与开场提示词。**Cursor / Cherry Studio（DeepSeek）/ Trae / Windsurf / Antigravity 手动图形界面接法：**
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

### 登录账号、确认权益与交付

支持 OAuth 2.1 的远程客户端可直接连接，在 Motion3D 官网登录并同意授权。终端运行 `npx motion3d-mcp login`。没有本机浏览器时运行 `npx motion3d-mcp login --device`，在浏览器核对并确认设备码。旧个人令牌仍可通过 `activate` 使用。独立 Skills CLI 支持旧版 `MOTION3D_API_KEY`，OAuth 会话使用官方 MCP 客户端。

在 AI 接入页按提示首次调用工具。带配对码的 `list_motion3d_tools` 或 `search_motion3d_works` 返回非空结果后，页面亮绿灯。调用 `get_account_entitlements` 可以查看会员计划和本月试读余量，同时传入 `type` 与 `slug` 可以查单项权益。查询本身不扣次数。

未解锁时，预览卡会显示公开模块、可替换槽位、色板与可选动作。支持 MCP Apps 的宿主显示卡片，其他宿主显示等价文字。全部 **119+ 套公开 3D 作品**均已开放无水印实时预览（`/preview/<slug>/?clean=1`），其中 **107 套 Pro 作品**商用源码均可用 **$7.20 / ¥49.90** 单买，沿卡片的 `offer.buy_url` 结账，订单发权后可重新领取。268 套 Pro 视频技能由会员领取。免费登录账号在上海时区每个自然月可确认领取一次精选 Pro 作品的独立教学切片，当月重读同一单元免扣次数。

商业上新 Feed 可按行业查看版本记录。单买用户或有效会员可以为甲方项目按作品版本和项目别名签发商用凭证。会员还能把渲染图或 MP4 做成具有到期时间、可撤销的私有品牌审片链接。[AI 接入](https://motion3d.dev/zh/studio/?mode=ai) · [单买示例](https://motion3d.dev/zh/buy/work/chronos-atelier-film/) · [商业上新 Feed](https://motion3d.dev/api/v2/releases/whats-new)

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

运行 `npm run verify` 一键校验全部 13 套技能完整性与零外链合规；运行 `npm run doctor` 自检本机 Chrome / FFmpeg 渲染环境。

---

## 26 个永久免费 `@motion3d` Shadcn 区块（12 套作品 + 14 套 TSL 区块）

React / Next.js / Vite 项目一行命令直接安装（免登录、免 API Key）：

```bash
npx shadcn@latest add https://motion3d.dev/r/stratum-echo.json
npx shadcn@latest add https://motion3d.dev/r/tsl-liquid-glass-card.json
```

- **12 套免费 3D / WebGL 作品**：`neural-silk-hero`、`stratum-echo`、`dither-tide`、`halftone-swell`、`pelagic-glass`、`noctis-loom`、`nocturne-veil`、`solaia-louvre`、`cairn-seal`、`maren-desk`、`stride-carbon-runner`、`tactile-3d-dock`。
- **14 套免费 WebGPU + TSL 影棚区块**：`tsl-liquid-glass-card`、`tsl-fast-gtao-stage`（XeGTAO）、`tsl-chromatic-bloom-hero`（8-Pass Bloom）、`tsl-curl-fluid-compute`、`tsl-holographic-foil`、`tsl-noise-dissolve`、`tsl-volumetric-godrays`、`tsl-ripple-refraction`、`tsl-softbox-shadow`、`tsl-newton-ssr`、`tsl-taau-upscaler`、`tsl-motion-blur`、`tsl-strand-physics`、`tsl-reaction-diffusion`。

---

## 免费与付费透明清单（全库 `428+` 套实时资产 · `motion3d-mcp@2.5.0` · 16 本地 / 12 远程工具）

| 分类 | 永久免费 MIT（免登录） | 全库总数 | 覆盖范围 | 在线入口 |
|---|---:|---:|---|---|
| **3D 网站 / 首屏 / 组件 / 着色器** (`work`) | **12 套作品 + 14 套 TSL** | **119+** | 3D 整站（`40`）、首屏与区块（`35`）、交互组件（`16`）、场景与着色器（`28`）· **全部 119+ 套无水印全屏预览**（`/preview/<slug>/?clean=1`，商用源码仍受付费鉴权保护） | [作品画廊](https://motion3d.dev/zh/templates/) |
| **视觉视频技能** (`video-skills`) | **41 套免费** | **309** | 商业发布片（`208`）/ 科普与动效工艺（`101`）：UI 演示 / 品牌片头 / 9:16 竖屏短视频 / 镜头包 | [视频技能库](https://motion3d.dev/zh/skills/) |
| **MIT 3D 与 WebGPU 工艺技能** (`agent-skills-other`) | **8 套全免费** | **8** | `threejs-60fps-craft` v3.1 · `threejs-dual-cinema` v3.2（一码三端 `--pass` + `--flicker-audit` + `animejs@5`） · `webgpu-tsl-blocks` v3.1（14 区块 + `animejs@5`） · `ai-glb-to-webgpu` v3.1（含 `.bake`） · `neural-cloth-physics` v3.0 · `extract-design-md` v2.0 · `web-taste-100-audit` v2.0 · `image-to-3d-hero` v2.0 | [Agent Skills](https://motion3d.dev/zh/assets/agent-skills/) |
| **统一工作台与免费在线 3D 工具** (`browser-tools`) | **11 款 + `/zh/studio/` 全免费** | **11** | [统一工作台与两步 AI 接入](https://motion3d.dev/zh/studio/?mode=ai)、[AI 视频 3D 运镜生成器](https://motion3d.dev/zh/tools/3d-camera-previs/)、[4K 电影录制器](https://motion3d.dev/zh/tools/4k-cinema-recorder/)、[GLB 预览与压缩器](https://motion3d.dev/zh/tools/glb-viewer-and-compressor/)、[WebGL 首屏生成](https://motion3d.dev/zh/tools/webgl-hero-generator/)、[3D 展台](https://motion3d.dev/zh/tools/3d-showcase-mockup/)、[VFX 序列帧](https://motion3d.dev/zh/tools/vfx-flipbook-generator/)、[3D 配置器](https://motion3d.dev/zh/tools/3d-product-configurator-builder/)、[Shopify 3D 嵌入](https://motion3d.dev/zh/tools/shopify-3d-embed-generator/)、[3D 电商 TCO 计算器](https://motion3d.dev/zh/tools/3d-ecommerce-tco-calculator/)、[神经布料实验室](https://motion3d.dev/zh/tools/neural-cloth-hero-lab/)、[3DGS 空间门户](https://motion3d.dev/zh/tools/3dgs-portal-hero-builder/) | [工作台](https://motion3d.dev/zh/studio/) · [在线工具箱](https://motion3d.dev/zh/tools/) |

---

## 仓库内置 13 套离线 MIT 技能清单

1. [`skills/motion3d`](skills/motion3d/SKILL.md) — v3.3 总调度路由（Taxonomy `v2.1.0`）+ 本地索引 + 零 MCP CLI + `motion3d-mcp@2.5.0`（16 本地 / 12 远程工具）
2. [`skills/cinema-breakdown-reel`](skills/cinema-breakdown-reel/SKILL.md) — 18s 16:9 超清 60fps 建筑级拆解片离线起步包（2D 平面 → 线框 → 素模/深度/法线扫过 → Take Control）
3. [`skills/threejs-60fps-craft`](skills/threejs-60fps-craft/SKILL.md) — WebGL2 & WebGPU/TSL 双栈 60fps 性能铁律（v3.2 · `GPUTierDetector` + 40 项清单）
4. [`skills/threejs-dual-cinema`](skills/threejs-dual-cinema/SKILL.md) — 一码三端交付（v3.3）：4K 60fps 预告片 + Take Control 交互首屏 + `--pass` AI 视频运镜母带 + `--flicker-audit` + `animejs@5`
5. [`skills/webgpu-tsl-blocks`](skills/webgpu-tsl-blocks/SKILL.md) — Three.js r187+ WebGPU & TSL 节点着色器实战库（v3.1 · 14 个区块 + `animejs@5`）
6. [`skills/ai-glb-to-webgpu`](skills/ai-glb-to-webgpu/SKILL.md) — Tripo / Meshy / Hunyuan3D / Rodin 40MB→1MB 压缩 + `.bake` 预烘焙影棚首屏（v3.1）
7. [`skills/neural-cloth-physics`](skills/neural-cloth-physics/SKILL.md) — NeDO FP16 WGSL Compute + WebGL2 XPBD 双引擎布料物理（v3.0）
8. [`skills/extract-design-md`](skills/extract-design-md/SKILL.md) — 参考网页/截图 → 严谨 `DESIGN.md` 规范提取
9. [`skills/web-taste-100-audit`](skills/web-taste-100-audit/SKILL.md) — 100 分去 AI 味与移动端 390px 溢出审计
10. [`skills/image-to-3d-hero`](skills/image-to-3d-hero/SKILL.md) — 单图转 60fps 离线 WebGL2 2.5D 深度视差首屏
11. [`skills/code-diff-devtool-launch`](skills/code-diff-devtool-launch/SKILL.md) — 16:9 20s 开发者工具发布片离线起步包
12. [`skills/vertical-velocity-sting`](skills/vertical-velocity-sting/SKILL.md) — 9:16 12s 抖音/小红书竖屏快闪片离线起步包
13. [`skills/dither-tide-shader`](skills/dither-tide-shader/SKILL.md) — 60fps 四色有序抖动 WebGL2 流体着色器（React + 原生）

---

## 更多链接

- **英文完整文档**：[README.md](README.md)
- **官方 MCP 仓库**：[maomyu/motion3d-mcp](https://github.com/maomyu/motion3d-mcp)（v2.5.0 · 16 本地 / 12 远程工具 + `.mcpb`）
- **开源协议**：[MIT License](LICENSE)（`neural-cloth-physics` 附带 Apache-2.0 `THIRD_PARTY_NOTICE.txt`）
