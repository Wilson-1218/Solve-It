# `/play` 微電影講解量產 Swarm 架構與啟動指引

本文件定義以 `/swarm` 並行量產 **`/play` 有聲幾何微電影** 的零衝突協作架構、**「11 圓的基本性質 · P2 純圓形求角（Type A 全 18 題）」** 完整三波排程，以及可直接複製啟動的下一波總控 Prompt。

---

## 一、小目標與對外開放里程碑

> **階段目標**：先將 **HKDSE 15 年（2012–2026）`cp-11` P2 純圓形求角（Type A 全 18 題）** 全數做成高水準微電影（黃金範本 1 題 ＋ Wave M1 5 題 ＋ Wave M2 6 題 ＋ Wave M3 6 題），全數通過黑箱 QA 後，**正式開放 `/play` 進入主導覽列、首頁與題庫 `cp-11` 頁面**。
>
> | 階段 | 題數 | 狀態 | 涵蓋考點 |
> | :--- | :---: | :---: | :--- |
> | 黃金範本 + **Wave M1** | **6 題** | `[DONE]` | 切線交錯弓形、平行線、直徑半圓直角、圓內接四邊形 |
> | **Wave M2** | **6 題** | `[DONE]` | 圓心角、等腰半徑、雙直徑半圓直角、切線垂直半徑 |
> | **Wave M3**（Type A 收官） | **6 題** | `[DONE]` | 進階切線、角平分線／內心、等弦與設未知數 $x$ 方程求角 |
> | **合計（Type A 全集）** | **18 題** | **18 / 18 (100%)** | 已達「HKDSE 15 年圓形求角微電影全集」對外發布門檻！ |
> | *(後續擴充)* Wave M4 | 8 題 | 預留 | `cp-11` Type B 弧長／等弦比例求角（完成即涵蓋全部 26 題 P2 圓形求角） |

---

## 二、零衝突檔案權限分工（專為音畫微電影優化）

每題除 `.ts` 腳本外亦包含 MiniMax 合成 MP3 與逐詞 `manifest.json`。透過 `--file=` 獨立合成與 Coordinator 統一註冊徹底消除合併衝突：

| 角色 | 允許寫入的檔案範圍 | 嚴禁修改 |
| :--- | :--- | :--- |
| **Lesson Workers**（每波 5–6 人，每人 1 題） | 1. `lib/motion/lessons/q-<id>.ts`<br>2. `public/audio/<lessonId>/*.mp3` 與 `manifest.json`（透過 `node scripts/generate-motion-audio.mjs --file=...` 生成） | `lib/motion/registry.ts`、`components/motion/*`、`lib/motion/scene-compiler.ts`、`scripts/*`、其他 Worker 的檔案 |
| **Coordinator**（統籌整合） | 1. `lib/motion/registry.ts`（批量註冊本波完成題目）<br>2. 執行全套測試、部署 Cloudflare Workers、`git commit` 並更新本進度表 | 不代寫單題腳本，僅做整合、分流修復與最終放行 |
| **Black-Box QA Workers**（2 路並行） | **只讀**（不改業務碼）：透過 Playwright `1280×712` 實測線上 `/play?q=<id>`、檢查 MP3 HTTP 200、逐點截圖目測無重疊、檢查 `manifest.json` 粵語自然度並回報結構化問題清單 | 嚴禁閱讀或直接修改 `lib/motion/lessons/*.ts` |

---

## 三、MiniMax 配音額度與品質護欄（已納入 `f02c673` 升級）
1. **固定聲線與語速**：全站統一 `Cantonese_ProfessionalHost（F)`、`speed = 1.0`（約 `1,200–1,500` 字元／題）。
2. **先預檢再調 API**：`generate-motion-audio.mjs` 在發請求前會自動跑 [`CANTONESE_TTS_AVOID_WORDS`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts)（禁 `搵`/`揾`/`返`），並自動把所有 2–4 位幾何字母逐字空格拼讀（`角 D A E`）及下發 `Z -> zed` 港式讀音字典。
3. **局部重配省額度**：若 QA 只修某一段旁白，Worker 必須加 `--clip=<clipId>` 只重配該段，絕不整題重合成。
4. **直角方框與標籤避重疊**：
   - 凡 $90^{\circ}$ 直角（半圓直角、切線垂直半徑）一律標 `rightAngle: true`，嚴禁畫成彎曲角弧。
   - `pulse-angle` 閃亮目標角（如 `∠CBE`、`∠PVQ`）時，必須以 `labelOffset` 避開同一頂點的 `?` 或已知度數（Playwright QA 自動檢測任意兩組 `<text>` 邊界框重疊）。
5. **防死循環煞車**：單題 QA 自動修復上限 **2 輪**；超過 2 輪仍未通過則標記 `[NEEDS_HUMAN]` 暫不註冊上線，其餘題目正常推進。

---

## 四、三波完整題目進度表（Type A 全 18 題）

> 狀態圖例：`[TODO]` 待開發 ｜ `[WIP]` 撰寫與配音中 ｜ `[QA_FIX]` 回歸修復中 ｜ `[DONE]` 已上線並過 QA ｜ `[NEEDS_HUMAN]` 待人工確認

### Wave M1｜切線、交錯弓形、半圓直角與圓內接四邊形（黃金範本 + 5 題）
- [x] `[DONE]` `dse-2026-p2-q38`（黃金範本 · Ans **B**: $56^{\circ}$）· 平行線＋切線交錯弓形＋同弓形圓周角（[`clips-2026-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/clips-2026-p2-q38.ts)）
- [x] `[DONE]` `dse-2025-p2-q38`（Ans **A**: $47^{\circ}$）· 直徑半圓直角＋切線 $TD$（交錯弓形的圓周角）（[`q-2025-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2025-p2-q38.ts)）
- [x] `[DONE]` `dse-2024-p2-q38`（Ans **B**: $69^{\circ}$）· 切線 $TA$（交錯弓形的圓周角）＋延線交點＋圓內接四邊形外角（[`q-2024-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2024-p2-q38.ts)）
- [x] `[DONE]` `dse-2023-p2-q38`（Ans **C**: $27^{\circ}$）· 三切線環繞＋交錯弓形的圓周角＋外角定理（[`q-2023-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2023-p2-q38.ts)）
- [x] `[DONE]` `dse-2022-p2-q38`（Ans **D**: $82^{\circ}$）· 雙切線 $PA, QB$（交錯弓形的圓周角）＋圓內接四邊形對角互補（[`q-2022-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2022-p2-q38.ts)）
- [x] `[DONE]` `dse-2021-p2-q39`（Ans **D**: $67^{\circ}$）· 直徑 $AC$＋切線 $EF$＋平行線 $AB \parallel EC$（[`q-2021-p2-q39.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2021-p2-q39.ts)）

### Wave M2｜圓心角、等腰半徑、雙直徑與切線垂直半徑（6 題 · 已全數上線並過黑箱 QA）
- [x] `[DONE]` `dse-2026-p2-q25`（Ans **B**: $27^{\circ}$）· 圓心 $O$ 等腰半徑＋外角＋同弓形圓周角（[`q-2026-p2-q25.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2026-p2-q25.ts)）
- [x] `[DONE]` `dse-2024-p2-q22`（Ans **B**: $108^{\circ}$）· 雙直徑＋半圓直角（`rightAngle: true`）＋同弓形圓周角（[`q-2024-p2-q22.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2024-p2-q22.ts)）
- [x] `[DONE]` `dse-2022-p2-q21`（Ans **B**: $46^{\circ}$）· 圓心 $O$ 周角 $360^{\circ}$＋雙等腰半徑三角形（[`q-2022-p2-q21.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2022-p2-q21.ts)）
- [x] `[DONE]` `dse-2017-p2-q40`（Ans **B**: $48^{\circ}$）· 切線垂直半徑 $OA \perp DE$（`rightAngle: true`）＋等腰半徑合併角（[`q-2017-p2-q40.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2017-p2-q40.ts)）
- [x] `[DONE]` `dse-2014-p2-q20`（Ans **B**: $62^{\circ}$）· 直徑半圓直角（`rightAngle: true`）＋同弓形圓周角（[`q-2014-p2-q20.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2014-p2-q20.ts)）
- [x] `[DONE]` `dse-2012-p2-q20`（Ans **C**: $100^{\circ}$）· 圓心半徑等腰轉角＋圓內接四邊形對角互補（[`q-2012-p2-q20.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2012-p2-q20.ts)）

### Wave M3｜進階切線、角平分線／內心、等弦與設 $x$ 方程求角（6 題 · Type A 收官，已全數上線並過黑箱 QA）
- [x] `[DONE]` `dse-2018-p2-q39`（Ans **B**: $66^{\circ}$）· 切線 $TA$＋等弦 $AB=CD$＋設未知數方程解 $x$（[`q-2018-p2-q39.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2018-p2-q39.ts)）
- [x] `[DONE]` `dse-2014-p2-q41`（Ans **C**: $43^{\circ}$）· 切線 $RS$＋內心 $I$ 平分角＋交錯弓形設 $x$ 求解（[`q-2014-p2-q41.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2014-p2-q41.ts)）
- [x] `[DONE]` `dse-2014-p2-q21`（Ans **A**: $109^{\circ}$）· 等弦距圓心等距（`rightAngle: true`）➔ $O$ 為內心求 $\angle QOR$（[`q-2014-p2-q21.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2014-p2-q21.ts)）
- [x] `[DONE]` `dse-2013-p2-q41`（Ans **D**: $34^{\circ}$）· 圓心角兩倍（已知圖示 $\angle COB=124^{\circ}$）＋角平分線＋交錯弓形的圓周角（[`q-2013-p2-q41.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2013-p2-q41.ts)）
- [x] `[DONE]` `dse-2013-p2-q19`（Ans **C**: $69^{\circ}$）· 等弦 $AB=AD$＋平行線 $AD \parallel BC$（已知圖示 $\angle DEC=74^{\circ}$）＋設未知數方程求 $\angle BAE$（[`q-2013-p2-q19.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2013-p2-q19.ts)）
- [x] `[DONE]` `dse-2012-p2-q41`（Ans **C**: $36^{\circ}$）· 半圓 $PBQ$ 雙弧＋圓心 $O$ 作另一圓切點＋切線垂直半徑（`rightAngle: true`）（[`q-2012-p2-q41.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2012-p2-q41.ts)）

---

## 五、可直接複製執行的 `/swarm` 啟動 Prompt（Wave M3 · 6 題 Type A 收官）

```text
/swarm 啟動 Solve-It `/play` 微電影講解 Wave M3（6 題圓形求角 Type A 收官並行量產）：
目標題目：`dse-2018-p2-q39`、`dse-2014-p2-q41`、`dse-2014-p2-q21`、`dse-2013-p2-q41`、`dse-2013-p2-q19`、`dse-2012-p2-q41`。

請嚴格遵守以下分工與品質規範：

1. **開工必讀規範**：
   - 全部成員先讀 `docs/motion-authoring-guide.md`、`lib/motion/cantonese-tts-lexicon.ts` 與黃金範本 `lib/motion/clips-2026-p2-q38.ts`（亦可參考 `lib/motion/lessons/q-2025-p2-q38.ts` 與 `lib/motion/lessons/q-2017-p2-q40.ts` 的 `rightAngle: true` 用法）。
   - 切勿參考舊版 `/lab` 靜態分鏡規則（`docs/legacy-lab-rules.md`）。

2. **階段一｜6 路並行製作（零檔案衝突）**：
   - 開 6 名 Lesson Workers（每人 1 題），每人只寫自己分配的獨立檔案：
     - `lib/motion/lessons/q-2018-p2-q39.ts`（export `MOTION_2018_P2_Q39`）
     - `lib/motion/lessons/q-2014-p2-q41.ts`（export `MOTION_2014_P2_Q41`）
     - `lib/motion/lessons/q-2014-p2-q21.ts`（export `MOTION_2014_P2_Q21`）
     - `lib/motion/lessons/q-2013-p2-q41.ts`（export `MOTION_2013_P2_Q41`）
     - `lib/motion/lessons/q-2013-p2-q19.ts`（export `MOTION_2013_P2_Q19`）
     - `lib/motion/lessons/q-2012-p2-q41.ts`（export `MOTION_2012_P2_Q41`）
   - 嚴禁任何 Worker 修改 `lib/motion/registry.ts`、`components/motion/*` 或其他題目檔。
   - 每題必須：
     - 從 `lib/bank/all-questions.json` 提取真實題幹、選項、答案與校準 `Simple-Diagram` `baseOps`（亦確認對應 `lib/lab/cinema/q-*.ts` 的幾何校準角度無失真，並填妥 `stemSegmentsEn`、`stemSegmentsZh`、`givenHighlights`）；
       - **Wave M3 特別提醒**：
         - `dse-2013-p2-q41` 原卷已知角 **`∠COB = 124°`** 印於圖上（題幹未寫出），請於開頭即以 `given` 標示並在 `stemZh`/`stemEn`（或 `stemSegments`）補清已知 `∠COB = 124°`；
         - `dse-2013-p2-q19` 原卷已知角 **`∠DEC = 74°`** 印於圖上（題幹未寫出），請於開頭即以 `given` 標示並在題幹／首段旁白明確說明 `∠DEC = 74°`；
         - `dse-2012-p2-q41` 含半圓 `PBQ`（`sectors`）與圓 `ABC` 雙弧，`compileSimpleDiagramScene` 與 `MotionStage` 已原生支援渲染半圓 `scene.arcs`，半圓圓心 `O` 切線垂直半徑務必標 `rightAngle: true`；
     - 採「先逆推（`phase: "setup"`）➔ 後順推（`phase: "solve"`）」4–6 段結構，逆推與順推開首均有口語轉場提示、上半場零數值劇透；
     - 含至少 1 處互動停頓（優先 `kind: "pick-angles"` 點圖選角，最後一句旁白讀出問題且對齊 `askAt`）；
     - 凡 90° 直角（半圓直角、切線垂直半徑）一律在 `sweep-angle`/`pulse-angle`/`carryForward` 加上 `rightAngle: true`；
     - 凡 `pulse-angle` 閃亮目標角時，必用 `labelOffset` 避開同一頂點的 `?` 或已知度數，絕不文字重疊；
     - 嚴格遵守粵語避用字庫（禁 `搵`/`揾`/`返`）與考評局術語（禁「弦切角」，統一「交錯弓形的圓周角」）；手寫 `speech` 時幾何點串一律逐字母加空格（如 `角 A B C`）；SVG 內 0 中文字；
     - 執行 `node scripts/generate-motion-audio.mjs --file=lib/motion/lessons/q-<id>.ts` 以預設 `Cantonese_ProfessionalHost（F)` (`1.0x`) 合成 MP3 到 `public/audio/<lessonId>/`，並依 `manifest.json` 逐詞精準對齊 `duration`、`narration[].at`、`actions`、`theorems`、`formulas`、`checkpoint.askAt`；
     - 完成後自行跑 `npx tsc --noEmit` 確認零型別錯再回報。

3. **階段二｜Coordinator 整合、自動化測試與部署**：
   - 6 題完成後，由 Coordinator 統一註冊到 `lib/motion/registry.ts` 的 `MOTION_LESSONS`。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，全數通過後 `git push origin main` 並 `npm run deploy` 至 Cloudflare Workers `jietifang`。

4. **階段三｜2 路黑箱 QA（Playwright `1280×712` 實測線上 `/play?q=<id>`）**：
   - 派 2 名 QA Workers（各測 3 題，**禁讀 `lib/motion/lessons/*.ts`**），針對線上 `https://jietifang.liwuishing.workers.dev/play?q=<id>` 逐題實測：
     - 全部 MP3 `HTTP 200 (audio/mpeg)`；
     - 開播前「試試看」畫線 ➔ 點播放後草稿層自動消失（`motion-sketch-layer` 不存在於 DOM）；
     - 每個 clip 抽樣檢測 SVG 內任意兩組 `<text>` 邊界框不得重疊（特別是 `?` 與 `pulse-angle` 角名），且直角必須呈現方框而非圓弧；
     - 關鍵時間點（`pulse-angle` 高亮、Checkpoint 互動選角、尾段答案揭示）截圖目測確認無重疊、無殘留多餘虛線、頂點無遭左下圖例遮擋；
     - 全程 `scrollHeight === 712`、`asideScroll <= asideClient`、`katexErr === 0`、`hasChineseInSvg === false`。
   - QA 回報後由 Coordinator 分流給原 Worker 修正（修單段配音必加 `--clip=<clipId>` 省額度；單題最多修 2 輪，超限標 `[NEEDS_HUMAN]`）。

5. **階段四｜收尾結案**：
   - 複測全數通過後更新 `docs/motion-swarm-guide.md` 進度表、`git commit && git push origin main && npm run deploy`，並向用戶摘要 6 題上線連結與 QA 結果。
```
