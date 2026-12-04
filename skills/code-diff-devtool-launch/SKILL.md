---
name: code-diff-devtool-launch
description: Direct a 20s 16:9 architectural developer-tool launch film with a floating matte-dark terminal, live syntax code-diff morph, animated proof cards, and CLI install endplate. Use when promoting dev tools, CLIs, or open-source releases; not for mobile consumer app demos.
license: MIT
metadata:
  author: Motion3D
  version: "1.0.0"
  category: ui-demo
  category_zh: 产品界面演示
  tier: free
  aspect_ratio: "16:9"
  resolution: "1920x1080"
  default_duration_s: 20
  tags:
    - devtool
    - code-diff
    - terminal-ui
    - cli-launch
    - metric-cards
---

# Code Diff Devtool Launch · 代码差分开发者工具发布

> **English Quick Start (Execution Summary)**
> - **Goal**: Produce a deterministic **20-second `1920×1080` (16:9, 30fps)** architectural developer-tool launch film (matte-dark floating terminal over warm studio chalk canvas `#F2F1EB` → monolith code-diff morph → 3 white proof cards → CLI install lockup).
> - **Path A — Instant Full Template via Anonymous MCP (Recommended)**: Call `install_motion3d_asset(slug="code-diff-devtool-launch", type="skill", overwrite=true)` (zero API key; `overwrite=true` upgrades this starter folder with the full pre-built `references/starter-template.html` and `scripts/render_video.py`), then render with `python3 scripts/render_video.py references/starter-template.html --config brand.json --out out/launch.mp4`.
> - **Path B — 100% Offline Build (Zero MCP)**: Read [references/design-tokens.json](references/design-tokens.json) and [references/shot-grammar.md](references/shot-grammar.md), author a single Canvas2D HTML composition implementing the `window.__KINO_RENDER__` contract in [`../motion3d/references/render-protocol.md`](../motion3d/references/render-protocol.md), and render locally using [`../motion3d/scripts/render_video.py`](../motion3d/scripts/render_video.py).

---

## 1. 风格定位与适用边界（Style Identity & Scope）

本技能专为**开发者工具、CLI、代码审查引擎、构建器与开源框架发布**设计，刻意摒弃「纯黑底 + 荧光绿代码雨 + 炫光赛博网格」的陈旧套路，转而采用**工业设计画廊美学**：

1. **暖灰浅底 × 雕塑深炭终端**：整个世界是一块温润安静的粉灰画布（`#F2F1EB`），深炭色命令行窗口像一块精工阳极氧化铝硬件悬浮在画布中央，瞬间赋予开发工具稀缺的克制感与信任度。
2. **一镜窗体变形（Monolith Morph）**：从单行紧凑命令输入栏平滑延展为全尺寸代码 Diff 审查工作台，明确交代「开发者一句话 / 一条命令 → 工具真实看懂代码改动」的因果链条。
3. **证据卡片连击 + 一行安装闭合**：用三张同位置锚定的纯白极简验证卡（阶梯吞吐柱图 / 实时进度条 / 巨型峰值对比数字）依次交付硬核收益，最后回到紧凑深炭浮窗敲出 `npx <tool> init` 完成闭环。

**最适用场景**：
- PR 审查、自动化 Changelog、重构助手、静态分析与编译加速工具；
- 开源项目 Release Note 宣传片、GitHub README 动图、技术社区首发短片。

**不适用场景**：
- 需要多终端屏幕展示或移动端手势演示的消费级 App（请通过 `motion3d-mcp` 检索 `floating-device-canvas-demo`）；
- 以深色对话式 AI 副驾驶为核心交互的多源分析工作台（请检索 `prompt-to-output-ai-showcase`）。

---

## 2. 最小输入采集表（Brief & Parameter Contract）

| 参数字段 | 是否必填 | 默认值（示例） | 说明与字数约束 |
|---|---|---|---|
| `brandName` | 必填 | `PATCHFLOW` | 品牌主称，落版以宽字距大写呈现 |
| `palette` | 选填 | `terracotta-chalk` | 支持 `terracotta-chalk` / `cobalt-vellum` / `amber-graphite` |
| `repoPath` | 选填 | `patchflow / core` | 终端顶栏路径标识 |
| `initialPrompt` / `repoTag` | 必填 | `review PR #318 for the zero-copy parser` / `@patchflow/core` | 开场输入栏命令与上下文标签 |
| `diffFile` / `diffLines[]` | 选填 | 10 行真实 TypeScript 增删 Diff | 仅放最核心的 1 处架构变化，单行 ≤ 64 字符 |
| `statementEyebrow` / `statementBody` | 必填 | `WHAT CHANGED` + 2 行白话工程价值总结 | 严控 ≤ 18 英文词或 ≤ 34 汉字 |
| `cliCommand` / `cliSummary` | 选填 | `patchflow notes pr/318` + 2 行结果日志 | 中段终端复现指令 |
| `proofCards` | 选填 | 3 张验证卡（阶梯柱图 / 进度计数 / 前后指标对比） | 卡片 3 需提供 `heroNum`, `unit`, `beforeVal`, `deltaBadge` |
| `installCmd` | 必填 | `npx patchflow init` | 结尾落版一行安装或运行命令 |

---

## 3. 视觉设计系统（Color Presets, Typography, Grid & Material Craft）

完整 Token 见 [design-tokens.json](references/design-tokens.json)。

### 3.1 三套原创色板预设
| 预设名 | 工作室浅底 | 终端深炭底 | 纯白验证卡 | 核心强调色 |
|---|---|---|---|---|
| `terracotta-chalk`（默认） | `#F2F1EB` | `#181B17` | `#FCFCF9` | `#D45D3A`（陶红） |
| `cobalt-vellum` | `#EFF2F7` | `#111621` | `#FFFFFF` | `#2C68F6`（钴蓝） |
| `amber-graphite` | `#F4F0E8` | `#1C1A17` | `#FFFDF9` | `#D9841A`（暖琥珀） |

### 3.2 字体与等宽数字纪律
- **无衬线展示栈**：`'SF Pro Display', 'Inter', 'Helvetica Neue', 'PingFang SC', system-ui, sans-serif`；
- **等宽代码栈**：`'SF Mono', 'JetBrains Mono', 'Menlo', 'Monaco', 'Consolas', monospace`；
- **强制等宽数字**：所有行号、进度行数、峰值内存数字统一开启 `font-variant-numeric: tabular-nums`，杜绝滚动计数时的水平微颤。

### 3.3 材质与微网格工艺
- 暖灰画廊背景在 Canvas2D 上铺设极淡的 `48px` 建筑制图点阵（不透明度 `3.5%`）与轻微四周暗角柔光，让浅色背景具有真实纸板深度而非苍白纯色；
- 深炭终端窗体使用双层柔影与 `1px` 低对比内高光描边，呈现出阳极氧化金属硬件的雕塑悬浮质感。

---

## 4. 镜头语法与时间轴节奏（Shot Grammar & Pacing Curve）

完整 7 个镜头模块见 [shot-grammar.md](references/shot-grammar.md)。标准 20 秒（116 BPM）时间轴编排：

| 时段 | 镜头代码 | 视觉动作 |
|---|---|---|
| `0.00s – 2.25s` | `PROMPT-PILL` | **第 0 帧即海报**：居中深炭命令条续敲 PR 审查请求，附加 `@patchflow/core` 芯片并触发强调色提交圆钮 |
| `2.25s – 6.40s` | `WORKBENCH-MORPH` | 浮窗平滑展开为 `1440×730` 代码 Diff 审查台，逐行高亮增删代码块并滚动模块核验状态 |
| `6.40s – 9.15s` | `GALLERY-THESIS` | 瞬切纯净暖灰画布，居中呈现 2 行极简工程总结 |
| `9.15s – 11.75s` | `CONSOLE-TRACE` | 中型深炭终端回归，键入 `patchflow notes pr/318` 并打印改动统计摘要 |
| `11.75s – 13.50s` | `PROOF-BARS` | 白卡 01：9 柱流式阶梯图逐柱弹升，末柱陶红点亮 |
| `13.50s – 15.20s` | `PROOF-PROGRESS` | 白卡 02：实时进度条顺滑推进，下方等宽计数跳动至 `46,840 / 50,000 rows` |
| `15.20s – 17.20s` | `PROOF-METRIC` | 白卡 03：巨型指标 `0.8 GB ← 2.1 GB` 配合 `-62%` 降幅徽标定格 |
| `17.20s – 20.00s` | `CLI-LOCKUP` | 回归紧凑深炭浮窗敲出 `npx patchflow init` 与对勾圆章，下方居中落版品牌徽标与宽距字标 |

---

## 5. 音效与音乐设计指南（Audio & SFX Timing Architecture）

推荐搭配**干爽极简打击乐 / 模拟合成器节奏（112–120 BPM，Clean Minimal Techno / Soft Rhodes）**：

| 精确时间点（20s 版） | 声效事件 | 声音质地建议 |
|---|---|---|
| `0.00s – 1.70s` | 开场输入打字 | 干爽低频静音机械轴微击声，节奏克制 |
| `2.25s – 2.85s` | 窗体变形展开 | 紧致低频气压舒展音（Crisp Mechanical Unfold） |
| `3.00s – 5.80s` | Diff 扫描推进 | 极微弱脉冲节拍点（Soft Precision Ticks，与行高同步） |
| `6.40s` | 瞬切画廊白底观点 | 音乐瞬间留白半拍 + 干净哑光木击落点（Dry Rim Click） |
| `9.15s` | 中型终端登场 | 柔和低频纸面落桌音（Subtle Card Thud） |
| `11.75s / 13.50s / 15.20s` | 三张白色验证卡切换 | 递增音高的三连清脆拨音（Ascending Pluck Triad），制造推进爽感 |
| `17.20s` | 结尾 CLI 浮窗回归 | 与开头呼应的键击声，在 `18.35s` 对勾点亮时落一颗明亮干净的和弦泛音 |

---

## 6. 确定性制作与本地渲染工作流（Build, Preview & Render Workflow）

本技能提供两种零门槛执行路径：

### 路径 A：匿名安装官方离线 HTML 渲染器 + FFmpeg 导出脚本（零 API Key）
调用 `motion3d-mcp` 匿名安装完整离线渲染包（务必传入 `overwrite=true` 以覆盖升级本起步目录，自动解压 `references/starter-template.html` 与 `scripts/render_video.py` 到 `.agents/skills/code-diff-devtool-launch/`）：

```text
install_motion3d_asset(slug="code-diff-devtool-launch", type="skill", overwrite=true)
```

解压完成后直接导出 6 帧 QA 联系表或 1080p MP4：

```bash
# 导出 3x2 质检联系表
python3 .agents/skills/code-diff-devtool-launch/scripts/render_video.py \
  .agents/skills/code-diff-devtool-launch/references/starter-template.html \
  --qa-sheet out/qa_code_diff.png

# 覆盖品牌参数并渲染 1080p MP4
python3 .agents/skills/code-diff-devtool-launch/scripts/render_video.py \
  .agents/skills/code-diff-devtool-launch/references/starter-template.html \
  --config my_devtool.json \
  --out out/patchflow_launch.mp4
```

### 路径 B：离线纯代码直出（无需 MCP）
直接依据 [shot-grammar.md](references/shot-grammar.md) 的精确时间码与 [design-tokens.json](references/design-tokens.json) 的色板/排版规范，参照主路由包内随附的 [`../motion3d/references/render-protocol.md`](../motion3d/references/render-protocol.md) 编写遵循 `window.__KINO_RENDER__` 确定性时间函数的独立 `1920×1080` Canvas2D HTML 页面，并使用 [`../motion3d/scripts/render_video.py`](../motion3d/scripts/render_video.py) 逐帧导出 QA 联系表与 1080p MP4。

---

## 7. 视觉质检与去 AI 味清单（Visual QA & Anti-Slop Checklist）

- [ ] **第 0 帧即海报**：`t = 0.00s` 暖灰画布与深炭命令窗体已完整居中，输入槽已有首段真实文字与清晰光标，绝不空白。
- [ ] **窗体变形顺滑**：`2.25s -> 2.85s` 宽/高变形无文字溢出、无圆角变形撕裂、无内容闪烁。
- [ ] **Diff 语法一眼可读**：增删行背景色对比清晰，红/绿差异不刺眼，行号与代码严格对齐。
- [ ] **三联白卡锚点统一**：卡片 01/02/03 中心点严格锁定在同一视觉坐标，避免版面漂移。
- [ ] **无禁用霓虹杂音**：浅底干净克制，不使用浮夸渐变发光边框，无任何截断溢出文本，控制台零报错。
