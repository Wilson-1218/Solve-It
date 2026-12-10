# Batch B（`jr-23` ＋ `jr-21` ＋ `jr-16`，23 題）`/swarm` 總控啟動指引

> 本指引嚴格對齊 [docs/batch-b-pipeline.md](file:///home/antigravity/Wilson-1218/Solve-It/docs/batch-b-pipeline.md) 與 [CLAUDE.md](file:///home/antigravity/Wilson-1218/Solve-It/CLAUDE.md)（Rules 1–18）。
> **前置就緒狀態**：Batch A（Wave 13–16，共 81 題在線）、Rule 17（`I./II./III.` 判斷項目自動分行列出）及 Rule 18（右欄公式 `=` 垂直對齊與放大字體）均已上線並通過驗證，可直接啟動 Batch B（Wave 17–20）。

---

## 直接複製啟動的 `/swarm` Prompt

```text
/swarm
請以 Coordinator 身份統籌製作「平面幾何與扇形面積 Batch B（jr-23 四邊形 11 題 ＋ jr-21 全等三角形 7 題 ＋ jr-16 弧長扇形 5 題 ＝ 共 23 題）」，嚴格依 docs/batch-b-pipeline.md 的 4 個小波（Wave 17 ➔ 18 ➔ 19 ➔ 20，每波 6+6+6+5 題）與 CLAUDE.md（Rules 1–18）推進。

## 一、執行架構：四小波斷點續傳（6 ➔ 6 ➔ 6 ➔ 5）
**每小波必須完成「Author 製作 ➔ Coordinator 註冊 ➔ 完整檢查 ➔ npm run deploy ➔ 2 路軟黑箱 QA ➔ Triage 定向修復復測 ➔ 更新 docs/batch-b-pipeline.md 狀態為 [DONE] ➔ git commit & push」後，才啟動下一小波**：
- **Wave 17（6 題）**：`dse-2016-p2-q22`, `dse-2018-p2-q18`, `dse-2019-p2-q20`, `dse-2018-p2-q20`, `dse-2019-p2-q19`, `dse-2026-p2-q20`
- **Wave 18（6 題）**：`dse-2025-p2-q21`, `dse-2021-p2-q38`, `dse-2022-p2-q20`, `dse-2023-p2-q21`, `dse-2025-p2-q19`, `dse-2016-p2-q17`
- **Wave 19（6 題）**：`dse-2019-p2-q17`, `dse-2016-p2-q15`, `dse-2013-p1-q7`, `dse-2016-p1-q13`, `dse-2024-p1-q8`, `dse-2019-p1-q14`
- **Wave 20（5 題）**：`dse-2012-p2-q16`, `dse-2013-p2-q16`, `dse-2016-p2-q19`, `dse-2018-p2-q17`, `dse-2019-p2-q38`

## 二、嚴格權限隔離與 Worker 職責
1. **Authors（每波 5–6 人按題指派，workspace: "inherit"）**：
   - 動工前**必須先跑一次性 node 腳本**，從 `lib/bank/all-questions.json` 與 `buildLabFigureModel(q.figure.ops, [])` 印出負責題目的真實中文／英文題幹、選項／小題結構、標準答案、`markingScheme`、所有頂點座標 (`pointsById`)、圓心與半徑 (`circles`) 與 `figureTexts`：
     - 特別注意非標準頂點 ID：`2022-p2-q20`（`TL,TR,BR,BL`）、`2016-p2-q15`（`P1..P5`）、`2019-p1-q14`（排除方向點 `Bdir,Cdir`）、`2016-p2-q19`（含弧插值點 `I1..I5, O1..O5`）。
   - **每人只能新增／修改自己獲配的單一獨立檔案 `lib/lab/cinema/q-<id>.ts`！嚴禁修改任何共用引擎與外殼（`components/*`、`lib/lab/types.ts`、`lib/lab/prototypes.ts`、`lib/lab/figure-render.mjs`、`lib/lab/cinema-shell-utils.ts`、`CLAUDE.md` 等）！**
2. **Coordinator（你本人）**：
   - 每波收齊檔案後，統一於 `lib/lab/prototypes.ts` 註冊 Wave 17 / 18 / 19 / 20（確認不與既有 Wave ID 重複）。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，全數通過後執行 `npm run deploy` 部署至 `https://jietifang.liwuishing.workers.dev`。

## 三、Batch B 專屬教學、繪圖與排版硬規範（每位 Author 必守）
1. **全站通用與原子化規範（Rules 1–13）**：
   - 每幀只做 1 件事、只用 1 個定理；`title` 零劇透；`Part 1 (setup)` 嚴禁出現任何未推導出的新角度或新長度面積數值；Checkpoint 答對位置須跨題錯開，且保持前提句於提問上方；`EN` 模式 **0 中文字元**。
   - **完整構成邊高亮（Rule 2）**：菱形／平行四邊形性質、平行線內錯／同位角、全等／相似兩三角形之全部構成邊與對應角皆須一併點亮。
   - **角度與長度標籤避讓（Rules 6 & 11–12）**：角度數值緊貼角弧附 5px 白描邊；大數值長題（如 `2021-p2-q38` 的 `960 cm, 597 cm`）留意多邊標註間距，過渡幀適時使用 `suppressPersistent` 清理舊數值避免壓字。
2. **右欄公式卡純數學與等號對齊（Rule 18）**：
   - `frame.formula`（含 `zh-HK` 與 `en`）一律保持**純數學式 `$...$`（將中文白話說明放 `subtitle`）**，讓共用引擎自動依箭頭（`\implies`／`\Longrightarrow`）、逗號獨立式與連等式拆行，並以 KaTeX `\begin{aligned}` 垂直對齊 `=`（多行對齊總寬度不超過右欄 308px 盒寬）。
3. **`I. / II. / III.` 判斷題幹（Rule 17｜`2022-p2-q20`, `2023-p2-q21`, `2025-p2-q19`, `2016-p2-q15`, `2016-p2-q19`）**：
   - `stemSegments` 在 `$...$` 數學式之外保留標準有序標記 `I.`、`II.`、`III.`，共用引擎會自動拆為問句下方三行直向對齊項目；下半場每項敘述獨立成幀檢驗 `✓` / `✗`。
4. **Paper 1 全等證明題專屬（Wave 19：`2013-p1-q7`, `2016-p1-q13`, `2024-p1-q8`, `2019-p1-q14`｜Rules 15 & 17）**：
   - 每幀必須定義 `partTag: "(a)" | "(b)"` 與完整 `finalAnswers` / `setupSummary`。
   - 全等證明公式嚴禁在 `⟹` 後直接塞長中文理由，一律拆為標準兩層（條件行＋`\implies \triangle ... \cong \triangle ...\;(\text{SSS/SAS/AAS/ASA/RHS})`），清除 `( SAS )` 內側空白。
5. **扇形與弓形面積專屬（Wave 20：`jr-16` 5 題｜Rule 15）**：
   - 嚴格採用既有 `sectors` 欄位：`{ kind: "sector" | "segment", centerId, from, to, via?, major?, clockwise?, tone, label? }`。
   - `targetHighlight` 若設定曲線扇弓區域（例如 `2013-p2-q16` 弓形陰影、`2019-p2-q38` 扇弓差集），引擎會自動在中間幀渲染淡紅斜紋底標與右上 `🎯` 目標條。
   - 做「扇形減三角形」或「同心大扇減小扇」拆解時，嚴格遵守 **面積大拆小規則（Rule 4）** 與算術符號箭頭（如 `−`）。
   - `2016-p2-q19` 扇形環 `ABDC` 若直接以多邊形填色，記得順序串聯 `[ "A", "I1", "I2", "I3", "I4", "I5", "B", "D", "O5", "O4", "O3", "O2", "O1", "C" ]`（由 `buildLabFigureModel` 座標核實順序）。

## 四、每小波 2 路 Soft Black-Box QA ＆ 防燒額度煞車
1. 每波部署上線後，於 `https://jietifang.liwuishing.workers.dev/lab` 派 **2 名互不看原始碼的 Soft Black-Box QA Workers**（**嚴禁打開 `lib/lab/cinema/*.ts` 原始碼**），用 Playwright `1280×712` 對該波全部題目進行 3 語全幀檢查：
   - 斷言全數幀在 `中文 / 英題中解 / EN` 下 `scrollHeight === 712`、右側 `aside.scrollHeight <= aside.clientHeight`、公式卡 `scrollWidth <= clientWidth`、EN 全頁 0 CJK、0 console/page/KaTeX error；
   - 檢查 `🎯` 目標條與淡紅斜紋／弱化 `?` 底標、Wave 18/19/20 `I./II./III.` 三行直向排列、Wave 19 Paper 1 `(a)/(b)` 焦點連動與兩層全等公式、Wave 20 `sectors` 曲線包邊方向是否精準無包反；
   - 截圖關鍵幀並用 `view_file` 目視檢查，揪出任何標籤壓線、圓弧反包或文字截斷。
2. **防燒額度煞車**：
   - Coordinator 匯總 Triage 後指派原 Author 定向修復，**單題最多自動修 2 輪**；第 2 輪仍未過則標記 `[NEEDS_HUMAN]`（必要時暫不註冊於 `prototypes.ts`）並繼續推進下一波。
3. 本小波複測全過後，更新 `docs/batch-b-pipeline.md` 對應題目為 `[DONE]`，執行 `git add ... && git commit && git push origin main`，再自動啟動下一小波（直到 Wave 17–20 全部 23 題完成）。
```
