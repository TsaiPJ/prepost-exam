# 課程前後測平台

GitHub Pages（靜態網站）＋ Firebase（登入與資料庫）。一個網站可建立多份考卷，每份各有前測、後測、結果連結。

| 檔案 | 用途 | 要不要改 |
|---|---|---|
| `index.html` | 學生作答頁 | 不用 |
| `manage.html` | 教師後台：新增／編輯考卷、JSON 匯入、取得連結 | 不用 |
| `admin.html` | 結果儀表板：前後測比較、配對 t 檢定、CSV 匯出 | 不用 |
| `style.css` | 版面樣式 | 不用 |
| `firebase-config.js` | Firebase 設定與教師 Email | **要填** |
| `firestore.rules` | 資料庫安全規則（貼到 Firebase Console） | **要改 Email** |
| `questions.js` | 範例題目，僅供參考，網站不讀取 | 不用 |

## 一次性設定

1. Firebase Console 建立專案。
2. Authentication → 啟用「匿名」與「電子郵件/密碼」，在「使用者」新增教師帳號。
3. Firestore Database →「規則」分頁：把 `firestore.rules` 裡的片段**加進**原本規則（不要整份取代），改 Email，按發布。本平台使用 `prepost_exams`、`prepost_responses` 兩個集合，不會動到同專案的其他資料。
4. 專案設定 → 新增網頁應用程式 → 把 `firebaseConfig` 貼進 `firebase-config.js`，`TEACHER_EMAILS` 填教師 Email。
5. 把所有檔案上傳到 GitHub repo → Settings → Pages → `main` / root。

## 每次出新考卷

打開 `manage.html` → 登入 → 新增考卷 → 貼上 JSON 匯入 → 儲存 → 複製前測／後測連結給學生。

## 注意

- 前後測要輸入同一組配對碼（英數字 4–20 碼）才能配對。
- 每個配對碼在每個階段只能交卷一次。
- 題目與正解存在考卷資料中，懂技術的學生可從瀏覽器看到。本平台適合不計分的前後測，不適合正式考試。
