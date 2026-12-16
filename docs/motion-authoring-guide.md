# Solve-It `/play` 微電影講解製作手冊（Motion Lesson Authoring Guide）

本手冊是新一代 **`/play` 有聲幾何動畫微電影引擎** 的單一製作標準（黃金範本：圓形求角 [`clips-2026-p2-q38.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/clips-2026-p2-q38.ts) ｜ 面積比例 [`q-2026-p2-q18.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/lessons/q-2026-p2-q18.ts)）。  
目標：讓每道 HKDSE 幾何題成為 **75–180 秒、可逐段停頓重播、帶粵語真人級配音與互動思考** 的 3b1b 風格微電影，且**開播前鼓勵學生先「試試看」畫草稿、開播時自動隱藏草稿零干擾**。

---

## 一、核心架構一覽

| 模組 | 路徑 | 職責 |
| :--- | :--- | :--- |
| 題目型別定義 | [`lib/motion/types.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/types.ts) | `MotionLesson`、`MotionClip`、`MotionAction`、`MotionFocusWindow`、`MotionCheckpoint`、`MotionStemSegment` |
| 幾何無頭編譯器 | [`lib/motion/scene-compiler.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/scene-compiler.ts) | 直接以 `Simple-Diagram` `applyOps` 算出精準頂點／圓心／交點座標（0 手算誤差） |
| 題目總表（註冊中心） | [`lib/motion/registry.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/registry.ts) | `MOTION_LESSONS` 陣列（須與 [`catalog.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/catalog.ts) 保持 1:1 同步），驅動 `/play?q=<id>` 與選題庫 |
| 粵語讀音與避字庫 | [`lib/motion/cantonese-tts-lexicon.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts) | 避用字庫（`搵`/`揾`、`返`）、智能幾何連讀＋`WORDLIKE_GEO_TOKENS` 防誤讀、`Z/zed` 與 `K/kay` 發音字典 |
| 舞台與播放器 | [`components/motion/motion-stage.tsx`](file:///home/antigravity/Wilson-1218/Solve-It/components/motion/motion-stage.tsx)、[`motion-player.tsx`](file:///home/antigravity/Wilson-1218/Solve-It/components/motion/motion-player.tsx) | 60fps Audio Master Clock、鏡頭推拉、語音同步景深柔焦（`focusWindows`）、角弧滑移、方案 B 比例標尺、面積卡片與隔離式「試試看」草稿層 |
| 配音生成腳本 | [`scripts/generate-motion-audio.mjs`](file:///home/antigravity/Wilson-1218/Solve-It/scripts/generate-motion-audio.mjs) | 呼叫 MiniMax `speech-2.8-hd` (`Chinese,Yue`) 產出 MP3 與逐詞 `manifest.json` |

---

## 二、建立一道微電影講解的 7 步標準流程（SOP）

### Step 1｜核對題庫真題與精準幾何底圖（`baseOps`）
1. 從 [`lib/bank/all-questions.json`](file:///home/antigravity/Wilson-1218/Solve-It/lib/bank/all-questions.json) 讀取題目的真實 `stem`（中／英）、`choices`、`answer` 與已驗證的 `figure.ops`（或對應舊版 `lib/lab/waves/*` 的 `customBaseOps`）。
2. 確認 `baseOps` 中所有頂點皆能由 `compileSimpleDiagramScene(baseOps)` 編譯且幾何角度／平行關係與題幹數值相符（無顯著比例失真）。
3. 撰寫 `stemSegmentsEn` 與 `stemSegmentsZh` 以及對應 `givenHighlights`，讓學生開播前或「試試看」期間滑鼠掃過題幹條件即可即時亮圖（純已知、0 劇透）。

### Step 2｜設計兩段式劇本（4–6 段，總長約 75–180 秒）
依題型選用對應的兩段語境（`phaseLabels` 預設為 `["逆推", "順推"]`；面積比例題設為 `phaseLabels: ["建比例尺", "面積傳遞"]` 與 `legendTargetLabel: "目標面積"`）：
- **上半場 `phase: "setup"`（琥珀色，2–3 段）**：
  - 第 1 段開首**必須用一句口語點明進入上半場**（圓形求角：「我哋先做『逆推』，由目標倒推找路線」；面積比例：「上半場先專心建立邊長比例尺，暫時唔計面積」）。
  - 從所求目標出發，逐段解釋為何要連某條輔助線、如何拆橋樑角或建立統一比例尺（若通分設 $15k$ 後有推導 $6k/25k$ 等關鍵擴分，可拆成獨立一段講透，切勿跳步）。
  - **零劇透鐵律**：上半場嚴禁講出任何尚未計算的具體度數或面積結果（只談結構、等量與邊長比例關係）。
- **互動停頓點（Checkpoint，至少 1 處）**：
  - 求角題**優先選用 `kind: "pick-angles"`**（直接喺左圖點選目標角／互補角／內角，配 3–5 個候選角熱區、零劇透相同樣式、每個錯選給針對性幾何提示）；面積比例題或問「設公共邊／選定理／相似面積平方比」則用 `kind: "choice"`（正確答案切勿永遠排第一顆）。
  - 停頓所在 Clip 的最後一句 `narration` **必須直接讀出停頓發問句**（以「停一停考下你：…」開頭），並將 `checkpoint.askAt` 設為該句的實際 `startSec`！
- **下半場 `phase: "solve"`（紫色，2–3 段）**：
  - 下半場第 1 段開首**必須用一句口語宣告切換**（例如：「路線齊晒啦！而家正式進入『順推』，開始動手計數」／「比例尺齊晒啦！而家正式進入下半場面積傳遞，開始動手計數」）。
  - 善用 `camera` 推近聚焦局部結構，或搭配 `focusWindows` 柔焦背景凸顯當前邊比／面積塊。
  - 最後一段設 `revealChoiceAtEnd: "<答案字母>"`，讓上方 MC 選項於尾句同步亮綠勾。

### Step 3｜撰寫香港中五課堂粵語旁白（避用字庫 ＋ 術語紅線）
- **主力語言**：自然流暢的香港中五數學老師粵語口語（主力講解用粵語，考評局定理名稱同時呈現中文＋英文 reasoning）。
- **嚴格遵守避用字庫（[`CANTONESE_TTS_AVOID_WORDS`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts)）**：
  - 禁字 **`搵`／`揾`** ➔ 改用 **`找`、`求`、`計`、`齊晒`**（例如「改求 ∠ACB」「點求呢兩隻角」「路線齊晒啦」）。
  - 禁字 **`返`** ➔ 改用 **`回`、`對住`、`入去`、`望住`**（例如「搬回 ∠ADE」「搬入去 △ABC」「對住切線 TC」）。
  - 字幕 `text` 與語音 `speech` 同步避開，確保字幕與讀音 100% 一致。
- **考評局術語紅線**：
  - 全站嚴禁出現「弦切角」，一律使用 **「交錯弓形的圓周角」 / `∠ in alt. segment`**。
  - 直線鄰角統一用 **「直線上的鄰角」 / `adj. ∠s on st. line`**（勿寫「鄰補角」）。
- **TTS 讀音調校與標準化規則**：
  - **幾何點串「智能連讀＋詞語防誤讀」**：生成器 [`formatGeoLetters`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts) 預設將安全幾何線段／多邊形（`AB`、`CD`、`EF`、`BD`、`ED`、`BCD`、`EBF`、`CDEF` 等）**保持連寫自然連讀**（杜絕生硬逐字停頓），僅對內建 [`WORDLIKE_GEO_TOKENS`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts) 內易被誤讀成英文單詞的組合（如 `TAB`、`SAT`、`ATE`、`CAT`、`DAE`、`DAT`、`ADE`、`CET`、`OR`、`AT`）自動加空格拆讀（`T A B`、`D A E`）。手寫 `speech` 亦遵循此雙全規則。
  - **字母 `Z` 統一讀港式 `"zed"`、常數 `k` 統一讀 `"K"`**：[`CANTONESE_TTS_PRONUNCIATION_DICT`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/cantonese-tts-lexicon.ts) 已內建 `["Z字形/zed字形", "Z形/zed形", "Z/zed", "k/kay", "K/kay"]`，且自動把 `6k`/`幾多 k` 轉為 `六 K`/`幾多 K`，由配音腳本透過 MiniMax `pronunciation_dict.tone` 自動下發，確保香港課堂標準讀音（避免把 `k` 讀成 `"care"`）；手寫 `speech` 時比例常數亦一律寫大寫 `K`。
  - 若個別極短句首語氣詞被吞音（例如「好，咁點…」），在該句加上 `speech` 欄位略為拉長（例如 `"好啦，咁我哋點樣…"`），保留精簡字幕 `text`。

### Step 4｜設計乾淨、細線、無重疊的動畫分鏡（`actions`、`focusWindows` & `theorems`）
- **SVG 內零中文字（硬性規則）**：
  - SVG 內只放純數學符號、頂點字母、度數、比例與面積單位（`∠ADB`、`62°`、`6k`、`5 : 2`、`225 cm²`、`?`），絕不把「橋樑角」「內錯角」等中文畫進 `<svg>`。
  - 定理一律透過 `theorems: [{ id, start, end, tone, zh, en }]` 顯示於畫布右上角雙語定理牌（`本步定理 · Theorem`）。
- **直角專用方框標記（硬性規則）**：
  - 凡屬 $90^{\circ}$ 直角（如半圓上的圓周角、切線垂直半徑），一律使用標準**直角方框**取代彎曲角弧：在 `sweep-angle`、`pulse-angle` 或 `carryForward` 上顯式標註 `rightAngle: true`（即使該動作無 `"90°"` 標籤亦須加上）；引擎同時會對幾何角度為 $90^{\circ}$ 且 `label: "90°"` 的角自動套用直角方框。
- **等弦／等腰記號與圓弧高亮（Type B／雙圓必用）**：
  - 凡等弦或等腰邊（如 $ST = TU$、$AC = BD$、$BC = CD$），在 `draw-segment` 與 `carryForward` 加上 **`tickCount: 1`**（或 `2`）繪製標準垂直等長記號；平行線加 `parallelCount: 1 | 2`。
  - 使用 `arc-glow` 高亮弧段時，若屬半圓（$180^{\circ}$）或優弧（$> 180^{\circ}$），務必填寫 **`via: "<弧上中間點>"`** 鎖定正確方向；引擎亦原生支援半圓 `centerId` 自動推導（如 `2019 P2 Q21`）與雙圓（`O1` / `O2`，如 `2020 P2 Q39`）；可選加純數學 `label`（如 `"180°"`、`"x"`，嚴禁中文）與 `labelOffset`。
- **面積比例專用原語（`endpointDots`、`spanLift`、`poly-fill`、`transfer-arrow`、`focusWindows`）**：
  - **1D 比例 vs 2D 面積視覺分離**：所有線段比例（`draw-segment` / `carryForward` `segment`）預設以 **方案 B（邊線兩端發光圓點 `endpointDots` ＋ 無框粗斜體字）** 渲染；2D 區域面積（`poly-fill` / `carryForward` `polygon`）統一使用**深色發光圓角卡片**，絕不混用樣式。
  - **複合總長標尺（`spanLift`）**：當兩段相連份數相加成整邊（如 `2 + 3 = 5`）時，用帶 `spanLift` 的 `draw-segment` 拉出外側雙向總長標尺，並搭配虛線 `transfer-arrow` 標出比值（如 `3 : 5`、`5 : 2`）。
  - **語音同步景深聚焦（`focusWindows`）**：在關鍵時間窗指定 `activeIds`，引擎會把焦點外其餘元素柔和模糊淡化（Gaussian blur），頂點字母 `A–F` 自動保持清晰；講比例時柔焦面積、講面積時柔焦比例。
- **語音同步 `pulse-angle` 高亮**：
  - 每當旁白讀到某個角名（如 `∠ADB`、`∠ACB`、`∠BAC`、`∠TCE`），在該字眼朗讀時間窗加入 `kind: "pulse-angle"`，自動閃亮該角兩條臂、角弧與角名。
  - **必檢 `labelOffset` 防重疊**：特別留意接近已知度數（如 `85°`）或頂點字母的角，透過 `labelOffset: [dx, dy]` 拉開距離，絕不壓字。
- **清除已過時虛線／雜訊（`linger` 與 `hideAt`）**：
  - 轉移角度或進入下一階段後，不再需要的輔助線或過渡箭頭切勿繼續留在 `carryForward`；善用 `linger: false` 或 `linger: true` 配合 **`hideAt: <秒數>`**（讓標尺／箭頭快速畫完 100% 定格，到下個焦點自動退場）。
  - 保持引擎統一細線風格（不隨意覆蓋過粗 `strokeWidth`）。

### Step 5｜建立獨立題目檔（零衝突架構）
- 新題目一律放在獨立檔案：`lib/motion/lessons/q-<year>-p<paper>-q<num>.ts`（例如 `lib/motion/lessons/q-2025-p2-q38.ts`），並 `export const MOTION_2025_P2_Q38: MotionLesson = { ... }`。
- 每個 Clip 預先填好 `audioSrc: "/audio/<lesson.id>/<clip.id>.mp3"`。

### Step 6｜合成 MiniMax 粵語配音並對齊逐詞時間軸
1. 使用預設固定女主持聲線 **`Cantonese_ProfessionalHost（F)`**（`speech-2.8-hd`，`speed = 1.0`）：
   ```bash
   node scripts/generate-motion-audio.mjs --file=lib/motion/lessons/q-2025-p2-q38.ts
   ```
   - 腳本會先執行 **避用字庫預檢**（命中禁字立即中止，絕不浪費配音額度），自動對無手寫 `speech` 的句子套用 **智能幾何連讀（僅拆開 `WORDLIKE_GEO_TOKENS` 英文詞陷阱）**，並下發 `CANTONESE_TTS_PRONUNCIATION_DICT`（`Z` ➔ `"zed"`、`k`/`K` ➔ `"kay"`）。
   - 產出 `public/audio/<lesson.id>/*.mp3` 與 `public/audio/<lesson.id>/manifest.json`。
2. 打開 `manifest.json`，逐段精準同步回題目 `.ts` 檔：
   - `clip.duration` = `Math.ceil(durationSec * 10) / 10`（保留約 0.1s 尾韻緩衝；播放器亦會於頁面掛載時預載第 1 段並於音訊播放期嚴格等待 `audio.ended` 才換段，防止首播緩衝導致尾句被截斷）。
   - 每句 `narration[].at` = `manifest.clips[id].cues[i].startSec`。
   - 每個 `pulse-angle` / `draw-segment` / `glide-angle` / `transfer-arrow` / `focusWindows` / `theorems` / `formulas` 的 `start` / `end` / `at` 依 `mentions`（例如 `角ADB@9.97-10.95s`）精準卡點。
   - 若含 Checkpoint，`checkpoint.askAt` 嚴格等於發問句的 `startSec`。
   - 若只需改單段台詞，可加 `--clip=<clipId>` 只重配該段省額度。

### Step 7｜註冊、自動化閘門與 Playwright `1280×712` 實測
1. 在 [`lib/motion/registry.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/registry.ts) 的 `MOTION_LESSONS` 與輕量索引 [`lib/motion/catalog.ts`](file:///home/antigravity/Wilson-1218/Solve-It/lib/motion/catalog.ts) 的 `MOTION_LESSON_IDS` 同步註冊該題（保持 1:1 順序一致；Swarm 模式下由 Coordinator 統一註冊）。
2. 執行全站自動化檢查：
   ```bash
   npm test && npm run lint && npx next typegen && npx tsc --noEmit
   ```
   - `tests/motion-engine.test.mjs` 會自動對 `MOTION_LESSONS` 內**每一題**檢查：Simple-Diagram 編譯、`catalog.ts` 1:1 同步、避用字庫零違規、禁「弦切角」、SVG 零中文、MP3 存在且 >10KB、點圖熱區有效、`stemSegments` 對應 `givenHighlights`。
3. 部署上線後，以 Playwright `1280×712` 實測 `/play?q=<lesson.id>`：
   - `scrollHeight === 712`（零垂直捲軸）
   - `aside.scrollHeight <= aside.clientHeight`（右側解說欄零捲軸溢位）
   - `.katex-error` 數量 `=== 0`
   - `<svg>` 內 `hasChineseInSvg === false`
   - 全部 MP3 回傳 `HTTP 200 (audio/mpeg)`
   - 測試「開播前試試看畫草稿 ➔ 點播放自動隱藏草稿層（零干擾動畫）」
   - 截圖目測關鍵時刻（雙角同時 `pulse-angle`、方案 B 比例／柔焦切換、Checkpoint 互動態、末段答案揭示）確認零重疊。

---

## 三、學生「試試看」草稿隔離設計紅線
- 開啟 `/play` 停留於 `t = 0` 未開播時，右側欄自動呈現零劇透的 **「開始前先試做」引導卡**，鼓勵學生先滑鼠掃過題幹條件、點 **`試試看`** 在左圖畫輔助線（預設自動吸附頂點直線，另有自由畫筆與橡皮擦）。
- **嚴格視覺隔離**：只要學生點擊「播放」、點擊字幕跳轉、切換分段或拖動時間軸，**`sketchMode` 立即自動關閉、`<g data-testid="motion-sketch-layer">` 完全從動畫 SVG 移除**（草稿筆畫仍安全保留在 state 供隨時切回重看），確保學生草稿**絕對不會影響講解動畫顯示或遮擋互動點角**。

---

## 四、粵語配音聽感檢修工具（`/play?qa=1` ＋ 讀音雷達 CLI）
- **線上快速審音模式（`/play?qa=1`）**：
  - 僅在網址帶 `?qa=1` 時啟用（一般學生造訪 `/play` 零變更）；切換課堂時自動保留 `?qa=1`。
  - 預設自動跳過開播熱身卡與 Checkpoint 停頓（可按 `✓ 跳過停頓` 切換），支援 `1.5x` 速聽、每句字幕下直接顯露實際送給 MiniMax 的 `TTS` 送讀稿（可按 `✓ 送讀稿` 切換）。
  - **快捷鍵**：`Space` 播放／暫停、`R` 重聽當前句、`[` / `]` 倒退／快進 2 秒、`M` 暫停並一鍵開啟「標記此句」視窗（含 6 種預設問題標籤、壞字／入字庫勾選與建議改讀稿）。
  - 跨題進度與標記自動存入 `localStorage`，在 `清單` 抽屜可勾選每題「已審」、點擊標記直接跳回該題該秒重聽，並一鍵複製標準 Markdown 批次修音清單（自動列出精準 `--clip=<clipId>` 局部重配目標）。
- **全站粵語讀音雷達與跨題反查（`scripts/audit-cantonese-tts.mjs`）**：
  - 全庫掃雷：`node scripts/audit-cantonese-tts.mjs`（掃描避用字、未拆開的 `WORDLIKE_GEO_TOKENS` 英文詞陷阱、符號殘留、超過 28 字無標點長句、以及高頻粵語口語字／多音字統計；安全幾何連寫如 `CD`/`AB`/`BCD` 預設放行）。
  - 發現壞字跨題反查：`node scripts/audit-cantonese-tts.mjs --word=某字,另一詞`，直接列出受影響的 `(lessonId, clipId, cueId)` 並印出對應的局部重配命令。

