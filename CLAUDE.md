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
1. **右側「本步依據」定理牌只放純定理名稱**：固定渲染於右側單步解說欄中上方，絕不加額外解釋段落；「英題中解」維持「中文粗體主字 ＋ 考評局英文 reasoning 次行」兩行格式，並保持清晰寬鬆的字號與留白。
2. **幾何定理完整構成邊高亮（禁止局部灰化）**：凡使用幾何定理（同弓形內的圓周角、交錯弓形的圓周角、平行線內錯角／同位角、三角形內角和、相似三角形、同高面積比等），必須把該定理涉及的**全部構成邊／完整弦／雙臂**一併點亮（例如同弓形圓周角須同時亮出來源角的兩條完整弦與目標角的兩條完整弦，不可只亮局部短段而將共弧弦灰化）。
3. **弧形關係箭頭去文字化**：純方向／思路／角度搬運箭頭一律不放細小中文字或概念詞（如「轉求」「拆成」「同匯」「搬去」「搬回」），只保留乾淨俐落的弧形箭頭；僅於面積或長度倍率推演時保留具實質算術意義的倍率／比例標籤（如 `× 5/3`、`× 6/25`、`5 : 2`），且比值順序必須與箭頭指向一致。
4. **面積「大拆小」繪圖鐵律（父形狀拆出子形狀）**：凡由包含目標在內的整個大圖形（如 `△BCD`）按比例拆出其中一塊子圖形（如 `△EDC`）時，**嚴禁把箭頭起點插在另一個未選子區塊內部（例如 `△BCE`）**。必須：(a) 用虛線勾勒整個大圖形外框，並於**圖形外側空白處**放置明確標明主詞與數值的來源膠囊（如橘框 `△BCD = 375 cm²`）；(b) 實線紫色箭頭直接從該圖外來源膠囊出發，彎入填色的目標子圖形，並微調弧度／`labelOffset` 避開分隔線；(c) 底部 KaTeX 算式列明確寫出來源主詞（如 `\mathrm{Area}(\triangle EDC) = \mathrm{Area}(\triangle BCD) \times \frac{3}{5} = \dots`）。
5. **階段狀態徽章與防劇透副提示**：整合於右側單步解說欄頂部（`審題原圖`／橘色 `倒推中`／青藍 `建比例尺中`／紫色 `順推計算中` 或 `面積傳遞中`＋上半場防劇透小字提示），英題中解維持中文，EN 模式純英文；中央畫布不再疊放浮動徽章或定理牌，專注於幾何主圖。
6. **角度數值最頂層圖層＋白邊光暈貼緊角弧**：所有角度標籤（已知、已算、未知 `?`）統一繪製於最頂層 SVG 圖層（嚴格高於所有線段、弦、虛線與箭頭），一律附帶 `5px` 白色外描邊（`paint-order: stroke fill`），直接緊貼真實角平分線的角弧外側，**嚴禁為躲避灰線而把角值遠推離角弧造成歸屬歧義**。
7. **線段中點精準錨定規則**：比較兩條線段比值的關係箭頭，起點必須精準落於來源線段中段（並自動帶起點實心圓點），終點必須精準指在目標線段的中段／正中點（嚴禁起點懸空或終點誤指頂點／相鄰斜邊），跨線時以白色底邊描邊（halo underlay）清楚呈現層次。
8. **題目下拉選單零劇透**：頂部切換選單 `title`（中／英皆同）僅顯示「題號＋考點分類」（如 `2026 P2 Q38 · 圓形求角 · 切線與平行線`），嚴禁出現輔助線名稱、關鍵連比數值或解題方法劇透。
9. **關鍵思考（Checkpoint）互動規範**：(a) 含 Checkpoint 的幀必須保留原本前提字幕於提問上方，且在 `1280×712` 下保持 `scrollHeight <= 712` 零捲軸；(b) 答對後禁止 1 秒自動跳幀，改為顯示綠色確認狀態並解鎖手動「下一步」，重訪已答對幀亦維持已確認結論；(c) 僅記錄選中 `optionId` 並依 `explainLocale` 動態讀取提示，確保切換語言無殘留錯語；(d) 選項禁止括號／術語劇透、正解位置須跨題錯開，且須推進至 Part 1 最後一幀後方解鎖 Part 2（`?qa=1` 除外）。
10. **「步驟總覽」前置摘要與徽章完整性**：總覽彈窗頂部固定呈現 `setupSummary` 前置結論區塊，且每個求解步驟皆須具 `callout.theorem` 或 `callout.custom` 徽章以完整對齊推理脈絡。
11. **平行箭號統一朝右＋輔助虛線專層＋頂點白光暈**：(a) 同線段平行記號自動去重並統一水平／主向朝右（`>`），嚴禁對沖（`><`）或朝左；(b) 輔助虛線渲染於高於多邊形填色與實線邊界的專層 `lab-aux-lines-layer`（附白色外襯）；(c) 頂點字母置於最頂層並附白邊光暈，必要時以 `vertexLabelOffsets` 避讓截線。
12. **持久標記抑制（`suppressPersistent`）與最終選項揭示**：收尾或擠擁幀可透過 `suppressPersistent` 暫隱已灰化的過渡標記（如 `Q38` 末幀隱去 `95°`、`Q18` 末幀隱去 `54 cm²`／`225 cm²`），最終幀同步標記對應選擇題答案。
13. **空間佈局鐵律（左細工具條 ＋ 中超大圖 ＋ 右單步解說欄 ＋ 底薄播放條）**：`1280×712` 下嚴格維持 `scrollHeight === 712`（零垂直捲軸）。頂欄與緊湊題幹＋MC 條居上；中層採「左 `64px` 直向工具條（EN 用精簡英文並附 tooltip，點擊試畫於其右側浮動展開直向手繪子欄）＋ 中央純淨超大 SVG 主舞台（自適應縮放高 >= `440px`，左下角極輕量半透明圖例膠囊）＋ 右側 `328–336px` 單步解說欄（**永遠只顯示當前這 1 幀**，整合階段徽章、本步依據、白話解說與 KaTeX 公式、Checkpoint 互動與尾幀總覽按鈕）」；最底只留單行薄播放進度條。
14. **常駐目標錨點（SVG 弱化底標 ＋ 右欄 `🎯` 目標條）**：(a) 中間推演幀（`1 <= frameNo < totalFrames`，且非 `原圖` 模式）於 SVG 最底幾何層 `lab-target-anchor-layer` 自動復用 `targetHighlight` 渲染極淡目標底標：面積題（`polygons` 或曲線 `sectors`）為 13% 對角斜線網紋 `<pattern>`＋極細淡紅虛線外框（雙區比值採正反斜紋與玫瑰／琥珀細線區分），求角題則於未被當幀／持久層佔用的目標角保留約 34% 透明度淡紅角弧與迷你 `?`；至末幀自動退場交棒給醒目結算高亮。(b) 右側單步解說欄緊接階段徽章下方固定顯示單行 `🎯 目標：...`／`🎯 Target: ...` 淡紅膠囊（經 `extractTargetSummary` 自動推導或選填 `targetLabel` 覆蓋，支援 KaTeX 且 EN 模式 0 中文字元），確保全程維持 `scrollHeight === 712`。
15. **扇形／弓形曲線填色（`sectors`）＋ Paper 1 非 MC 外殼 ＋ 無圖補繪（`customBaseOps`）**：
    - **曲線填色**：共用幾何產生器 [`curvedRegionPath`](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/figure-render.mjs) 統一計算 `largeArcFlag` 與 `sweepFlag`，於 [lab-figure-canvas.tsx](file:///home/antigravity/Wilson-1218/Solve-It/components/lab-figure-canvas.tsx) 同時渲染主動步驟與 Layer 0 淡紅斜線目標錨點：扇形（`kind: "sector"`，`M 圓心 L 起點 A 弧至終點 Z`）與弓形（`kind: "segment"`，`M 起點 A 弧至終點 Z` 弦封閉），支援 `major?: boolean`（大於 180°）、`via?: string`（半圓或方向消歧點）與 `clockwise?: boolean`，箭頭亦支援 `anchor.kind: "sector"`。
    - **Paper 1 無選項外殼**：當 `choices` 為空時頂欄自動收合選項列讓位予中央畫布，每幀可帶 `partTag?: "(a)" | "(b)"`（含 Type D 是非／判斷步驟），末幀於右欄與步驟總覽彈窗自動顯示 `cinema-p1-answer-card`（由 `prototype.finalAnswers` 或題庫 `parts`/`answer` 解析，EN 零 CJK），嚴格維持 `1280×712` 下 `scrollHeight === 712`。
    - **無圖題補繪**：當題庫 `question.figure` 為 `null` 時，可於 `LabPrototype` 提供 `customBaseOps` 供 `GuidedQuestionView`、QA Wall 與測試載入底圖。
16. **「英題中解」雙語 Checkpoint ＋ 4 步聚光燈新手導覽**：
    - **雙語 Checkpoint**：`studyLangMode === "en-q-zh-exp"` 時，`components/guided-question-view.tsx` 自動對既有 `zh-HK` / `en` Checkpoint 欄位渲染「中文主字 ＋ 緊湊英文副字」（含提問、選項、錯題回饋與答對確認）；透過 [`areCheckpointLabelsEquivalent`](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/cinema-shell-utils.ts) 對純數學式完全相同的選項（如 `$32r^2$`、`$50^{\\circ}$`）自動去重只印一行，嚴格維持 `1280×712` 下 `scrollHeight === 712`。
    - **聚光燈實景導覽**：[`LabOnboardingTour`](file:///home/antigravity/Wilson-1218/Solve-It/components/lab-onboarding-tour.tsx) 使用 `localStorage` 鍵 `solveit_lab_onboarding_v1 = "done"`，僅於真實瀏覽器初次造訪 Frame 0 自動啟動；網址帶 `?qa=1`、`embedded` 或 `navigator.webdriver === true` 時一律禁止自動彈出；網址帶 `?tour=1` 時強制啟動；頂欄常駐 `? 導覽` / `? Guide` 重播入口；4 個目標為 `data-tour="question-stem" | "draw-toggle" | "stage-progress" | "next-step"`，Step 3 動態讀取當前題目 `partLabels`，EN 模式 0 中文字元。
17. **Paper 1 多小題長題幹分層連動 ＋ I./II./III. 判斷題分行列出 ＋ 行內標點緊貼 ＋ 右側公式卡中數混排規範**：
    - **Paper 1 子題分行與焦點連動**：[`splitStemSegmentsBySubparts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/cinema-shell-utils.ts) 自動將含 `(a)`、`(b)` 的 Paper 1 題幹拆為「首行共用前提 ＋ 下方粗體 `(a)`／`(b)` 子題列」；配合 `partTag` 連動焦點——Frame 0 全亮、`(a)` 幀淡化 `(b)`（`opacity-45`）並隱藏 `(b)` 紅目標樣式、`(b)` 幀淡化 `(a)` 並在 `(a)` 完成後於 `(a)` 旁顯示綠色勾號 `✓`，全程保持 `1280×712` 下 `scrollHeight === 712`。
    - **`I. / II. / III.` 判斷項目分行列出**：[`splitStemSegmentsByStatements`](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/cinema-shell-utils.ts) 自動偵測 `$...$` 數學區塊外的有序羅馬數字標記 `I.`、`II.`、`III.`（如 `2020 P2 Q19`、`2021 P2 Q19`、`2023 P2 Q18`、`2024 P2 Q21` 及後續 `Type D` 題目），將前提問句留於上方並把 `I.`、`II.`、`III.` 三項敘述於下方直向逐行整齊排列（保留 `givenId` 互動高亮與幾何頂點 `$I$` 安全隔離），嚴格維持 `1280×712` 零垂直捲軸。
    - **行內螢光條件標點緊貼**：高亮膠囊取消水平外邊距並於緊接標點（`,`、`.`、`;`、`:`、`、`、`。`、`；` 等）右側收至 `pr-0`，搭配 [`stripLeadingPunctuationSpace`](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/cinema-shell-utils.ts) 消除 `OR ,`、`PR .`、`10° ,` 縫隙。
    - **右側公式卡中數混排鐵律**：[`CinemaFormulaText`](file:///home/antigravity/Wilson-1218/Solve-It/components/guided-question-view.tsx) 採 [`renderCinemaRichMathHtml`](file:///home/antigravity/Wilson-1218/Solve-It/lib/math/rich-math.ts)（不抽離 `\text{...}` 造成 `( SSS )` 空隙）搭配 `.cinema-formula` CSS（`.mord.text` / `.cjk_fallback` `whitespace-nowrap`）保護中文幾何片語與 `(SSS)`/`(SAS)`/`(ASA)`/`(AAS)`/`(RHS)`/`(AAA)` 不腰斬斷行；[`formatCinemaFormulaLines`](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/cinema-shell-utils.ts) 自動將多條件或長推導於 `\implies` / `\Longrightarrow` 前分兩層換行；且 `⟹` 後必須寫出數學結論（如 `OP = OR,\; PS = RS,\; OS = OS \implies \triangle OPS \cong \triangle ORS\;(\text{SSS})`），嚴禁僅塞純理由字串。
18. **右側公式卡公整數學格式（分行、`=` 對齊與放大字體）**：
    - **字體與行距**：右側公式卡與步驟總覽採擴大數學字級（右欄 `text-[15px]` 配 `.cinema-formula .katex { font-size: 1.08em; line-height: 1.45; }`，約 `16.2px`）並於 `.mtable td` 留上下 `2px` 間距，確保分數與上下標清晰不擁擠。
    - **自動分行與 KaTeX `\begin{aligned}` 對齊 `=`**：右側欄與總覽呼叫 `formatCinemaFormulaLines(raw, { alignEquals: true })`：(a) 遇到連續 2 個以上箭頭（`\implies`/`\Longrightarrow`/`\Longleftarrow`）、頂層逗號／分號分隔之獨立等式（如 `$k = 12,\; XY = 13(12) = 156\,\mathrm{cm}$`）、或含分數／3 個等號以上之連等式（如 `Area(△EDC) = ... = ... = 225 cm²`），自動拆成逐行推導；(b) 將連續單一等式或連等式自動包入 KaTeX `\begin{aligned}` 對齊 `&=`（若多行 `maxLhs + maxRhs > 26` 視覺字元則自動退回左對齊分行以防向右溢位）；(c) 編寫題目 `formula` 時一律保持純數學式 `$...$`（將中文解釋放 `subtitle`），以利共用引擎自動完美分行對齊。
19. **粵語配音避免使用字庫（`/play` MiniMax Speech 2.8 HD `Chinese,Yue`）**：
    - 單一來源：[`CANTONESE_TTS_AVOID_WORDS`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts)（目前禁字：**`搵`／`揾`** ➔ 改用「找／求／計／齊晒」；**`返`** ➔ 改用「回／對住／入去／望住」）。
    - 撰寫微電影旁白（`narration[].text` 與 `narration[].speech`）時一律避開字庫內字詞；[`generate-motion-audio.mjs`](file:///home/antigravity/Wilson-1218/Solve-It/scripts/generate-motion-audio.mjs) 合成前與 [`motion-engine.test.mjs`](file:///home/antigravity/Wilson-1218/Solve-It/tests/motion-engine.test.mjs) 均會自動攔截，後續若試聽再發現發音不準字詞，直接追加進該字庫即可全站自動把關。

