# `/play` 微電影講解量產 Swarm 架構與啟動指引

本文件定義以 `/swarm` 並行量產 **`/play` 有聲幾何微電影** 的零衝突協作架構、Wave 1 排程，以及可直接複製啟動的總控 Prompt。

---

## 一、零衝突檔案權限分工（專為音畫微電影優化）

與舊版 `/lab` 不同，微電影每題除了 `.ts` 腳本還包含 MiniMax 合成的 MP3 與逐詞 `manifest.json`。本架構透過 `--file=` 獨立合成與統一註冊徹底消除合併衝突：

| 角色 | 允許寫入的檔案範圍 | 嚴禁修改 |
| :--- | :--- | :--- |
| **Lesson Workers**（每小波 4–5 人，每人 1 題） | 1. `lib/motion/lessons/q-<id>.ts`<br>2. `public/audio/<lessonId>/*.mp3` 與 `manifest.json`（透過 `node scripts/generate-motion-audio.mjs --file=...` 生成） | `lib/motion/registry.ts`、`components/motion/*`、`lib/motion/scene-compiler.ts`、`scripts/*`、其他 Worker 的檔案 |
| **Coordinator**（統籌整合） | 1. `lib/motion/registry.ts`（批量註冊本波完成題目）<br>2. 執行全套測試、部署 Cloudflare Workers、`git commit` 並更新本進度表 | 不代寫單題腳本，僅做整合、分流修復與最終放行 |
| **Black-Box QA Workers**（2 路並行） | **只讀**（不改業務碼）：透過 Playwright `1280×712` 實測線上 `/play?q=<id>`、檢查 MP3 HTTP 200、逐點截圖目測無重疊、檢查 `manifest.json` 粵語自然度並回報結構化問題清單 | 嚴禁閱讀或直接修改 `lib/motion/lessons/*.ts` |

---

## 二、MiniMax 配音額度與品質護欄
1. **固定聲線與語速**：全站統一 `Cantonese_ProfessionalHost（F)`、`speed = 1.0`（約 `1,200–1,500` 字元／題）。
2. **先預檢再調 API**：`generate-motion-audio.mjs` 在發請求前會自動跑 [`CANTONESE_TTS_AVOID_WORDS`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts) 檢查（禁 `搵`/`揾`/`返`），不通過立即失敗不扣字元。
3. **局部重配省額度**：若 QA 只修某一段旁白，Worker 必須加 `--clip=<clipId>` 只重配該段，絕不整題重合成。
4. **防死循環煞車**：單題 QA 自動修復上限 **2 輪**；超過 2 輪仍未通過視覺／發音檢查則標記 `[NEEDS_HUMAN]` 暫不註冊上線，其餘題目正常推進。

---

## 三、首批微電影量產排程（Motion Wave 1 · 5 題圓形求角精華）

> 選題原則：全數為 HKDSE `cp-11` P2 高頻圓形求角題，均具備現成已校準 `Simple-Diagram` `baseOps`（可直接從 `lib/bank/all-questions.json` 與 `lib/lab/waves/*` 參考幾何結構），與黃金範本 `2026 P2 Q38` 完美銜接。
>
> 狀態圖例：`[TODO]` 待開發 ｜ `[WIP]` 撰寫與配音中 ｜ `[QA_FIX]` 回歸修復中 ｜ `[DONE]` 已上線並過 QA ｜ `[NEEDS_HUMAN]` 待人工確認

### Wave M1｜切線、交錯弓形、半圓直角與圓內接四邊形（5 題）
- [x] `[DONE]` `dse-2026-p2-q38`（黃金範本 · Ans **B**: $56^{\circ}$）· 平行線＋切線交錯弓形＋同弓形圓周角（[`clips-2026-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/clips-2026-p2-q38.ts)）
- [x] `[DONE]` `dse-2025-p2-q38`（Ans **A**: $47^{\circ}$）· 直徑半圓直角＋切線 $TD$（交錯弓形的圓周角）（[`q-2025-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2025-p2-q38.ts)）
- [x] `[DONE]` `dse-2024-p2-q38`（Ans **B**: $69^{\circ}$）· 切線 $TA$（交錯弓形的圓周角）＋延線交點＋圓內接四邊形外角（[`q-2024-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2024-p2-q38.ts)）
- [x] `[DONE]` `dse-2023-p2-q38`（Ans **C**: $27^{\circ}$）· 三切線環繞＋交錯弓形的圓周角＋外角定理（[`q-2023-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2023-p2-q38.ts)）
- [x] `[DONE]` `dse-2022-p2-q38`（Ans **D**: $82^{\circ}$）· 雙切線 $PA, QB$（交錯弓形的圓周角）＋圓內接四邊形對角互補（[`q-2022-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2022-p2-q38.ts)）
- [x] `[DONE]` `dse-2021-p2-q39`（Ans **D**: $67^{\circ}$）· 直徑 $AC$＋切線 $EF$＋平行線 $AB \parallel EC$（[`q-2021-p2-q39.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2021-p2-q39.ts)）

### 後續預留 Wave M2｜圓心角、等腰半徑與弧長比例（5 題，Wave M1 驗收後啟動）
- [ ] `[TODO]` `dse-2026-p2-q25`（Ans **B**: $27^{\circ}$）· 圓心 $O$ 等腰半徑＋外角＋同弓形圓周角
- [ ] `[TODO]` `dse-2024-p2-q22`（Ans **B**: $108^{\circ}$）· 雙直徑＋半圓直角＋同弓形圓周角
- [ ] `[TODO]` `dse-2022-p2-q21`（Ans **B**: $46^{\circ}$）· 圓心周角 $360^{\circ}$＋雙等腰半徑三角形
- [ ] `[TODO]` `dse-2025-p2-q22`（Ans **D**: $71^{\circ}$）· 平行線截等弧＋角平分線分弧比例
- [ ] `[TODO]` `dse-2019-p2-q39`（Ans **B**: $56^{\circ}$）· 切線交錯弓形＋圓周總弧減餘弧

---

## 四、可直接複製執行的 `/swarm` 啟動 Prompt（Motion Wave 1 · 5 題）

```text
/swarm 啟動 Solve-It `/play` 微電影講解 Wave M1（5 題圓形求角並行量產）：
目標題目：`dse-2025-p2-q38`、`dse-2024-p2-q38`、`dse-2023-p2-q38`、`dse-2022-p2-q38`、`dse-2021-p2-q39`。

請嚴格遵守以下分工與品質規範：

1. **開工必讀規範**：
   - 全部成員先讀 `docs/motion-authoring-guide.md`、`lib/motion/cantonese-tts-lexicon.ts` 與黃金範本 `lib/motion/clips-2026-p2-q38.ts`。
   - 切勿參考舊版 `/lab` 靜態分鏡規則（`docs/legacy-lab-rules.md`）。

2. **階段一｜5 路並行製作（零檔案衝突）**：
   - 開 5 名 Lesson Workers（每人 1 題），每人只寫自己分配的獨立檔案：
     - `lib/motion/lessons/q-2025-p2-q38.ts`（export `MOTION_2025_P2_Q38`）
     - `lib/motion/lessons/q-2024-p2-q38.ts`（export `MOTION_2024_P2_Q38`）
     - `lib/motion/lessons/q-2023-p2-q38.ts`（export `MOTION_2023_P2_Q38`）
     - `lib/motion/lessons/q-2022-p2-q38.ts`（export `MOTION_2022_P2_Q38`）
     - `lib/motion/lessons/q-2021-p2-q39.ts`（export `MOTION_2021_P2_Q39`）
   - 嚴禁任何 Worker 修改 `lib/motion/registry.ts`、`components/motion/*` 或其他題目檔。
   - 每題必須：
     - 從 `lib/bank/all-questions.json` 提取真實題幹、選項、答案與校準 `Simple-Diagram` `baseOps`（並填妥 `stemSegmentsEn`、`stemSegmentsZh`、`givenHighlights`）；
     - 採「先逆推（`phase: "setup"`）➔ 後順推（`phase: "solve"`）」4–6 段結構，逆推與順推開首均有口語轉場提示、上半場零數值劇透；
     - 含至少 1 處互動停頓（優先 `kind: "pick-angles"` 點圖選角，最後一句旁白讀出問題且對齊 `askAt`）；
     - 嚴格遵守粵語避用字庫（禁 `搵`/`揾`/`返`）與考評局術語（禁「弦切角」，統一「交錯弓形的圓周角」）；SVG 內 0 中文字；
     - 執行 `node scripts/generate-motion-audio.mjs --file=lib/motion/lessons/q-<id>.ts` 以預設 `Cantonese_ProfessionalHost（F)` (`1.0x`) 合成 MP3 到 `public/audio/<lessonId>/`，並依 `manifest.json` 逐詞精準對齊 `duration`、`narration[].at`、`actions`、`theorems`、`formulas`、`checkpoint.askAt`；
     - 完成後自行跑 `npx tsc --noEmit` 確認零型別錯再回報。

3. **階段二｜Coordinator 整合、自動化測試與部署**：
   - 5 題完成後，由 Coordinator 統一註冊到 `lib/motion/registry.ts` 的 `MOTION_LESSONS`。
   - 執行 `npm test && npm run lint && npx next typegen && npx tsc --noEmit`，全數通過後 `git push origin main` 並 `npm run deploy` 至 Cloudflare Workers `jietifang`。

4. **階段三｜2 路黑箱 QA（Playwright `1280×712` 實測線上 `/play?q=<id>`）**：
   - 派 2 名 QA Workers（分測 3 題＋2 題，**禁讀 `lib/motion/lessons/*.ts`**），針對線上 `https://jietifang.liwuishing.workers.dev/play?q=<id>` 逐題實測：
     - 全部 MP3 `HTTP 200 (audio/mpeg)`；
     - 開播前「試試看」畫線 ➔ 點播放後草稿層自動消失（`motion-sketch-layer` 不存在於 DOM）；
     - 關鍵時間點（`pulse-angle` 高亮、Checkpoint 互動選角、尾段答案揭示）截圖目測確認無標籤重疊、無殘留多餘虛線；
     - 全程 `scrollHeight === 712`、`asideScroll <= asideClient`、`katexErr === 0`、`hasChineseInSvg === false`。
   - QA 回報後由 Coordinator 分流給原 Worker 修正（修單段配音必加 `--clip=<clipId>` 省額度；單題最多修 2 輪，超限標 `[NEEDS_HUMAN]`）。

5. **階段四｜收尾結案**：
   - 複測全數通過後更新 `docs/motion-swarm-guide.md` 進度表、`git commit && git push origin main && npm run deploy`，並向用戶摘要 5 題上線連結與 QA 結果。
```
