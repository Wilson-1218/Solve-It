# 11 圓的基本性質（`cp-11`）兩大批 `/swarm` 啟動總控指引

以下兩份 Prompt 已嚴格對齊 [docs/circle-pipeline.md](file:///home/antigravity/Wilson-1218/Solve-It/docs/circle-pipeline.md) 與 [CLAUDE.md](file:///home/antigravity/Wilson-1218/Solve-It/CLAUDE.md) 規範（包含 Rule 1–14 與常駐目標錨點），可直接貼上啟動 `/swarm`。

---

## 第一批：Batch 1（22 題 · Type A 17 題 ＋ Type B 5 題 · **零引擎改動可立即啟動**）

```text
/swarm
請以 Coordinator 身份統籌製作「11 圓的基本性質」Batch 1 全部 22 題（見 docs/circle-pipeline.md 第三節 Wave B1-W1 至 B1-W4），嚴格以 docs/circle-pipeline.md、CLAUDE.md（Rules 1–14）與 2026 P2 Q38（lib/lab/cinema/q-2026-p2-q38.ts）為最高規格範本。

## 一、執行架構：外一批、內四波（6 ➔ 6 ➔ 5 ➔ 5）與斷點續傳
嚴格按 docs/circle-pipeline.md 的 4 個小波順序推進，**每波必須完成全部測試＋部署＋軟黑箱 QA＋Triage 修復＋git commit 後，才進入下一波**：
- Wave B1-W1（6 題）：dse-2026-p2-q25, dse-2025-p2-q38, dse-2024-p2-q38, dse-2023-p2-q38, dse-2022-p2-q38, dse-2021-p2-q39
- Wave B1-W2（6 題）：dse-2024-p2-q22, dse-2022-p2-q21, dse-2017-p2-q40, dse-2014-p2-q21, dse-2014-p2-q20, dse-2012-p2-q20
- Wave B1-W3（5 題）：dse-2018-p2-q39, dse-2014-p2-q41, dse-2013-p2-q41, dse-2013-p2-q19, dse-2012-p2-q41
- Wave B1-W4（5 題）：dse-2025-p2-q22, dse-2023-p2-q22, dse-2021-p2-q22, dse-2019-p2-q39, dse-2019-p2-q21

## 二、嚴格權限隔離與 Worker 職責
1. **Authors（每波按題指派，workspace:"inherit"）**：
   - 先用 node 腳本從 lib/bank/all-questions.json ＋ vendor/simple-diagram/index.mjs 印出負責題目的精確頂點座標 (x,y)、circles 圓心與既有線段。
   - **每人只能新增/修改自己獲配的單一獨立檔案 `lib/lab/cinema/q-<id>.ts`！嚴禁修改任何共用引擎（components/*、lib/lab/types.ts、lib/lab/prototypes.ts、lib/lab/geometry-reasons.ts、CLAUDE.md 等）！**
2. **Coordinator（你本人）**：
   - 統一註冊到 `lib/lab/prototypes.ts`（新增對應 Wave meta 至 `WAVE_CATALOG`，例如 Wave 5/6/7/8）與驗證。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，通過後 `git push origin main` 並執行 `npm run deploy` 部署上線至 `https://jietifang.liwuishing.workers.dev`。

## 三、Type A 與 Type B 專屬教學＆繪圖避坑鐵律（每位 Author 必守）
1. **數學與雙語零錯誤**：
   - 每步只用 1 個定理＋只做 1 件事（畫輔助弦／半徑與套定理嚴禁塞同一幀）。
   - 嚴格採用 `lib/lab/geometry-reasons.ts` 中考評局規範中英名詞；**全站禁用「弦切角」，一律使用「交錯弓形的圓周角」（`∠ in alt. segment`）**。
   - `title` 零劇透（只寫 `年份 卷別 題號 · 圓形求角 · 核心構造詞`）；Part 1 禁洩漏已算角度；Checkpoint 答對位置須跨題錯開（index 1 或 2）；`en` 欄位 0 中文字元；`targetHighlight.angles` 必須定義正確頂點與雙臂以自動啟用畫布常駐弱化 `?` 錨點與右側 🎯 目標條。
2. **圓形幾何繪圖四大避坑**：
   - **完整構成邊高亮**：用同弓形內的圓周角時，必須同時點亮來源角的兩條完整弦＋目標角的兩條完整弦（含延線交點整條弦）；用交錯弓形的圓周角時，切線兩端與內接三角形三邊皆須完整高亮；用圓心角／圓周角時須點亮圓心雙半徑＋圓周雙弦。
   - **角度數值緊貼角弧＋白光暈**：直接使用 `angles` 的預設角平分線位置或極微調（≤ 10px），善用最頂層 5px 白描邊，嚴禁將角度數值推離真實角弧造成歸屬歧義。
   - **雙弧／代數未知數標記（Wave B1-W3 必考）**：一旦設未知數 $x$，圖上直接標 `x`、`180°−x`、`x+24°`，禁止只標抽象角名；同一條弦或相鄰角度避免膠囊撞車（必要時善用 `suppressPersistent` 清理過渡幀）。
   - **Type B 弧長比例專屬（Wave B1-W4）**：涉及等弦對等弧或圓周總弧 $360^{\circ}$／半圓 $180^{\circ}$ 時，於圖上用 `circleArcs` 標註明確弧度數或 `k`/`x` 比例，`Part 1 (setup)` 嚴禁提早寫出未推導的數值角度。

## 四、每小波 Soft Black-Box QA ＆ 防燒額度煞車
1. 每波部署上線後，於 `/lab` 派 **2 名互不看題庫/腳本的 Soft Black-Box QA Workers**（**嚴禁打開 `lib/lab/cinema/*.ts` 原始碼**），用 Playwright 以 `1280×712` 對該波全部題目做 3 語全幀點擊 Walkthrough（中文／英題中解／EN），斷言：
   - 全程 `scrollHeight === 712`（零垂直捲軸）、EN 模式 `0` 中文字元、`0` console/page error；
   - `🎯` 常駐目標條正確顯示、中間步驟於目標角可見弱化 `?` 底標、末幀正確揭示 MC 答案並開啟步驟總覽視窗；
   - 截圖重點步驟（Frame 1 Checkpoint、中段多角並列、末幀）並用 `view_file` 目視檢查，抓出任何角標壓線、弧標撞字、文字截斷或推理跳步。
2. **防燒額度煞車**：
   - Coordinator 彙整 QA 報告並轉交原 Author 定向修復；**單題最多自動修 2 輪**。若第 2 輪復測仍失敗，立即於 `docs/circle-pipeline.md` 將該題標記為 `[NEEDS_HUMAN]`（必要時暫時於 `prototypes.ts` 移除註冊以確保主線綠燈）並繼續推進，絕不陷入死循環。
3. 本小波全部通過複測後，更新 `docs/circle-pipeline.md` 對應題目為 `[DONE]` 並做一次乾淨 `git commit && git push origin main`，再自動啟動下一小波（直到 Batch 1 全數 22 題完成）。
```

---

## 第二批：Batch 2（22 題 · Type B 收尾 ＋ 雙圓／長度面積 ＋ Paper 1 ＋ 誤標處置）

> [!CAUTION]
> **啟動條件**：Batch 2 中 **W2–W4 高度依賴三項共用引擎擴充**（扇形/弓形填色 `sectors`、Paper 1 無 MC／多小題／是非結論卡、無圖題 `customBaseOps`）以及對 3 題誤標 `cp-11`（`2016 P2 Q25/Q26/Q35`）的處置決策。執行本批前，Coordinator 須先完成前置工程（階段 0），才能派發對應小波 Workers！

```text
/swarm
請以 Coordinator 身份統籌執行「11 圓的基本性質」Batch 2 剩餘 22 題（見 docs/circle-pipeline.md 第四節 Wave B2-W1 至 B2-W4），嚴格依 CLAUDE.md（Rules 1–14）與 docs/circle-pipeline.md 執行。

## 一、Batch 2 開工前置工程（階段 0 · Coordinator 本人完成後才開波）
請先檢查並補齊以下共用引擎（W1 可先行，W2–W4 須對應擴充完成才派發）：
1. **[W2 前必備] 扇形／弓形區域填色 (`HighlightSector`)**：
   - 於 `lib/lab/types.ts` 新增 `sectors?: HighlightSector[]`（`centerId`, `from`, `to`, `tone`, `label?`, `major?`），於 `components/lab-figure-canvas.tsx` Layer 0/1 支援閉合圓弧扇形／弓形半透明填色與 13% 目標斜紋（供 `2023-p2-q16`、`2012-p2-q21`、`2019-p1-q13`、`2017-p1-q10` 使用）。
2. **[W2/W3 前必備] Paper 1 無 MC／多小題 `(a)(b)`／是非判斷外殼**：
   - 於 `lib/lab/types.ts` 與 `components/guided-question-view.tsx` 支援無 MC 選項時於末幀揭示簡潔 P1 標準答案膠囊（支援 `partTag?: "(a)" | "(b)"` 與 Yes/No 判決卡），確保 `2023-p1-q7`、`2015-p1-q8`、`2018-p1-q8`、`2020-p1-q18`、`2017-p1-q10`、`2019-p1-q13`、`dse-2012-p1-q8` 在 `1280×712` 零捲軸且顯示標準答案。
3. **[W3/W4 前必備] 無底圖題自訂幾何底圖 (`customBaseOps`)**：
   - 於 `LabPrototype` 新增選填 `customBaseOps?: Array<Record<string, unknown>>`，讓 `lib/lab/figure-render.mjs` 與 `tests/lab-prototype.test.mjs` 支援題庫 `figure: null` 之題目（`2015-p2-q21`、`2018-p1-q19`、`2016-p1-q20`）。
4. **[W4 前必確認] 題庫誤標 `cp-11` 3 題處置**：
   - 針對誤標為 `cp-11` 的 `2016-p2-q35`（線性規劃）、`2016-p2-q26`（中垂線）、`2016-p2-q25`（垂直線），確認以直角坐標網格作圖並註記跨課題標籤，或依指示將其移出 `cp-11`。

## 二、外一批、內四波排程（6 ➔ 6 ➔ 5 ➔ 5）
- Wave B2-W1（6 題 · 可直接與前置並行）：`dse-2018-p2-q22`, `dse-2017-p2-q21`, `dse-2015-p2-q20`, `dse-2020-p2-q39`（雙圓）, `dse-2022-p2-q22`, `dse-2020-p2-q22`
- Wave B2-W2（6 題 · 需 `sectors` ＋ P1 單問卡）：`dse-2015-p2-q40`, `dse-2023-p2-q16`（雙圓陰影）, `dse-2012-p2-q21`, `dse-2023-p1-q7`, `dse-2015-p1-q8`, `dse-2018-p1-q8`
- Wave B2-W3（5 題 · 需 `(a)(b)` 分段＋是非卡＋`customBaseOps`）：`dse-2015-p2-q21`, `dse-2020-p1-q18`, `dse-2017-p1-q10`, `dse-2019-p1-q13`, `dse-2012-p1-q8`
- Wave B2-W4（5 題 · 坐標圓與誤標收尾）：`dse-2018-p1-q19`, `dse-2016-p1-q20`, `dse-2016-p2-q35`, `dse-2016-p2-q26`, `dse-2016-p2-q25`

## 三、權限隔離、子題型繪圖避坑與雙路 QA 煞車
1. **權限隔離**：階段 0 完成後，所有量產小波的 Content Authors 僅能新增/編輯各自獲配的 `lib/lab/cinema/q-<id>.ts`，**嚴禁更改任何共用引擎與外殼**；由 Coordinator 統一註冊、測試、部署、彙整修復與 commit。
2. **Batch 2 專屬避坑指南**：
   - **雙圓題 (`2020-p2-q39`, `2023-p2-q16`)**：`circleArcs`／`sectors` 必須明確指定該圓的真實圓心（`O1` vs `O2` / `G`），不得混用預設唯一圓心；兩圓公切線或連心線夾角須保持完整構成邊高亮。
   - **長度／面積與畢氏定理題 (`Type C`)**：Part 1 (`setup`) 嚴禁出現已算線段長、角度或面積；須於 Part 2 (`solve`) 先標好直角符號（`rightAngle: true`）再代入畢氏／相似比／扇形公式，曲線陰影大減小時同樣遵守外框來源膠囊規範。
   - **是非與證明題 (`Type D` / P1)**：`(a)` 證明幾何性質（如 `SAS`、`AAA`、`線段垂直平分線`）須於該幀直接高亮兩組等長 tick 或等角弧對照；`(b)` 問「是否小於 $60\text{ cm}$／是否互相垂直」須把比較兩側數值明確列於底公式並於 Checkpoint 讓學生預先判斷。
3. **軟黑箱 QA ＋ 2 輪熔斷**：
   - 每小波部署至 `https://jietifang.liwuishing.workers.dev` 後，固定派 2 路禁讀 `.ts` 原始碼的 Playwright QA Workers 於 `1280×712` 三語實測＋目視檢查截圖。
   - 單題最多自動修 **2 輪**，未解即標記 `[NEEDS_HUMAN]` 於 `docs/circle-pipeline.md` 後繼續，絕不死循環；每波過測後更新 `docs/circle-pipeline.md` 為 `[DONE]` 並 `git commit && git push origin main` 後再推進下一波。
```
