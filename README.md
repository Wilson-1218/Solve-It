# Solve It

逐步教學數學。給香港中四至中六，以及初中銜接用的雙語網站。必修部分和初中單元都有基本教學；等差數列與等比數列另有校內練習。

Solve It is a bilingual study site for Hong Kong secondary mathematics. Compulsory Part and junior units each have a basic lesson. Arithmetic and geometric sequences also have original school practice.

預設語言是繁體中文（香港）。頁首可以一按切換英文，選擇會記在這部瀏覽器的 `localStorage`（`solve-it.locale`）。課題代號、字母和公式不隨語言改變。

The default language is Traditional Chinese (Hong Kong). The header switches to English in one click and stores the choice in `localStorage` (`solve-it.locale`). Topic ids, letters, and formulae do not change with the language.

## 本地預覽

需要 Node.js 22 或更新。

```bash
npm install
npm run dev
```

開發伺服器預設是 [http://localhost:3000](http://localhost:3000)。這個倉庫的預覽亦可指定其他埠：

```bash
npm run dev -- --port 43123 --hostname 127.0.0.1
```

正式建置：

```bash
npm run build
npm start
```

## 目錄、標記、次序

| 檔案 | 內容 |
| --- | --- |
| `lib/catalogue/types.ts` | 科目、課題、次序、題目、定位／計算步驟的型別 |
| `lib/catalogue/topics.ts` | 必修部分 20 個學習單位，代號 `cp-01` 至 `cp-20` |
| `lib/catalogue/sequences.ts` | `official`、`publisher.oxford`、`publisher.pearson`、`dse-paper-1`、`dse-paper-2` |
| `lib/catalogue/junior-topics.ts` | 初中單元 `j-01` 至 `j-32` |
| `lib/catalogue/subjects.ts` | 必修部分，以及單元一、單元二、初中數學、物理的預留位置 |
| `lib/catalogue/lessons.ts` | 各課題的基本教學摘要 |
| `lib/catalogue/questions.ts` | 題目。cp-14 有例題；cp-07、cp-08、cp-18 有校內練習；cp-07 另有 80 題數列練習 |
| `lib/catalogue/index.ts` | 查詢函式，並在載入時檢查目錄是否完整 |
| `lib/i18n/messages.ts` | 介面文字 |

課題本身沒有年級。中四、中五、中六只會寫在次序的每一列上。

數列練習在 `/topics/cp-07`，網址保留工作紙的部分和印刷題號，例如 `/topics/cp-07/asgs-p1-q1`、`/topics/cp-07/asgs-p10-q12`。卷別留空。解題手法包括遞推關係、分期付款、無窮等比求和。

題庫在 `/papers`，涵蓋 2012–2026 共 961 題（卷一 286 題、卷二 675 題）。可按年份、卷一／卷二、A(1)／A(2)／B／MC A／MC B 和課題標籤篩選。題幹、選項、答案和評卷參考都經 KaTeX。圖用 Simple Diagram 13.5.86（`43ef239`）的 `insertTemplate` 畫出，圖掛在所屬題幹或分題上。未精修的題只顯示官方評卷參考。精修後的 `solveItSolution` 才有定位、逐步、紅色 `#dc2626` 添線、常捉陷阱和干擾項。

`/solve` 可以貼上解題 JSON 立刻預覽。規格在 `/aisolve.html`。畫得出來的題會經 `POST /api/staging` 放進待批；`/solve?admin=1` 可以預覽並下載批准入庫的補丁。

不要跑 `npm run bank:sync`，也不要跑 `tools/author-wave3.mjs`。這兩個工具都不會再把舊的 40 題孿生練習或舊圖覆寫放回來。

`dse-paper-1` 和 `dse-paper-2` 是試卷一、試卷二的類型次序，不是任何一份試卷。舊的單一 `dse-paper` 次序已移除。牛津和培生次序可以重複同一課題，年級寫在次序的每一列。

題目可標：主課題、其他課題、基礎或非基礎、難度（基礎／標準／試題）、常見卷別（卷一甲部（1）、甲部（2）、乙部、卷二）、方法標籤、雙語題幹、平面圖，以及先定位、後計算的步驟。提示和正文分開，提示不給最後答案。

## 內容界線

課題名稱採用教育局《數學課程及評估指引》（中四至中六，2017 年 12 月更新）和 2021 年必修部分課程闡釋的正式用語。文件索引：<https://www.edb.gov.hk/tc/curriculum-development/kla/ma/curr/index2.html>

課題名稱採用課程指引的正式用語。基本教學是為 Solve It 寫的。歷屆試題瀏覽器收錄 2012–2026 的題幹、選項、認證圖、答案和評卷參考。解題不使用導數、三維叉積、法向量、Ceva、Menelaus 或行列式。

## 部署

本機不登入 Cloudflare，也不從這部機器執行 `wrangler deploy`。協調者可用 OpenNext 乾跑產出的 `jietifang` 套件上傳。不要改動 Workers `lijiao` 或 `simple-exam`。
