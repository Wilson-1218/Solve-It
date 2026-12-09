# 平面幾何 Batch A（`jr-19` 角和平行線 15 題 ＋ `jr-22` 相似三角形 8 題 ＝ 共 23 題）量產總規劃與進度表

本文件為「平面幾何 Batch A（`jr-19` 15 題 ＋ `jr-22` 8 題，共 **23 題**）」的 `/swarm` 四小波斷點續傳追蹤表（**Wave 13 ➔ 14 ➔ 15 ➔ 16**，每波 `6 + 6 + 6 + 5` 題），嚴格遵循 [CLAUDE.md](file:///home/antigravity/Wilson-1218/Solve-It/CLAUDE.md) Rules 1–17。

> 狀態圖例：`[TODO]` 待開發 ｜ `[WIP]` 撰寫中 ｜ `[QA_FIX]` 回歸修復中 ｜ `[DONE]` 已合併部署並過 QA ｜ `[NEEDS_HUMAN]` 超過 2 輪自動修圖上限待人工介入

---

## Wave 13｜P2 角和平行線・等腰等邊求角 ＋ 相似／畢氏求邊長（6 題）
- [x] `[DONE]` `dse-2017-p2-q18`（`jr-19` · P2 MC · Ans **A**: $44^{\circ}$）· 等腰＋平行線內錯角求頂角
- [x] `[DONE]` `dse-2020-p2-q20`（`jr-19`, `jr-21` · P2 MC · Ans **D**: $29^{\circ}$）· 等邊＋等腰求角
- [x] `[DONE]` `dse-2021-p2-q18`（`jr-19` · P2 MC · Ans **B**: $33^{\circ}$）· 等腰＋平行線求角
- [x] `[DONE]` `dse-2022-p2-q19`（`jr-19` · P2 MC · Ans **D**: $82^{\circ}$）· 等邊三角形全等轉角
- [x] `[DONE]` `dse-2019-p2-q18`（`jr-22`, `jr-19` · P2 MC · Ans **D**: $50\,\mathrm{cm}$）· 等腰＋平行線截比例＋畢氏求邊
- [x] `[DONE]` `dse-2016-p2-q16`（`jr-22` · P2 MC · Ans **D**: $60\,\mathrm{cm}$）· 逆畢氏直角＋相似／畢氏求邊

## Wave 14｜P2 折線／多角關係 `I / II / III` ＋ 相似與三角比邊長（6 題）
- [x] `[DONE]` `dse-2020-p2-q19`（`jr-19` · P2 MC `I / II / III` · Ans **B**: 只有 II）· 平行折線多角關係（頂點 `T,P,Q,R,S`）
- [x] `[DONE]` `dse-2023-p2-q18`（`jr-19` · P2 MC `I / II / III` · Ans **A**: 只有 I 及 II）· 多角關係判斷（頂點 `T,L1,L0,R1,R0,B1,B2`）
- [x] `[DONE]` `dse-2024-p2-q19`（`jr-19` · P2 MC · Ans **D**: $p+q+r-s=540^{\circ}$）· 折線多角關係（頂點 `P0..P5`）
- [x] `[DONE]` `dse-2026-p2-q22`（`jr-19` · P2 MC · Ans **C**: $p+r=q$）· 平行折線角關係（頂點 `TL,BL,TR,M,BR`）
- [x] `[DONE]` `dse-2025-p2-q18`（`jr-22` · P2 MC · Ans **C**: $156\,\mathrm{cm}$）· 逆畢氏直角＋兩邊成比例相似求邊
- [x] `[DONE]` `dse-2021-p2-q24`（`jr-22` · P2 MC · Ans **D**: $\tan\theta\sin\phi$）· 直角三角形相似／三角比求邊長比

## Wave 15｜P2 綜合圖形 `I / II / III` 與梯形比 ＋ Paper 1 雙小題證明（6 題）
- [x] `[DONE]` `dse-2024-p2-q21`（`jr-19`, `jr-23` · P2 MC `I / II / III` · Ans **B**: 只有 I 及 III）· 菱形＋平行線＋長方形三敘述判斷
- [x] `[DONE]` `dse-2021-p2-q19`（`jr-22` · P2 MC `I / II / III` · Ans **D**: I、II 及 III）· 矩形垂線相似與全等三敘述判斷
- [x] `[DONE]` `dse-2023-p2-q23`（`jr-19`, `cp-14` · P2 MC · Ans **D**: $\sin\alpha\cos\alpha$）· 梯形中點直角三角比
- [x] `[DONE]` `dse-2020-p1-q8`（`jr-19`, `jr-21` · P1 `(a)(b)` · `(a) 12°` / `(b) 168° − θ`）· 等腰＋平行線求角與代數角表示（含 `Edir` 頂點）
- [x] `[DONE]` `dse-2022-p1-q8`（`jr-19` · P1 `(a)(b)` · `(a) △ABC ≅ △AED (AAS)` / `(b) 63°`）· 雙平行線全等證明＋求角
- [x] `[DONE]` `dse-2023-p1-q8`（`jr-19`, `jr-22`, `jr-25` · P1 `(a)(b)` · `(a) △ACE ~ △BDE (AAA)` / `(b) 否`）· 平行線蝴蝶結相似證明＋直角三角形是非判斷

## Wave 16｜Paper 1 雙小題全等／相似證明與進階是非計算（5 題）
- [x] `[DONE]` `dse-2025-p1-q8`（`jr-19`, `jr-22` · P1 `(a)(b)` · `(a) △SUW ≅ △TVW (ASA)` / `(b) 132 cm`）· 平行線中點全等證明＋補點 `X` 相似計算
- [x] `[DONE]` `dse-2026-p1-q8`（`jr-19` · P1 `(a)(b)` · `(a) BC = 12 cm` / `(b) △ABC ≅ △CEF (SAS)`）· 相似求邊長＋全等證明
- [x] `[DONE]` `dse-2014-p1-q9`（`jr-22`, `jr-25` · P1 `(a)(b)` · `(a) △ABC ~ △BDC (AAA)` / `(b) 是`）· 共角相似證明＋逆畢氏直角判斷
- [x] `[DONE]` `dse-2018-p1-q13`（`jr-22`, `jr-23` · P1 `(a)(b)(i)–(iii)` · `(a) △ABE ~ △ECD` / `(b) 48 cm, 750 cm², 否`）· 梯形一線三直角相似＋垂線距離判斷
- [x] `[DONE]` `dse-2021-p1-q8`（`jr-22`, `jr-25` · P1 `(a)(b)(i)–(ii)` · `(a) △ACE ~ △DBE (AAA)` / `(b) 是, 270 cm²`）· 延線相交相似證明＋直角面積計算
