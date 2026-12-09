# 11 圓的基本性質（`cp-11`）剩餘 41 題量產總規劃與進度表

本文件為「11 圓的基本性質（扣除已完成黃金範本 `2026 P2 Q38`）」剩餘 **41 題**（已清理原先誤標入 `cp-11` 之 3 題非圓形題）的真實題庫盤點、題型分類、引擎相容性預檢與 **Batch 1（22 題）＋ Batch 2（19 題）** `/swarm` 斷點續傳追蹤表。

---

## 一、題庫盤點總覽（共 41 題）

經直接掃描 [all-questions.json](file:///home/antigravity/Wilson-1218/Solve-It/lib/bank/all-questions.json) 中所有包含 `cp-11` 標籤且非 `dse-2026-p2-q38` 的題目，真實題型分布如下：

| 題型代碼 | 題型定義 | 題數 | 題卷組成 | 現有引擎相容度 |
| :--- | :--- | :---: | :--- | :--- |
| **Type A** | 純圓形求角（切線、交錯弓形、同弓形圓周角、圓心角兩倍、半圓直角、平行線、圓內接四邊形、等腰半徑） | **20** | 17 題 P2 MC ＋ 3 題 P1 | **P2 全相容**（沿用 `Q38` 框架）；P1 缺無 MC 答案揭示卡 |
| **Type B** | 弧長／等弦／角比例混合求角（等弧、圓周總和 $360^{\circ}$、圓外／圓內角弧差與弧和） | **8** | 8 題 P2 MC | **全相容**（具完整底圖與 MC） |
| **Type C** | 圓心垂徑／切線長／弦切冪／畢氏定理／圓與扇形長度或面積 | **8** | 6 題 P2 ＋ 2 題 P1 | 部分需 **扇形/弓形填色 (`sectors`)**、P1 雙問與無圖補繪 (`customBaseOps`) |
| **Type D** | 多敘述／是非判斷題（傳統 `I / II / III` 為 **0 題**；P1 `(b)`「是否成立＋解釋」為 **2 題**） | **2** | 2 題 P1 `(a)(b)` | 需 P1 是非結論卡＋多小題步驟標籤 |
| **Type E** | 特殊結構／雙圓／坐標圓方程無圖（`cp-13` 跨單元） | **3** | 1 題雙圓 P2 ＋ 2 題 `cp-13` P1 | 雙圓角題 `2020 P2 Q39` 可直接繪製；`cp-13` 無圖題須 `customBaseOps` |
| **合計** | — | **41** | **32 題 P2 ＋ 9 題 P1** | **Batch 1（22 題）零改動可立即開工** |

---

## 二、引擎相容性預檢與整備狀態（Batch 2 已全數就緒）

> [!IMPORTANT]
> **Batch 1（22/22 題）已全數完成上線**；且 **Batch 2 所需 3 項共用引擎擴充與 3 題誤標清理已全數完成整備**，Batch 2 Workers 全程禁改共用引擎即可直接啟動 `/swarm`！

1. **`[DONE]` 扇形／弓形曲線陰影填色（`HighlightSector` / `sectors`）**：
   - **適用題目**：`dse-2023-p2-q16`、`dse-2012-p2-q21`、`dse-2019-p1-q13`、`dse-2017-p1-q10`。
   - **已實作位置**：[figure-render.mjs](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/figure-render.mjs) (`curvedRegionPath`)、[types.ts](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/types.ts) (`HighlightSector`)、[highlight-sanitize.ts](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/highlight-sanitize.ts) 與 [lab-figure-canvas.tsx](file:///home/antigravity/Wilson-1218/Solve-It/components/lab-figure-canvas.tsx)（同時支援 `kind: "sector" | "segment"`、大小弧／`via`／`clockwise` 及 Layer 0 淡紅斜紋目標錨點）。
2. **`[DONE]` Paper 1 無 MC 外殼＋多小題 `(a)(b)`／是非判斷結算卡**：
   - **適用題目**：全部 9 題 Paper 1（含 `Type D` 2 題是非判斷：`dse-2019-p1-q13`、`dse-2012-p1-q8`；傳統 `I / II / III` 為 0 題）。
   - **已實作位置**：[cinema-shell-utils.ts](file:///home/antigravity/Wilson-1218/Solve-It/lib/lab/cinema-shell-utils.ts) (`resolveFinalAnswerItems`) 與 [guided-question-view.tsx](file:///home/antigravity/Wilson-1218/Solve-It/components/guided-question-view.tsx)（無選項自動收合、每幀 `partTag?: "(a)" | "(b)"`、尾幀 `cinema-p1-answer-card` 結論卡）。
3. **`[DONE]` 無原始底圖題程式化底圖 (`customBaseOps`) ＋ 誤標清理**：
   - **已實作位置**：`LabPrototype.customBaseOps` 已接入 [guided-question-view.tsx](file:///home/antigravity/Wilson-1218/Solve-It/components/guided-question-view.tsx)、[lab-qa-wall-modal.tsx](file:///home/antigravity/Wilson-1218/Solve-It/components/lab-qa-wall-modal.tsx) 與測試腳本（供 `2015-p2-q21`、`2018-p1-q19`、`2016-p1-q20` 使用）；誤標 `cp-11` 之 `2016 P2 Q25/Q26` 已移回 `cp-10`，`Q35` 已移回 `cp-08`。

---

## 三、Batch 1 產線排程（22 題 · 全部 P2 純求角／弧比，零引擎改動可即刻啟動）

> 狀態圖例：`[TODO]` 待開發 ｜ `[WIP]` 撰寫中 ｜ `[QA_FIX]` 回歸修復中 ｜ `[DONE]` 已合併部署並過 QA ｜ `[NEEDS_HUMAN]` 超過 2 輪自動修圖上限待人工介入

### Wave B1-W1｜Type A · 切線、交錯弓形與半圓直角核心（6 題）
- [x] `[DONE]` `dse-2026-p2-q25`（Ans **B**: $27^{\circ}$）· 圓心 $O$、等腰半徑＋外角＋同弓形圓周角
- [x] `[DONE]` `dse-2025-p2-q38`（Ans **A**: $47^{\circ}$）· 直徑半圓直角＋切線 $TD$（交錯弓形的圓周角）
- [x] `[DONE]` `dse-2024-p2-q38`（Ans **B**: $69^{\circ}$）· 切線 $TA$（交錯弓形的圓周角）＋延線交點＋圓內接四邊形外角
- [x] `[DONE]` `dse-2023-p2-q38`（Ans **C**: $27^{\circ}$）· 三切線環繞＋交錯弓形的圓周角＋外角定理
- [x] `[DONE]` `dse-2022-p2-q38`（Ans **D**: $82^{\circ}$）· 雙切線 $PA, QB$（交錯弓形的圓周角）＋圓內接四邊形對角互補
- [x] `[DONE]` `dse-2021-p2-q39`（Ans **D**: $67^{\circ}$）· 直徑 $AC$＋切線 $EF$＋平行線 $AB \parallel EC$

### Wave B1-W2｜Type A · 圓心角、直徑與同弧結構（6 題）
- [x] `[DONE]` `dse-2024-p2-q22`（Ans **B**: $108^{\circ}$）· 雙直徑＋半圓直角＋同弓形圓周角
- [x] `[DONE]` `dse-2022-p2-q21`（Ans **B**: $46^{\circ}$）· 圓心 $O$ 周角 $360^{\circ}$＋雙等腰半徑三角形
- [x] `[DONE]` `dse-2017-p2-q40`（Ans **B**: $48^{\circ}$）· 圓心半徑垂直切線 $OA \perp DE$＋等腰半徑合併角
- [x] `[DONE]` `dse-2014-p2-q21`（Ans **A**: $109^{\circ}$）· 等弦距圓心等距 ➔ $O$ 為內心求 $\angle QOR$
- [x] `[DONE]` `dse-2014-p2-q20`（Ans **B**: $62^{\circ}$）· 直徑半圓直角＋同弓形圓周角
- [x] `[DONE]` `dse-2012-p2-q20`（Ans **C**: $100^{\circ}$）· 圓心半徑等腰轉角＋圓內接四邊形對角互補

### Wave B1-W3｜Type A · 設未知數 $x$ 與平行弦／雙切線綜合（5 題）
- [x] `[DONE]` `dse-2018-p2-q39`（Ans **B**: $66^{\circ}$）· 切線 $TA$＋等弦 $AB=CD$＋設目標角方程解 $x$
- [x] `[DONE]` `dse-2014-p2-q41`（Ans **C**: $43^{\circ}$）· 切線 $RS$＋內心 $I$ 平分角＋交錯弓形設 $x$ 求解
- [x] `[DONE]` `dse-2013-p2-q41`（Ans **D**: $34^{\circ}$）· 圓心角兩倍＋角平分線＋交錯弓形的圓周角
- [x] `[DONE]` `dse-2013-p2-q19`（Ans **C**: $69^{\circ}$）· 等弦 $AB=AD$＋平行線 $AD \parallel BC$＋設角比例求 $\angle BAE$
- [x] `[DONE]` `dse-2012-p2-q41`（Ans **C**: $36^{\circ}$）· 半圓中心 $O$ 作另一圓切點＋半徑垂直切線

### Wave B1-W4｜Type B · 弧長、等弦與圓周總弧比例求角（5 題）
- [x] `[DONE]` `dse-2025-p2-q22`（Ans **D**: $71^{\circ}$）· 平行線夾等弧＋角平分線分弧比例求圓周角
- [x] `[DONE]` `dse-2023-p2-q22`（Ans **B**: $73^{\circ}$）· 等弦等弧 $ST=TU$＋外延割線角弧差聯立方程
- [x] `[DONE]` `dse-2021-p2-q22`（Ans **A**: $41^{\circ}$）· 等弦 $AC=BD$ 扣減重疊弧求對應圓周角
- [x] `[DONE]` `dse-2019-p2-q39`（Ans **B**: $56^{\circ}$）· 切線弦夾角換弧＋圓周總弧 $360^{\circ}$ 減餘弧
- [x] `[DONE]` `dse-2019-p2-q21`（Ans **B**: $33^{\circ}$）· 半圓總弧 $180^{\circ}$＋等弦對等圓心角＋等腰半徑

---

## 四、Batch 2 產線排程（19 題 · 每小波 4–5 題：`5 + 5 + 5 + 4`）

> [!TIP]
> **開工就緒**：`sectors`、Paper 1 無 MC 結論卡（`partTag` + `finalAnswers`）與 `customBaseOps` 已全部完成開發與測試，Batch 2 四個小波皆可按順序直接啟動。

### Wave B2-W1｜Type B 收尾 ＋ 雙圓求角 ＋ 現有圖型 Type C P2（5 題）
- [x] `[DONE]` `dse-2018-p2-q22`（Type B · Ans **B**: $28^{\circ}$）· $BD=DE$ 等腰＋外角弧差推等弧聯立
- [x] `[DONE]` `dse-2017-p2-q21`（Type B · Ans **C**: $40^{\circ}$）· 直徑半圓弧 $180^{\circ}$＋等弦 $BC=CD$ 換弧
- [x] `[DONE]` `dse-2015-p2-q20`（Type B · Ans **C**: $61^{\circ}$）· 直徑半圓弧＋等弦換算圓周角
- [x] `[DONE]` `dse-2020-p2-q39`（Type E · Ans **A**: $55^{\circ}$）· **雙圓公切線 (`O1`, `O2`)**＋交錯弓形跨圓傳遞角度
- [x] `[DONE]` `dse-2022-p2-q22`（Type C · Ans **C**: $728\text{ cm}$）· 直角三角形＋圓內接四邊形反角相似／畢氏求邊長

### Wave B2-W2｜圓與扇形／弓形陰影面積及長度 Type C P2（5 題 · `sectors` & `customBaseOps` 已就緒）
- [x] `[DONE]` `dse-2020-p2-q22`（Type C · Ans **C**: $7\text{ cm}$）· 半圓直徑＋畢氏定理求直徑＋三角比 $5\sqrt{5}\sin 40^{\circ}$
- [x] `[DONE]` `dse-2015-p2-q40`（Type C · Ans **C**: $6\text{ cm}$）· 雙切線等長＋直徑垂直＋畢氏定理＋直角相似／圓冪求直徑
- [x] `[DONE]` `dse-2023-p2-q16`（Type C · Ans **D**: $540\text{ cm}^2$）· **雙圓交疊 (`O1`, `G`)**＋垂徑定理＋扇形減三角形陰影面積（`sectors`）
- [x] `[DONE]` `dse-2012-p2-q21`（Type C · Ans **D**: $12\pi + 9\sqrt{3}$）· 半圓減弓形（等邊三角形＋$60^{\circ}$ 扇形）陰影面積（`sectors`）
- [x] `[DONE]` `dse-2015-p2-q21`（Type C · Ans **B**: $72\text{ cm}^2$）· 無附圖補畫正交直徑圓計算直角三角形面積（`customBaseOps`）

### Wave B2-W3｜Paper 1 單題與雙小題證明／計算（5 題 · Type A/C P1）
- [x] `[DONE]` `dse-2023-p1-q7`（Type A · P1 single）· 直徑半圓直角＋外角＋同弓形求雙角（$\angle RQS=27^{\circ},\angle PQS=63^{\circ}$）
- [x] `[DONE]` `dse-2015-p1-q8`（Type A · P1 single）· 等腰弦＋圓內接四邊形＋同弓形求雙角（$39^{\circ}, 22^{\circ}$）
- [x] `[DONE]` `dse-2018-p1-q8`（Type A · P1 single）· 平行弦＋圓內接四邊形以 $\theta$ 表示 $x, y$
- [x] `[DONE]` `dse-2020-p1-q18`（Type C · P1 `(a)(b)`）· `(a)` 切線弦角相似證明 $\triangle UTV \sim \triangle WTU$ ＋ `(b)` 圓周與周界計算
- [x] `[DONE]` `dse-2017-p1-q10`（Type C · P1 `(a)(b)`）· `(a)` 全等 $\triangle OPS \cong \triangle ORS$ ＋ `(b)` 扇形 $OPQR$ 面積 $4\pi$（修正題庫舊誤植 $2\pi$，`sectors`）

### Wave B2-W4｜Paper 1 是非判斷 `Type D` ＋ 坐標圓無圖 `Type E` 收尾（4 題）
- [x] `[DONE]` `dse-2019-p1-q13`（Type D · P1 `(a)(b)`）· `(a)` 求 $\angle CBF=25^{\circ}$ ＋ `(b)` **判斷扇形周界是否少於 $60\text{ cm}$（No＋解釋，`sectors`）**
- [x] `[DONE]` `dse-2012-p1-q8`（Type D · P1 `(a)(b)`）· `(a)` 相似求 $AE=6$ ＋ `(b)` **判斷 $AC \perp BD$ 是否成立（Yes＋逆畢氏定理）**
- [x] `[DONE]` `dse-2018-p1-q19`（Type E · `cp-13` 無圖）· 圓心 $(8,2)$ 與切線 $kx-5y-21=0$（`customBaseOps` 補圖＋代數推演）
- [x] `[DONE]` `dse-2016-p1-q20`（Type E · `cp-13` 無圖）· 內心外心共線＋通過三點圓坐標（`customBaseOps` 補圖＋代數推演）
