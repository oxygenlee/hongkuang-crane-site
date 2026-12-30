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

## 标志方案预览 V2（尚未替换正式标志）

- 独立预览页：`logo-concepts/index.html`，在线地址：`https://oxygenlee.github.io/hongkuang-crane-site/logo-concepts/`
- 2026-12-30 重做为 V2：放弃“行车 + 地球 + 渐变 + 动画”的插画式做法，改为纯色平涂、几何构造、全矢量转曲的三套方向。
  - A「宏印」：朱砂方印，印面为重新绘制的“宏”字，宝盖（宀）是横梁、厶的收笔是吊钩；配中文“宏矿”与英文 HONGKUANG 横版组合。
  - B「悬梁」：加宽的墨色 H，横笔作吊装梁，中间垂一枚朱砂吊钩；无印底，适合浅色和深色界面。
  - C「字标」：中文“宏矿”用 Noto Sans SC Black 转曲，下面是逐字绘制的 HONGKUANG 几何字标，首字母 H 用朱砂。
- 统一品牌色：朱砂红 `#A62B20`、墨黑 `#171B1F`、骨白 `#F3EFE6`。
- 每案含组合与图形标，可在页面切换主色 / 单色 / 反白（A 为朱砂 / 墨色 / 反白），并下载当前版本的独立 SVG；`logo-concepts/svg/` 另存 6 个默认版本（每案组合 + 图形标）；总览图为 `logo-concepts/overview.png`。
- 标志 SVG 全部为路径，不依赖访客字体；页面大标题使用 Noto Sans SC 900 子集（`logo-concepts/fonts/hk-display-900.woff2`，SIL OFL 1.1，许可与版权说明见 `logo-concepts/fonts/OFL.txt`），中文“宏矿”轮廓同源；英文 HONGKUANG 与“宏”字印为定制绘制。
- 提案页新增对标说明，引用卫华、三一、徐工、Liebherr、Tadano 的官方资料，解释“一个符号、一套字、一层颜色”的取舍。
- 当前只是提案，官网首页、页头与 favicon 均未替换；英文法定名称与口号未写进标志，待确认后再用于版式。

## 尚未接入

- 正式域名、产品管理后台、数据库、在线留言投递、备案及服务器。
- 产品完整参数、真实项目案例、企业介绍及资质仍可由用户继续补充。

## 文件

- `index.html`：中文页面与文案
- `en/index.html`：英文页面与文案
- `styles.css`：响应式视觉样式
- `script.js`：筛选、弹窗、导航和复制交互
- `assets/`：本地图片与图标
- `logo-concepts/`：V2 标志提案页、矢量标志构建脚本 `logos.js`、转曲字形 `glyphs.js`、展示字体子集与 OFL 许可 `fonts/`、6 个独立 SVG `svg/` 与总览图
- `preview-desktop.png`：桌面端完整预览图
- `preview-mobile.png`：手机端首屏预览图
- `preview-desktop-en.png`：英文桌面端完整预览图
- `preview-mobile-en.png`：英文手机端首屏预览图
- `wrangler.jsonc`：Cloudflare Workers 静态资源部署配置
- `.assetsignore`：Cloudflare 部署时不上传的开发和文档文件
