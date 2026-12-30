# 顾丁阁 · Dingge Gu — Personal Portfolio

线上地址：**https://dinggegu-dot.github.io/**

## 首页与验收

从桌面导航「UI 设计」或手机菜单「界面手记」进入[界面手记](https://dinggegu-dot.github.io/design/library/)。翻看四色图版，在同一页体验八件作品，再从对应的设计手记查看实现。更新和验收见[作品说明](docs/interface-notes.md)。

首页保留《雪脊最后一束光》和四条项目说明。桌面悬停项目时显示原始信息图，移出项目和预览区域后回到照片。手机轻点项目说明可进入详情。项目及照片的直达链接仍打开对应内容。

在已有 Playwright 和正式 Google Chrome 的开发环境中运行 `node tests/routes.cjs`。脚本用本机临时端口验证首屏按需加载、四条说明、历史链接、语言切换和摄影返回路径。

## 工程手记

从首页进入[工程手记书架](https://dinggegu-dot.github.io/engineering/)。抽出「全局约定」，点一条原则进入对应 Skill，按「定位原文」查看出处。六册共 54 页，支持拖动、触摸、键盘、轻动效、跨册返回和本次阅读续读。双语导览沿用个人站的语言偏好，书页和答卷保留中文原文。

- [四组实作对照](https://dinggegu-dot.github.io/engineering/#study) · 在同一题目下切换两轮答卷，查看耗时与三种 Token 统计。仅为小样本观察。
- [原文与配套文件](engineering/field-notes-v5.zip) · 公开版全局约定、五份 Skill、模板、工具、示例与许可。先阅读包内 README，保留自己的项目和授权约定。
- [相册实验](https://dinggegu-dot.github.io/engineering/#essays) 保留以下两篇双语文章。旧地址仍可访问。

- [如何让 AI 像工程师一样思考](https://dinggegu-dot.github.io/engineering/#thinking) · 切换看展和选片两种用途，取用可合并到 AGENTS.md 的规则片段。
- [怎样判断代码质量过关](https://dinggegu-dot.github.io/engineering/#quality) · 模拟两次保存乱序到达，取用 code-quality 的公开精简版 SKILL.md。

相册实验只在浏览器内运行。两篇旧文中的简版下载仍对应各自语言的正文。维护书架时，同时核对 engineering/sources.js 中的六份原文、chapters.js 中的引文与 ZIP 内对应文件。使用现有 Chrome 环境运行 `node tests/engineering.cjs`，覆盖四档宽度、双语、键盘、下载和剪贴板受限时的手动复制。命令末尾加站点根地址（不带末尾斜杠）可复验发布版本。

## 站点内容

- **AI 产品（Selected Works · 均附零后端 10 秒可交互微沙盒）**
  - **Atom Flow Research 5.0（AFR）**：本地优先 AI 研报知识库（264 篇归档资料 / 100 活主题 / 固定 `#^eN` 段号回链 / 手写批注保护 / 16 只读 MCP，[MIT 开源](https://github.com/dinggegu-dot/atom-flow-research-public)）
  - **ChainPulse · 链脉**：开源产业认知 Agent Skills（3 项 Skills + 3 份 JSON Schema + 在线交互展厅，[MIT 开源](https://github.com/dinggegu-dot/chainpulse) · [在线展厅](https://dinggegu-dot.github.io/chainpulse/)）× 本机 v7.2 零落盘双速实时观察总线与含 153 只退市股的 5,191 股全样本策略证伪架构（纯本地研究工具，零资金托管、零自动交易）
  - **Threadline**：多软件通用原生 AI 直连协同总线（零第三方网页壳，零依赖纯 Python 标准库直连 Antigravity / Codex / Claude Code / DeepSeek 并支持 `harnesses.json` 零代码扩展，[MIT 开源](https://github.com/dinggegu-dot/threadline)）
  - **WearWise**：多模态 AI 智能衣橱（三层记忆隔离状态机 + 浏览器端 ONNX 抠图 + 12 件实拍白底衣橱免密钥在线试玩，[在线体验](https://dinggegu-dot.github.io/wearwise/) · [GitHub](https://github.com/dinggegu-dot/wearwise)）
- **2027 年度双专题研报（`#outlook` / `#outlook/embodied`）**：依托本机 AFR 5.0 知识库跨篇调取 264 份公开与机构研究资料，拆分为两篇各自独立的年度专题——《算力之后：2027 年 AI 应用与商业化》与《物理 AI 的 2027：具身智能与四大工程硬关》（各附 3 张核心判断卡、4 章正文与 6 项专属验证指标）
- **[界面手记](https://dinggegu-dot.github.io/design/library/)** 展示海岸电车、沿海印相室与六件摄影和产品交互作品。每件都可以动手操作，再进入对应的设计手记。
- **原版交互设计（`#craft`）** 从[布展](docs/gallery.md)进入六件交互作品。排好新疆影展，点「用首幅做封面」进入制册。也可以从设计手记（`#craft-method`）比较同一张相片的三种去向，获取 `ui-ux-standard` 设计 Skill 和组件。旧版 `dingge-motion` 仍保留。
- **胶卷收藏室（`#photos`）**：三卷新疆实拍照片（21 张富士 X-T5 作品，支持皮套卷架、印样与灯箱放映）
- **中英双语（`中 / EN`）**：零依赖就地双语切换，覆盖全站导航、四件作品与 2027 展望

## 技术说明

纯静态零构建前端，全资源仓库根目录自包含，支持完整 Open Graph / Twitter Card / JSON-LD、`robots.txt`、`sitemap.xml` 与智能回跳 `404.html`，直接托管于 GitHub Pages（启用 `.nojekyll`）。
