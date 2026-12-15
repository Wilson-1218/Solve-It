# 舊版 `/lab` 與 `/lab-build` 靜態分鏡舞台規範（維護線封存）

> **適用範圍**：僅在明確維護或修復舊版 `/lab`、`lib/lab/waves/*` 或 `/lab-build` 時查閱。  
> 開發新一代 `/play` 有聲幾何動畫微電影新題時，請改為遵循 [`docs/motion-authoring-guide.md`](file:///home/antigravity/Wilson-1218/Solve-It/docs/motion-authoring-guide.md)，**切勿混用舊版 `/lab` 規則**。

---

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

### v2 電影舞台視覺與繪圖硬性規範（舊版 `/lab` 專用）
1. **右側「本步依據」定理牌只放純定理名稱**：固定渲染於右側單步解說欄中上方，絕不加額外解釋段落；「英題中解」維持「中文粗體主字 ＋ 考評局英文 reasoning 次行」兩行格式，並保持清晰寬鬆的字號與留白。
2. **幾何定理完整構成邊高亮（禁止局部灰化）**：凡使用幾何定理（同弓形內的圓周角、交錯弓形的圓周角、平行線內錯角／同位角、三角形內角和、相似三角形、同高面積比等），必須把該定理涉及的**全部構成邊／完整弦／雙臂**一併點亮。
3. **弧形關係箭頭去文字化**：純方向／思路／角度搬運箭頭一律不放細小中文字或概念詞，只保留乾淨俐落的弧形箭頭；僅於面積或長度倍率推演時保留具實質算術意義的倍率／比例標籤（如 `× 5/3`、`× 6/25`、`5 : 2`）。
4. **面積「大拆小」繪圖鐵律**：(a) 用虛線勾勒整個大圖形外框，並於圖形外側空白處放置明確標明主詞與數值的來源膠囊（如橘框 `△BCD = 375 cm²`）；(b) 實線紫色箭頭直接從該圖外來源膠囊出發，彎入填色的目標子圖形；(c) 算式列明確寫出來源主詞。
5. **階段狀態徽章與防劇透副提示**：整合於右側單步解說欄頂部，中央畫布不再疊放浮動徽章或定理牌。
6. **角度數值最頂層圖層＋白邊光暈貼緊角弧**：所有角度標籤統一繪製於最頂層 SVG 圖層，附帶 `5px` 白色外描邊（`paint-order: stroke fill`），直接緊貼真實角平分線的角弧外側。
7. **線段中點精準錨定規則**：比較兩條線段比值的關係箭頭，起點落於來源線段中段（帶起點實心圓點），終點指在目標線段中段／正中點，跨線加白邊 halo underlay。
8. **題目下拉選單零劇透**：頂部切換選單 `title` 僅顯示「題號＋考點分類」，嚴禁劇透輔助線名稱、關鍵連比或解題方法。
9. **關鍵思考（Checkpoint）互動規範**：保留前提字幕、`scrollHeight <= 712`、答對不自動跳幀、只存 `optionId` 跨語重譯、去自爆括號且跨題錯開正解位置。
10. **「步驟總覽」前置摘要與徽章完整性**：頂部固定呈現 `setupSummary`，每步具 `callout.theorem` 或 `callout.custom`。
11. **平行箭號統一朝右＋輔助虛線專層＋頂點白光暈**：水平平行記號統一朝右（`>`）並去重；輔助虛線於 `lab-aux-lines-layer`；頂點字母置於最頂層附白邊光暈。
12. **持久標記抑制（`suppressPersistent`）與最終選項揭示**：收尾擠擁幀可暫隱舊過渡標記，尾幀標記正確選擇題答案。
13. **空間佈局鐵律**：`1280×712` 下嚴格維持 `scrollHeight === 712`（左 `64px` 細工具條 ＋ 中超大圖 ＋ 右單步欄 ＋ 底薄播放條）。
14. **常駐目標錨點**：中間幀於最底層顯示極淡紅斜紋／淡紅角弧底標，右側欄頂顯示單行 `🎯 目標` 膠囊。
15. **扇形／弓形曲線填色（`sectors`）＋ Paper 1 非 MC 外殼 ＋ 無圖補繪（`customBaseOps`）**：共用 `curvedRegionPath`、Paper 1 無選項自動收合與 `cinema-p1-answer-card`、無圖題由 `customBaseOps` 補繪。
16. **「英題中解」雙語 Checkpoint ＋ 4 步聚光燈新手導覽**：`areCheckpointLabelsEquivalent` 去重純數學式選項；`LabOnboardingTour` 在 `?qa=1`／`navigator.webdriver` 下強制靜音，`?tour=1` 強制預覽。
17. **Paper 1 多小題長題幹分層連動 ＋ `I./II./III.` 判斷題分行 ＋ 行內標點緊貼 ＋ 右側公式卡中數混排**：`splitStemSegmentsBySubparts`、`splitStemSegmentsByStatements`、`stripLeadingPunctuationSpace`、`renderCinemaRichMathHtml` 與 `formatCinemaFormulaLines`。
18. **右側公式卡公整數學格式（分行、`=` 對齊與放大字體）**：`formatCinemaFormulaLines(raw, { alignEquals: true })` 自動拆分連等式與 `\begin{aligned}` 對齊。
