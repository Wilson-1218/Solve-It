# `/lab-build` 無圖起手精講試作｜QA 驗證 `/swarm` 指引

以下 `/swarm` Prompt 專為驗證線上 [https://jietifang.liwuishing.workers.dev/lab-build](https://jietifang.liwuishing.workers.dev/lab-build) 的「空白起手 ➔ 逐句起圖 ＋ `(a)/(b)` 分段疊圖」雙試作題（`dse-2018-p1-q19-build` 與 `dse-2016-p1-q20-build`）而設計。採用「軟黑箱實測 ＋ 數學教學審核 ＋ 全狀態自動化遙測」三路並行分工，通過後可作為後續擴充更多無圖長題（含非 DSE 題型）的標準驗收範本。

---

## 直接複製啟動的 `/swarm` Prompt

```text
/swarm
請以 Coordinator 身份統籌針對最新部署的 `/lab-build`（https://jietifang.liwuishing.workers.dev/lab-build）進行全方位 QA 驗收，涵蓋 `dse-2018-p1-q19-build`（2018 P1 Q19，13 幀）與 `dse-2016-p1-q20-build`（2016 P1 Q20，13 幀），以及 `/lab` 58 題無回歸驗證。

## 一、Swarm 編制與分工（3 路獨立 QA Workers 並行，workspace: "inherit"）

> **黑箱隔離鐵律**：`ux-canvas-qa` 與 `pedagogy-math-qa` 模擬真實學生視角進行 **Soft Black-Box QA**，**嚴禁閱讀 `lib/lab/build/*.ts` 與 `components/*.tsx` 原始碼**，必須直接操作線上頁面並透過截圖 + `view_file` 驗收；所有 QA Workers 在驗收階段**只讀不改檔**。

1. **`ux-canvas-qa`（軟黑箱互動、畫布體驗與視覺截圖官）**
   - 使用 Playwright（`1280×712`，Chromium）實操線上 `/lab-build`（**不加 `?qa=1` 以測真實學生路徑**，亦須確認不會被新手導覽自動遮擋）：
     - **Frame 0 空白起手流程**：
       - 驗證一開始畫布全空並顯示居中空白起手提示卡；
       - 逐一滑鼠懸停上方藍色題幹條件（Q19：`g-circle`, `g-tangent`, `g-point-d`, `g-incircle`；Q20：`g-triangle`, `g-collinear`, `g-coords`），截圖確認即時預覽圖形與標籤無截斷；移開滑鼠後畫布回復空白；
       - 點左側 `[試畫]`，實測手繪筆／直線吸附／橡皮擦／復原／清除，再按 `[原圖]`／`[已知]` 切換確認不卡死、工具欄垂直停靠不壓縮畫布高度。
     - **分段縮放鏡頭（Camera Zoom `cropGroup`）與分段疊圖**：
       - Q19：檢查 `F1–F5`（`part-a` 緊湊視窗）➔ `F6` 進入 `(b)(i)`（`part-b` 視窗拉遠納入 `D, E`）➔ `F8` 疊出 `F` ➔ `F13` 末幀（含三倍角圖與最終答案卡）。
       - Q20：檢查 `F1–F6`（`part-a` 緊湊視窗）➔ `F7` 進入 `(b)(i)`（`part-bi` 座標軸與外接圓）➔ `F10` 進入 `(b)(ii)`（`part-bii` 雙切線 `L1, L2` 與梯形 `STUV`）➔ `F13` 末幀。
     - **Checkpoint 與 Paper 1 焦點連動**：
       - 測試 `(a)` 幀時 `(b)` 題幹是否正確淡化、`F6/F7+` 進入 `(b)` 後 `(a)` 旁是否亮起綠色 `✓`；
       - 於 Q19 `F9` 與 Q20 `F3` 先故意選錯一次 ➔ 在答錯狀態下即時切換 `中文 ↔ 英題中解 ↔ EN`，檢查錯題回饋同步重譯無殘留 ➔ 選對後確認顯示綠色結論且不自動秒跳，解鎖「下一步」；
       - 末幀點開 `[步驟總覽]` 彈窗確認 `setupSummary`、各步徽章與 `finalAnswers` 完整。
     - **強制視覺檢視**：將關鍵幀（Frame 0、懸停預覽、起圖解釋幀、分段放大切換幀、Checkpoint 雙語錯題幀、末幀、步驟總覽彈窗）存成 PNG 並**全部以 `view_file` 目視檢查**，回報任何標籤壓線（如 `≈15.0°`、`≈59.2°`、`(0, −4.2)`、`(18, 39)`、`I / J / P`、`L1 / L2`）、線段錯位、文字被裁或排版不平衡。

2. **`pedagogy-math-qa`（HKDSE 數學嚴謹度 ＋ 空白起圖「為什麼這樣畫」教學審核官）**
   - 走查線上 `/lab-build` 兩題全 13 幀（`中文`、`英題中解`、`EN` 三語逐幀截圖或讀取真實渲染畫面文字），從 **Level 2–3 中五學生角度** 嚴格審查：
     - **起圖解釋說服力（核心重點）**：
       - Frame 1–2 是否真的解釋清楚「圓心畫在哪、為什麼這樣擺位」？
       - 多解可能性是否交待清楚：Q19 `F2`（過同一 $y$-截距為何有兩條可能切線？為何 `(a)` 先畫左上草圖？）、Q19 `F8`（為何「內切圓」條件能從 `D, E` 唯一鎖定下方的 `F`？）、Q20 `F2`（為何鈍角 $\triangle OPQ$ 的內心 $I$ 在形內、外心 $J$ 必落在鈍角對邊 $OQ$ 外側？）、Q20 `F10`（為何固定斜率 $\frac{3}{4}$ 必有兩條平行切線、且截距較大必為上方 $L_1$？）。
     - **DSE 考綱與雙語術語**：
       - 檢查是否 100% 遵守 HKDSE 考綱：兩題切線條件必須以「聯立方程 ＋ $\Delta = 0$」處理，嚴禁出現點到直線垂直距離公式或超綱詞彙，嚴禁「弦切角」字眼。
       - 核對 `英題中解` 定理牌（「中文主字 ＋ 考評局英文 reasoning 次行」）與雙語 Checkpoint 是否精準對應、無未渲染的 Markdown 符號（如 `**` 或裸 `$`）或 `( SSS )` 括號多餘空白。
       - 核對數值計算一致：$DT = 38$、$ET = 8.8$、$\angle DFE \approx 105.80^{\circ}$、梯形面積 $\frac{105\,625}{6} \approx 17\,604.2 > 17\,000$。

3. **`layout-regression-qa`（全狀態 DOM 遙測、EN 零中文、與隔離／無回歸守護官）**
   - 撰寫並執行單次性 Playwright 腳本，對 `/lab-build` 兩題做 **全矩陣掃描（2 題 × 14 幀 × 3 語系 = 84 個頁面狀態）**：
     - 每個狀態斷言：`document.documentElement.scrollHeight === 712`（零垂直捲軸）、右側 `aside.scrollHeight <= aside.clientHeight`（無內部溢位/截斷）、`0` console error / pageerror / KaTeX `.katex-error`；
     - `EN` 模式 84 條中之 28 個全幀狀態掃描：`header` 導覽外之題幹、畫布、SVG `<text>`、右側欄、空白提示、步驟總覽彈窗均須 **0 個 CJK 字元** (`[\u3400-\u9fff]`)；
     - **鏡頭縮放面積單調遞增驗證**：量測實機 SVG `viewBox` 面積，斷言 Q19 `part-a < part-b`、Q20 `part-a < part-bi < part-bii`；
     - **隱藏隔離與 `/lab` 無回歸驗證**：
       - 檢查首頁 `/`、`/lab`、`/topics` 頂欄與側欄皆**不應出現** `/lab-build` 公開連結；
       - 於 `/lab`（`1280×712`）確認題目選單仍為完整 `58` 題且代表題（`2026 P2 Q38`、`2026 P2 Q18`、`2017 P1 Q10`）排版與目標錨點正常；
       - 執行 `npm test && npm run lint && npx tsc --noEmit` 確認本地與線上一致綠燈。

---

## 二、Coordinator 匯總（Triage）、定點修復與結案規則

1. 待 3 位 QA Workers 全數回報後，Coordinator 將所有問題依嚴重度分級為 **P0（功能失效／溢位／數學錯誤／爆框）**、**P1（角標輕微壓線／解釋不夠直白／排版微瑕）**、**P2（建議優化）**，彙整成一份結構化 QA 報告。
2. 若發現任何 **P0 / P1** 問題：
   - 指派 **1 名 `author-fixer`**（優先只修改 `lib/lab/build/q-*.ts`；僅於確診為共用引擎 Bug 時才允許修改 `components/*` 或 `lib/lab/*` 並同步補單元測試）；
   - **防燒額度煞車**：最多只執行 **2 輪**「修復 ➔ `npm test && npm run lint && npx next typegen && npx tsc --noEmit` ➔ `npm run deploy` ➔ QA 復測」，若第 2 輪仍未解則明確標記 `[NEEDS_HUMAN]` 並停止。
3. 全數驗證綠燈（且若有修圖需重新用 `view_file` 抽檢修正幀截圖確認）後，整理最終報告呈現：
   - 三路 QA 量化通過統計（84 狀態零捲軸／EN 零中文／`/lab` 58 題無回歸）；
   - 「空白起手 ➔ 逐句起圖 ＋ 分段縮放」教學體驗評價與實際截取的重點觀察（如標籤留白、解釋深度、未來的非 DSE 題庫擴充建議）；
   - 若無任何修改即全過，明確給出 **Go（可進入下一批無圖題擴充）** 結論。
```

---

## 設計重點說明

| QA 分工 | 負責維度 | 為什麼這樣切分 |
| :--- | :--- | :--- |
| **`ux-canvas-qa`**（軟黑箱） | 空白起手預覽、手繪草稿、鏡頭拉遠、Checkpoint、截圖肉眼看圖 | 禁讀 `.ts` 腳本，強迫以學生實操角度驗證「看不到答案提示時順不順」與畫面碰撞 |
| **`pedagogy-math-qa`** | DSE 考綱、起圖理由（「為什麼這樣畫／幾條切線」）、雙語術語 | `/lab-build` 核心賣點就是講清無圖題建圖思路，必須由數學教學維度獨立審稿 |
| **`layout-regression-qa`** | `2×14×3 = 84` 狀態全自動矩陣、EN 0 CJK、`/lab-build` 隱藏隔離、`/lab` 58 題無回歸 | 用腳本一次吃下重複性的跨幀 × 跨語種掃描，節省視覺 Token 並保證 100% 覆蓋率 |
