# 一起訂｜校園揪團點餐

校園團購點餐網站原型。前端使用 HTML、CSS、JavaScript，由 Vercel 靜態託管；店家與週間菜單仍是示範資料。未設定 Supabase 時，網站以本機展示資料運作；設定後可使用 Supabase Auth 登入，並將個人訂單及下週餐點意願保存到雲端。

## 目前原型

- 依星期瀏覽合作店家與當日菜單，並可搜尋店家、餐點或星期。
- 加入購物車後調整數量、刪除餐點、修改可供應日期，並一次結帳。
- 結帳後可填寫下週餐點意願或跳過；已設定 Supabase 的登入使用者會將意願與訂單歷史保存到雲端。
- 個人餐單顯示示範訂單與依訂單偏好排序的一週餐點清單，點推薦可直接跳到對應店家與供應日菜單。
- 個人餐單中的推薦仍是示範排序，尚未連接 AI 服務。此版本尚無商家通知、商家面板、正式菜單資料管理或付款。
- 加入 `vercel.json` 基本安全標頭、分享預覽中繼資料與自訂 favicon，方便公開展示。

## 新需求與建議實作架構

### 建議技術組合

展示版建議先部署至 **Vercel**；正式版前端可沿用 Vercel，再接 **Supabase Auth、Postgres、Edge Functions 與 Cron**。Auth 處理學生與商家登入；Postgres 保存菜單、訂單、問卷、推薦與批次狀態；Edge Functions 負責驗價結帳、問卷提交、AI 推薦及商家通知；Cron 依訂餐批次截止時間啟動結單工作。Edge Functions 可整合資料庫與第三方服務，Cron 可定時呼叫 Edge Function。[Vercel Git 部署](https://vercel.com/docs/git) · [Supabase Edge Functions](https://supabase.com/docs/guides/functions) · [排程 Edge Functions](https://supabase.com/docs/guides/functions/schedule-functions)

```mermaid
flowchart LR
  Student[學生瀏覽器 / Vercel] --> Auth[Supabase Auth]
  Student --> API[Edge Functions API]
  API --> DB[(Postgres)]
  DB --> RLS[Row Level Security]
  Cron[Supabase Cron] --> Close[結單與彙整工作]
  Close --> DB
  Close --> Notify[商家通知服務]
  Notify --> Merchant[商家 Email / 商家面板]
  API --> Rec[個人推薦計算]
  Rec --> DB
  Student --> Panel[個人面板 / 本週推薦]
  Panel --> API
```

**重要界線：**GitHub Pages 只負責提供前端檔案，不能安全保存管理金鑰，也不應直接連接 AI 服務的秘密金鑰。所有需要特權的資料讀寫、AI 呼叫與通知都放在後端 Edge Function；瀏覽器最多保存公開的專案網址與 publishable key。資料表啟用 RLS，並限制學生只讀寫自己的資料、商家只讀取自己的彙整資料。[Supabase RLS 文件](https://supabase.com/docs/guides/database/postgres/row-level-security)

### 資料流程 A：結帳後詢問下週餐點

1. 使用者登入並送出購物車。前端把菜單項目 ID 與數量送至 `submit-order` Edge Function；後端從資料庫重查當期菜單、供應日與價格，再建立訂單及明細，避免信任瀏覽器傳來的價格。
2. 訂單建立成功後，前端打開「下週最想吃什麼？」問卷。問卷可選下週菜單中的餐點，也可輸入店家/餐點建議；選擇既有餐點時，商家由菜單資料自動對應。右上角「跳過」不會建立偏好票，使用者之後仍可從個人面板補填或修改，直到該週意見截止。
3. 問卷保存為 `weekly_feedback`，用 `user_id + target_week_id` 限制每位使用者每週一筆有效意見。可保存 `submitted` 或 `skipped` 狀態；只有已提交的意見會進入商家彙整。
4. 每個訂餐批次設定自己的 `cutoff_at` 與 `Asia/Taipei` 時區。最後一個相關訂單批次結束後，排程工作鎖定批次並產生各店家的彙整：本週餐點數量、下週需求票數及文字建議。只發送去識別化的彙總，不提供學生姓名、學號、Email 或個人訂單歷史。
5. 每個商家彙整以 `round_id + store_id` 作為唯一工作鍵，記錄 `queued / sent / failed`、重試次數及 `sent_at`，避免排程重跑時重複寄送。初期可寄送 Email 摘要並保留商家面板；Email 服務金鑰只存後端 secrets。

### 資料流程 B：個人面板的一週餐點推薦

1. 登入後，後端從該使用者過去訂單建立偏好訊號，例如餐點類別、店家、餐點標籤、星期偏好與近期下單次數。只讀取該使用者自己的紀錄。
2. 推薦候選項目必須來自目標週仍在供應的菜單；模型不得自行生成不存在的菜名或價格。初期採可解釋的混合排序：個人近期偏好、過往下單頻率、該日可供應性、全校熱門度，以及避免連續重複的多樣性分數。
3. 每週產生按星期排列的推薦清單，例如每天 2–3 個餐點，保存於 `weekly_recommendations`，欄位包含使用者、目標週、菜單項目、排序分數、簡短推薦理由與產生時間。個人面板只顯示登入者本人的推薦。
4. 歷史不足的新使用者先顯示該日熱門菜單與新品；有足夠資料後再加入模型重排。若接外部 LLM，只在後端呼叫，送出最少化的偏好特徵和候選菜單，不送姓名、Email、學號或原始訂單明細；推薦結果仍要由資料庫中的有效菜單項目驗證。

### 建議資料表

| 資料表 | 主要用途與欄位 |
| --- | --- |
| `profiles` | `user_id`、角色（學生/商家/管理者）、建立時間；登入身份由 Auth 管理。 |
| `stores` | 店家資料、啟用狀態、通知設定；商家帳號需關聯可管理的 `store_id`。 |
| `menu_items` | 餐點名稱、描述、分類、價格、供應狀態及所屬店家。 |
| `menu_availability` | 餐點於指定訂餐批次/星期是否供應；取代目前寫死在 `index.js` 的週間菜單。 |
| `ordering_rounds` | 訂餐批次、目標週、`cutoff_at`、時區與狀態（開放/結單/已彙整）。 |
| `orders` / `order_items` | 訂單擁有者、批次、狀態、總額；明細保存 `menu_item_id`、數量及下單時價格快照。 |
| `weekly_feedback` | 使用者對目標週的餐點意見、對應店家、可選文字、提交/跳過狀態及時間。 |
| `merchant_round_summaries` | 每批次每店家的彙整內容、通知狀態、重試次數及寄送時間。 |
| `weekly_recommendations` | 使用者、目標週、餐點、星期、排序分數、理由及產生時間。 |

### 權限與隱私原則

- 菜單只開放讀取啟用中的公開資料；訂單、問卷及推薦套用 RLS，使用者僅能存取自己的資料。
- 商家只能查看自身店家的彙整，不能讀取其他商家資料或學生個人紀錄；管理者權限另行控管。
- 問卷發給商家的是去識別化總數與整理後建議；自由文字先限制長度並提供管理者檢視/隱藏功能。
- Edge Function 的 service-role/secret key、AI 金鑰及 Email 金鑰只能放在伺服器 secrets，不可提交到 GitHub 或嵌入前端。
- 推薦理由應簡短、可解釋，並提供關閉個人化推薦及刪除個人歷史的方式。

## 分階段實作

1. **後端基礎：**建立 Supabase 專案、Auth、店家/菜單/訂餐批次/訂單資料表；搬移目前 `index.js` 中的示範店家與週間菜單，結帳改由 Edge Function 驗價並寫入資料庫。
2. **問卷與商家彙整：**加入結帳後問卷、跳過/補填、每週批次結單、商家彙整面板；確認彙總正確後，再接 Email 通知與失敗重試。
3. **個人面板：**先呈現歷史訂單與規則式一週推薦，收集足夠且取得同意的使用紀錄後，再評估加入模型重排或 LLM 推薦理由。
4. **上線前：**設定 RLS 與商家角色，測試跨使用者/跨店家隔離、重複排程、結單邊界、通知重試及無歷史紀錄的推薦 fallback。

## Vercel 發佈展示版

1. 在 Vercel 選 **Add New → Project**，匯入 `YaodeChiang4181/A_display_for-ordering-food` repository。
2. Framework Preset 選 **Other**；Root Directory 使用 repository 根目錄；Build Command 設為 `npm run build`，Output Directory 設為 `dist`。
3. 部署完成後，Vercel 會提供 `*.vercel.app` 網址；連接 GitHub 後，每次推送都會自動部署，分支與 PR 也可產生預覽網址。

Vercel 設定已放在根目錄 `vercel.json`；部署設定與靜態網站建置方式可參考[Vercel 文件](https://vercel.com/docs/builds)及[Git 部署文件](https://vercel.com/docs/git)。

## GitHub Pages 替代發佈方式

若只需一個長期展示網址，也可在 repository 的 **Settings → Pages** 選 **Deploy from a branch**，來源選 `main` 分支與 `/ (root)` 資料夾。此專案不需要打包步驟。

## 接上正式雲端使用者資料前

- 依本文件上方架構建立 Supabase 專案，先完成 schema、登入流程與 RLS 規則，再把本機 `localStorage` 資料層換成登入使用者可存取的資料庫介面。
- Vercel 部署網站可設定 Supabase URL 與 publishable key；Supabase secret/service-role key、AI 金鑰與 Email 金鑰只能存後端 Edge Function secrets，絕不可加入前端程式或 Git。
- 向 Supabase Auth 設定正式網址及允許的 redirect URL；對每位使用者只回傳自己的訂單與推薦。
- 只有接上 Supabase 和後端推薦函式後，系統才會具備跨裝置歷史、真實個人 AI 分析及結單後商家通知。AI API 用量另計，正式展示前應設定預算提醒。

## Supabase MVP 設定（此版本）

1. 在 Supabase 專案的 **SQL Editor → New query** 開啟 `supabase/schema.sql`，貼上並執行一次。它建立 `orders`、`weekly_feedback`，並啟用只允許帳號讀寫本人資料的 RLS 規則。
2. 到 Vercel 專案 **Settings → Environment Variables**，新增：
   - `SUPABASE_URL`：Supabase 專案 URL（`https://<project-ref>.supabase.co`）
   - `SUPABASE_PUBLISHABLE_KEY`：Supabase publishable key（可供瀏覽器使用）
3. 將兩個變數套用到 Production、Preview、Development 後重新部署。建置時只把這兩個公開連線值輸出到 `dist/runtime-config.js`；不要設定或放入 `service_role` / secret key。
4. 在 Supabase **Authentication → URL Configuration** 將 Vercel 網站網址設為 Site URL，並加入網站網址及其驗證回跳網址至 Redirect URLs。若啟用 Email confirmation，註冊後要先點信箱驗證連結。
5. 打開網站註冊帳號，登入後下單、填問卷，再開個人餐單確認雲端記錄。若回報資料表不存在，先確認第 1 步 SQL 已成功執行。

**目前雲端版的界線：**已接上帳號、本人訂單與本人問卷保存；菜單仍取自前端示範資料，訂單金額也由目前前端菜單計算，尚未由資料庫/後端重新驗價。資料目前不會自動通知商家；結單排程、商家彙總/通知，以及真正的個人化 AI 推薦需要後續 Edge Functions、Cron、正式菜單資料與後端 secrets，不能把這個 MVP 當成正式收款或商家接單系統。
