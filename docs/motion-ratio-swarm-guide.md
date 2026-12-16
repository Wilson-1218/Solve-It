# `/play` 面積比例微電影量產 Swarm 架構與啟動指引（P2 全 16 題）

本文件定義 **HKDSE 15 年（2012–2026）P2 面積比例（`jr-23` / `jr-19` / `jr-22`）全 16 題** 的 `/play` 粵語有聲微電影量產架構、三波排程，以及可直接複製啟動的 `/swarm` 總控 Prompt。

---

## 一、里程碑與三波排程（16 / 16 全滿貫藍圖）

| 波段 | 題數 | 狀態 | 題目清單與核心考點 |
| :--- | :---: | :---: | :--- |
| **黃金範本** | **1 題** | `[DONE]` | `dse-2026-p2-q18`（Ans **C**: $279\,\mathrm{cm}^2$）· 梯形＋AAA 相似＋通分比例尺 $6k:15k:25k$＋連 $EC$ 大拆小傳遞 |
| **Wave R1**（基礎核心） | **5 題** | `[TODO]` | `dse-2022-p2-q17`、`dse-2020-p2-q17`、`dse-2018-p2-q16`、`dse-2014-p2-q17`、`dse-2013-p2-q18` |
| **Wave R2**（漏斗與延伸線） | **5 題** | `[TODO]` | `dse-2025-p2-q17`、`dse-2023-p2-q17`、`dse-2020-p2-q18`、`dse-2017-p2-q16`、`dse-2015-p2-q17` |
| **Wave R3**（正方形與壓軸） | **5 題** | `[TODO]` | `dse-2024-p2-q17`、`dse-2021-p2-q20`、`dse-2019-p2-q16`、`dse-2016-p2-q20`、`dse-2012-p2-q17` |

> 狀態圖例：`[TODO]` 待開發 ｜ `[WIP]` 撰寫與配音中 ｜ `[QA_FIX]` 回歸修復中 ｜ `[DONE]` 已上線並過 QA ｜ `[NEEDS_HUMAN]` 待人工確認

### 詳細題目清單

#### 黃金範本（1 / 1 `[DONE]`）
- [x] `[DONE]` `dse-2026-p2-q18`（Ans **C**: $279\,\mathrm{cm}^2$）· 梯形＋相似三角形＋統一比例尺 $6k:15k:25k$＋同高面積傳遞

#### Wave R1｜基礎核心（5 題 `[TODO]`）
- [ ] `[TODO]` `dse-2022-p2-q17`（Ans **B**: $18\,\mathrm{cm}^2$）· 三角形雙邊比例分割（$PM:MQ=5:6$、$QN:NR=3:4$），連輔助線 $PN$ 接通同高面積比
- [ ] `[TODO]` `dse-2020-p2-q17`（Ans **C**: $3:5$）· 平行線截三角形 $OP=PQ=QR$，相似邊比 $1:2:3 \implies$ 面積比 $1:4:9$ 相減得層狀梯形比 $3:5$
- [ ] `[TODO]` `dse-2018-p2-q16`（Ans **A**: $237\,\mathrm{cm}^2$）· 平行四邊形對邊 $8k$＋漏斗相似 $\triangle BEF \sim \triangle DAF$（$5:8$）＋同高推半個平行四邊形
- [ ] `[TODO]` `dse-2014-p2-q17`（Ans **D**: $33\,\mathrm{cm}^2$）· 平行線 $AE \parallel BD$ 同底同高面積變形（$\mathrm{Area}(\triangle BDA) = \mathrm{Area}(\triangle BDE)$）＋底比 $3:2$
- [ ] `[TODO]` `dse-2013-p2-q18`（Ans **C**: $280\,\mathrm{cm}^2$）· 梯形 $AD:BC=2:3$ 配合中點 $E$ 乘倍設 $4k:6k$（$BE=EC=3k$），漏斗相似 $4:3$ 傳遞面積

#### Wave R2｜平行四邊形延伸線與漏斗接力（5 題 `[TODO]`）
- [ ] `[TODO]` `dse-2025-p2-q17`（Ans **B**: $49\,\mathrm{cm}^2$）· 平行四邊形對邊通分 $12k$（$3k,9k$／$4k,8k$）＋延伸線相似接力
- [ ] `[TODO]` `dse-2023-p2-q17`（Ans **B**: $50\,\mathrm{cm}^2$）· 平行四邊形漏斗相似＋設比 $r$ 由 $\mathrm{Area}(\triangle PXY)=32$、$\mathrm{Area}(QRXY)=128$ 解二次方程
- [ ] `[TODO]` `dse-2020-p2-q18`（Ans **B**: $343\,\mathrm{cm}^2$）· 平行四邊形延長線 $BF=DE$＋兩次漏斗相似鎖定 $2m:5m:7m$ 與 $5p:7p$
- [ ] `[TODO]` `dse-2017-p2-q16`（Ans **D**: $144\,\mathrm{cm}^2$）· 雙平行四邊形＋兩對漏斗相似統一對角線 $AC$ 為 $3m:2m:3m$
- [ ] `[TODO]` `dse-2015-p2-q17`（Ans **D**: $27\,\mathrm{cm}^2$）· 平行四邊形雙延長線兩對漏斗相似（$3m:2m$ 與 $2k:3k$）

#### Wave R3｜正方形與進階綜合收官（5 題 `[TODO]`）
- [ ] `[TODO]` `dse-2024-p2-q17`（Ans **C**: $39\,\mathrm{cm}^2$）· 正方形設邊長 $4k$＋中點全等 $\triangle GCF \cong \triangle GDE$＋相似求面積
- [ ] `[TODO]` `dse-2021-p2-q20`（Ans **C**: $52\,\mathrm{cm}^2$）· 正方形內接直角 $\angle DEF=90^\circ$（`rightAngle: true`），設 $BE=4k$ 避分數得 $\triangle DAE \sim \triangle EBF$
- [ ] `[TODO]` `dse-2019-p2-q16`（Ans **D**: $87\,\mathrm{cm}^2$）· 平行四邊形內嵌正方形邊長 $7k$＋垂直線段比例切分
- [ ] `[TODO]` `dse-2016-p2-q20`（Ans **C**: $3:5$）· 並列三正方形設邊長 $3k$＋斜線三層相似切出 $1k:2k$ 求四邊形面積比
- [ ] `[TODO]` `dse-2012-p2-q17`（Ans **B**: $14\,\mathrm{cm}^2$）· 平行四邊形外延交點 $AD=DG$＋輔助線 $AF$ 放大至半個平行四邊形

---

## 二、面積比例題專屬視覺與引擎硬規格（所有 Workers 必讀）

面積比例微電影使用剛擴充的 `/play` 面積引擎原語（黃金範本見 [`lib/motion/lessons/q-2026-p2-q18.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2026-p2-q18.ts)）：

1. **兩段式結構與防劇透鐵律**：
   - `title` 必須以 **`面積比例 · `** 開頭（例如 `面積比例 · 梯形與相似三角形`），以便 [`LessonPicker`](file:///home/antigravity/Wilson-1218/Solve-It/components/motion/lesson-picker.tsx) 自動歸入「面積比例」分類頁籤與考點標籤。
   - 必填 `phaseLabels: ["建比例尺", "面積傳遞"]` 與 `legendTargetLabel: "目標面積"`。
   - **上半場（`phase: "setup"`，2–3 個 clip）**：**只建立邊長比例尺**（用 `draw-segment` 的 `label: "6k"` / `"15k"` / `"25k"` 與橘色虛線 `transfer-arrow` `style: "dashed"` 比對邊比；若 Checkpoint 通分設 $15k$ 後有推導 $6k/25k$ 等關鍵擴分，可拆成獨立一段講透，切勿跳步），**嚴禁在畫布或公式欄出現任何面積結果計算**。
   - **下半場（`phase: "solve"`，2–3 個 clip）**：開場明確講轉場（例如「比例尺齊晒啦！而家正式進入下半場面積傳遞，開始動手計數」），把上半場建立的比例尺透過 `carryForward` 釘在邊上，用紫色實線 `transfer-arrow`（`style: "solid"`, `tone: "derived"`, `label: "× 5/3"` 或 `"× (2/5)²"`）視覺化面積傳遞。
   - **常駐目標底紋**：在中間步驟以 `carryForward` `kind: "polygon"`（`tone: "target"`, `hatch: true`, `dashedOutline: true`）弱化標出最終所求區域；尾段揭曉答案時以實色 `poly-fill`（`tone: "target"`, `opacity: 0.28`, `label: "279 cm²"` 或 `"3 : 5"`）接棒並設 `revealChoiceAtEnd`。

2. **1D 比例（方案 B：純無框斜體字＋端點圓點）vs 2D 面積（發光方框卡片）視覺分離**：
   - 引擎已自動將所有常規 1D 線段比例（`draw-segment` / `carryForward` `segment` / `givenHighlights.segmentLabels` 的 `label`）渲染為 **方案 B：邊線兩端發光小圓點＋無框粗斜體字**（`endpointDots !== false` 預設開啟，零括弧、零方框）；而 2D 區域面積（`poly-fill` / `carryForward` `polygon`）統一使用**深色發光圓角卡片**，徹底避免比例與面積混亂！
   - **複合總長標尺（`spanLift`）與直覺比對箭頭（搭配 `hideAt` 乾淨退場）**：當旁白將兩段相連份數相加成整條邊（例如由 `BE = 2`、`ED = 3` 讀出整條 `BD = 5` 與 `ED : BD = 3 : 5`）時，務必加入帶 `spanLift` 的 `draw-segment`（例如 `spanLift: -46`, `label: "2+3 = 5"`）把整條總長在邊線外側拉出雙向標尺，並搭配虛線 `transfer-arrow` 明確標出 `3 : 5`、`5 : 3`、`6 : 25` 等比值關係，絕不可只靠口講而畫面缺少視覺動畫；箭頭／標尺設短動效（`end - start ≈ 1.0–1.4s`）加 `linger: true` ＋ **`hideAt`**，即可 100% 定格並於下一個焦點自然退場！

3. **語音同步景深聚焦（`focusWindows` Rack-Focus 柔焦背景）**：
   - 每個 clip 必須配對 `focusWindows`（`{ id, start, end, activeIds, dimOpacity?, blur? }`），嚴格做到：
     - **講到邊長比例時**：`activeIds` 只放該步提及的邊段比例、複合總長標尺與比對箭頭，**將面積塊與其餘雜線自動柔焦（Gaussian blur）淡化**；
     - **講到面積傳遞時**：`activeIds` 只放來源三角形、目標三角形、輔助線與紫色面積傳遞箭頭，**將無關比例尺與底線自動柔焦淡化**（頂點字母 A–F 引擎會自動保持清晰不模糊）。
   - 注意：若某條 `carryForward` 邊段設了 `strokeHidden: true`，只要它的 `id` 被放進 `activeIds`，引擎會自動把該邊段點亮成發光實線，讓端點圓點、比例字與邊線一齊跳出！

4. **「大拆小」面積繪圖鐵律（嚴防起點憑空插在子三角形內）**：
   - 當某步由大三角形（如 $\triangle BCD = 375\,\mathrm{cm}^2$）拆出內部小三角形（如 $\triangle EDC = 225\,\mathrm{cm}^2$）時：
     1. 用 `poly-fill`（`tone: "bridge"`, `fillHidden: true`, `dashedOutline: true`）勾勒大三角形完整外框，並將 `label: "△BCD = 375 cm²"` 用 `labelOffset` 放於**圖外空白區**（絕不塞在子區域內）；
     2. 紫色實線 `transfer-arrow` 從該圖外標籤出發，彎入紫色填色的子三角形；
     3. 底部公式明確寫出來源主詞（如 `\mathrm{Area}(\triangle EDC) = \mathrm{Area}(\triangle BCD) \times \frac{3}{5} = 225\,\mathrm{cm}^2`）。

5. **其他必守紅線**：
   - **SVG 內零中文字**：所有 `label`（含 `draw-segment`、`poly-fill`、`transfer-arrow`、`givenHighlights`）只能寫純數學符號／數字／單位（`225 cm²`、`6k`、`5 : 2`、`× 3/5`、`△BCD = 375 cm²`、`?`），絕不可出現中文。
   - **每段節奏與右側欄不溢位**：一般 `4–6` 段（每段 `3–5` 句 `narration`、`1–2` 行 `formulas`，全題總長約 `85–175s`）；含至少 1 處高價值 `choice` Checkpoint（例如通分公共邊設幾多 $k$、相似面積比要平方 `(2/5)²` 而非 `2/5` 等，正確選項勿永遠排第 1 顆，且最後一句旁白讀出題目並對齊 `askAt`）。
   - **粵語避用字與智能連讀（含大寫 `K` 規範）**：禁 `搵`/`揾`/`返`；手寫 `speech` 時安全線段與三角形名（`AB`、`CD`、`EF`、`BD`、`ED`、`BCD`、`EBF`、`CDEF`）**保持連寫自然連讀**，僅易誤讀成英文詞者（`TAB`、`SAT`、`ATE`、`DAE`、`DAT`、`ADE`、`OR`、`AT` 等）才加空格拆讀；**比例常數一律寫大寫 `K`（如 `六 K`、`十五 K`、`幾多 K`）**配合 `K/kay` 發音字典避免被讀成 `"care"`；單一無標點子句不超過 26 字；合成後跑 `node scripts/audit-cantonese-tts.mjs --lesson=<id>` 確認 0 風險！
   - **零衝突權限**：Workers 每人只寫獨立 `lib/motion/lessons/q-<id>.ts` ＋ 合成 `public/audio/<id>/*`，**嚴禁修改 `registry.ts`、`catalog.ts`、`components/motion/*`**；由 Coordinator 統一註冊、測試與部署。

---

## 三、可直接複製執行的 `/swarm` 啟動 Prompt（Wave R1 · 5 題）

```text
/swarm 啟動 Solve-It `/play` 微電影講解 Wave R1（5 題 P2 面積比例 · 基礎核心並行量產）：
目標題目：`dse-2022-p2-q17`、`dse-2020-p2-q17`、`dse-2018-p2-q16`、`dse-2014-p2-q17`、`dse-2013-p2-q18`。

請嚴格遵守以下分工與品質規範：

1. **開工必讀規範**：
   - 全部成員先讀 `docs/motion-ratio-swarm-guide.md`、`docs/motion-authoring-guide.md`、`lib/motion/cantonese-tts-lexicon.ts` 與面積比例黃金範本 `lib/motion/lessons/q-2026-p2-q18.ts`。
   - 可查閱對應的 `lib/lab/cinema/q-<id>.ts` 核對已驗證的數學解題路線、比例尺數值與答案，並從 `lib/bank/all-questions.json` 提取 `baseOps`（直接用 `insertTemplate`）與真實題幹選項。

2. **階段一｜5 路並行製作（零檔案衝突）**：
   - 開 5 名 Lesson Workers（每人 1 題），每人只寫自己分配的獨立檔案：
     - `lib/motion/lessons/q-2022-p2-q17.ts`（export `MOTION_2022_P2_Q17`）
     - `lib/motion/lessons/q-2020-p2-q17.ts`（export `MOTION_2020_P2_Q17`）
     - `lib/motion/lessons/q-2018-p2-q16.ts`（export `MOTION_2018_P2_Q16`）
     - `lib/motion/lessons/q-2014-p2-q17.ts`（export `MOTION_2014_P2_Q17`）
     - `lib/motion/lessons/q-2013-p2-q18.ts`（export `MOTION_2013_P2_Q18`）
   - 嚴禁任何 Worker 修改 `lib/motion/registry.ts`、`lib/motion/catalog.ts`、`components/motion/*` 或其他題目檔。
   - **Wave R1 每題專屬要點**：
     - **`dse-2022-p2-q17`（Ans B: $18\,\mathrm{cm}^2$）**：標題 `面積比例 · 三角形雙邊比例分割`；上半場釘出 $PM:MQ=5:6$、$QN:NR=3:4$（以 `spanLift` 拉出整條 $PQ=5+6=11$、$QR=3+4=7$）；下半場連輔助線 $PN$，由 $\triangle PQR$ 面積推得 $\triangle MNQ$ 佔 $\frac{6}{11}\times\frac{3}{7}=\frac{18}{77}$，餘下四邊形 $MNRP$ 佔 $\frac{59}{77} \implies 59\,\mathrm{cm}^2$ 直接對應 $18\,\mathrm{cm}^2$！
     - **`dse-2020-p2-q17`（Ans C: $3:5$）**：標題 `面積比例 · 平行線截三角形`；上半場標出 $OP=PQ=QR$（以 `spanLift` 與比對箭頭呈現對應邊比 $1:2:3$）；Checkpoint 考「相似三角形面積比係邊長比嘅平方 $1:4:9$（勿誤答 $1:2:3$）」；下半場相減得三層面積比 $1:3:5$，目標兩層梯形比 $3:5$！
     - **`dse-2018-p2-q16`（Ans A: $237\,\mathrm{cm}^2$）**：標題 `面積比例 · 平行四邊形與對角線`；上半場設 $BE=5k, EC=3k \implies AD=8k$（講清為何得 $8k$），漏斗 $\triangle BEF \sim \triangle DAF$（AAA）得 $EF:FA=5:8$；下半場先用相似面積平方比 $(5/8)^2$ 推 $\triangle DAF$（或由 $\triangle BEF$ 經同高推 $\triangle ABF$、$\triangle DAF$、$\triangle BCD$ 合併成四邊形 $CDFE$）。
     - **`dse-2014-p2-q17`（Ans D: $33\,\mathrm{cm}^2$）**：標題 `面積比例 · 平行線同底同高變形`；上半場用 $AE \parallel BD$ 鎖定同底同高 $\mathrm{Area}(\triangle BDA)=\mathrm{Area}(\triangle BDE)$（Checkpoint 考此關鍵面積轉換！）；下半場沿 $AB:BC=3:2$ 由 $\triangle BCD$ 推 $\triangle ABD$ 再傳給 $\triangle BDE$，相加得四邊形 $BCDE$。
     - **`dse-2013-p2-q18`（Ans C: $280\,\mathrm{cm}^2$）**：標題 `面積比例 · 梯形與中點對角線`；上半場 Checkpoint 考為何把 $AD:BC=2:3$ 乘倍設成 $4k:6k$（答完後清楚講明 $BE=EC=3k$ 點樣得嚟，勿跳步），再用漏斗相似 $\triangle AFD \sim \triangle CFE$ 得 $DF:FE=4:3$；下半場逐塊面積傳遞算出整塊梯形 $ABCD = 280\,\mathrm{cm}^2$。
   - **通用規格**：
     - 必設 `phaseLabels: ["建比例尺", "面積傳遞"]`、`legendTargetLabel: "目標面積"`，所有 `title` 以 `面積比例 · ` 開頭；
     - 4–6 個 clip、每段 `3–5` 句旁白、`1–2` 行公式（防 `1280×712` 右欄溢位）；上半場嚴格零面積計算；
     - **視覺與柔焦規範**：1D 邊長比例沿用方案 B（無框斜體字＋端點圓點），遇兩段相加成整邊必用 `spanLift` 拉出總長標尺＋虛線比對箭頭，善用 `hideAt` 乾淨退場；每段必配 `focusWindows` 語音同步柔焦背景（講比例時柔焦面積、講面積時柔焦比例）；大拆小面積必用圖外來源標籤；SVG 零中文字；
     - **粵語智能連讀規範**：禁 `搵`/`揾`/`返`；手寫 `speech` 時安全線段與多邊形（`AB`、`CD`、`EF`、`BD`、`PQ`、`QR`、`BCD`、`CDEF` 等）**保持連寫自然連讀**（勿再逐字加空格造成頓挫），僅對 `WORDLIKE_GEO_TOKENS` 英文詞陷阱（如 `TAB`、`SAT`、`ATE`、`DAE`、`OR`、`AT`）加空格拆讀；比例常數一律寫大寫 `K`（如 `三 K`、`八 K`）；
     - 執行 `node scripts/generate-motion-audio.mjs --file=lib/motion/lessons/q-<id>.ts` 合成 MP3（預設 `Cantonese_ProfessionalHost（F)` `1.0x`），依 `manifest.json` 精準對齊全部時間點；
     - 完成後自行跑 `node scripts/audit-cantonese-tts.mjs --lesson=<id>`（確認 0 風險／0 避用字／0 超長句）與 `npx tsc --noEmit`。

3. **階段二｜Coordinator 整合、自動化測試與部署**：
   - 5 題完成後，由 Coordinator 同步註冊到 **`lib/motion/registry.ts`**（`MOTION_LESSONS`）與 **`lib/motion/catalog.ts`**（`MOTION_LESSON_IDS`，維持 1:1 順序一致）。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，全數通過後 `git push origin main` 並 `npm run deploy` 至 Cloudflare Workers `jietifang`。

4. **階段三｜2 路黑箱 QA（Playwright `1280×712` ＋ 手機 `390×700` 抽檢）**：
   - 派 2 名 QA Workers（分別測 3 題與 2 題，**禁讀 `lib/motion/lessons/*.ts`**），針對線上 `https://jietifang.liwuishing.workers.dev/play?q=<id>` 實測：
     - 全部 MP3 `HTTP 200 (audio/mpeg)`；
     - 每個 clip 尾段檢測 SVG 內任意兩組 `<text>` 邊界框不得重疊；
     - 關鍵時間點（方案 B 比例尺、`spanLift` 總長標尺、`focusWindows` 柔焦切換、虛線／實線 `transfer-arrow`、Checkpoint、大拆小圖外標籤、尾段答案）截圖目測無壓線壓字；
     - 桌面 `1280×712` 嚴格 `scrollHeight === 712`、`aside` 零溢位、`katexErr === 0`、`svgCJK === 0`；手機 `390×700` `mobile-fixed-dock === 188px` 且無橫向溢位；`LessonPicker` 正常顯示「圓形求角」與「面積比例」雙分類頁籤。
   - QA 回報後由 Coordinator 分流給原 Worker 修正（單段重配必加 `--clip=<clipId>` 省額度；單題最多修 2 輪，超限標 `[NEEDS_HUMAN]`）。

5. **階段四｜收尾結案**：
   - 複測通過後更新 `docs/motion-ratio-swarm-guide.md` 進度表、`git commit && git push origin main && npm run deploy`，並向用戶摘要 5 題上線連結與 QA 結果。
```
