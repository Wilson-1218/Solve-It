# Batch A（`jr-19` ＋ `jr-22`，23 題）`/swarm` 總控啟動指引

> 本指引嚴格對齊 [docs/batch-a-pipeline.md](file:///home/antigravity/Wilson-1218/Solve-It/docs/batch-a-pipeline.md) 與 [CLAUDE.md](file:///home/antigravity/Wilson-1218/Solve-It/CLAUDE.md)（Rules 1–18）。
> **啟動前提醒**：請先確認 `/lab-build` QA Swarm 已完全結案（不再修改工作區與部署 Cloudflare Worker），即可直接貼上下方 Prompt 啟動。

---

## 直接複製啟動的 `/swarm` Prompt

```text
/swarm
請以 Coordinator 身份統籌製作「平面幾何 Batch A（jr-19 角和平行線 15 題 ＋ jr-22 相似三角形 8 題 ＝ 共 23 題）」，嚴格依 docs/batch-a-pipeline.md 的 4 個小波（Wave 13 ➔ 14 ➔ 15 ➔ 16，每波 6+6+6+5 題）與 CLAUDE.md（Rules 1–18）推進。

## 一、執行架構：四小波斷點續傳（6 ➔ 6 ➔ 6 ➔ 5）
**每小波必須完成「Author 製作 ➔ Coordinator 註冊 ➔ 完整檢查 ➔ npm run deploy ➔ 2 路軟黑箱 QA ➔ Triage 定向修復復測 ➔ 更新 docs/batch-a-pipeline.md 狀態為 [DONE] ➔ git commit & push」後，才啟動下一小波**：
- **Wave 13（6 題）**：`dse-2017-p2-q18`, `dse-2020-p2-q20`, `dse-2021-p2-q18`, `dse-2022-p2-q19`, `dse-2019-p2-q18`, `dse-2016-p2-q16`
- **Wave 14（6 題）**：`dse-2020-p2-q19`, `dse-2023-p2-q18`, `dse-2024-p2-q19`, `dse-2026-p2-q22`, `dse-2025-p2-q18`, `dse-2021-p2-q24`
- **Wave 15（6 題）**：`dse-2024-p2-q21`, `dse-2021-p2-q19`, `dse-2023-p2-q23`, `dse-2020-p1-q8`, `dse-2022-p1-q8`, `dse-2023-p1-q8`
- **Wave 16（5 題）**：`dse-2025-p1-q8`, `dse-2026-p1-q8`, `dse-2014-p1-q9`, `dse-2018-p1-q13`, `dse-2021-p1-q8`

## 二、嚴格權限隔離與 Worker 職責
1. **Authors（每波 5–6 人按題指派，workspace: "inherit"）**：
   - 動工前**必須先跑一次性 node 腳本**，從 `lib/bank/all-questions.json` 與 `buildLabFigureModel(q.figure.ops, [])` 印出負責題目的真實中文／英文題幹、選項／小題結構、標準答案、`markingScheme`、所有頂點 ID (`pointsById`) 與 `figureTexts`（特別注意 Wave 14 的 `P0..P5`、`TL,BL,TR,M,BR`、`T,L1,L0,R1,R0,B1,B2` 與 Wave 15 的 `Edir` 等非標準頂點名稱，嚴禁盲猜頂點 ID）。
   - **每人只能新增／修改自己獲配的單一獨立檔案 `lib/lab/cinema/q-<id>.ts`！嚴禁修改任何共用引擎與外殼（`components/*`、`lib/lab/types.ts`、`lib/lab/prototypes.ts`、`lib/lab/figure-render.mjs`、`lib/lab/cinema-shell-utils.ts`、`CLAUDE.md` 等）！**
2. **Coordinator（你本人）**：
   - 每波收齊檔案後，統一於 `lib/lab/prototypes.ts` 註冊 Wave 13 / 14 / 15 / 16（加入 `WAVE_CATALOG` 與 `LAB_PROTOTYPES`）。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，全數通過後執行 `npm run deploy` 部署至 `https://jietifang.liwuishing.workers.dev`。

## 三、Batch A 專屬教學、繪圖與排版硬規範（每位 Author 必守）
1. **原子化與零劇透（Rules 1–13）**：
   - 每幀只做 1 件事、只用 1 個定理（「畫過折點平行輔助線」與「用內錯角求角」嚴禁塞在同一幀）。
   - `title` 零劇透（不可提及輔助線名稱、角度數值或正解結論）；`Part 1 (setup)` 嚴禁出現推導出的新數字（`targetHighlight` 自動維持畫布弱化 `?` 底標與右側 `🎯 目標` 條）。
   - Checkpoint 正確選項位置必須跨題錯開（不可全部固定 index 0），錯題回饋不提正解關鍵詞，題幹保留前提句。
   - **EN 模式 0 中文字元**，所有幾何理由嚴格採用香港考評局標準中英對照名詞（`內錯角, AB // CD` / `alt. ∠s, AB // CD`、`同位角` / `corr. ∠s`、`同旁內角` / `int. ∠s`、`等腰三角形底角` / `base ∠s, isos. △`、`三角形外角` / `ext. ∠ of △`、`兩角相等 (AAA)` / `AAA`、`兩邊成比例且夾角相等` / `ratio of 2 sides, inc. ∠`、`畢氏定理的逆定理` / `converse of Pyth. thm.`）。
2. **幾何高亮與弧線避撞**：
   - **完整構成邊高亮（Rule 2）**：平行線定理必須同時點亮兩條平行邊＋截線完整三線段；全等／相似三角形必須完整點亮兩個三角形的三邊與對應角。
   - **角度數值貼緊角弧＋白光暈（Rule 6）**：數值與代數式（如 `x`、`180°−x`）緊貼真實角弧，禁止推遠；同頂點或相鄰過擠時善用 `suppressPersistent` 清理灰化過渡標記。
   - **折線與輔助線**：平行輔助線必放 `unlockAuxOps`（虛線 `#059669`），圖上僅用乾淨弧形箭頭表達角度轉移，移除無運算意義的文字膠囊（Rule 3）。
   - **`I / II / III` 題（6 題）**：下半場每個敘述獨立成幀逐一判斷 `✓` 或 `✗`，末幀於右側與 MC 區同步揭曉正確選項。
3. **Paper 1 雙小題 8 題鐵律（Rules 15 & 17，Wave 15–16 重點）**：
   - 每幀必須加上 `partTag: "(a)" | "(b)"` 以自動連動題幹分層高亮與 `(a) ✓` 狀態。
   - 全等／相似證明公式禁止在 `⟹` 後直接塞長中文理由，必須寫成兩層推導並消除括號多餘空白（例如第一行 `AB = CE,\;\angle B = \angle C,\;BD = CA`，第二行 `\implies \triangle ABD \cong \triangle CAE\;(\text{SAS})`）。
   - 必填 `finalAnswers`（含 `(a)` 結論與 `(b)` 最終數值／判定，EN 零中文）與 `setupSummary`。

## 四、每小波 2 路 Soft Black-Box QA ＆ 防燒額度煞車
1. 每波部署上線後，於 `https://jietifang.liwuishing.workers.dev/lab` 派 **2 名互不看原始碼的 Soft Black-Box QA Workers**（**嚴禁打開 `lib/lab/cinema/*.ts` 原始碼**），用 Playwright `1280×712` 對該波全部題目進行 3 語全幀檢查：
   - 斷言全數幀在 `中文 / 英題中解 / EN` 下 `scrollHeight === 712`、右側 `aside.scrollHeight <= aside.clientHeight`、EN 全頁 0 CJK、0 console/page/KaTeX error；
   - 核對 `🎯` 目標條、圖上弱化目標 `?`、Checkpoint 跨語重譯與解鎖門檻、Paper 1 題幹 `(a)/(b)` 焦點連動與雙層公式無斷詞；
   - 截圖關鍵幀（Frame 0 螢光條件預覽、Frame 1 Checkpoint、中段多角並列、Paper 1 `(b)` 切換瞬間、末幀）並用 `view_file` 目視檢查，揪出任何角標壓線、輔助線沒置頂或敘述跳步。
2. **防燒額度煞車**：
   - Coordinator 匯總 Triage 後指派原 Author 定向修復，**單題最多自動修 2 輪**；若第 2 輪復測仍不過，標記 `[NEEDS_HUMAN]`（必要時暫不註冊於 `prototypes.ts` 以保持主線全綠）並繼續下一波。
3. 本小波複測全過後，更新 `docs/batch-a-pipeline.md` 對應題目為 `[DONE]`，執行 `git add ... && git commit && git push origin main`，再自動推進下一小波（直到 Wave 13–16 全部 23 題完成）。
```
