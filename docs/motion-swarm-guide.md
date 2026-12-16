# `/play` 微電影講解量產 Swarm 架構與啟動指引（P2 圓形求角 · 27/27 已結案）

> ✅ **本系列已全數結案歸檔（27 / 27 全滿貫）**：以下歷史 Prompt 僅作紀錄。**撰寫任何新題目時，最新引擎原語與「智能連讀＋英文詞防誤讀（勿再全面逐字空格）」規範一律以 [`docs/motion-authoring-guide.md`](file:///home/antigravity/Wilson-1218/Solve-It/docs/motion-authoring-guide.md) 為準**；面積比例量產請見 [`docs/motion-ratio-swarm-guide.md`](file:///home/antigravity/Wilson-1218/Solve-It/docs/motion-ratio-swarm-guide.md)。

本文件記錄以 `/swarm` 並行量產 **`/play` 有聲幾何微電影** 的零衝突協作架構與 **「11 圓的基本性質 · P2 圓形求角（Type A 18 題 ＋ Type B／雙圓 9 題 ＝ 全 27 題）」** 完成清單。

---

## 一、小目標與對外開放里程碑

> **階段目標**：先將 **HKDSE 15 年（2012–2026）`cp-11` P2 純圓形求角（Type A 全 18 題）** 全數做成高水準微電影（黃金範本 1 題 ＋ Wave M1 5 題 ＋ Wave M2 6 題 ＋ Wave M3 6 題），全數通過黑箱 QA 後，**正式開放 `/play` 進入主導覽列、首頁與題庫 `cp-11` 頁面**。
>
> | 階段 | 題數 | 狀態 | 涵蓋考點 |
> | :--- | :---: | :---: | :--- |
> | 黃金範本 + **Wave M1** | **6 題** | `[DONE]` | 切線交錯弓形、平行線、直徑半圓直角、圓內接四邊形 |
> | **Wave M2** | **6 題** | `[DONE]` | 圓心角、等腰半徑、雙直徑半圓直角、切線垂直半徑 |
> | **Wave M3**（Type A 收官） | **6 題** | `[DONE]` | 進階切線、角平分線／內心、等弦與設未知數 $x$ 方程求角 |
> | **合計（Type A 全集）** | **18 題** | **18 / 18 (100%)** | 已正式整合進主站導覽列、首頁、`/topics/cp-11` 與分類選題庫 |
> | **Wave M4a**（Type B 上半） | **5 題** | `[DONE]` | 平行弦等弧、等腰圓內接四邊形、等弦扣重疊弧、切線交錯弓形、半圓等弦（累計 **23 / 27** 題已上線並過 QA） |
> | **Wave M4b**（Type B 收尾＋雙圓） | **4 題** | `[DONE]` | 等腰外角弧差、直徑半圓等弦換弧、雙圓公切線跨圓求角（**P2 圓形求角 27 / 27 全滿貫達成**） |

---

## 二、零衝突檔案權限分工（專為音畫微電影優化）

每題除 `.ts` 腳本外亦包含 MiniMax 合成 MP3 與逐詞 `manifest.json`。透過 `--file=` 獨立合成與 Coordinator 統一註冊徹底消除合併衝突：

| 角色 | 允許寫入的檔案範圍 | 嚴禁修改 |
| :--- | :--- | :--- |
| **Lesson Workers**（每波 4–6 人，每人 1 題） | 1. `lib/motion/lessons/q-<id>.ts`<br>2. `public/audio/<lessonId>/*.mp3` 與 `manifest.json`（透過 `node scripts/generate-motion-audio.mjs --file=...` 生成） | `lib/motion/registry.ts`、`lib/motion/catalog.ts`、`components/motion/*`、`lib/motion/scene-compiler.ts`、`scripts/*`、其他 Worker 的檔案 |
| **Coordinator**（統籌整合） | 1. `lib/motion/registry.ts` ＋ `lib/motion/catalog.ts`（批量同步註冊本波完成題目，維持 1:1 順序一致）<br>2. 執行全套測試、部署 Cloudflare Workers、`git commit` 並更新本進度表 | 不代寫單題腳本，僅做整合、分流修復與最終放行 |
| **Black-Box QA Workers**（2 路並行） | **只讀**（不改業務碼）：透過 Playwright `1280×712`（並抽檢手機直向 `390×700`）實測線上 `/play?q=<id>`、檢查 MP3 HTTP 200、逐點截圖目測無重疊、檢查 `manifest.json` 粵語自然度並回報結構化問題清單 | 嚴禁閱讀或直接修改 `lib/motion/lessons/*.ts` |

---

## 三、MiniMax 配音額度與品質護欄
1. **固定聲線與語速**：全站統一 `Cantonese_ProfessionalHost（F)`、`speed = 1.0`（約 `1,200–1,500` 字元／題）。
2. **先預檢再調 API**：`generate-motion-audio.mjs` 在發請求前會自動跑 [`CANTONESE_TTS_AVOID_WORDS`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts)（禁 `搵`/`揾`/`返`），預設保持安全幾何點串自然連讀、僅對 `WORDLIKE_GEO_TOKENS` 英文詞陷阱自動加空格拆讀，並下發 `Z/zed`、`K/kay` 港式讀音字典。
3. **局部重配省額度**：若 QA 只修某一段旁白，Worker 必須加 `--clip=<clipId>` 只重配該段，絕不整題重合成。
4. **幾何視覺護欄（Wave M4 新增等弦記號與弧段支援）**：
   - 凡 $90^{\circ}$ 直角（半圓直角、切線垂直半徑）一律標 `rightAngle: true`，嚴禁畫成彎曲角弧。
   - 凡等弦／等腰邊（如 $ST=TU$、$AC=BD$、$BC=CD$）在 `draw-segment` 與 `carryForward` 加上 `tickCount: 1`（或 `2`）。
   - 使用 `arc-glow` 高亮半圓（$180^{\circ}$）或優弧時必填 `via: "<中間點>"`，可選純數學 `label`（嚴禁中文）；引擎已原生支援半圓 `centerId` 推導與雙圓（`O1`、`O2`）。
   - `pulse-angle` 閃亮目標角時，必須以 `labelOffset` 避開同一頂點的 `?` 或已知度數（Playwright QA 自動檢測任意兩組 `<text>` 邊界框重疊）。
5. **防死循環煞車**：單題 QA 自動修復上限 **2 輪**；超過 2 輪仍未通過則標記 `[NEEDS_HUMAN]` 暫不註冊上線，其餘題目正常推進。

---

## 四、完整題目進度表（P2 圓形求角全 27 題）

> 狀態圖例：`[TODO]` 待開發 ｜ `[WIP]` 撰寫與配音中 ｜ `[QA_FIX]` 回歸修復中 ｜ `[DONE]` 已上線並過 QA ｜ `[NEEDS_HUMAN]` 待人工確認

### Wave M1–M3｜Type A 純圓形求角（18 / 18 題 `[DONE]`）
- [x] **Wave M1（6 題）**：`dse-2026-p2-q38`、`dse-2025-p2-q38`、`dse-2024-p2-q38`、`dse-2023-p2-q38`、`dse-2022-p2-q38`、`dse-2021-p2-q39`
- [x] **Wave M2（6 題）**：`dse-2026-p2-q25`、`dse-2024-p2-q22`、`dse-2022-p2-q21`、`dse-2017-p2-q40`、`dse-2014-p2-q20`、`dse-2012-p2-q20`
- [x] **Wave M3（6 題）**：`dse-2018-p2-q39`、`dse-2014-p2-q41`、`dse-2014-p2-q21`、`dse-2013-p2-q41`、`dse-2013-p2-q19`、`dse-2012-p2-q41`

### Wave M4a｜Type B 弧長、等弦與圓周比例求角上半（5 / 5 題 `[DONE]`）
- [x] `[DONE]` `dse-2025-p2-q22`（Ans **D**: $71^{\circ}$）· 平行弦 $RT \parallel VU$ 夾等弧＋角平分線分弧比例求 $\angle RUT$
- [x] `[DONE]` `dse-2023-p2-q22`（Ans **B**: $73^{\circ}$）· 圓內接四邊形 $RSTU$（無畫圓周底圖）＋等腰 $ST=TU$ 直接用「等腰三角形底角」＋外角聯立
- [x] `[DONE]` `dse-2021-p2-q22`（Ans **A**: $41^{\circ}$）· 等弦 $AC=BD$ 扣減重疊弧求對應圓周角 $\angle CAD$
- [x] `[DONE]` `dse-2019-p2-q39`（Ans **B**: $56^{\circ}$）· 切線 $TA$ 交錯弓形（勿寫「夾住弧 AE」）＋圓內接四邊形／圓周角推 $\angle ADB$
- [x] `[DONE]` `dse-2019-p2-q21`（Ans **B**: $33^{\circ}$）· 半圓 $ABCD$（圓心 $O$，半圓底弧 `arcs: 1`）＋等弦 $AC=BD$ 換等弧＋等腰半徑求 $\angle ABD$

### Wave M4b｜Type B 收尾 ＋ 雙圓公切線求角（4 / 4 題 `[DONE]` · P2 圓形求角 27/27 全滿貫）
- [x] `[DONE]` `dse-2018-p2-q22`（Ans **B**: $28^{\circ}$）· 等腰 $BD=DE$＋圓內接四邊形外角＋三角形內角和求 $\angle CED$
- [x] `[DONE]` `dse-2017-p2-q21`（Ans **C**: $40^{\circ}$）· 直徑 $AD$ 半圓直角（`rightAngle: true`）＋等弦 $BC=CD$ 等弧對應圓周角求 $\angle BED$
- [x] `[DONE]` `dse-2015-p2-q20`（Ans **C**: $61^{\circ}$）· 直徑 $AD$ 半圓直角（`rightAngle: true`）＋等弦 $BC=CD$ 換圓周角求 $\angle AEC$
- [x] `[DONE]` `dse-2020-p2-q39`（Ans **A**: $55^{\circ}$）· **雙圓 `O1`, `O2` 公切線 $PQ$ 與切線 $AB$**＋兩次交錯弓形跨圓傳遞角度求 $\angle ABC$

---

## 五、可直接複製執行的 `/swarm` 啟動 Prompt（Wave M4a · 5 題）

```text
/swarm 啟動 Solve-It `/play` 微電影講解 Wave M4a（5 題 P2 圓形求角 · Type B 弧弦比例上半並行量產）：
目標題目：`dse-2025-p2-q22`、`dse-2023-p2-q22`、`dse-2021-p2-q22`、`dse-2019-p2-q39`、`dse-2019-p2-q21`。

請嚴格遵守以下分工與品質規範：

1. **開工必讀規範**：
   - 全部成員先讀 `docs/motion-authoring-guide.md`、`lib/motion/cantonese-tts-lexicon.ts` 與黃金範本 `lib/motion/clips-2026-p2-q38.ts`（以及 `lib/motion/lessons/q-2012-p2-q41.ts` 的半圓弧與直角示範）。
   - 切勿參考舊版 `/lab` 靜態分鏡規則（`docs/legacy-lab-rules.md`），但可查閱 `lib/lab/cinema/q-*.ts` 核對數學解題路線。

2. **階段一｜5 路並行製作（零檔案衝突）**：
   - 開 5 名 Lesson Workers（每人 1 題），每人只寫自己分配的獨立檔案：
     - `lib/motion/lessons/q-2025-p2-q22.ts`（export `MOTION_2025_P2_Q22`）
     - `lib/motion/lessons/q-2023-p2-q22.ts`（export `MOTION_2023_P2_Q22`）
     - `lib/motion/lessons/q-2021-p2-q22.ts`（export `MOTION_2021_P2_Q22`）
     - `lib/motion/lessons/q-2019-p2-q39.ts`（export `MOTION_2019_P2_Q39`）
     - `lib/motion/lessons/q-2019-p2-q21.ts`（export `MOTION_2019_P2_Q21`）
   - 嚴禁任何 Worker 修改 `lib/motion/registry.ts`、`lib/motion/catalog.ts`、`components/motion/*` 或其他題目檔。
   - **Wave M4a 每題專屬教學與繪圖紅線（務必逐條遵守）**：
     - **`dse-2025-p2-q22`（Ans D: 71°）**：標題用 `圓形求角 · 平行弦與角平分線等弧`；因學生對「等弧」較陌生，**必須用獨立清晰步驟配 `arc-glow` 講明等弧是如何形成的**（平行線 $RT \parallel VU$ 內錯角相等 ➔ 同角對等弧，以及角平分線把角平分 ➔ 所對弧相等），切勿跳步直接拋出等弧。
     - **`dse-2023-p2-q22`（Ans B: 73°）**：標題用 `圓形求角 · 等腰圓內接四邊形與外角`；本題官方底圖為無圓周的圓內接四邊形 $RSTU$（`circles: []`，勿使用 `arc-glow`）；由 $ST = TU$ 推 $\angle TUS = \angle TSU = x$ 時，**直接用「等腰三角形底角 / `base ∠s, isos. △`」＋ `tickCount: 1`** 說明，切勿繞去等弧。
     - **`dse-2021-p2-q22`（Ans A: 41°）**：標題用 `圓形求角 · 等弦扣減重疊弧`；用 `tickCount: 1` 標明 $AC = BD$，並用 `arc-glow` 清楚動畫呈現「等弦對等弧 $\widehat{AC} = \widehat{BD}$，兩邊同時減去公共弧 $\widehat{BC}$ 得 $\widehat{AB} = \widehat{CD}$」。
     - **`dse-2019-p2-q39`（Ans B: 56°）**：標題用 `圓形求角 · 切線交錯弓形與圓周角`；講切線 $TA$ 與弦 $AE$ 所夾 $\angle EAT = 38^{\circ}$ 等於交錯弓形內的 $\angle ADE$ 時，**嚴禁提及「夾住弧 AE」**，直接對齊考評局口徑「交錯弓形的圓周角 / `∠ in alt. segment`」。
     - **`dse-2019-p2-q21`（Ans B: 33°）**：標題用 `圓形求角 · 半圓等弦與等腰半徑`；本題為半圓 $ABCD$（圓心 `O`），引擎已支援對半圓 `centerId: "O"` 直接使用 `arc-glow`（半圓或跨弦弧務必填 `via` 如 `via: "B"`／`via: "C"`），等弦 $AC = BD$ 與等腰半徑 $OA = OB = OC = OD$ 善用 `tickCount: 1`。
   - **通用規格**：
     - 從 `lib/bank/all-questions.json` 提取真實題幹、選項、答案與 `baseOps`，填妥 `stemSegmentsEn`、`stemSegmentsZh`、`givenHighlights`；
     - 採「先逆推（`phase: "setup"`）➔ 後順推（`phase: "solve"`）」4–6 段結構，逆推與順推開首均有口語轉場提示、上半場零數值劇透；
     - 含至少 1 處互動停頓（優先 `kind: "pick-angles"` 點圖選角，最後一句旁白讀出問題且對齊 `askAt`）；
     - 凡 90° 直角標 `rightAngle: true`；`pulse-angle` 必檢 `labelOffset` 避開 `?` 與已知度數；SVG 內 0 中文字；
     - 嚴格遵守粵語避用字庫（禁 `搵`/`揾`/`返`）與考評局術語（禁「弦切角」，用「交錯弓形的圓周角」；禁「鄰補角」，用「直線上的鄰角」）；手寫 `speech` 時幾何點串逐字母加空格（如 `角 R U T`）；
     - 執行 `node scripts/generate-motion-audio.mjs --file=lib/motion/lessons/q-<id>.ts` 以預設 `Cantonese_ProfessionalHost（F)` (`1.0x`) 合成 MP3 到 `public/audio/<lessonId>/`，並依 `manifest.json` 精準對齊全部時間點；
     - 完成後自行跑 `npx tsc --noEmit` 確認零型別錯再回報。

3. **階段二｜Coordinator 整合、自動化測試與部署**：
   - 5 題完成後，由 Coordinator 同步註冊到 **`lib/motion/registry.ts`**（`MOTION_LESSONS`）與 **`lib/motion/catalog.ts`**（`MOTION_LESSON_IDS`，維持 1:1 順序一致）。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，全數通過後 `git push origin main` 並 `npm run deploy` 至 Cloudflare Workers `jietifang`。

4. **階段三｜2 路黑箱 QA（Playwright `1280×712` ＋ 手機 `390×700` 抽檢）**：
   - 派 2 名 QA Workers（分別測 3 題與 2 題，**禁讀 `lib/motion/lessons/*.ts`**），針對線上 `https://jietifang.liwuishing.workers.dev/play?q=<id>` 逐題實測：
     - 全部 MP3 `HTTP 200 (audio/mpeg)`；
     - 開播前「試試看」畫線 ➔ 點播放後草稿層自動消失（`motion-sketch-layer` 不存在於 DOM）；
     - 每個 clip 抽樣檢測 SVG 內任意兩組 `<text>` 邊界框不得重疊；
     - 關鍵時間點（`arc-glow`、`tickCount` 等弦記號、`pulse-angle`、Checkpoint 互動選角、尾段答案揭示）截圖目測無重疊、無殘留虛線；
     - 桌面 `1280×712` 維持 `scrollHeight === 712`、`asideScroll <= asideClient`、`katexErr === 0`、`hasChineseInSvg === false`；手機 `390×700` 維持 `mobile-fixed-dock` 高度 `188px` 且無橫向溢位。
   - QA 回報後由 Coordinator 分流給原 Worker 修正（修單段配音必加 `--clip=<clipId>` 省額度；單題最多修 2 輪，超限標 `[NEEDS_HUMAN]`）。

5. **階段四｜收尾結案**：
   - 複測全數通過後更新 `docs/motion-swarm-guide.md` 進度表、`git commit && git push origin main && npm run deploy`，並向用戶摘要 5 題上線連結與 QA 結果。
```

---

## 六、可直接複製執行的 `/swarm` 啟動 Prompt（Wave M4b · 4 題 · P2 圓形求角 27/27 收官）

```text
/swarm 啟動 Solve-It `/play` 微電影講解 Wave M4b（4 題 P2 圓形求角收官：Type B 剩餘 3 題 ＋ 雙圓公切線 `2020 P2 Q39`）：
目標題目：`dse-2018-p2-q22`、`dse-2017-p2-q21`、`dse-2015-p2-q20`、`dse-2020-p2-q39`。

請嚴格遵守以下分工與品質規範：

1. **開工必讀規範**：
   - 全部成員先讀 `docs/motion-authoring-guide.md`、`lib/motion/cantonese-tts-lexicon.ts` 與黃金範本 `lib/motion/clips-2026-p2-q38.ts`。

2. **階段一｜4 路並行製作（零檔案衝突）**：
   - 開 4 名 Lesson Workers（每人 1 題），每人只寫自己分配的獨立檔案：
     - `lib/motion/lessons/q-2018-p2-q22.ts`（export `MOTION_2018_P2_Q22`）
     - `lib/motion/lessons/q-2017-p2-q21.ts`（export `MOTION_2017_P2_Q21`）
     - `lib/motion/lessons/q-2015-p2-q20.ts`（export `MOTION_2015_P2_Q20`）
     - `lib/motion/lessons/q-2020-p2-q39.ts`（export `MOTION_2020_P2_Q39`）
   - 嚴禁任何 Worker 修改 `lib/motion/registry.ts`、`lib/motion/catalog.ts`、`components/motion/*` 或其他題目檔。
   - **Wave M4b 每題專屬重點**：
     - **`dse-2018-p2-q22`（Ans B: 28°）**：標題 `圓形求角 · 等腰外角與圓內接四邊形`；$BD = DE$ 用 `tickCount: 1` 配「等腰三角形底角」，銜接圓內接四邊形外角與三角形內角和求 $\angle CED$。
     - **`dse-2017-p2-q21`（Ans C: 40°）**：標題 `圓形求角 · 直徑半圓直角與等弦等弧`；直徑 $AD$ 所對圓周角必標 `rightAngle: true`，等弦 $BC = CD$ 用 `tickCount: 1` ＋ `arc-glow` 展示等弦對等弧、等弧對等圓周角。
     - **`dse-2015-p2-q20`（Ans C: 61°）**：標題 `圓形求角 · 直徑半圓與等弦等弧`；直徑 $AD$ 半圓直角必標 `rightAngle: true`，等弦 $BC = CD$ 用 `tickCount: 1` ＋ `arc-glow` 推算等弧對應圓周角。
     - **`dse-2020-p2-q39`（Ans A: 55°）**：標題 `圓形求角 · 雙圓公切線與交錯弓形`；本題含兩個圓（圓心 **`O1`** 與 **`O2`**），使用 `arc-glow` 時務必指明正確 `centerId`（`"O1"` 或 `"O2"`），以公切線 $PQ$ 與切線 $AB$ 清楚演示兩次「交錯弓形的圓周角」跨圓傳遞。
   - **通用規格**：
     - 從 `lib/bank/all-questions.json` 提取真實題幹、選項、答案與 `baseOps`，填妥 `stemSegmentsEn`、`stemSegmentsZh`、`givenHighlights`；
     - 採「先逆推（`phase: "setup"`）➔ 後順推（`phase: "solve"`）」4–6 段結構，上半場零數值劇透；至少 1 處互動停頓（優先 `kind: "pick-angles"`，旁白讀出問題且對齊 `askAt`）；
     - **防桌面右側欄溢位**：每段旁白精簡控制在 **3–5 句**、每段公式 **1–2 條**，確保 `1280×712` 桌面右側 `aside` 零垂直捲軸（`asideScroll <= asideClient`）；
     - 嚴守避用字庫（禁 `搵`/`揾`/`返`）、考評局術語（禁「弦切角」、「鄰補角」）、幾何點串逐字空格、SVG 0 中文；
     - 執行 `node scripts/generate-motion-audio.mjs --file=lib/motion/lessons/q-<id>.ts` 合成 `Cantonese_ProfessionalHost（F)` (`1.0x`) MP3 並依 `manifest.json` 精準對齊，最後跑 `npx tsc --noEmit` 確認無誤再回報。

3. **階段二｜Coordinator 整合、自動化測試與部署**：
   - 4 題完成後同步註冊到 **`lib/motion/registry.ts`** 與 **`lib/motion/catalog.ts`**（維持 1:1 一致）。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，通過後 `git push origin main` 並 `npm run deploy`。

4. **階段三｜2 路黑箱 QA（Playwright `1280×712` ＋ 手機 `390×700` 抽檢）**：
   - 派 2 名 QA Workers（各測 2 題，禁讀 `.ts`）逐題實測線上 `/play?q=<id>`（MP3 HTTP 200、試試看隔離、SVG 文字零重疊、直角方框、`tickCount` 等弦記號、`O1`/`O2` 雙圓渲染、桌面 `scrollHeight === 712`、手機 `mobile-fixed-dock === 188px`）。
   - 單題最多修 2 輪（修單段配音必加 `--clip=<clipId>`），超限標 `[NEEDS_HUMAN]`。

5. **階段四｜收尾結案**：
   - 複測全數通過後更新 `docs/motion-swarm-guide.md` 進度表（達成 P2 圓形求角 27/27 全滿貫）、`git commit && git push origin main && npm run deploy` 並回報摘要。
```
