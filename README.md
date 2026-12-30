# 南通宏矿智能起重机有限公司官网第一版

这是一个无需构建工具的静态响应式预览站，直接用浏览器打开 `index.html` 即可查看。

## 免费在线预览

- GitHub Pages 中文：`https://oxygenlee.github.io/hongkuang-crane-site/`
- GitHub Pages 英文：`https://oxygenlee.github.io/hongkuang-crane-site/en/`
- Cloudflare Workers 中文：`https://hongkuang-crane-site.895861830.workers.dev/`
- Cloudflare Workers 英文：`https://hongkuang-crane-site.895861830.workers.dev/en/`

GitHub 仓库：`https://github.com/oxygenlee/hongkuang-crane-site`

Cloudflare 已连接该 GitHub 仓库，推送到 `main` 分支后会自动重新部署。暂未购买或绑定正式域名。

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

## 标志方案预览 V3.5（尚未替换正式标志）

- 独立预览页：`logo-concepts/index.html`，在线地址：`https://oxygenlee.github.io/hongkuang-crane-site/logo-concepts/`
- 2026-12-30 标志提案 V3.4（在 V3.3 切角机械行车基础上）：客户明确更喜欢 A 的朱砂红，也认可 B 的描边更清楚；V3.4 保留 A 的实心块面并补上留白分隔，同时新增 D / E 两种红色描边模式。五案共用一体式切角 H 形门架、鱼腹收分箱梁、阶梯卷扬小车、无轮心半圆轮靴、双股起升绳、切角吊钩组与地球，每案含完整版（横梁“南通宏矿”）与缩小版（省略文字）。
- 2026-12-30 标志提案 V3.5：按客户反馈“横梁往下一点，顶部太近，或者把横梁 shrink 一下”，把鱼腹箱梁整体下移 10px 并略微收薄（顶 108→118、底 218→219，梁深 110→101，端部 190→192），顶部阶梯小车随梁下移 10px 并保持贴合，梁顶/梁端留白键线随之更新；吊钩与地球位置不变，横梁文字基线下移 3px；缩小版横梁同步下移 2px（顶 35→37），保持同一比例。五案、10 个 SVG 与总览图同步更新。
  - A「宏矿红 · H 形门头」：朱砂红底、骨白实心块面、深蓝地球；V3.4 在梁顶、梁端与柱脚加背景色留白缝（完整版 4px / 缩小版 1.7px），实心块面也能分清小车、箱梁、立柱与端梁。
  - B「远洋蓝 · H 形工程图」：骨白面、海军蓝描边、亮蓝地球；描边与留白体系保留，缩小版横梁改为夹在两立柱之间的切角梁。
  - C「黑钢金 · H 形重工徽章」：墨黑底、骨白切角门架、金色小车/双绳/吊钩组；同样补入墨色留白分隔线。
  - D「朱砂红 · 纸上线稿」：新增；骨白纸面、朱砂红描边、深蓝地球，沿用 B 的描边分档与功能窄槽，红线负责轮廓与横梁文字。
  - E「朱砂红 · 红底骨线」：新增；朱砂红圆角底、骨白线刻、深蓝地球配骨白轮廓，内部留红，用线宽与底色间距分件。
- 提案页五案完整版的地球慢速旋转（22 秒/圈，线性无缝循环），每案有暂停/继续按钮；尊重 `prefers-reduced-motion`（减少动态偏好下默认静止）。下载的 SVG、正式页头/页脚/favicon 均默认静态。
- 每案可下载完整版与缩小版静态 SVG；`logo-concepts/svg/` 另存 10 个默认文件（`hongkuang-v3-{a,b,c,d,e}-{full,mark}.svg`）；总览图为 `logo-concepts/overview.png`。
- 标志本体为纯色平涂，无渐变、无投影、无金属高光；横梁“南通宏矿”在提案阶段使用系统中文字体栈（Noto Sans SC / Microsoft YaHei / PingFang SC），最终选定方案在下一阶段转曲并补单色版、反白版与 favicon。
- 本阶段只提交提案供用户选择，官网首页、页头、页脚与 favicon 均未替换；V2 的 A「宏印」官网接入改动已全部撤销，V1/V2 提案保留在 Git 历史中。
- 提案页展示字体仍为 Noto Sans SC 900 子集（`logo-concepts/fonts/hk-display-900.woff2`，SIL OFL 1.1，许可与版权说明见 `logo-concepts/fonts/OFL.txt`）。

## 尚未接入

- 正式域名、产品管理后台、数据库、在线留言投递、备案及服务器。
- 产品完整参数、真实项目案例、企业介绍及资质仍可由用户继续补充。

## 文件

- `index.html`：中文页面与文案
- `en/index.html`：英文页面与文案
- `styles.css`：响应式视觉样式
- `script.js`：筛选、弹窗、导航和复制交互
- `assets/`：本地图片与图标
- `logo-concepts/`：V3 标志提案页、矢量标志构建脚本 `logos.js`、展示字体子集与 OFL 许可 `fonts/`、6 个独立 SVG `svg/` 与总览图
- `preview-desktop.png`：桌面端完整预览图
- `preview-mobile.png`：手机端首屏预览图
- `preview-desktop-en.png`：英文桌面端完整预览图
- `preview-mobile-en.png`：英文手机端首屏预览图
- `wrangler.jsonc`：Cloudflare Workers 静态资源部署配置
- `.assetsignore`：Cloudflare 部署时不上传的开发和文档文件
