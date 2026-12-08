<div align="center">

[English](README.md) · **简体中文**

# Motion3D Skills（`motion3d-skills`）

**不会写 3D 代码、不会用 AE 剪视频也没关系——接上 Claude Code、Cursor、ChatGPT、DeepSeek 或 Antigravity 后，直接说中文就能免费调用 49 套 MIT 可商用 3D 网页与 1080p 产品视频模板 + 4 套 MIT 设计与 3D 工艺 Skills，本地零费用运行与出片。**

[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e.svg)](LICENSE)
[![Remote MCP](https://img.shields.io/badge/Remote_MCP-mcp.motion3d.dev-0ea5e9.svg)](https://mcp.motion3d.dev/)
[![Free MIT Assets](https://img.shields.io/badge/Free_MIT-49_套永久免费-16a34a)](#免费与付费透明清单全库-395-套实时资产)
[![Live Catalog](https://img.shields.io/badge/Live_Catalog-395_套实时资产-7c3aed)](https://motion3d.dev/zh/)

[观看 20 秒 1080p 60fps 示范片（带配乐）](https://github.com/maomyu/motion3d-skills/releases/download/v2.1.0/motion3d-skills-launch-1080p.mp4) · [中文官网](https://motion3d.dev/zh/) · [49 套免费画廊](https://motion3d.dev/zh/free/) · [3D 电商方案库](https://motion3d.dev/zh/ecommerce/) · [2026 性能基准](https://motion3d.dev/zh/benchmarks/3d-ecommerce-performance-2026/) · [304 套视频技能](https://motion3d.dev/zh/skills/) · [4 套免费设计 Skills](https://motion3d.dev/zh/assets/agent-skills/) · [7 款免费在线 3D 工具](https://motion3d.dev/zh/tools/)

</div>

---

## 2 分钟能做出什么？

1. **60fps 互动 3D 官网首屏与流体背景**：直接落地到纯 HTML、React 或 Next.js，离线运行不依赖外网 CDN。
2. **1080p 横屏发布片 & 9:16 抖音/小红书短视频**：让 AI 改文案和配色，3 秒先出 6 格预览图确认构图，满意后本地直出高清 MP4（0 元渲染费，免 Python）。
3. **49 套永久免费 MIT 商用模板 + 4 套免费 MIT 设计/3D 工艺 Skills + 7 款免费在线 3D 工具**：免注册、免登录、无需 API Key，支持商业项目和外包交付且免署名。

---

## 第一步：按你正在用的 AI 工具，只选 1 行接入（无需 API Key）

| 你手头的 AI 工具 | 推荐接法（免登录 · 零 Key） | 能不能自动把源码装到你电脑？ |
|---|---|---|
| **Claude Code / Cursor / Codex / Antigravity / Cherry Studio（DeepSeek）/ Trae** | 装技能包 `npx skills add maomyu/motion3d-skills` **或** 接本地 MCP `npx -y motion3d-mcp` | **能** — 直接下载解压进项目文件夹 |
| **DeepSeek Harness (`dsh`) 或无 MCP 工具** | `npx skills add maomyu/motion3d-skills`（自带零 MCP 的 `motion3d_cli.mjs`） | **能** — 内置 Node CLI 自动检索与安装 |
| **网页版 ChatGPT** | 填写远程 MCP 地址：`https://mcp.motion3d.dev/mcp` | **仅检索与给下载链接**（不能直接写本地文件） |

### 复制粘贴即可完成接入

```bash
# 方式 A：安装 8 套开箱离线技能（总路由 + 3 套起步模板 + 4 套设计/3D 工艺 Skills）
npx skills add maomyu/motion3d-skills

# 方式 B：Claude Code 一行接入本地 MCP（可直接检索全库 395 套并自动解压 49 套免费 MIT 到本地）
claude mcp add motion3d -- npx -y motion3d-mcp

# 方式 C：远程 HTTP MCP（适合 ChatGPT 网页版或免安装在线查库）
claude mcp add --transport http motion3d https://mcp.motion3d.dev/mcp
```

**Cursor / Cherry Studio（DeepSeek）/ Trae / Windsurf / Antigravity 图形界面接法：**
打开软件 **设置 → MCP → 添加 / 导入 JSON**，把下面 **7 行原样粘贴** 即可（不需要 API Key）：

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
<summary>🔓 已购买 Motion3D Pro / 终身版会员，想解锁全库 395 套资产？（点此展开填 API Key）</summary>

1. 登录 [motion3d.dev/zh/](https://motion3d.dev/zh/) → 左下角头像 → **API Token（MCP / CLI）** → 生成 `m3d_...` 令牌。
2. 在上面的 `"motion3d"` 对象里补一行 `"env": { "MOTION3D_API_KEY": "m3d_你的真实令牌" }`，或在 Claude Code 中运行：
   ```bash
   claude mcp add motion3d -e MOTION3D_API_KEY=m3d_你的真实令牌 -- npx -y motion3d-mcp
   ```
</details>

---

## 第二步：装完直接把下面任意一句话发给 AI（改掉产品名就行）

不需要记任何参数和英文代号，直接说中文：

- **做 3D 官网首屏：**
  > 「帮我用 motion3d 给我的产品【星穹算力】挑一套免费可商用的暗黑 3D 官网首屏，安装到 `./hero`，把标题和介绍改成我们的中文文案，并告诉我怎么在本地打开预览。」
- **做 9:16 抖音 / 小红书短视频：**
  > 「帮我用 motion3d 给我的效率 App【光年笔记】做一条 9:16 暗黑荧光黄绿短视频，先在 `./out/qa.png` 生成 6 格预览图给我看，没问题再导出 1080×1920 的 `./out/promo.mp4`。」
- **给 Next.js / React 加流体背景：**
  > 「帮我用 motion3d 选一个免费的 React WebGL2 流体着色器组件（`dither-tide`），零第三方依赖接入我的 Next.js App Router 首页。」
- **找 16:9 硬件拆解 / 科普宣传片：**
  > 「帮我用 motion3d 找一个免费 16:9 的 3D 硬件剖面或科普视频技能，装到 `./aerocore-skill`，按我们的硬件【AeroCore X1】改好并生成 6 格预览图。」

---

## 第三步：前置软件清单 & 30 秒自检（Mac / Windows 通用）

按需准备，不装多余软件：

- **只做 3D 网页 / Next.js 背景**：电脑有 **Node.js 18+** 就够了。
- **还要在本地导出 1080p MP4 视频（免装 Python）**：需要 **Chrome / Edge 浏览器 + Node.js 22+ + FFmpeg**：
  ```bash
  # macOS 一行装 FFmpeg
  brew install ffmpeg

  # Windows (PowerShell) 一行装 FFmpeg
  winget install Gyan.FFmpeg
  ```
- **30 秒一键环境体检**（自动检查缺什么并打印一行修复命令）：
  ```bash
  npm run doctor
  ```

### 10 秒体验内置 3 套离线模板

```bash
git clone https://github.com/maomyu/motion3d-skills.git && cd motion3d-skills && npm run dev
```

打开 `http://127.0.0.1:3000` 即可直接预览 3 套内置作品（免 `npm install`）。

### 如何本地打开下载好的 3D 网页（防止双击黑屏）

> **重要提醒：千万不要在文件夹里直接双击 `index.html`！** 浏览器会拦截本地 `file://` 加载 Three.js 模块，导致黑屏。运行下面任意一行本地预览：

```bash
# 用本仓库自带零依赖预览器（免 Python，自动选空闲端口）
node skills/motion3d/scripts/motion3d_cli.mjs preview ./hero

# 或使用 npx serve
npx serve ./hero
```

### 本地导出 3 秒分镜图 & 1080p MP4（Mac / Windows 单行通用）

```bash
# 1. 先花 ~3–8 秒导出 6 格预览图检查画面
node skills/code-diff-devtool-launch/scripts/render_video.mjs skills/code-diff-devtool-launch/references/starter-template.html --config brand.json --qa-sheet out/qa.png

# 2. 满意后再导出 1080p 高清 MP4（< 2 分钟）
node skills/code-diff-devtool-launch/scripts/render_video.mjs skills/code-diff-devtool-launch/references/starter-template.html --config brand.json --out out/launch-1080p.mp4
```

> **关于声音的提前说明**：本地渲染默认导出**静音高清母版 MP4**，方便你发抖音/小红书/剪映时直接叠平台热门音乐、避免版权纠纷。如果需要配套音效，每个视频技能的 `SKILL.md` 里都附带了精确到秒的音效节拍表。

---

## 免费与付费透明清单（全库 395 套实时资产）

一目了然看清哪些永久免费（MIT 可商用、零 Key），哪些属于 Pro 库：

| 分类 | 永久免费 MIT（免登录） | 全库总数 | 常见用途 | 在线画廊 |
|---|---:|---:|---|---|
| **3D 整站** (`websites`) | **0** *(全 Pro)* | **27** | 多区块品牌站/3D 电商/作品集/3D 滚屏路演（零预算可用免费首屏+着色器拼装） | [3D 整站](https://motion3d.dev/zh/templates/) |
| **首屏与区块** (`sections`) | **1 套免费** | **29** | AI 暗黑 3D 首屏（`stratum-echo` 等）、产品展台、滚屏章节 | [首屏与区块](https://motion3d.dev/zh/sections/) |
| **交互组件** (`components`) | **3 套免费** | **15** | 3D 胶囊开关、调光百叶、金融数据看板 | [交互组件](https://motion3d.dev/zh/components/) |
| **着色器与背景** (`scenes-shaders`) | **5 套免费** | **20** | 3D 场景与 Next.js / React 60fps 流体背景（`dither-tide` 等 5 款免费） | [场景与着色器](https://motion3d.dev/zh/scenes-shaders/) |
| **视频技能** (`video-skills`) | **40 套免费** *(13.16%)* | **304** | **商业营销 203**（发布片 61 / UI 演示 61 / 品牌片头 38 / 竖屏短视频 43）<br>**内容与镜头 101**（科普解说 46 / 动效艺术 37 / 镜头包 18） | [视频技能库](https://motion3d.dev/zh/skills/) |
| **在线工具 & MIT 设计 Skills** (`assets-tools`) | **7 款工具 + 4 套设计 Skills 全免费** | **11** | GLB 质检压缩 / 3D 商品定制器 / Shopify & Next.js 嵌入 / 3 年 TCO 计算器 + WebGL 首屏 / 3D 展台 / VFX 序列帧 + 4 套 MIT 设计 Skills | [在线工具](https://motion3d.dev/zh/tools/) · [设计 Skills](https://motion3d.dev/zh/assets/agent-skills/) |

**总计**：**49 套永久免费 MIT 商用资产**（9 套 3D 网页 + 40 套视频技能）+ **4 套免费 MIT 设计/3D 工艺 Skills** + **7 款免费在线 3D 工具**，实时目录共 **395 套资产**（基于 [`motion3d-mcp@1.3.1`](https://github.com/maomyu/motion3d-mcp)，并已入选官方 `@motion3d` Shadcn Registry）。

---

## 新手高频 4 问（FAQ）

1. **双击下载下来的 `index.html` 是黑屏/白屏？**
   现代浏览器禁止 `file://` 协议加载 Three.js ES 模块。在终端执行 `node skills/motion3d/scripts/motion3d_cli.mjs preview ./hero` 或 `npx serve ./hero`，再打开输出的 `http://127.0.0.1:...` 即可。
2. **导出来的 MP4 视频怎么没有声音？**
   不是报错！默认输出**纯画面静音母版**，方便直接上传抖音/小红书配热门音乐；如需定制音效可参考技能目录 `SKILL.md` 中的音轨节拍表合成。
3. **导出视频时提示缺 `FFmpeg` 或 `WebSocket`？**
   先跑 `npm run doctor` 自检。免 Python 渲染视频需要 **Node.js 22+**、本机 **Chrome/Edge** 和 **FFmpeg**（Mac 执行 `brew install ffmpeg`，Windows PowerShell 执行 `winget install Gyan.FFmpeg`）。
4. **为什么有些模板提示需要 `MOTION3D_API_KEY`？**
   你选中的属于 Pro 库模板（例如全部 27 套多区块 3D 整站均为 Pro）。只要在对话里加上“**只选免费 MIT 模板**”，即可免登录使用全部 49 套免费资产、4 套免费设计 Skills 与 7 款免费在线工具。

---

## 更多链接

- **英文原版文档（含完整架构与 Taxonomy v2 参数参考）**：[README.md](README.md)
- **官方 MCP 仓库**：[maomyu/motion3d-mcp](https://github.com/maomyu/motion3d-mcp)（[中文指南](https://github.com/maomyu/motion3d-mcp/blob/main/README.zh-CN.md)）
- **开源协议**：[MIT License](LICENSE)
