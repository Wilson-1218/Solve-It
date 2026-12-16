# Solve-It 專案開發規範

## 1. Git 推送與線上部署
- 每次任務完成並通過測試後，推送至 `origin main`：`git push origin main`。
- 遠端認證走環境變數 `GITHUB_TOKEN`（指令裡只寫 `${GITHUB_TOKEN}` 字面佔位，**絕不把明文 token 寫進 remote、repo、git config 或文件**）。
- 同步部署 Cloudflare Workers `jietifang`（`npm run deploy`），使 GitHub `Wilson-1218/Solve-It` 與線上 `https://jietifang.liwuishing.workers.dev` 保持一致。

## 2. 系統雙軌分工（切勿混用規則）
本專案已將新一代有聲微電影引擎與舊版靜態分鏡完全分離：

- **主線｜`/play` 有聲幾何動畫微電影引擎（當前主力開發方向）**：
  - 製作單題與引擎開發必讀：[`docs/motion-authoring-guide.md`](file:///home/antigravity/Wilson-1218/Solve-It/docs/motion-authoring-guide.md)
  - 粵語配音規則與避用字庫（單一來源）：[`lib/motion/cantonese-tts-lexicon.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts)（禁 `搵`/`揾`、`返`；預設幾何連讀＋[`WORDLIKE_GEO_TOKENS`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts) 英文詞防誤讀；`Z/zed`、`K/kay` 發音字典；合成腳本與測試自動把關）
  - 批量 `/swarm` 量產流程與啟動 Prompt：[`docs/motion-swarm-guide.md`](file:///home/antigravity/Wilson-1218/Solve-It/docs/motion-swarm-guide.md)（圓形求角，27/27 已結案）｜[`docs/motion-ratio-swarm-guide.md`](file:///home/antigravity/Wilson-1218/Solve-It/docs/motion-ratio-swarm-guide.md)（面積比例）
  - 黃金範本：[`lib/motion/clips-2026-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/clips-2026-p2-q38.ts)（圓形求角）｜[`lib/motion/lessons/q-2026-p2-q18.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2026-p2-q18.ts)（面積比例）
- **維護線｜`/lab` 與 `/lab-build` 舊版靜態分鏡舞台**：
  - 僅在明確修改舊版 `/lab` 或 `lib/lab/waves/*` 時查閱 [`docs/legacy-lab-rules.md`](file:///home/antigravity/Wilson-1218/Solve-It/docs/legacy-lab-rules.md)（舊批次排程已歸檔於 `docs/archive/`）。

## 3. 全站不變的共同紅線
1. **一屏零捲軸**：`1280×712` 視窗下，`/play` 與 `/lab` 全程嚴格維持 `scrollHeight === 712`（零垂直捲軸）、右側解說欄無溢位、零 KaTeX 報錯。
2. **香港考評局標準術語**：全站與旁白嚴禁使用「弦切角」，一律使用 **「交錯弓形的圓周角」 / `∠ in alt. segment`**；直線鄰角統一用 **「直線上的鄰角」 / `adj. ∠s on st. line`**。
3. **SVG 純淨度（`/play`）**：`<svg>` 內只放幾何符號、頂點、度數、比例與面積單位（如 `6k`、`5 : 2`、`225 cm²`），嚴禁出現中文字元；學生「試試看」草稿層僅於試畫模式顯示，開始播放動畫後必須自動隱藏、絕不影響動畫顯示。
4. **交付前必跑閘門**：每次推送部署前必須通過 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，並在線上以 Playwright `1280×712` 實測改動頁面。
