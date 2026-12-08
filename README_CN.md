# B2B 展会与货代线索伴侣仓（SEO 引流配置与上架手册）

本仓库是 **FairData Studio** 的匿名免费开源伴侣仓（英文首页见 [README.md](./README.md)），用于在零推销、不发自媒体、不露脸的前提下，通过 GitHub 高权重域名向 Google、n8n 与 Claude MCP 生态输送自然搜索流量，并直接链接到你在 Apify Store 上架的 **5 个在营 Actor**（已按方案 B 彻底排除拟下架的 RX Japan）。

---

## 一、今晚 3 分钟搞定：Apify Console 站内 SEO 文案清单

登录 Apify Console，依次打开 5 个 Actor 的 **`Publishing -> Display information`**，直接复制粘贴以下优化后的 `SEO Title`（≤ 60 字符）和 `SEO Description`（140–155 字符）：

### 1. HKTDC Exhibitor Scraper (`fairdata_studio/hktdc-exhibitor-scraper`)
- **SEO Title**: `HKTDC Exhibitor Scraper | Hong Kong Trade Fair Leads API`
- **SEO Description**: `Extract exhibitors, decision-maker names & titles, websites, OEM/ODM tags & HKTDC Store links from 14+ Hong Kong trade fairs. $0 start fee, 0 results free.`
- **推荐 Categories**: `Lead generation`, `Business`, `Automation`

### 2. Global Freight Forwarder Scraper (`fairdata_studio/freight-forwarder-directory-scraper`)
- **SEO Title**: `FIATA & WCAworld Freight Forwarder Directory Scraper API`
- **SEO Description**: `Scrape global freight forwarders & 3PLs across 197 countries from FIATA & WCAworld: emails, phones, websites, IATA/AEO certs & director titles. $0 start fee.`
- **推荐 Categories**: `Lead generation`, `Business`, `Transportation`（或 `Automation`）

### 3. Fiera Milano Exhibitor Scraper (`fairdata_studio/fiera-milano-exhibitor-scraper`)
- **SEO Title**: `Fiera Milano Exhibitor Scraper | HostMilano & TUTTOFOOD`
- **SEO Description**: `Fast no-browser scraper for Fiera Milano trade shows (HostMilano, TUTTOFOOD, MADE expo, BI-MU). Extract emails, phones, websites & booths. $0 start fee.`
- **推荐 Categories**: `Lead generation`, `Business`, `E-commerce`（或 `Automation`）

### 4. Website Contact & Email Enricher (`fairdata_studio/website-contact-enricher`)
- **SEO Title**: `Website Email & Contact Enricher | LinkedIn & Phone Finder`
- **SEO Description**: `Extract public emails, phones, LinkedIn & WhatsApp from company websites or Apify datasets via /contact & /impressum crawling. $0 start, 0 contacts = $0 charged.`
- **推荐 Categories**: `Lead generation`, `Automation`, `SEO tools`（或 `Developer tools`）

### 5. EU TED Procurement Monitor & Tender Diff Tracker (`fairdata_studio/eu-ted-procurement-monitor`)
- **SEO Title**: `EU TED Procurement Monitor & Tender Diff Tracker`
- **SEO Description**: `Monitor EU TED public procurement tenders via official API v3 with incremental CPV watch & lifecycle diff alerts (deadlines, corrigenda, awards). $0 start.`
- **推荐 Categories**: `Business`, `Lead generation`, `Government`（或 `Automation`）

---

## 二、匿名发布到 GitHub（零个人信息泄露操作步骤）

### 1. 准备匿名 GitHub 身份
- 用你绑定 Apify 的同一工作邮箱（或 GitHub 提供的 `@users.noreply.github.com` 匿名邮箱）新建/使用仅显示 **`FairData Studio`**（无真实姓名、无个人头像）的 GitHub 账号或 Organization，仓库名建议设为：
  **`b2b-lead-enrichment-workflows`**

### 2. 本地匿名 Git 初始化与推送（PowerShell）

> ⚠️ 务必在仓库本地设置 `user.name` 与 `user.email`，不要让全局 Git 个人邮箱写进 commit 记录！

```powershell
cd D:\vibeCoding\b2b-lead-enrichment-workflows

git init -b main
git config user.name "FairData Studio"
git config user.email "fairdata-studio@users.noreply.github.com"

git add .
git status
git commit -m "feat: add Apify B2B trade fair & freight forwarder enrichment workflows (n8n, MCP, Node, Python)"
```

在 GitHub 网页新建公开仓库 `b2b-lead-enrichment-workflows` 后，按提示绑定远程并推送（把 `<USERNAME>` 替换为你的匿名 GitHub 用户名或组织名）：

```powershell
git remote add origin https://github.com/<USERNAME>/b2b-lead-enrichment-workflows.git
git push -u origin main
```

### 3. GitHub 仓库主页 SEO 设置（推送后 1 分钟填好）
- **Description**：`Open-source n8n workflows, Claude MCP config & Python/Node pipelines for B2B lead enrichment (HKTDC, Fiera Milano, FIATA, WCAworld) and EU TED tender diff monitoring via Apify.`
- **Topics（直接粘贴以下高搜索词标签）**：
  `apify` · `mcp` · `n8n` · `b2b-leads` · `lead-generation` · `email-enrichment` · `hktdc` · `freight-forwarder` · `wcaworld` · `fiata` · `fiera-milano` · `eu-ted` · `ted-europa` · `public-procurement` · `tender-monitor` · `web-scraping`
- 可选：**About -> Website** 填上你的 Apify Store 主页：`https://apify.com/fairdata_studio`

---

## 三、本地脚本测试方法（可选）

如果你想亲自跑一遍 Node / Python 示例链路，可在 PowerShell 运行（需先设置 `APIFY_TOKEN`）：

```powershell
cd D:\vibeCoding\b2b-lead-enrichment-workflows
$env:APIFY_TOKEN="你的_Apify_API_Token"
node examples/node/pipeline.mjs fairdata_studio~hktdc-exhibitor-scraper
```
