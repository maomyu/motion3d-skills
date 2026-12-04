---
name: vertical-velocity-sting
description: Direct a 12s 9:16 vertical UI motion sting featuring macro card push-ins, deterministic typing, oversized tabular metric rolls, and cursor popover animations. Use when making Reels, Shorts, or X/TikTok SaaS promos; not for desktop dashboards or long tutorials.
license: MIT
metadata:
  author: Motion3D
  version: "1.0.0"
  category: social-short
  tier: free
  aspect_ratio: "9:16"
  resolution: "1080x1920"
  default_duration_s: 12
  render_protocol: window.__KINO_RENDER__
---

# Vertical Velocity Sting · 竖屏极速交互快闪

> **English Quick Start (Execution Summary)**
> - **Goal**: Produce a deterministic **12-second `1080×1920` (9:16, 30fps)** vertical UI motion sting for Reels, Shorts, and TikTok (emblem pulse → macro card push-in typing → oversized tabular metric roll → staggered nav lock → cursor popover click → loop outro).
> - **Path A — Instant Full Template via Anonymous MCP (Recommended)**: Call `install_motion3d_asset(slug="vertical-velocity-sting", type="skill", overwrite=true)` (zero API key; `overwrite=true` upgrades this starter folder with the full pre-built `references/starter-template.html` and `scripts/render_video.py`), then render with `python3 scripts/render_video.py references/starter-template.html --config app-config.json --out out/vertical_9x16.mp4`.
> - **Path B — 100% Offline Build (Zero MCP)**: Read [references/design-tokens.json](references/design-tokens.json) and [references/shot-grammar.md](references/shot-grammar.md), author a single `1080×1920` Canvas2D HTML composition implementing `window.__KINO_RENDER__` per [`../motion3d/references/render-protocol.md`](../motion3d/references/render-protocol.md), and render locally using [`../motion3d/scripts/render_video.py`](../motion3d/scripts/render_video.py).

---

## 1. 风格定位与适用边界（Style Identity & Scope）

### 核心美学定位
本技能是面向抖音、小红书、Instagram Reels 与 YouTube Shorts 的 **12 秒 `9:16` 竖屏极简产品微交互快闪片**。抛弃廉价手机样机边框与杂乱贴纸，全片直接在纯净棚拍大留白画布上提取产品最核心的 4 个微交互瞬间——「快速接入卡片推镜」「爆发式核心数据滚动」「错位菜单精准落位」「光标点击展开功能菜单」——依靠凌厉的尺度反差、高质柔影和干净的硬切节奏，在 12 秒内建立极强的现代软件品质信任感。

### 适用场景（Use When）
- SaaS、效率工具、AI 应用、音频/素材库或移动端产品的新品发布竖屏短片；
- 信息流投放前 3 秒强吸睛开场贴片，或产品官网移动端首屏循环宣传动图/视频；
- 追求「大留白 + 极速 UI 质感 + 零多余装饰」的当代科技极简视觉风格。

### 不适用边界（Out of Scope）
- 不适合横向大宽表、复杂 BI 仪表盘全屏录屏或需要 30 秒以上口播教学的教程片；
- 单个交互场景内文字务必精简（菜单项 ≤ 5 条、弹层动作 ≤ 3 条），切忌堆叠大段说明文本。

---

## 2. 最小输入采集表（Brief & Parameter Contract）

| 参数键 (`CONFIG`) | 类型 | 默认示例值 | 约束与说明 |
| --- | --- | --- | --- |
| `brandName` | `string` | `"VOLTIX"` | 品牌主字标，建议 3–10 字符 |
| `taglineLead` | `string` | `"Every signal,"` | 片尾双色调口号前半句（高对比主色） |
| `taglineTail` | `string` | `" in one place."` | 片尾双色调口号后半句（静默柔和灰） |
| `palette` | `string` | `"cobalt-studio"` | 预设：`cobalt-studio` / `tangerine-paper` / `obsidian-volt`，或 `customColors` 覆盖 |
| `cardTitle` | `string` | `"Quick access"` | 第 2 幕悬浮卡片标题 |
| `typedHandle` | `string` | `"studio@voltix.io"` | 微距推镜时逐字敲入的账号/指令文本 |
| `cardButton` | `string` | `"Continue"` | 卡片底部主题色主按钮文案 |
| `metricLabel` | `string` | `"Assets in your vault"` | 第 3 幕数字上方小眉标 |
| `metricTarget` | `number` | `14820` | 目标滚动数字（自动千分位格式化） |
| `navItems` | `string[]` | 5 项短词数组 | 第 4 幕纵向菜单列表，搭配 `navActiveIndex`（默认 `2`） |
| `ctaLabel` | `string` | `"+ Create"` | 第 5 幕光标点击的中心胶囊按钮文案 |
| `popoverItems` | `string[]` | 3 条动作数组 | 点击按钮后展开的下拉菜单项 |

---

## 3. 视觉设计系统（Color Presets, Typography, Grid & Material Craft）

完整 Token 见 [design-tokens.json](references/design-tokens.json)。

### 三套原创高对比棚拍色板
1. **`cobalt-studio`（电钴棚拍，默认）**：棚拍瓷白 `#F6F7FA` + 纯白卡片 `#FFFFFF` + 曜石黑字 `#12131A` + 电钴蓝主强调 `#4B3DF5` + 浅薰衣草激活底 `#EAE8FF`。极干净、极具当代顶级软件美学气质。
2. **`tangerine-paper`（橘光美术纸）**：暖美术纸白 `#FBF8F3` + 纯白卡片 `#FFFFFF` + 浓缩咖啡黑 `#181412` + 信号橘红 `#EC5524` + 浅杏高亮 `#FCEAE3`。温暖鲜明，适合创意工具与生活消费类 App。
3. **`obsidian-volt`（黑曜伏特）**：深碳灰 `#0D1017` + 浮层板岩 `#171B26` + 极光雪白 `#F5F7FB` + 伏特酸绿 `#C7F33C`。适合暗黑模式开发者工具、音频引擎与游戏/硬件生态。

### 9:16 竖屏安全区与质感规则
- **社媒防遮挡安全区**：核心卡片、数字与按钮全部约束在垂直画幅 `18% – 76%`、水平边距 `≥ 8%` 的中心黄金带内，确保上传抖音、小红书或 Reels 后不被底部标题和右侧点赞栏遮挡；
- **多层柔影与圆角层级**：外卡片圆角 `28px`，内嵌输入框 `14px`，主按钮 `16px`；投影采用低不透明度大半径偏移（`blur 56px, offsetY 22px`），绝不用生硬黑框；
- **无外网字体稳定渲染**：全程使用高辨识度无衬线系统栈，数字启用等宽对齐思维防止跳动抖动。

---

## 4. 镜头语法与时间轴节奏（Shot Grammar & Pacing Curve）

完整 6 段镜头卡见 [shot-grammar.md](references/shot-grammar.md)。默认 `12.0s`（`128 BPM`）节奏紧凑利落，每 1.5–2.4 秒完成一次高质感视觉切景：

| 时段 | 镜头模块 | 节奏角色 | 核心视觉动作 |
| --- | --- | --- | --- |
| `0.00s – 1.40s` | `EMBLEM_PULSE` | 第 0 帧海报开场 | 三层几何徽标 + 粗体字标居中稳稳锁睛 |
| `1.40s – 3.70s` | `CARD_PUSH_TYPE` | 微距交互代入 | 悬浮登录/接入卡入场 → 推镜至 `1.38x` 逐字输入 |
| `3.70s – 5.45s` | `METRIC_SNAP` | 规模冲击高潮 | `156px` 超大数字疾速滚停至 `14,820` |
| `5.45s – 7.80s` | `NAV_ALIGN_LOCK` | 秩序节奏转换 | 5 项错位导航横滑归齐，浅色胶囊精准框住焦点项 |
| `7.80s – 10.20s` | `CURSOR_POPOVER` | 触觉交互峰值 | 弧线光标精准点击 `+ Create`，弹层卡片错峰展开 |
| `10.20s – 12.00s` | `OUTRO_LOCKUP` | 循环定版收尾 | 同构徽标回归 + 双色调价值口号，首尾无缝衔接 |

---

## 5. 音效与音乐设计指南（Audio & SFX Timing Architecture）

高调极简 UI 短片讲究**清脆、短促、带空气感的触觉拟音（Tactile Foley）**：

- **节拍底乐（`128 BPM`）**：极简轻快的打击乐木琴/弹拨合成器律动（Minimal Pluck Groove），低频干脆不轰头。
- **关键拟音触发点（SFX Triggers）**：
  - `0.00s`：轻盈柔和三连音上行启动声（Soft Triad Startup）；
  - `1.45s`：轻柔空气感卡片弹入声（Soft Airy Pop）；
  - `2.15s – 3.15s`：清脆低音量轻触键盘声，随打字字符精准对齐；
  - `3.70s – 4.75s`：极速机械计数器微颤滚轮声，在 `4.75s` 落定瞬间伴一记干净短清铃；
  - `5.55s – 6.45s`：5 声极轻纸片/滑轨滑动声依次对齐，胶囊亮起触发轻脆「嗒」声；
  - `8.65s`：标志性鼠标左键清脆点击声 + 弹层展开的微弱气动微弹声；
  - `10.25s`：干净明亮的短促收尾和弦，无缝回落至 `0.0s` 首拍。

---

## 6. 确定性制作与本地渲染工作流（Build, Preview & Render Workflow）

本技能提供两种零门槛执行路径，原生输出 `1080x1920` 竖屏规格：

### 路径 A：匿名安装官方离线 HTML 渲染器 + FFmpeg 导出脚本（零 API Key）
调用 `motion3d-mcp` 匿名安装完整离线包（务必传入 `overwrite=true` 以覆盖升级本起步目录，自动解压 `references/starter-template.html` 与 `scripts/render_video.py` 到 `.agents/skills/vertical-velocity-sting/`）：

```text
install_motion3d_asset(slug="vertical-velocity-sting", type="skill", overwrite=true)
```

解压完成后零代码换皮并渲染 1080×1920 MP4：

```bash
# 生成 6 帧 9:16 视觉质检联系表
python3 .agents/skills/vertical-velocity-sting/scripts/render_video.py \
  .agents/skills/vertical-velocity-sting/references/starter-template.html \
  --qa-sheet out/qa_vertical_velocity.png

# 覆盖品牌配置并渲染 1080x1920 竖屏 MP4
python3 .agents/skills/vertical-velocity-sting/scripts/render_video.py \
  .agents/skills/vertical-velocity-sting/references/starter-template.html \
  --config app-config.json \
  --out out/voltix_9x16.mp4
```

### 路径 B：离线纯代码直出（无需 MCP）
直接依据 [shot-grammar.md](references/shot-grammar.md) 的 6 段镜头时间码与 [design-tokens.json](references/design-tokens.json) 的色板/安全区参数，参照主路由包内随附的 [`../motion3d/references/render-protocol.md`](../motion3d/references/render-protocol.md) 编写遵循 `window.__KINO_RENDER__` 协议的 `1080×1920` Canvas2D HTML 页面，并使用 [`../motion3d/scripts/render_video.py`](../motion3d/scripts/render_video.py) 确定性出片。

---

## 7. 视觉质检与去 AI 味清单（Visual QA & Anti-Slop Checklist）

交付前务必核查 6 帧 QA 联系表：

- [ ] **真 9:16 原生清晰度**：输出尺寸严格为 `1080x1920`，文字边缘、光标轮廓与圆角卡片零模糊锯齿。
- [ ] **第 0 帧即强视觉锚点**：`t = 0.0s` 清晰展现完整品牌徽标与粗体字标，在信息流封面位立刻抓人眼球。
- [ ] **推镜不裁字**：第 2 幕卡片推镜至 `1.38x` 时，卡片左右可适度贴近边缘营造微距感，但输入内容与按钮文字绝不被截断。
- [ ] **菜单精准对齐**：第 4 幕对齐完成后，5 行菜单左边缘严格共线，高亮胶囊左右内边距充裕对称。
- [ ] **绝对确定性与洁净输出**：无头模式下控制条完全消失，零控制台错误，任意时刻重渲帧像素完全一致。
