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

## 第二批：Batch 2（19 題 · Type B 收尾 ＋ 雙圓／扇弓影／長度面積 ＋ Paper 1 ＋ 坐標圓無圖）

> [!NOTE]
> **引擎已就緒可直接啟動**：`sectors`（含扇形／弓形曲線填色與淡紅斜紋錨點）、Paper 1 無 MC 結論卡（`partTag` + `finalAnswers`）與 `customBaseOps` 已全部完成開發、測試與部署；誤標入 `cp-11` 的 `2016 P2 Q25/Q26/Q35` 亦已移回 `cp-10`／`cp-08`。Workers 全程嚴禁修改共用引擎與外殼，只需直接編寫 `q-<id>.ts`！

```text
/swarm
請以 Coordinator 身份統籌執行「11 圓的基本性質」Batch 2 剩餘 19 題（見 docs/circle-pipeline.md 第四節 Wave B2-W1 至 B2-W4，每小波 4–5 題：`5 ➔ 5 ➔ 5 ➔ 4`），嚴格依 CLAUDE.md（Rules 1–15）與 docs/circle-pipeline.md 執行。

## 一、外一批、內四波排程（5 ➔ 5 ➔ 5 ➔ 4）
**每波必須完成全部測試＋部署＋2路軟黑箱 QA＋Triage 修復＋git commit 後，才進入下一波**：
- Wave B2-W1（5 題 · Type B 收尾＋雙圓求角＋Type C P2）：`dse-2018-p2-q22`, `dse-2017-p2-q21`, `dse-2015-p2-q20`, `dse-2020-p2-q39`（雙圓）, `dse-2022-p2-q22`
- Wave B2-W2（5 題 · 圓/扇弓影面積與長度 Type C P2）：`dse-2020-p2-q22`, `dse-2015-p2-q40`, `dse-2023-p2-q16`（雙圓陰影 `sectors`）, `dse-2012-p2-q21`（半圓弓形 `sectors`）, `dse-2015-p2-q21`（`customBaseOps`）
- Wave B2-W3（5 題 · Paper 1 單題＆雙小題證明計算）：`dse-2023-p1-q7`, `dse-2015-p1-q8`, `dse-2018-p1-q8`, `dse-2020-p1-q18`, `dse-2017-p1-q10`（`sectors` + `finalAnswers`）
- Wave B2-W4（4 題 · Paper 1 是非判斷 `Type D` ＋ 坐標圓無圖 `Type E`）：`dse-2019-p1-q13`（`sectors` + Yes/No）, `dse-2012-p1-q8`（Yes/No）, `dse-2018-p1-q19`（`customBaseOps`）, `dse-2016-p1-q20`（`customBaseOps`）

## 二、權限隔離與 Worker 職責
1. **Authors（每波按題指派，workspace:"inherit"）**：
   - 先用 node 腳本從 lib/bank/all-questions.json ＋ vendor/simple-diagram/index.mjs 印出負責題目的精確頂點座標 (x,y)、circles 圓心與既有線段（含 Paper 1 `answer` / `parts`）。
   - **每人只能新增/修改自己獲配的單一獨立檔案 `lib/lab/cinema/q-<id>.ts`！嚴禁修改任何共用引擎或外殼（components/*、lib/lab/types.ts、lib/lab/prototypes.ts、lib/lab/geometry-reasons.ts、lib/lab/figure-render.mjs、CLAUDE.md 等）！**
2. **Coordinator（你本人）**：
   - 統一註冊到 `lib/lab/prototypes.ts`（新增對應 Wave meta 至 `WAVE_CATALOG`），執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，通過後 `git push origin main` 並執行 `npm run deploy` 部署上線。

## 三、Batch 2 定案欄位用法規範（直接複製對照，嚴禁自創欄位名）
1. **扇形／弓形曲線填色 (`sectors`)**：用於 `HighlightSpec` / `LabOverlaySpec` / `targetHighlight`（會自動轉為目標淡紅斜線網紋錨點）及 `arrows` (`anchor.kind: "sector"`):
   ```ts
   sectors: [
     { kind: "sector", centerId: "O", from: "A", to: "B", tone: "derived", label: { "zh-HK": "24π cm²", en: "24π cm²" } }, // 圓心扇形 M O L A ... B Z
     { kind: "segment", centerId: "O", from: "A", to: "B", via: "M", major: false, tone: "target", leader: true, label: { "zh-HK": "弓形陰影", en: "Shaded segment" } }, // 弦封閉弓形 M A ... B Z；半圓或長弧可用 via 或 major/clockwise 消歧
   ],
   arrows: [
     { from: { kind: "sector", mode: "sector", centerId: "O", from: "A", to: "B" }, to: { kind: "polygon", points: ["O", "A", "B"] }, tone: "derived", label: "−" },
   ]
   ```
2. **Paper 1 無 MC 題與多小題 `(a)(b)`／是非判斷**：
   - 在 `LabPrototype` 定義 `finalAnswers`（於末幀右欄與步驟總覽自動渲染綠色最終答案／判決卡；EN 模式禁含中文）：
   ```ts
   finalAnswers: [
     { part: "(a)", text: { "zh-HK": "$\\triangle OPS \\cong \\triangle ORS$", en: "$\\triangle OPS \\cong \\triangle ORS$" } },
     { part: "(b)", text: { "zh-HK": "否；扇形周界不少於 $60\\,\\mathrm{cm}$", en: "No; the perimeter is not less than $60\\,\\mathrm{cm}$" } },
   ],
   ```
   - 在涉及分小題的 `CinemaFrame` 加上 `partTag: "(a)"` 或 `partTag: "(b)"`（單題無分部則省略）；`Type D` 是非判斷 `(b)` 題可於該幀搭配 Checkpoint 讓學生先選 Yes/No 理由再計算數值對照。
3. **題庫 `figure: null` 無底圖題 (`customBaseOps`)**：
   - 直接於 `LabPrototype` 加入 `customBaseOps: [{ op: "addPoint", id: "O", x: 200, y: 200 }, { op: "addPoint", id: "A", x: 320, y: 200 }, { op: "addCircle", centerId: "O", throughId: "A" }, ...]` 即可被 `LabFigureCanvas` 與測試共用。

## 四、Batch 2 子題型繪圖避坑 ＋ 雙路 QA 煞車
1. **雙圓題 (`2020-p2-q39`, `2023-p2-q16`)**：`circleArcs`／`sectors` 必須明確指定該圓的真實圓心（`O1` vs `O2` / `G`），不得混用預設唯一圓心；兩圓公切線或連心線夾角須保持完整構成邊高亮。
2. **長度／面積與扇弓形題 (`Type C`)**：Part 1 (`setup`) 嚴禁出現已算線段長、角度或面積（數值扇弓標籤會被自動遮罩為 `?`）；`大減小` 同樣把完整扇形或來源面積框清，避免箭頭懸空插進未選區塊內。
3. **軟黑箱 QA ＋ 2 輪熔斷**：每波部署至 `https://jietifang.liwuishing.workers.dev` 後，派 2 路禁讀 `.ts` 原始碼的 Playwright QA Workers 於 `1280×712` 三語實測（含無 MC 收合後的 `scrollHeight === 712`、EN 0 中文字、目標錨點、尾幀 `cinema-p1-answer-card` 或 MC 答案）＋截圖目視檢查。單題最多自動修 **2 輪**，未解即標記 `[NEEDS_HUMAN]` 於 `docs/circle-pipeline.md` 後繼續推進；每波過測後標記 `[DONE]` 並 `git commit && git push origin main`。
```

