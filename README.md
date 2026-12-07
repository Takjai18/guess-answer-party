# 🦉 猜猜知識家（Guess Answer Party Game / Atetango）— 從零部署手冊（Grok Build Runbook）

> ⚠️ **【部署前強制安全檢查】**
> 推送至 `main` 分支及部署到 Cloudflare Workers 前，**必須確認 `public/index.html` 內嘅 `#dev-download-bundle-btn` 按鈕以及整段 `<!-- DEV-ONLY START -->` ... `<!-- DEV-ONLY END -->` 區塊已經完全移除**！（使用遊戲內建嘅 `📦 下載部署包` 按鈕匯出嘅 ZIP 已自動剝離該區塊，但仍請 `grep -n "DEV-ONLY\|dev-download-bundle-btn" public/index.html` 確認為零結果。）

## 遊戲簡介與架構

- **改編自**：日系對話推理派對桌遊《みんなでアテタンゴ（Atetango／猜猜知識家）》
- **遊玩模式**：**Mode C 多裝置手機連線版**（單一 Cloudflare Worker + Static Assets + Durable Objects WebSockets / SQLite），同時內建離線單機／投影試玩模式（`file://` 或未連線時自動切換）。
- **視覺主題**：`cozy-tabletop`（日系桌遊咖啡廳：暖米白點點紙紋、木頭棋子立體按鈕、實體翻牌動畫）
- **線上部署網址**：`https://guess-answer-party.ymtwill.workers.dev/`（請勿額外建立 Cloudflare Pages 網站）
- **跨團契通用介面**：全介面不寫死任何特定團契名稱，適用所有教會團契、小組及破冰聚會（8–16+ 人分組或全場合作）。

## 專案目錄結構

```text
guess-answer-party/
├── public/
│   └── index.html        # 前端單頁應用（已移除 DEV-ONLY 區塊之生產版）
├── worker.js             # Cloudflare Worker 入口 + GuessAnswerRoom Durable Object
├── wrangler.toml         # Worker Static Assets + SQLite Durable Objects 設定
└── README.md             # 本部署手冊
```

---

## Phase 1：建立獨立 GitHub Repository

1. 在 GitHub 建立新 repo：`Takjai18/guess-answer-party`（Public 或 Private 皆可）。
2. 解壓 `guess-answer-party-deploy-package.zip`，執行安全檢查後推送至 `main`：

```bash
cd guess-answer-party
# 確認生產版已完全剝離 DEV-ONLY 區塊（應無任何輸出）
grep -n "DEV-ONLY\|dev-download-bundle-btn" public/index.html || echo "✅ DEV-ONLY 已安全移除"

git init
git branch -M main
git add public/index.html worker.js wrangler.toml README.md
git commit -m "feat: initial release of Guess Answer Party Game (Mode C)"
git remote add origin https://github.com/Takjai18/guess-answer-party.git
git push -u origin main
```

---

## Phase 2：單一 Cloudflare Worker（Static Assets + Durable Objects）部署

> ❗ **Mode C 硬性規定**：請直接部署為**單一 Cloudflare Worker**（由 `[assets]` 提供 `public/index.html` 靜態頁，同源處理 `/api/room/:code/ws` WebSocket 連線），**切勿**另外開設 Cloudflare Pages 專案。

### 方法 A：Wrangler CLI 一鍵部署

```bash
npm install -g wrangler
wrangler login
wrangler deploy
```

部署成功後會輸出：
`https://guess-answer-party.ymtwill.workers.dev/`

### 方法 B：Cloudflare Dashboard Git 連動部署

1. 登入 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Create Worker**（選擇連接 GitHub repo `Takjai18/guess-answer-party`）。
2. 保持預設設定（Wrangler 會自動讀取 `wrangler.toml` 內的 `main = "worker.js"`、`[assets]` 目錄 `./public` 及 `new_sqlite_classes = ["GuessAnswerRoom"]`）。
3. 點擊 **Deploy**，確認網址為 `https://guess-answer-party.ymtwill.workers.dev/`。

---

## Phase 3：掛載遊戲卡片至雙主站 `#icebreaking`

完成部署並驗證運作正常後，將遊戲卡片同步加入**兩個**主站倉庫的 `#icebreaking` 區塊：

1. **`Takjai18/kyc-joshua`** → `https://kyc-joshua.pages.dev/#icebreaking`
2. **`Takjai18/kyc-daniel`** → `https://kyc-daniel.pages.dev/#icebreaking`

卡片規範（保持與現有破冰遊戲列表一致）：

- **標題**：`🦉 猜猜知識家`
- **分類標籤（Category Tag）**：`推理聯想` / `手機連線`
- **簡介**：`輪流做秘密出題者，靠 6 張古怪問題牌俾線索！支援分組對戰、全場合作、日常／香港地道／聖經題庫及自由出題。`
- **按鈕樣式**：主色 `#E63E7A` 圓角按鈕，文字 `開遊戲`，連結指向 `https://guess-answer-party.ymtwill.workers.dev/`（`target="_blank" rel="noopener noreferrer"`）。

```html
<!-- 範例遊戲卡片結構（按主站現有卡片 class 對應套用） -->
<article class="game-card">
  <div class="game-tags">
    <span class="tag">推理聯想</span>
    <span class="tag">手機連線</span>
  </div>
  <h3>🦉 猜猜知識家</h3>
  <p>輪流做秘密出題者，靠 6 張古怪問題牌俾線索！支援分組對戰、全場合作、香港地道及聖經題庫。</p>
  <a
    href="https://guess-answer-party.ymtwill.workers.dev/"
    target="_blank"
    rel="noopener noreferrer"
    class="play-btn"
    style="background-color: #E63E7A; color: #FFFFFF;"
  >開遊戲</a>
</article>
```

---

## Phase 4：上線後實測驗證清單（Live Verification Checklist）

- [ ] 開啟 `https://guess-answer-party.ymtwill.workers.dev/`，確認導覽列**沒有**顯示 `📦 下載部署包` 按鈕，且頁面不含任何特定團契名稱。
- [ ] 點擊「建立新房間」，確認自動產生 4 位房間碼與 QR Code，且 `📱 QR Code` 彈窗可正常掃描加入。
- [ ] 用至少 2 部手機掃描 QR Code 加入不同組別，確認大螢幕與手機即時同步團友名單。
- [ ] 開始遊戲後，確認**只有出題者手機**見到秘密詞語選項與長按偷睇卡，其餘團友與大螢幕均不會洩露謎底（檢查 Network WebSocket payload 內 `secretWord: null`）。
- [ ] 兩部手機同時按下「⚡ 搶答／提交答案」，確認 Durable Object 原子鎖定只有第一位成功鎖定，且同一張問題牌每組限估 1 次。
- [ ] 測試 `⚙️ 設定/題庫` 切換「分組對戰／全場合作」、三套題庫開關、自由出題、以及 JSON 題庫匯入／匯出。
- [ ] 測試 `🛠️ 主持後台` 手動加減分、解除搶答鎖定、跳轉結算頒獎台，以及鍵盤快捷鍵（`Space` 計時、`→` 翻下一張問題牌、`Esc` 關彈窗）。
- [ ] 確認 `https://kyc-joshua.pages.dev/#icebreaking` 與 `https://kyc-daniel.pages.dev/#icebreaking` 兩邊的 `#E63E7A` `開遊戲` 連結皆可正確開啟。
