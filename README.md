# 顾丁阁 · Dingge Gu — Personal Portfolio

线上地址：**https://dinggegu-dot.github.io/**

## 首页与验收

[界面手记](https://dinggegu-dot.github.io/design/) 收录 8 件可操作的 UI 作品。首页车票可以改人数，进入作品后继续选站、换班次、出票。[设计系统](https://dinggegu-dot.github.io/design/library/) 包含 24 项手记。更新和验收见[作品说明](docs/interface-notes.md)。

首页保留《雪脊最后一束光》和四条项目说明。桌面悬停项目时显示原始信息图，移出项目和预览区域后回到照片。手机轻点项目说明可进入详情。项目及照片的直达链接仍打开对应内容。

在已有 Playwright 和正式 Google Chrome 的开发环境中运行 `node tests/routes.cjs`。脚本用本机临时端口验证首屏按需加载、四条说明、历史链接、语言切换和摄影返回路径。

## 站点内容

- **AI 产品（Selected Works · 均附零后端 10 秒可交互微沙盒）**
  - **Atom Flow Research 5.0（AFR）**：本地优先 AI 研报知识库（264 篇归档资料 / 100 活主题 / 固定 `#^eN` 段号回链 / 手写批注保护 / 16 只读 MCP，[MIT 开源](https://github.com/dinggegu-dot/atom-flow-research-public)）
  - **ChainPulse · 链脉**：开源产业认知 Agent Skills（3 项 Skills + 3 份 JSON Schema + 在线交互展厅，[MIT 开源](https://github.com/dinggegu-dot/chainpulse) · [在线展厅](https://dinggegu-dot.github.io/chainpulse/)）× 本机 v7.2 零落盘双速实时观察总线与含 153 只退市股的 5,191 股全样本策略证伪架构（纯本地研究工具，零资金托管、零自动交易）
  - **Threadline**：多软件通用原生 AI 直连协同总线（零第三方网页壳，零依赖纯 Python 标准库直连 Antigravity / Codex / Claude Code / DeepSeek 并支持 `harnesses.json` 零代码扩展，[MIT 开源](https://github.com/dinggegu-dot/threadline)）
  - **WearWise**：多模态 AI 智能衣橱（三层记忆隔离状态机 + 浏览器端 ONNX 抠图 + 12 件实拍白底衣橱免密钥在线试玩，[在线体验](https://dinggegu-dot.github.io/wearwise/) · [GitHub](https://github.com/dinggegu-dot/wearwise)）
- **2027 年度双专题研报（`#outlook` / `#outlook/embodied`）**：依托本机 AFR 5.0 知识库跨篇调取 264 份公开与机构研究资料，拆分为两篇各自独立的年度专题——《算力之后：2027 年 AI 应用与商业化》与《物理 AI 的 2027：具身智能与四大工程硬关》（各附 3 张核心判断卡、4 章正文与 6 项专属验证指标）
- **[界面手记](https://dinggegu-dot.github.io/design/)** 展示海岸电车、沿海印相室与六件摄影和产品交互作品。每件都可以动手操作，再进入对应的设计手记。
- **原版交互设计（`#craft`）** 从[布展](docs/gallery.md)进入六件交互作品。排好新疆影展，点「用首幅做封面」进入制册。也可以从设计手记（`#craft-method`）比较同一张相片的三种去向，获取 `ui-ux-standard` 设计 Skill 和组件。旧版 `dingge-motion` 仍保留。
- **胶卷收藏室（`#photos`）**：三卷新疆实拍照片（21 张富士 X-T5 作品，支持皮套卷架、印样与灯箱放映）
- **中英双语（`中 / EN`）**：零依赖就地双语切换，覆盖全站导航、四件作品与 2027 展望

## 技术说明

纯静态零构建前端，全资源仓库根目录自包含，支持完整 Open Graph / Twitter Card / JSON-LD、`robots.txt`、`sitemap.xml` 与智能回跳 `404.html`，直接托管于 GitHub Pages（启用 `.nojekyll`）。
