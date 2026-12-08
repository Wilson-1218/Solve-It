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

### v2 電影舞台視覺與繪圖硬性規範（全站所有互動題通用）
1. **右側「本步依據」說明牌只放純定理名稱**：絕不加額外解釋段落；「英題中解」維持「中文粗體主字 ＋ 考評局英文 reasoning 次行」兩行格式，並保持清晰寬鬆的字號與留白。
2. **幾何定理完整構成邊高亮（禁止局部灰化）**：凡使用幾何定理（同弓形內的圓周角、交錯弓形的圓周角、平行線內錯角／同位角、三角形內角和、相似三角形、同高面積比等），必須把該定理涉及的**全部構成邊／完整弦／雙臂**一併點亮（例如同弓形圓周角須同時亮出來源角的兩條完整弦與目標角的兩條完整弦，不可只亮局部短段而將共弧弦灰化）。
3. **弧形關係箭頭去文字化**：純方向／思路／角度搬運箭頭一律不放細小中文字或概念詞（如「轉求」「拆成」「同匯」「搬去」「搬回」），只保留乾淨俐落的弧形箭頭；僅於面積或長度倍率推演時保留具實質算術意義的倍率／比例標籤（如 `× 5/3`、`× 6/25`、`5 : 2`），且比值順序必須與箭頭指向一致。
4. **面積「大拆小」繪圖鐵律（父形狀拆出子形狀）**：凡由包含目標在內的整個大圖形（如 `△BCD`）按比例拆出其中一塊子圖形（如 `△EDC`）時，**嚴禁把箭頭起點插在另一個未選子區塊內部（例如 `△BCE`）**。必須：(a) 用虛線勾勒整個大圖形外框，並於**圖形外側空白處**放置明確標明主詞與數值的來源膠囊（如橘框 `△BCD = 375 cm²`）；(b) 實線紫色箭頭直接從該圖外來源膠囊出發，彎入填色的目標子圖形，並微調弧度／`labelOffset` 避開分隔線；(c) 底部 KaTeX 算式列明確寫出來源主詞（如 `\mathrm{Area}(\triangle EDC) = \mathrm{Area}(\triangle BCD) \times \frac{3}{5} = \dots`）。


