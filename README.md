# 《周末跑团大作战》全景协作看板（TableFlip Dashboard）

纯静态网页看板（`index.html` + `styles.css` + `app.js` + `data.js`），零构建依赖、零跨域问题：
- **本地直接打开**：双击 `index.html` 即可在浏览器中查看全部交互视图。
- **GitHub Pages 在线托管**：
  1. 在 GitHub（`Athen3671`）新建独立仓库（建议命名 `TableFlip-Dashboard`，不污染主游戏仓 `AGENTS.md` 目录白名单）。
  2. 将本目录推送到 `main` 分支，在仓库 **Settings → Pages** 中将 Source 设为 `Deploy from a branch`（`main` / `/ (root)`）。
  3. 之后每次向总指挥会话回传任意 AI 会话的 `[HANDOFF REPORT]` 或阶段进展，总指挥只需更新 `data.js` 并推送即可自动刷新网页。
