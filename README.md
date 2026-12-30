# 南通宏矿智能起重机有限公司官网第一版

这是一个无需构建工具的静态响应式预览站，直接用浏览器打开 `index.html` 即可查看。

## 免费在线预览

- GitHub Pages 中文：`https://oxygenlee.github.io/hongkuang-crane-site/`
- GitHub Pages 英文：`https://oxygenlee.github.io/hongkuang-crane-site/en/`
- Cloudflare Workers 中文：`https://hongkuang-crane-site.895861830.workers.dev/`
- Cloudflare Workers 英文：`https://hongkuang-crane-site.895861830.workers.dev/en/`

GitHub 仓库：`https://github.com/oxygenlee/hongkuang-crane-site`

Cloudflare 已连接该 GitHub 仓库，推送到 `main` 分支后会自动重新部署。暂未购买或绑定正式域名。

- 2026-12-30 下午：按用户“更新到 GitHub 上”的指示，把当天全部本地提交推送到 `main`（`f533381..b62c204`），GitHub Pages 构建 `built` 并已上线；Cloudflare 由同一仓库自动部署。

当前本地预览地址：

- 中文：`http://127.0.0.1:8080/`
- English：`http://127.0.0.1:8080/en/`

需要本地预览服务保持运行。

## 本版内容

- 使用需求文档中填写的新公司名称、联系人、电话、微信、地址、营业时间及经营范围；首位联系人为业务经理李永旺，电话为 +86 159 6297 6588 和 +86 151 5136 7678，营业时间为每天 07:00–21:00。
- 首页首屏在服务特点下方加入品牌口号“南通宏矿，让世界轻松”；英文页暂译 `Lifting the world with ease`。
- 底部联系名片按门头风格重构：红底白字“宏矿起重机械”，并融合“河南矿山、江阴凯澄、南京特种总经销”信息、业务经理、双电话、微信、营业时间和地址。
- 中文页品牌名统一为单行全称“南通宏矿智能起重机有限公司”：页头、页脚和底部红色联系名片的公司名称均不再分段；手机端页头隐藏图形标志以保证全称完整显示。
- 服务区域更新为面向全球客户，电话链接使用国际区号 `+86`。
- 提供独立的中文与英文页面，并在页头设置语言切换；英文名称暂按 `Nantong Hongkuang Intelligent Crane Co., Ltd.` 翻译，正式上线前需由企业确认。
- 复用原 nttzqz.com 的设备图片、产品型号和吨位信息。
- 不使用原“南通泰重”名称、旧电话、旧地址、旧备案号或未经确认的经营数据。
- 原“案例展示”调整为“设备与现场展示”，避免把设备素材直接声明为自有项目业绩。
- 产品筛选、产品详情弹窗、图片预览、移动导航、电话拨打和微信复制均可在前端操作。

## 标志 V3.8 与正式接入（方案二 + A + 05 缩小版，已上线）

- 2026-12-30 正式接入（已于当日下午随 `main` 推送上线）：用户指出“logo 和网站太割裂”，要求直接选一个方案执行，因此采用 **方案二 + A「宏矿红 · H 形门头」**：
  - 标志资产：`assets/brand/hongkuang-mark-a.svg`（缩小版；2026-12-30 选定 05「门架抱球」后已替换为该几何）、`assets/brand/hongkuang-logo-a-full.svg`（完整版；横梁“南通宏矿”已转为轮廓路径，字体 Noto Sans SC Black，SIL OFL 1.1，许可见 `logo-concepts/fonts/OFL.txt`）；favicon 输出 `assets/favicon.svg`、`assets/favicon.ico`（16 / 32 / 48）、`assets/favicon-32.png`、`assets/apple-touch-icon.png`（180）。
  - 页面：`index.html` 与 `en/index.html` 页头与 favicon 改用 05「门架抱球」缩小版（A 配色）；页脚改用完整版主标，旁边保留公司全称 / 英文短名与业务关键词；补齐 favicon 与 apple-touch-icon 引用；`theme-color` 改为 `#173a56`；样式版本参数更新。中文页头保持单行全称、≤560px 仍隐藏图形；英文页保持 HONGKUANG / INTELLIGENT CRANE，不动法定全称与口号。
  - 视觉：`styles.css` 以标志取色，新增 `--brand-red: #a62b20`、`--brand-blue: #173a56`、`--brand-bone: #f3efe6`、`--brand-red-dark`、`--brand-red-bright`，移除旧蓝金变量；主按钮改朱砂红底骨白字，导航 / 眉题 / 箭头 / 分隔线改朱砂红，深色区强调改骨白，浅色底、卡片与页脚链接配色统一为暖骨白，联系名片与页脚完整版保持同一红。首屏结构与右侧联系卡不重排。
  - 验证（2026-12-30，本地）：中英文 1440 / 1200 / 390 / 320 无横向滚动；页头缩小版、页脚完整版、favicon 全部加载成功；控制台 0 错误；产品弹窗、移动菜单、页脚锚点正常；关键文字对比度：朱砂红 / 骨白 6.12:1，朱砂红 / 白 7.03:1，深蓝 / 骨白 10.30:1。
  - **上线**：2026-12-30 下午按用户“更新到 GitHub 上”的指示推送 `main`（`f533381..b62c204`），GitHub Pages 构建 `built`；线上验证中文首页已引用 `hongkuang-mark-a.svg?v=20261230b` 与 `favicon.svg?v=20261230b`，线上官网已使用新标志与朱砂红 / 骨白 / 深蓝配色。
- 2026-12-30 缩小版候选（6 案，已选定 05）：用户要求缩小版改为「H + 只有经纬线的地球」。新增候选页 `logo-concepts/mark-cases.html` 与 `logo-concepts/svg/mark-cases/` 六个独立 SVG：01 双绳门架 / 02 单线悬球 / 03 极简留白 / 04 线框地球 / 05 门架抱球 / 06 门架留白。统一 A 配色；页面按 64 / 44 / 32 / 16px 实际大小展示；本地 1440 / 390 / 320 无横向滚动、控制台 0 错误。**用户随后选定 05；生产缩小版与 favicon 已替换为 05（见下条）。**

- 2026-12-30 缩小版定稿：05 门架抱球（已上线）。用户选定后，`assets/brand/hongkuang-mark-a.svg` 与 `assets/favicon.svg` 已替换为 05 几何（朱砂红圆角底、骨白 H 形门架、深蓝经纬线地球，无大陆）；`favicon.ico`（16 / 32 / 48）、`favicon-32.png`、`apple-touch-icon.png`（180）已重新生成；中英文页头标志与 favicon 引用加 `?v=20261230b`；页脚完整版 A 与整站配色不变。验证：中英文 1440 / 1200 / 390 / 320 无横向滚动，控制台 0 错误，新标志与图标均加载成功；候选页已标记 05 为“已选定”。**已随 `main` 上线（远程 `b62c204`）。**

- 独立预览页：`logo-concepts/index.html`，在线地址：`https://oxygenlee.github.io/hongkuang-crane-site/logo-concepts/`
- 上站接入预案（对比预览，保留）：`logo-concepts/embed.html`（配套 `embed.css`、`embed.js`），把三条换装路线直接套入真实页头 / 页脚 / 首屏样式展示，支持 A–E 配色切换与旋转地球暂停 / 继续；提案页底部有入口。接入前在 1440 / 390 / 320 验证无横向溢出、控制台 0 错误；正式官网随后已按「方案二 + A」接入并上线（见上）。该预览页已随 `main` 上线：`https://oxygenlee.github.io/hongkuang-crane-site/logo-concepts/embed.html`（本地预览 `http://127.0.0.1:8080/logo-concepts/embed.html?v=3`）。
- 2026-12-30 标志提案 V3.4（在 V3.3 切角机械行车基础上）：客户明确更喜欢 A 的朱砂红，也认可 B 的描边更清楚；V3.4 保留 A 的实心块面并补上留白分隔，同时新增 D / E 两种红色描边模式。五案共用一体式切角 H 形门架、鱼腹收分箱梁、阶梯卷扬小车、无轮心半圆轮靴、双股起升绳、切角吊钩组与地球，每案含完整版（横梁“南通宏矿”）与缩小版（省略文字）。
- 2026-12-30 标志提案 V3.5：按客户反馈“横梁往下一点，顶部太近，或者把横梁 shrink 一下”，把鱼腹箱梁整体下移 10px 并略微收薄（顶 108→118、底 218→219，梁深 110→101，端部 190→192），顶部阶梯小车随梁下移 10px 并保持贴合；吊钩与地球位置不变，横梁文字基线下移 3px；缩小版横梁同步下移 2px（顶 35→37），保持同一比例。五案、10 个 SVG 与总览图同步更新。
- 2026-12-30 标志提案 V3.6：客户指出 V3.5 的问题——A 的梁柱之间出现明显红线，柱子像被挖掉一块；B 的牛腿与下移后的梁顶之间留了一条窄缝。修正：① 顶部牛腿下移 10px，直接落在梁顶（y=94..118，梁顶 y=118），所有描边版的牛腿与梁不再留缝；② A / C 删除梁顶、梁端与柱脚的背景色切缝（`KEY_*` 几何全部移除），实心门架回到一体成形，不出现红线或柱子缺口；③ 横梁高度、位置、收薄程度与 V3.5 相同，小车仍贴合梁顶，吊钩与地球不动。五案、10 个 SVG 与总览图同步更新。
- 2026-12-30 标志提案 V3.7：客户反馈 V3.6 牛腿贴到梁顶反而更紧，要求横梁再下移，让 H 顶部两角仍能表示 H。修正：顶部牛腿回到上方 y=74..98（较 V3.6 上移 20px），横梁较 V3.6 再下移 10px（顶 128、底 229、端 202），牛腿底 98 到梁顶 128 之间露出 30px 完整立柱，加上 24px 牛腿共 54px 顶部竖笔；横梁文字基线 y=194、起升绳起点 y=232、小车随梁下移（y=90..128）；A / C 仍无背景色切缝，吊钩与地球不动；缩小版不改。五案、10 个 SVG 与总览图同步更新。
- 2026-12-30 标志提案 V3.8：客户反馈无描边的实心版里竖向立柱与横向横梁之间有 1px 细缝。修正：A / C 横梁改用 `GIRDER_SOLID_FULL`，端部向立柱内伸入并叠合（叠合块 x=146..153 / 487..494，y=137..201），缩小版用 `GIRDER_SOLID_MARK` 对应叠合；A 小车底座改用 `TROLLEY_SOLID_FULL`，下压 2px 与梁顶重叠（底边 y=130）；B / D / E 靠描边宽度交叠不变。V3.7 的横梁位置、牛腿与 30px 立柱、吊钩与地球均保持。10 个 SVG 与总览图同步更新。
  - A「宏矿红 · H 形门头」：朱砂红底、骨白实心块面、深蓝地球；牛腿在上、横梁在下，中间 30px 完整立柱让 H 顶部两角清楚可读；实心梁端叠入立柱、小车底座与梁顶重叠，无背景色切缝、无 1px 抗锯齿缝。
  - B「远洋蓝 · H 形工程图」：骨白面、海军蓝描边、亮蓝地球；描边与留白体系保留，缩小版横梁改为夹在两立柱之间的切角梁。
  - C「黑钢金 · H 形重工徽章」：墨黑底、骨白切角门架、金色小车/双绳/吊钩组；牛腿与梁顶之间露出 30px 完整立柱，梁端叠入立柱，不使用背景色切缝。
  - D「朱砂红 · 纸上线稿」：新增；骨白纸面、朱砂红描边、深蓝地球，沿用 B 的描边分档与功能窄槽，红线负责轮廓与横梁文字。
  - E「朱砂红 · 红底骨线」：新增；朱砂红圆角底、骨白线刻、深蓝地球配骨白轮廓，内部留红，用线宽与底色间距分件。
- 提案页五案完整版的地球慢速旋转（22 秒/圈，线性无缝循环），每案有暂停/继续按钮；尊重 `prefers-reduced-motion`（减少动态偏好下默认静止）。下载的 SVG、正式页头/页脚/favicon 均默认静态。
- 每案可下载完整版与缩小版静态 SVG；`logo-concepts/svg/` 另存 10 个默认文件（`hongkuang-v3-{a,b,c,d,e}-{full,mark}.svg`）；总览图为 `logo-concepts/overview.png`。
- 标志本体为纯色平涂，无渐变、无投影、无金属高光；提案阶段横梁“南通宏矿”使用系统中文字体栈（Noto Sans SC / Microsoft YaHei / PingFang SC）；正式接入选定的 A 已在 `assets/brand/hongkuang-logo-a-full.svg` 中将横梁转为轮廓路径（Noto Sans SC Black，SIL OFL 1.1，许可见 `logo-concepts/fonts/OFL.txt`）。B–E 仍为提案状态。
- V2 的 A「宏印」官网接入改动已全部撤销，V1/V2 提案保留在 Git 历史中。2026-12-30 的正式接入只使用 V3.8 A，B–E 与旧提案不参与本次生产资产。
- 提案页展示字体仍为 Noto Sans SC 900 子集（`logo-concepts/fonts/hk-display-900.woff2`，SIL OFL 1.1，许可与版权说明见 `logo-concepts/fonts/OFL.txt`）。

## 配色视觉提案（2026-12-30，仅预览页；预览页已上线，正式页未接入）

- 用户提出：既然标志（红底、骨白 H、深蓝经纬线地球）已经是官网门面，网页的颜色视觉也要有对应改观，先做几版看看。新增只读配色提案：`logo-concepts/palette.html`（可交互实页预览页）、`palette.css`、`palette.js`、`palette-themes.css`（四套色板覆盖样式）、`palette-live.html`（整页预览）与 `palette-shots/`（桌面 / 手机截图及两张总览图）。
- 四套方向 + 当前稿对照：**A 朱砂主调**（首屏酒红接住红底标志，主按钮反白骨白，深蓝退到联系区与页脚，推荐）；**B 远洋蓝**（冷调工程蓝与冷灰纸面，朱砂只留给标志 / 按钮 / 名片章，改动最稳）；**C 骨白纸本**（暖骨白首屏与浅色联系区，沟通优势区整块朱砂，最轻盈出挑）；**D 墨钢**（海军蓝压成炭黑墨钢，骨白提亮、朱砂保温，最重工硬朗）。也可切换回 **00 当前稿**作尺度。
- 全部方案只通过 `html[data-hk-palette="…"]` 作用域覆盖预览；**正式 `index.html`、`en/index.html`、`styles.css`、`script.js`、`assets/` 未改动**，未接入生产页；提案页已随 `main` 上线：`https://oxygenlee.github.io/hongkuang-crane-site/logo-concepts/palette.html?v=20261230`。
- 本地预览：`http://127.0.0.1:8080/logo-concepts/palette.html?v=20261230`（可切方案、切桌面 1440 / 手机 390、整页打开；默认显示当前稿）。注意本地 8080 预览服务需保持运行。
- 验证（2026-12-30，本地）：提案页 1440 / 1200 / 1024 / 860 / 768 / 640 / 390 / 320 八档宽度无横向溢出，方案切换与设备切换正常；中英文首页在 1440 / 1024 / 768 / 390 / 320 五档宽度下叠加 A–D / 当前稿均无横向溢出；控制台 0 错误；关键配色对比度均 ≥4.5:1（多数 ≥6:1，详见提案页与总览图）。
- 总览图：`logo-concepts/palette-shots/palette-overview.jpg`（桌面四版 2×2）、`palette-mobile-overview.jpg`（手机 390 四版并排）；单版截图 `palette-shots/{cinnabar,ocean,paper,graphite,current}-{desktop,mobile}.jpg`。
- 等用户选定方向后，再将其落到正式页并复验对比度、中英文与手机端。后续新改动未经用户明确说“上线”仍不要推送。

## 旋转完整版标志落位提案（2026-12-30，仅预览页；预览页已上线，正式页未接入）

- 用户提出：客户想把能转的完整版标志放上首页，不确定放哪里，先出几个落点方案看看。新增 `logo-concepts/motion.html`（可交互落位提案页）、`motion.css`、`motion.js`、`motion-runtime.js`、`motion-place.css`、`motion-live.html` 与 `motion-shots/`。
- 五个落点：**01 口号组合**（首屏左下，与“南通宏矿 — 让世界轻松”并排；桌面 142px / 手机 98px；桌面首屏 +39px、手机 +37px；**首推**）；**02 联系卡抬头**（右侧业务咨询卡片顶部；桌面 152px / 手机 126px；桌面 +35px，手机需下滑到联系卡才见）；**03 首屏主标**（标题上方；桌面 172px / 手机 132px；首屏 +121px / 手机 +118px）；**04 品牌展示带**（“关于我们”与“联系区”之间新增骨白品牌带，标志配口号与业务关键词；桌面 176px / 手机 112px；首屏不变但页面多一段）；**05 页脚原位**（把页脚现有静态完整版换成会转版本；桌面 168px / 手机 150px；首屏零改动、滑到底可见）。
- 动效口径：完整版直接注入生产版 `assets/brand/hongkuang-logo-a-full.svg` 的内联轮廓字标；**只转地球，门架与横梁文字不动，22 秒 / 圈**；标志右下角带暂停 / 继续按钮，顶部工具栏也可统一暂停；系统开启“减少动态偏好”时默认静止。全部只在预览 iframe 注入 DOM 与 `motion-place.css`，**正式 `index.html`、`en/index.html`、`styles.css`、`script.js`、`assets/` 未改动**，未接入生产；提案页已随 `main` 上线：`https://oxygenlee.github.io/hongkuang-crane-site/logo-concepts/motion.html?v=20261230`。
- 本地预览：`http://127.0.0.1:8080/logo-concepts/motion.html?v=20261230`（可切 5 个落点、桌面 1440 / 手机 390、暂停 / 继续、整页打开）；整页预览 `motion-live.html?place=slogan|card|headline|band|footer`。总览图 `logo-concepts/motion-shots/motion-overview.jpg`、`motion-mobile-overview.jpg`；单版截图 `motion-shots/{slogan,card,headline,band,footer}-{desktop,mobile}.jpg`。
- 验证（2026-12-30，本地）：提案页 1440 / 1200 / 1024 / 860 / 768 / 640 / 390 / 320 八档宽度无横向溢出；中英文首页在 1440 / 1024 / 768 / 390 / 320 五档宽度下切换五个落点均无溢出、每个落点标志都能滚到可见；五落点来回切换无 DOM 残留、原页脚图片可恢复；顶部暂停与标志内暂停状态同步；英文页品牌带文案使用现有 `Lifting the world with ease`；减少动态偏好默认静止；控制台 0 错误。
- 结论：首推 01「口号组合」；不建议把完整版放进页头导航（横梁“南通宏矿”四字缩到 44px 左右会糊，放大又会挤压导航与公司全称）。待用户选定落点后再落到正式页复验；后续新改动未经用户明确说“上线”仍不要推送。

## 尚未接入

- 正式域名、产品管理后台、数据库、在线留言投递、备案及服务器。
- 产品完整参数、真实项目案例、企业介绍及资质仍可由用户继续补充。

## 文件

- `index.html`：中文页面与文案
- `en/index.html`：英文页面与文案
- `styles.css`：响应式视觉样式
- `script.js`：筛选、弹窗、导航和复制交互
- `assets/`：本地图片与图标；生产标志 `brand/hongkuang-mark-a.svg`、`brand/hongkuang-logo-a-full.svg`，以及 `favicon.svg`、`favicon.ico`、`favicon-32.png`、`apple-touch-icon.png`
- `logo-concepts/`：V3.8 标志提案页与上站接入预览（`index.html`、`embed.html`、`embed.css`、`embed.js`）、矢量标志构建脚本 `logos.js`、展示字体子集与 OFL 许可 `fonts/`、10 个独立 SVG `svg/`（五案完整版＋缩小版）与总览图；缩小版候选页 `mark-cases.html` 与 `svg/mark-cases/` 六个候选 SVG（05 已选用，其余为记录）；配色视觉提案 `palette.html`、`palette.css`、`palette.js`、`palette-themes.css`、`palette-live.html` 与截图目录 `palette-shots/`；旋转完整版标志落位提案 `motion.html`、`motion.css`、`motion.js`、`motion-runtime.js`、`motion-place.css`、`motion-live.html` 与截图目录 `motion-shots/`
- `preview-desktop.png`：桌面端完整预览图
- `preview-mobile.png`：手机端首屏预览图
- `preview-desktop-en.png`：英文桌面端完整预览图
- `preview-mobile-en.png`：英文手机端首屏预览图
- `wrangler.jsonc`：Cloudflare Workers 静态资源部署配置
- `.assetsignore`：Cloudflare 部署时不上传的开发和文档文件
