# Endeavour 研習站（課後研習）

S.5 課後研習的專屬溫習站：**概念卡 → 逐步示範 → MC／短答練習**；題目照原檔（英文）、題解中英對照。

| 項目 | 值 |
|---|---|
| 線上 | `https://math-lov.github.io/endeavour/` |
| Repo | `https://github.com/math-lov/endeavour` |
| 本機 | `C:\Code Buddy\Endeavour` |
| 現有內容 | `en01`（Lesson 1）：12 題（MC 8：EN1-M1～M6 ＋ 課後針對練習 M7／M8；短答／長題 4）＋ 3 張概念卡<br>`en02`（Lesson 2）：14 題（長題 8：EN2-Q1～Q8；MC 6：EN2-M1～M6，其中 M5／M6 為課後針對練習）＋ 4 張概念卡（**根與係數 ＋ 複數** —— 判別式在 Lesson 1 已學，本課只作重溫，步驟仍見於每題題解）<br>`en03`（Lesson 3）：9 題（直線方程，全部卷一格式）＋ 4 張概念卡<br>`en04`（Lesson 4）：17 題（多項式：結構題 9：EN4-Q1～Q9；MC 8：EN4-M1～M8）＋ 6 張概念卡（含**長除法直式**、**有理函數加減**），工作紙見 `docs/worksheets/endeavour-lesson4.docx`<br>`en05`（Lesson 5）：17 題（Ch.10 變分：卷一 9 題 EN5-Q1～Q9；卷二 8 題 EN5-M1～M8，MC 頁 3／3／2）＋ 5 張概念卡（正變反變、聯變、部分變、百分比變化、四步流程），教材見 `C:\Code Buddy\DSEPass\inbox\Endeavour\Endeavour Lesson 5.docx` |
| 進度 | 只存學生瀏覽器（與其他三個站完全分開） |

## S.5 溫習工作紙（2026-12-01）

版本 **1.1.0**：分頁列下方常駐跳頁滑桿，拖動預覽、放開跳頁，亦支援方向鍵及 Home／End；不受「…」收起題目影響。40 題溫習題已擴充為 **210 個中英解說步驟**，分開列出方法選擇、計算、範圍合併及答案核對。五個頁面的頁尾均顯示版本號及內容版本戳，版本號以 [package.json](package.json) 為準，由生成器同步更新。

新增三個溫習課題，沿用「概念卡 → 自己嘗試 → 逐步揭示題解」的流程。題目保留英文，解說及概念卡中英對照。

| 課題 | 來源 | 題目 | 概念卡 | 網址 |
|---|---|---|---|---|
| `en06` · 不等式 | Chapter 1 | 14 題（Q12–14 家課延伸） | 4 張 | [溫習 1](topic.html?t=en06) |
| `en07` · 排列與組合 | Chapter 2 | 14 題（Q13–14 家課延伸） | 5 張 | [溫習 2](topic.html?t=en07) |
| `en08` · 概率 | Chapter 3 | 12 題（Q11–12 家課延伸） | 5 張 | [溫習 3](topic.html?t=en08) |

來源為 `Source/S5_Maths_Revision_Worksheet.docx` 與 `Source/S5_Maths_Revision_Answer_Key.docx`，原檔不入庫。Word 原生分數已按公式結構轉為 LaTeX；抽取草稿在 `data/learn/raw/s5-revision.json`（不入庫）。原檔沒有配分，因此這 40 題不附自行編造的分數或 1M／1A。

**原答案更正：Chapter 3 Q12**。六粒全同色包括全紅 `C(12,6)` 和全綠 `C(8,6)`；黃色只有五粒，不足六粒。故 (a) 為 `(924+28)/177100 = 34/6325`，(b) 為 `1−34/6325 = 6291/6325`。原答案漏計全綠，網站題解及概念卡已說明更正。Chapter 2 Q6 按原答案將水果視為不同個體；Q8(b) 按原答案解作三位指定朋友互不相鄰，題解有明確說明。

全站合計：8 個課題、30 題 MC、79 題示範、36 張概念卡。

### 與 5A 姊妹站的溫習功能對齊（1.2.0）

**1.2.1 不等式寫法統一**：全站的不等式題解、答案及數線圖解一律使用 `x > 6`、`x ≤ −2`、`−3 < x ≤ 2` 等寫法，兩個條件以 `and`／`or` 連接；無解及所有實數用文字說明。二次不等式探索器的範圍測試表及答案選項同樣遵守，不以區間記號或集合符號表示解集。這項規則亦適用於日後新增的不等式內容。

三個溫習課題（`en06`–`en08`，共 40 題）共用新的答案操作：獨立顯示／收起答案、逐步揭示／上一步、全部顯示，以及每個數值小題的答案核對。接受等值分數、有限小數；概率亦接受 3 位有效數字，整數數目必須準確。數值作答及已看的步驟跟隨原有本站進度儲存；答案摘要的開關只保留於本次瀏覽，重新開頁時收起。

不等式 14 題沿用 5A 的 `assets/inequalities.js` 圖解元件：逐步數線、空心／實心端點、負數乘除轉向、「及」的交集及「或」的聯集、無解及全體實數、小題跳轉、上一步／重播／自動播放。兩站的圖解計算及繪圖邏輯相同；Endeavour 只加上初始步驟、步驟儲存回呼及停止播放的介面，讓語言切換保留目前進度並清理舊播放器。

`data/learn/revision.json` 是手改的答案摘要及圖解資料；`solutions.json` 仍是解說與算式的唯一來源。生成器會把每步題解併入圖解，並檢查答案摘要與最後一步重點一致、答案涵蓋所有小題、圖解步數與題解相符。新增的前端互動在 `assets/revision.js`，原有 Lesson 1–5 的流程保留。

驗證沿用 `learn_check.py`、`learn_katex_check.js`、`learn_smoke_test.js` 及 `learn_lang_check.py --site`。冒煙測試涵蓋 40 題的答案開關、雙語題解、數值核對、14 題數線端點／返回／重播，並以原不等式逐題核對解集。

## 命名與用語（2026-09-28 老師指示）

* 站名：**Endeavour 研習站**（中）／ **After-School Tutorial Session**（英）
* **不使用「補底」及同類標籤字眼**（落後／後進生／基礎較弱…）—— 改為描述做法
* 課程課題名：`S.5 課後研習`

## 檔案結構

| 檔案 | 用途 |
|---|---|
| `index.html` | 首頁（課題卡、統計、其他網站跳轉列） |
| `topic.html?t=en01&p=N` | 課題頁：概念卡（**一頁全部顯示**，頁尾「看完了，開始練習 →」；2026-09-29 前是逐張按「下一張」）→ 示範頁 → MC 練習頁 |
| `assets/app.js` | 前端；`renderPageSlider()` 產生常駐跳頁滑桿，支援完整課題頁序、預覽、拖動及鍵盤操作 |
| `wrong.html` | 弱點升級庫（答錯的 MC ＋ 學生自己加入的長／短答） |
| `start.html` | 開始之前（使用指南） |
| `data/learn/*.json` | ✅ **手改**：`bank`／`concepts`／`solutions`／`lessons`／`prompt-templates` |
| `data/*.js` | ❌ 生成檔（勿手改） |
| `tools/make_learn_data.py` | 生成 `data/*.js` ＋ 寫版本戳（內容 hash，內容一變 `?v=` 就變） |
| `tools/learn_check.py` | 結構／雙語／數式規則（I1–I11）**必須 0 錯 0 警** |
| `tools/learn_katex_check.js` | 用真 KaTeX 逐條解析所有數學式 |
| `tools/learn_smoke_test.js` | 學生全流程測試（jsdom ＋ 真 KaTeX） |
| `tools/learn_lang_check.py` | 繁體中文（台灣／大陸字形）檢查 |
| `tools/make_lesson4_worksheet.py` | 產生 Lesson 4 工作紙（python-docx；Word 原生公式 OMML） |
| `docs/worksheets/endeavour-lesson4.docx` | Lesson 4 工作紙（9 條結構題 ＋ 8 題 MC，版式同 Lesson 1–3） |
| `docs/LEARN-ADD-TOPICS-HANDOFF.md` | 加課題、硬規則、內容契約（與 DSE Pass 共用） |

## 流程

```powershell
cd "C:\Code Buddy\Endeavour"

python -X utf8 tools/make_learn_data.py     # 生成（同步五個 HTML 的版本頁尾；style.css／i18n.js 亦會加 ?v=）
python -X utf8 tools/learn_check.py         # 0 錯 0 警
$env:NODE_PATH = "C:\Code Buddy\DSEPass\node_modules"
node tools\learn_katex_check.js             # all LaTeX renders cleanly
node tools\learn_smoke_test.js              # all Endeavour smoke tests passed

git add -A; git commit -m "…"; git push     # 約 1 分鐘上線
```

## 內容規則（四站共用，2026-09-28 老師指示）

1. **題目**：照原檔（通常全英）；**解說**中英齊全。
2. **數式一律英文** —— `math`／`highlight` 與散文 `$…$` 內不可有中文（「或」寫 `\text{or}`）。
3. **數式分行** —— 一行過長要在 `=`／`\Rightarrow` 前斷行（運算符留續行開頭）。
4. **不標籤學生**（見上）。
5. 概念卡 `body` 用 `{{math:N}}` 插入公式；`math` 逐條分行已支援多行渲染。

> 自動防線：`learn_check` 的 **I9**（`**` 會原樣顯示 → 錯誤）、**I10**（數式內中文 → 錯誤）、
> **I11**（單行過長 → 警告）；`learn_smoke_test.js` 亦會掃 `**` 與數式內中文。

## 與其他站的關係

首頁有「其他網站」跳轉列：自學追上站 DSE Pass ／ 5A 數學溫習站 ／ 本站。
