每次任務完成並通過測試後，用環境變數推送：`git push origin main`。遠端認證走環境變數 `GITHUB_TOKEN`（指令裡只寫 `${GITHUB_TOKEN}` 這個字面佔位，不要把明文 token 寫進 remote、repo、git config 或文件）。同時部署 Cloudflare Workers `jietifang`，使 GitHub Wilson-1218/Solve-It 與線上同步。

### 分層查驗規則（按改動範圍，避免浪費視覺 Token）
1. **層級 A｜純網站 UI／版面／互動**（未改 `lib/lab/waves/*` 或 `vendor/*`）：
   - 跑 `npm test && npm run lint && npx tsc --noEmit && npm run build`。
   - 跑本地 `npm run verify:e2e -- --smoke`（驗證抽屜、頁首、sticky 幾何斷言與代表題）；部署後跑線上 `npm run verify:e2e -- --smoke --url=https://jietifang.liwuishing.workers.dev`。
   - **不跑 `audit:visual`**，也不重看解題圖；只在必要時開 2–3 張關鍵 UI 截圖確認版面。
2. **層級 B｜新增或修改特定題目（新 Wave／單題重做／修圖）**：
   - 跑 `npm test && npm run build`、`npm run verify:e2e -- --only=<本次改動slug>` 與 `npm run audit:visual -- --only=<本次改動slug>`。
   - 先靠 `report.json`（0 圖片 token）將 `issueTileCount` 修到 `0`，再**只開本次改動題目的拼圖目視檢查一次**，絕不重看未改動的舊題。
   - 部署 Cloudflare Workers `jietifang` 後跑線上 `--smoke`（必要時加 `--only=<slug>`）。
3. **層級 C｜改共用圖形引擎／渲染核心**（`components/lab-figure-canvas.tsx`、`lib/lab/figure-render.mjs`）：
   - 先跑 `npm run audit:visual -- --dom-only` 全題檢驗 DOM 碰撞／裁切／SVG NaN／頁首與拉柄重疊（只輸出 `report.json`，不產生大圖）。
   - 僅針對 `report.json` 報錯的題目才產生拼圖打開檢查；若全數為 0，最多抽查 1 橫圖＋1 直圖，再跑本地與線上 `--smoke`。

### 互動精講編寫與視覺標竿（參考 `2023 P2 Q22` 與 `2023 P2 Q38`）
- 步驟拆解詳細直白、每步圖形保持乾淨只凸顯當步核心；確認無 console/page 錯誤、無 KaTeX/SVG 異常且雙語切換無誤。
- 一旦引入代數未知數（如 $x$），後續推導圖上直接標註簡潔代數式（如 `x`、`180°−x`、`x/2`、`x+48°`）或具體數值，避免只寫抽象角名（如 `∠TSU`）。
- 全站與題解嚴禁使用「弦切角」，統一使用「交錯弓形的圓周角」。
