# SilverFoxBlocker

**语言 / Language:** 简体中文（本页）· [English ↓](#english)

Mozilla Firefox（140+）浏览器扩展（Manifest V3，当前版本 **v4.31.16**，以 `manifest.json` 的 `version` 为准；**本仓库是 Firefox 专用线，与 Chromium 线 `../SilverFoxBlocker` 硬隔离** —— `background` 只写 `scripts`、不写 `service_worker`，只保留 `browser_specific_settings.gecko`，见「🦊 Firefox（AMO）适配」），用于检测并拦截「银狐木马（Silver Fox / 游蛇）」相关的钓鱼站、仿冒官网和恶意下载入口。

**检测、评分、名单比对与拦截全部在本地完成**，不依赖在线服务即可工作。默认开启的 RDAP 域名年龄查询与 ICP 备案核验只发送**注册域名**（二者均可关闭，关闭后不再发出对应请求）；云端黑 / 白名单（默认每 24 小时自动同步一次，可关，也可只手动点击）、威胁情报 API、社区黑名单（默认关闭，需你主动开启）都是可选的增强项。当前版本包含 41 维加权检测引擎、六类名单（云端 / 内置 / 自定义 × 黑白）与三层“例外”放行层、下载与自动下载拦截、云端名单手动同步（Worker 侧 GitHub 优先、Gitee 回落）、可选四家威胁情报与五份社区黑名单、六款急救工具下载引导（含自制 SilverFoxCleaner）、22 篇中英双语的应急处置方案、13 件其他急救工具与 12 件其他清理工具，界面明暗四档（黑暗 / 明亮 / 跟随系统 / 反转系统），以及 GitHub / Firefox Add-ons（AMO）/ Gitee / 蓝奏云四个更新入口。

**无需账号、无遥测、无广告**：不保存、不上传浏览历史（只在评分时读当前这一页的 URL 与 DOM），不注入参数，不加载任何远程代码。

> 💡 **算法致敬**：检测引擎基于 [@Lolitide](https://github.com/Lolitide) 的开源作品
> [VirusDetector](https://github.com/Lolitide/VirusDetector)（MIT License）的规则算法，
> 在其基础上做了大幅改良与扩展（加权评分、组合信号升级、自动下载竞速兜底、跳转链污染追踪等）。
>
> 🔁 **二次修改**：本仓库是 [@yinbo345](https://github.com/yinbo345) 的 SilverFox Guard v1.6.3 预览版
> （https://github.com/yinbo345/silverfox-guard ，MIT License）的二次修改版本，由 @bbjj12345 在作者同意下独立发布。
>
> 特此致谢二位，本改良版同样以 MIT License 发布。

---

---

## 🆕 本次更新（v4.31.16）：误报治理 P0–P2（完整 PSL / 语料门禁、云端验签 / 知名域软豁免 / 文案护栏、本地二维码 / 欢迎页 / 透明度页）/ False-positive reduction P0–P2 (full PSL / corpus gate, cloud signature / safe-bloom / wording guards, local QR scan / welcome page / transparency page)

**中文**

- **P0 · 注册域与语料门禁**：引入完整公共后缀表（ICANN + PRIVATE + 通配/例外，`src/data/psl.js`），注册域统一由 `domain/net/host.js` 的 `registrableDomain` 计算；`github.io`、`weebly.com` 等多租户平台下子域各自成注册域，不再跨租户连坐。新增本地语料评测与变更门禁（Tranco top 100k、rank 100,001–120,000 留出集、Phishing Army；工具与基线 `tools/data/`，不随包），新增 `tools/audit-corpus.js`、`test-psl`、`test-corpus-audit`；透明度页公开当前数字与复现命令。
- **P1 · 云端验签与误报降噪**：云端名单/灰名单/聚类快照载荷改用 ECDSA P-256 签名，缺少签名、载荷被篡改或公钥不符一律拒绝写入；云端例外只推翻云端黑名单，不覆盖内置黑名单与用户自定义黑名单。新增知名良性注册域 Bloom 软豁免（约 10 万注册域，仅对「域名仿冒 / 拼写变体」降噪，不挡黑名单、不豁免多租户子域）；新增文案否定窗口与科普/教学标题豁免、标题「自称品牌 vs 提及品牌」权重区分。
- **P2 · 本地二维码、欢迎页与透明度**：新增图片右键菜单「扫描二维码（本地解码）」：用户点击后后台读取图片字节（不带 Cookie）或回退到当前标签页截图，用随包 jsQR（Apache-2.0，仅打入后台 bundle）在本机解码；仅网盘 / 可执行文件 / 压缩包链接并入当前页检测并重判，其余内容只显示；图片与解码结果不出本机、不落盘，换路由即清。首次安装（仅 `reason=install`）打开欢迎页；新增公开透明度页 `docs/transparency/index.html`；Firefox manifest 改由 Chromium manifest 派生；离线主机名 n-gram 逻辑回归模型仅作开发参考，不随包、不进拦截主链。
- **权限与数据面**：新增 `contextMenus` 权限（API 权限 **8 → 9 项**），只服务上述图片右键二维码菜单；**不新增第三方、不新增请求目标、不新增上送字段、不新增存储键**；二维码图片与解码内容全程本机处理。
- **文档与测试**：README / PRIVACY（中英）/ 隐私页 / 4 份商店文案同步更新；新增门禁 `test-qr-scan`、`test-welcome`、`test-transparency`、`test-host-ml`、`test-manifest-derive`。版本号同步到 **v4.31.16**。

**English**

- **P0 · Registrable domain and corpus gate**: ships the complete Public Suffix List (ICANN + PRIVATE + wildcard/exception rules, `src/data/psl.js`) and unifies registrable-domain computation in `domain/net/host.js`; tenants under `github.io`, `weebly.com` and other multi-tenant platforms become separate registrable domains and no longer share domain-level linkage. Adds a local corpus evaluation and change gate (Tranco top 100k, held-out rank 100,001–120,000, Phishing Army; tooling and baselines live in `tools/data/` and are not shipped) plus `tools/audit-corpus.js`, `test-psl` and `test-corpus-audit`; the transparency page publishes the current numbers and reproduction commands.
- **P1 · Cloud signatures and false-positive reduction**: cloud allow/block/gray/cluster payloads are now signed with ECDSA P-256; missing signatures, tampered payloads or mismatched public keys are rejected. Cloud exceptions override only the cloud blacklist — never the built-in or user custom blacklist. Adds a Bloom soft-exemption for well-known legitimate registrable domains (~100k domains; brand-impersonation / typo noise reduction only; never blocks blacklists and does not exempt multi-tenant subdomains), wording negation windows / educational-title exemptions, and title "self-claims a brand vs mentions a brand" weighting.
- **P2 · Local QR scan, welcome page and transparency**: adds the image context-menu item "Scan QR code (local only)". The background fetches the image bytes (no cookies) or falls back to a screenshot of the visible tab and decodes locally with the bundled jsQR (Apache-2.0, background bundle only); only netdisk / executable / archive links are merged into the current page's analysis and re-scored, other content is only displayed. Images and results never leave the device or touch storage, and are cleared on route change. A welcome page opens on first install only (`reason=install`); adds the public transparency page `docs/transparency/index.html`; derives the Firefox manifest from the Chromium manifest; the offline hostname n-gram logistic-regression model is a development reference only and is not shipped or wired into the blocking path.
- **Permissions and data plane**: adds the `contextMenus` permission (**8 → 9 API permissions**), used solely by the image right-click QR menu. **No new third parties, request targets, uploaded fields or storage keys**; QR images and decoded content stay on-device.
- **Docs and tests**: README / PRIVACY (Chinese and English) / privacy page / all four store listings are updated; new gates `test-qr-scan`, `test-welcome`, `test-transparency`, `test-host-ml`, `test-manifest-derive`. Version bumped to **v4.31.16**.

## 🕘 上一版（v4.30.16）：自动上报的完整页面地址与完整主机名子开关改为默认开启 / Full page URL and full hostname sub-switches for auto-report ON by default

**中文**

- **两个子开关默认开启**：「自动上报可疑站点（域名与结构指纹）」父开关（`storage.sync.autoReport.enabled`，仍默认 `false`）下的「自动上报附带完整页面地址（含查询串）」（`storage.sync.autoReportFullUrl`）与「自动上报附带完整主机名」（`storage.sync.autoReportHost`）改为默认 `true`：父开关打开后，候选页的完整 URL（含路径与查询串，≤1024 字符，仅 http/https）与完整主机名（≤120 字符）默认随每日批次发送；两个子开关可在「检测拦截」页单独关闭，关闭后不记录、不附带，本地已有记录也不再附带。父开关保持默认关闭：不开启则不记录、不发请求。
- **数据面**：批次默认含明文注册域 `siteDomain`、每批轮换盐的主机哈希 `siteHostHash`，以及完整 URL `reviewUrl` 与完整主机名 `siteHost`（后两者可由子开关关闭）；`host` / `landing` / `brands` / `vendors` / `publishers` / `generator` 等 0 态字段仍永不离机；`storage.local.sfAutoReportStore` 在子开关默认开启时会记录完整 URL 与主机。**不新增权限（仍 8 项 API + `<all_urls>`）、不新增第三方、不新增请求目标、不新增存储键**。
- **文案与文档同步**：设置页两个子开关说明改为「默认开启（父开关开启时生效）」；`PRIVACY.md`（中英，§4.6 / §4.5、存储表、数据清单）、`README.md` 与 4 份商店上架文案的数据披露表同步为「父开关默认关闭；完整 URL 与完整主机名子开关默认开启、可单独关闭」。
- 版本号同步到 **v4.30.16**。

**English**

- **Two sub-switches now ON by default**: under the parent "Auto-report suspicious sites (domain and structural fingerprint)" switch (`storage.sync.autoReport.enabled`, still `false` by default), "Include the full page URL (with query string) in auto-reports" (`storage.sync.autoReportFullUrl`) and "Include the full hostname in auto-reports" (`storage.sync.autoReportHost`) now default to `true`: once the parent is enabled, the candidate page's full URL (path and query string, ≤1024 chars, http/https only) and full hostname (≤120 chars) are attached to the daily batch by default. Each sub-switch can be turned off separately in Detection and blocking; when off, the field is neither recorded nor attached, and existing local records are not attached either. The parent switch stays off by default: nothing is recorded or sent until you enable it.
- **Data plane**: batches carry the plaintext registrable domain `siteDomain`, the per-batch salted host hash `siteHostHash`, and — by default — the full URL `reviewUrl` and full hostname `siteHost` (the latter two can be turned off with their sub-switches); state-0 fields (`host` / `landing` / `brands` / `vendors` / `publishers` / `generator`) still never leave the device; `storage.local.sfAutoReportStore` records the full URL and hostname while the sub-switches are on. **No new permissions (still 8 APIs + `<all_urls>`), no new third parties, no new request-target hosts, no new storage keys**.
- **Copy and docs**: the two sub-switch descriptions now say "on by default (effective when the parent switch is on)"; `PRIVACY.md` (Chinese and English, §4.6 / §4.5, storage tables, data inventory), `README.md` and the data-disclosure tables of the four store listings now read "parent switch off by default; full URL and full hostname sub-switches on by default and individually switchable".
- Version bumped to **v4.30.16**.

## 🕘 上一版（v4.29.16）：危险页网络级硬拦截（可选开关）、下载拦截诚实化与自动上报调度修复 / Optional network-level hard blocking, honest download blocking and auto-report scheduling fix

**中文**

- **新增可选「危险页网络级硬拦截」（默认关闭）**：申请 `declarativeNetRequest` 权限（共 8 项 API + `<all_urls>`），在「检测拦截」页「分析期间」卡片顶部默认关闭项分组新增开关（`storage.sync.netBlockDownloads`，默认 `false`）。开启后，对已被判定危险（danger）的主机下发本地 24 小时动态 block 规则（按 `initiatorDomains`），阻断该页发起的框架 / XHR / fetch / object / ping / media / websocket / other 等子资源下载型请求，使请求在发出前即被浏览器拦下（IDM 等外部下载器拿不到 URL）；不读取请求或响应内容、不改写 URL、不注入请求头，规则只在本机。顶层 `main_frame` 导航一律放行（普通页面导航交给 AdGuard / uBlock 等拦截扩展，避免把其「继续访问」顶成错误页）；仅匹配下载文件后缀 / download 路径的窄 `main_frame` 规则已写好但注释预留（先观察效果）；按标签页限定 + 会话规则（session + `tabIds` + 短 TTL）的方案也以注释留档（会漏新开标签 / 其它已开标签 / 跳转落地窗口，暂不启用，先观察 24h 主机级规则效果）。关闭开关或「完全放行」立即清空规则。
- **下载拦截诚实化**：`src/app/download/block.js` 先核验 `downloads.cancel` 回调结果（`runtime.lastError` / `item.state`）再决定是否提示「已拦截」并计次；条目已被接管（gone / complete / 取消失败）时改提示「可能已被其他下载器接管」且不计次；新增 `eraseOnly`（只排擦除、不重复 cancel）。
- **修复自动上报每日批次不触发**：每日周期闹钟按「创建时刻」每 24h 响一次，而 `nextRunAt` 带 0~3h 抖动 / 失败退避；闹钟响在 `nextRunAt` 之前会被判 `not-due` 跳过，下一次再等 24h。`not-due` / `empty` 结果补带 `nextRunAt`，新增一次性到期闹钟 `sfAutoReportDue` 按 `nextRunAt` 精确对表（每日闹钟保留兜底，启动 / worker 唤醒 / 开关变化均对表）。
- **修复搜索页最后一个折叠结果展开后仍不显示**：页面重渲染把结果容器换成仍带折叠态的副本时，`ensureFoldFor()` 以存活占位条的状态回写容器，重扫后保持用户已选的「展开」。
- **云端聚类快照（仅 warn）**：新增 `src/domain/cluster-snapshot/index.js`（解析 / 匹配）、`src/app/autoupdate/cluster.js`（同步）与 `src/app/content/cluster-match/index.js`（内容脚本加载）；「从云端更新名单」与每日自动同步会同时拉取 `GET /list?type=cluster`（Worker 超时 / 失败自动回退加密镜像 `Cloud/cluster-snapshot.json.enc`），写入 `storage.local.sfCloudCluster`（仅人工复核后的 sf-cluster-2：结构哈希、簇规模、样板哈希与 `reviewedAt/expiresAt/revoked/mode` 复核元数据，不含域名或用户标识；无复核标记或已过期即拒绝）。页面结构指纹命中快照簇时只把 safe 页抬到 warn 线并给出理由（命中不回灌自动上报；`mode=shadow` 只记录不告警）（不硬拦截、不连坐、不进下载黑名单）；状态行、关于页提示与「云端名单已更新」横幅同步纳入聚类快照簇数。
- **设置页调整**：「分析期间……」卡片（拦截行为区）整体移到检测维度上方并首屏同时展开；卡片顶部先列三个默认关闭开关（嗅探硬拦截 / 自动上报 / 网络级硬拦截）；网络级硬拦截说明改为按 24h 主机级规则 + 与 AdGuard / uBlock 共存口径；网络级硬拦截说明删除「需要新增『拦截任意页面内容』权限」改为「是否开启本项、或是否放行危险页面请自行判断」；搜索折叠说明去掉「（L1）」。
- **文档与商店文案**：README / PRIVACY 权限表（8 项 API 权限，新增 `declarativeNetRequest` 理由与「未申请的敏感权限」调整）、`docs/privacy/index.html` 与 4 份商店上架文案同步更新。
- 版本号同步到 **v4.29.16**。

**English**

- **New optional "Network-level hard block on dangerous pages" (OFF by default)**: adds the `declarativeNetRequest` permission (8 API permissions + `<all_urls>`) and a switch at the top of the "While analyzing…" card in Detection and blocking (`storage.sync.netBlockDownloads`, default `false`). When enabled, local 24-hour dynamic block rules (`initiatorDomains`) are installed for hosts judged dangerous, blocking download-triggering subresource requests (sub_frame / object / xmlhttprequest / ping / media / websocket / other) initiated by that page so the request never leaves the browser (IDM and other external downloaders cannot get the URL); no request or response content is read, no URL is rewritten and no header is injected; rules stay local. Top-level `main_frame` navigation is always allowed (ordinary navigation stays with AdGuard / uBlock Origin so their "Continue" flow is not turned into an error page); a narrow `main_frame` rule (download extensions / download paths) is written but kept commented out to observe the effect first; the tab-scoped session + `tabIds` + short-TTL variant is also kept commented out (it misses new tabs, other open tabs and landing windows). Turning the switch off or choosing "Allow site completely" clears the rules immediately.
- **Honest download blocking**: `src/app/download/block.js` now verifies the `downloads.cancel` result (`runtime.lastError` / `item.state`) before showing "blocked" and counting it; if the item was already taken over (gone / complete / cancel failed) it reports takeover without counting; adds `eraseOnly`.
- **Fix: daily auto-report batch not firing**: the periodic alarm fires every 24 h from its creation time while `nextRunAt` carries 0–3 h jitter / retry backoff, so an early tick was skipped as `not-due` and the next chance was a day later. Skipped results now include `nextRunAt` and a one-shot due alarm `sfAutoReportDue` is scheduled exactly at `nextRunAt` (the daily alarm stays as fallback; startup / worker wake / settings changes reschedule).
- **Fix: last folded search result stayed hidden after expanding**: when a re-render replaces the result container with a folded copy, `ensureFoldFor()` now writes the surviving bar state back to the container.
- **Cloud cluster snapshot (warn only)**: new `src/domain/cluster-snapshot/index.js` (parse / match), `src/app/autoupdate/cluster.js` (sync) and `src/app/content/cluster-match/index.js` (content-script loader). "Sync list from cloud" and the daily auto-sync now also fetch `GET /list?type=cluster` (falling back to the encrypted mirror `Cloud/cluster-snapshot.json.enc` on Worker timeout / failure) and store it in `storage.local.sfCloudCluster` (reviewed sf-cluster-2 only: structural hashes, cluster sizes, boilerplate and reviewedAt/expiresAt/revoked/mode metadata — no domains or user identifiers; un-reviewed or expired snapshots are rejected). When a page's structural fingerprint matches a snapshot cluster, a safe page is raised to the warn line with a reason (cluster hits never feed auto-reports; mode=shadow is diagnostic only) (never hard-blocked, never linked to sibling domains, never added to the download blocklist); the status line, About-page note and the "cloud lists updated" banner now include the cluster count too.
- **Options layout**: the "While analyzing…" card (behavior section) moved above the detection dimensions and is expanded together on first paint; the three off-by-default switches are listed first; the download-block switch text now defers to the user's own judgement; the SERP fold note drops "(L1)".
- **Docs & store listings**: README / PRIVACY permission tables (8 API permissions, `declarativeNetRequest` justification), `docs/privacy/index.html` and the four store listings are updated.
- Version bumped to **v4.29.16**.

## 🕘 上一版（v4.28.16）：可选自动上报（本地明细 + 每日脱敏批次）与修复 / Optional automatic reporting (local records + daily sanitized batches) and fixes

**中文**

- **可选自动上报（默认关闭，手动开启后才工作）**：「检测拦截」页底部新增「自动上报可疑站点（脱敏指纹）」开关（`storage.sync.autoReport.enabled`，默认 `false`）；「规则与名单」页新增「自动上报（本地记录）」卡片（状态行、待发主机列表、计数、「立即上报一次」「清空本地记录」）。开启后，候选页（带 `templateReport`）判定完成时把本地明细（主机、落地路径（不含查询串）、品牌 / 厂商标识、下载目标主机与 `sf-auto-1` 载荷）合并进 `storage.local.sfAutoReportStore`（按 `host + digest` 聚合，≤300 主机 × 每主机 ≤5 指纹，明细 14 天过期、发送收据 7 天，仅本机）。每天最多发送一个批次（24 小时 + 0~3 小时随机抖动；积压 ≥80 条且距上次 ≥1 小时可提前；失败按 1h → 6h → 24h 退避、最多 3 次），也可在卡片上手动立即上报。点击后按钮文字变为「正在上报…」并立即显示进度行；成功 / 失败 / 跳过都会写常驻结果行并弹 8 秒 toast（常驻行只在刷新设置页后消失）。
- **三态字段裁剪 `sf-rp-1` / `sf-auto-1`**：批次 `sf-auto-batch-1`（每次 ≤30 条 / ≤256 KB）只按白名单输出 1/2 态字段。**0 态字段永不离机**：`host`、`landing`、`brands`、`vendors`、`structuredData.publishers`、`fingerprint.generator`；1 态原样：判定 / 分数 / 理由码、结构指纹与模板哈希、CMS / 框架 / 品牌槽位布尔、token 集合、文件名模式（仅 ext / 长度桶 / 随机段）、入口与行为计数等；2 态（入口主机、下载目标主机、脚本 / 接口 / 跳转 / CDN / 资源域列表）改为逐项 64-bit 不可逆哈希列表（每组 ≤24 项）。未登记字段默认按 0 态处理。
- **Worker `POST /auto-report`（同域新路径）**：复用反馈 Worker 的 HMAC 密钥 `SECRET_DATA`（签名串含路径 `/auto-report`），不发送 `X-API-Key`、不走 Turnstile；出现 0 态键名即整批 `400 FORBIDDEN_FIELD`（仅按完整路径放行 1 态计数 `fingerprint.counts.brands`）；通过后原样写入 Cloudflare KV（`AUTO_REPORT_KV` 优先，回退 `RATE_LIMIT_KV` / `HEALTH` / `LIST_CACHE`）保留 90 天，按 IP 每日最多 10 批（24 小时计数），**不发邮件、不调用 Brevo、不写数据库**。
- **修复：开关保存后刷新复位、两站无自动上报记录**：设置页 `ui/options.js` 与内容脚本 `src/content/main.js` 的本地 `DEFAULTS` 同时是 `storage.sync.get(DEFAULTS)` 的键白名单，两处都漏了 `autoReport` —— 补上 `autoReport: { enabled: false }` 并重建 `content/content.js`。
- **修复：立即上报 `FORBIDDEN_FIELD`**：Worker 按键名递归拦截 0 态字段时误伤 1 态计数 `fingerprint.counts.brands`；改为带路径判断，仅豁免这一处数字计数，其他位置嵌套 `brands` 等仍拒收。
- **修复：`ejinshan.net` 卡在「分析中」且刷新无效**：`analyzeAndAct` 中的模板样本工厂 `_makeTemplateReport` 误声明在下方 `else` 块内，块外 danger 兜底分支调用时抛 `ReferenceError`（被 `run()` 顶层 `catch` 吞掉）；已把 `_bp` 与工厂提升到 `analyzeAndAct` 顶层作用域。
- **修复：bear20 页面两个下载按钮未区分**：无 `href` 的 JS 伪链接若满足「CTA 文案 + 已知下载器 / 安全套件厂商词 + 通过 / 管家语境」判为 `fake`（证据码 `wrapper_cta_js`）→「疑似虚假下载」；同页存在此类坏 CTA 时把无落点的清洁文案按钮（普通下载 / 本地下载等）提升为 `direct`（证据码 `clean_pair_direct`）→「直链下载」。
- **说明**：**不新增权限（仍 7 项 API + `<all_urls>`）、不新增第三方、不新增请求目标主机（`/auto-report` 是既有 Worker 的同域新路径）；新增 2 个本地存储键（`storage.local.sfAutoReportStore`、`storage.sync.autoReport.enabled`）、1 个每日闹钟 `sfAutoReportDaily` 与 4 个消息类型（`sf-auto-record/stats/run/clear`）；自动上报默认关闭，不开启时不记录也不发请求**。`v4.27.16` 说明中的 `sf-fp-4`（含 `sf-fp-3` 的 hash 段归一与模板特征）与分级手动上报首次随本版包实际发布。新增测试 `tools/test-auto-report.js` 51 项、`tools/test-auto-report-ui.js` 20 项、`tools/test-report-policy.js` 27 项、`tools/test-entry-audit.js` 74 项、`tools/test-fingerprint.js` 65 项；门禁 Chromium 137/137、FireFox 100/100。
- 版本号同步到 **v4.28.16**。

**English**

- **Optional automatic reporting (off by default; works only after you turn it on)**: the bottom of "Detection and blocking" gains the "Auto-report suspicious sites (sanitized fingerprint)" switch (`storage.sync.autoReport.enabled`, default `false`), and "Rules and lists" gains an "Auto-report (local records)" card (status line, pending-host list, count, "Report now", "Clear local records"). When enabled, a candidate page (one with a `templateReport`) records local details on verdict — host, landing path (no query string), brand / vendor ids, download target hosts and the `sf-auto-1` payload — into `storage.local.sfAutoReportStore` (aggregated by `host + digest`, ≤300 hosts × ≤5 fingerprints per host; records expire after 14 days, send receipts after 7; local only). At most one batch is sent per day (24 h + 0–3 h jitter; early flush when ≥80 items are pending and ≥1 h has passed since the last send; failures back off 1 h → 6 h → 24 h, at most 3 attempts); "Report now" sends one immediately. During a send the button reads "Reporting…" with a progress line, and success / failure / skip all write a persistent result line plus an 8-second toast (the persistent line stays until the options page is reloaded).
- **Three-state field policy `sf-rp-1` / `sf-auto-1`**: each batch `sf-auto-batch-1` (≤30 items / ≤256 KB) is built from a whitelist of state-1 / state-2 fields only. **State-0 fields never leave the device**: `host`, `landing`, `brands`, `vendors`, `structuredData.publishers`, `fingerprint.generator`; state 1 is sent as-is (verdict / score / reason codes, fingerprint and template hashes, CMS / framework / brand-slot booleans, token sets, filename pattern (ext / length bucket / random segment only), entry and behaviour counts, etc.); state 2 (entry hosts, download target hosts, script / API / redirect / CDN / resource-host lists) is replaced by per-item 64-bit one-way hash lists (≤24 per group). Unregistered fields default to state 0.
- **Worker `POST /auto-report` (new path on the same host)**: reuses the feedback HMAC secret `SECRET_DATA` (the signed string includes `/auto-report`), no `X-API-Key`, no Turnstile; any state-0 key name rejects the whole batch with `400 FORBIDDEN_FIELD` (only the state-1 count `fingerprint.counts.brands` is exempted by full path); accepted batches are stored as-is in Cloudflare KV (`AUTO_REPORT_KV` first, falling back to `RATE_LIMIT_KV` / `HEALTH` / `LIST_CACHE`) for 90 days, ≤10 batches per IP per day (24 h counter); **no e-mail, no Brevo call, no database**.
- **Fix: switch reset after reload / no records on either site**: the local `DEFAULTS` tables in `ui/options.js` and `src/content/main.js` double as the key whitelist for `storage.sync.get(DEFAULTS)` and both lacked `autoReport`; `autoReport: { enabled: false }` was added to both and `content/content.js` rebuilt.
- **Fix: "Report now" returned `FORBIDDEN_FIELD`**: the Worker's recursive key-name guard mistook the state-1 count `fingerprint.counts.brands` for the state-0 field; it now checks full paths and exempts only that count.
- **Fix: `ejinshan.net` stuck on "Analyzing" with reload ineffective**: the template-report factory `_makeTemplateReport` inside `analyzeAndAct` was declared inside a later `else` block and threw `ReferenceError` from the danger fallback outside it (swallowed by the top-level `catch` in `run()`); `_bp` and the factory were hoisted to the top of `analyzeAndAct`.
- **Fix: bear20 download buttons not distinguished**: a no-`href` JS pseudo-link with CTA wording + a known downloader / security-suite vendor term + a "via / manager" context is classified `fake` (evidence `wrapper_cta_js`) → "Suspected fake download"; when such a bad CTA exists on the page, a no-target clean-label button (normal / local download) is promoted to `direct` (evidence `clean_pair_direct`) → "Direct download".
- **Notes**: **no new permissions (still 7 APIs + `<all_urls>`), no new third parties, no new request-target hosts (`/auto-report` is a new path on the existing Worker host); two local storage keys are added (`storage.local.sfAutoReportStore`, `storage.sync.autoReport.enabled`), plus one daily alarm `sfAutoReportDaily` and four message types (`sf-auto-record/stats/run/clear`); automatic reporting is off by default and neither records nor sends anything until you enable it**. The `sf-fp-4` fingerprint (including `sf-fp-3` hash-segment normalisation and template features) and tiered manual reports documented under v4.27.16 actually ship in this package. New tests: `tools/test-auto-report.js` 51 checks, `tools/test-auto-report-ui.js` 20, `tools/test-report-policy.js` 27, `tools/test-entry-audit.js` 74, `tools/test-fingerprint.js` 65; gates Chromium 137/137, FireFox 100/100.
- Version bumped to **v4.28.16**.

## 🕘 上一版（v4.27.16）：与 Chromium 线同步（确定性指纹与分级手动上报、云端灰名单提示与顺序、计分/置灰修复） / Synced with the Chromium line (structural fingerprints and tiered manual reports, cloud gray-list notice and ordering, scoring and dimming fixes)

**中文**

- **同步结构指纹 `sf-fp-4` 与手动上报增强**：指纹新增 `dom` / `classes` / `generator` / `template`（CMS/framework 布尔、generator 哈希、品牌槽位布尔） / `tokens`（脚本/接口/下载入口 token 集合） / `filenamePattern`（仅 ext/长度桶/随机段） / `net` / `entry` 并并入 `digest`；采集层新增 `domStats` / `perf` 计数（跳过 script/style/svg 与扩展 UI，不发请求）；只对候选页计算，不计分、不改等级、不落盘、不自动发送。手动上报新增下载入口目标主机名（仅主机名）、入口证据码与文案类别计数、规则事实码、JSON-LD 摘要、行为计数摘要与结构指纹摘要；修复 softonic 等下载门户把跳转按钮误标「直链下载」（`isDownloadActionUrl` 规则）。
- **同步手动上报分级（仍为预览 → 确认 → 发送）**：`danger` → 「上报疑似误报」（含无品牌 / 名单硬拦 / 连坐路径）；`safe` 仅「品牌声称 + 下载入口」弱信号候选页 → 「上报疑似漏报」（附 `weakSignals: brand_claim, download_entry`）；`warn` → 「上报此站点」。预览新增类型标题与「上报类型」行，成功提示按类型区分；不修改分数 / 等级。
- **同步云端灰名单提示与顺序**：设置页状态行、后台广播与「建议重判」横幅纳入灰名单条数与版本，统一按 **黑名单 → 灰名单 → 白名单** 展示；手动同步同时拉取 `/list?type=gray` 并写入 `sfCloudGray`。
- **同步反馈正文上限 2000 → 3000 字**（关于页 / 弹窗 / 搜索结果徽章；**Worker 需重新部署**）。
- **同步计分修复**：解除合作者官网名单 +45 的总分 100 封顶（逐条相加 == 总分，如 85 + 45 = 130）。
- **同步置灰残留修复**：分析期间临时置灰被页面 `clone()` 继承后不再永久残留（91danji「高速下载」副本等）：账本外 `data-sf-dimmed` 节点先清复制样式与标记并按当前状态重新评估，结束兜底清扫。
- **说明**：**不新增权限（仍 7 项 API + `<all_urls>`）、不新增第三方、不新增请求目标、不新增本地存储键、不新增自动上报 / 自动联网行为**；手动上报新增结构指纹摘要、上报类型与弱信号文字行。新增测试 `tools/test-report-types.js` 18 项、`tools/test-dim-clone.js` 8 项；门禁 FireFox 97/97（Chromium 134/134）。
- 版本号同步到 **v4.27.16**。

**English**

- **Synced structural fingerprint `sf-fp-4` and richer manual reports**: fingerprint adds `dom` / `classes` / `generator` / `template` (CMS/framework booleans, generator hash, brand-slot booleans) / `tokens` (script/API/entry token sets) / `filenamePattern` (ext / length bucket / random-segment only) / `net` / `entry` folded into `digest`; the collector adds `domStats` / `perf` counters (script/style/svg and extension UI skipped, no requests); computed only on candidate pages, never scored, stored or sent automatically. Manual reports add download-entry target hostnames (hosts only), entry evidence-code and label-category counts, rule fact codes, a JSON-LD summary, a behaviour counter summary and the structural fingerprint summary; fixed download portals such as softonic marking redirect buttons as direct downloads (`isDownloadActionUrl`).
- **Synced tiered manual reports (still preview → confirm → send)**: `danger` → "Report suspected false positive" (including pages without a brand, blocklist hits and inheritance hits); `safe` weak-signal candidates (brand claim + download entry) only → "Report suspected missed detection" (with `weakSignals: brand_claim, download_entry`); `warn` → "Report this site". The preview adds a type title and a "Report type" line, success wording matches the type; scores/levels untouched.
- **Synced cloud gray-list notice and ordering**: options status line, background broadcast and the re-check banner include the gray-list count and version, ordered **blocklist → gray list → allowlist**; manual sync also fetches `/list?type=gray` and stores `sfCloudGray`.
- **Synced feedback body cap 2000 → 3000 characters** (About page / popup / search-result badge; **redeploy the Worker**).
- **Synced scoring fix**: removed the 100-point total cap when the partner official list adds +45 (reason weights always add up to the score, e.g. 85 + 45 = 130).
- **Synced dimming residual fix**: temporary dimming during analysis is no longer left behind when a page `clone()`s those nodes (e.g. 91danji's "high-speed download" copy): nodes with `data-sf-dimmed` outside the ledger are cleared of the copied style/marker and re-evaluated, with a final sweep when analysis ends.
- **Notes**: **no new permissions (still 7 APIs + `<all_urls>`), no new third parties, no new request targets, no new local storage keys and no new automatic reporting/network behaviour**; manual reports add the structural fingerprint summary and the report-type / weak-signal text lines. New tests: `tools/test-report-types.js` 18, `tools/test-dim-clone.js` 8; gates FireFox 97/97 (Chromium 134/134).
- Version bumped to **v4.27.16**.

## 🕘 上一版（v4.26.16）：与 Chromium 线同步（免费托管页仿冒、文件名信号、下载确认条 30 秒超时、内置名单扩充） / Synced with the Chromium line (hosted-page impersonation, filename signals, 30-second confirmation timeout, expanded built-in lists)

**中文**

- **同步免费托管页仿冒识别**：`sites.google.com`、`forms.office.com`、`forms.cloud.microsoft`、`wj.qq.com`（整主机）与 `docs.google.com` `/forms/d/ /document/d/ /spreadsheets/d/ /presentation/d/`、`docs.qq.com` `/form/ /doc/ /sheet/ /slide/ /mind/`（仅用户内容路径）不再随父域「整站官方早退」，这些主机本身仍不判仿冒；标题含官方身份措辞却指向本地官网表中的其他品牌时，在域名仿冒维度计 20 分弱事实（`SPOOF_HOSTED_CLAIM_01`，`soft=true`）；官方宿主判定同步改为「官方域且非托管页」。
- **同步下载文件名信号**：文件名含 Unicode 双向控制字符（`U+200E/200F`、`U+202A–202E`、`U+2066–2069`，原始名与 URL 解码后各查一次）→ 按高危暂停确认（`reason='bidi-name'`，已确认 / 已授权站点也再问一次，确认条附中英专门提示）；诱饵文件名（30 个主题词）仅本地影子观测，不改变判决。
- **同步确认条 30 秒超时与状态措辞**：30 秒未选择自动关闭并提示「30 秒内未选择，已取消本次下载；需要时请重新点击下载。」；确认条自身插入引发的重扫不再误关；暂停结果三态提示（`complete` / `interrupted` / `unpaused`），复用 `sf-dl-taken-over` 可选 `stage`，不新增消息类型；修复 `promo-btn` 被广告容器正则误判（`zonealarm.com` 吸顶下载按钮误标「疑似虚假下载」）。
- **同步检测面增补（并入既有 41 维）**：JSON-LD 交叉核对、公网 IPv4 下载链接 +6、外站安装包滥用 +8（可信下载平台豁免）、综合软件目录反误报闸门、`spst2.com` 弱指纹 soft 12、品牌推广词缀补词、`BEH_STRUCT_RISK` 影子（只观测不计分）。
- **同步内置名单**：内置黑名单 7,148 → 11,610 条、内置白名单 2,140 → 2,432 条、ICP 豁免 249 → 248；冲突复核（`clashofficial.com` / `peazip.com` / `vlc.de` / `douyinclaw.z31.web.core.windows.net` 判黑并移出白名单，`deepseek.ai` 移出内置白名单，`processon.com` 移出内置黑名单并交云端灰名单）。
- **说明**：**不新增权限（仍 7 项 API + `<all_urls>`）、不新增第三方、不新增请求目标、不新增上送字段、不新增本地存储键、不新增联网行为**。新增测试 `tools/test-hosted-user-content.js` 26 项、`tools/test-optional-signals.js` 52 项、`tools/test-external-list-merge.js` 84 项；门禁 FireFox 94/94（Chromium 131/131）。
- 版本号同步到 **v4.26.16**。

**English**

- **Synced hosted-page impersonation**: `sites.google.com`, `forms.office.com`, `forms.cloud.microsoft`, `wj.qq.com` (whole host) and the user-content paths of `docs.google.com` (`/forms/d/ /document/d/ /spreadsheets/d/ /presentation/d/`) and `docs.qq.com` (`/form/ /doc/ /sheet/ /slide/ /mind/`) lose the parent-domain official early exit while the hosts themselves are still not spoof verdicts; a title claiming an official identity for another brand in the local official-site table scores a 20-point soft fact in domain impersonation (`SPOOF_HOSTED_CLAIM_01`, `soft=true`); official-host checks now use "official domain and not a hosted page".
- **Synced download filename signals**: Unicode bidirectional control characters in a filename (`U+200E/200F`, `U+202A–202E`, `U+2066–2069`; raw and URL-decoded) make the download high-risk and pause it for confirmation (`reason='bidi-name'`, asked again even on a confirmed / authorized site, with a dedicated bilingual bar note); lure filenames (30 theme words) are shadow-observed only and never change a verdict.
- **Synced 30-second confirmation timeout and state wording**: an unanswered bar closes after 30 s and says the download was cancelled; the bar is no longer closed by the rescan caused by its own insertion; three pause states (`complete` / `interrupted` / `unpaused`) reuse the optional `stage` of `sf-dl-taken-over` with no new message type; fixed `promo-btn` being read as an ad container (the `zonealarm.com` sticky-banner download button).
- **Synced detection additions (existing 41 dimensions)**: JSON-LD cross-checks, public-IPv4 download links +6, external-package abuse +8 (trusted download hosts exempt), a software-catalogue guard, `spst2.com` weak fingerprint soft 12, extra brand qualifier words and the `BEH_STRUCT_RISK` shadow observation.
- **Synced built-in lists**: blocklist 7,148 → 11,610, allowlist 2,140 → 2,432, ICP exemptions 249 → 248; conflict review (`clashofficial.com` / `peazip.com` / `vlc.de` / `douyinclaw.z31.web.core.windows.net` blocked and removed from the allowlist, `deepseek.ai` removed from the built-in allowlist, `processon.com` removed from the built-in blocklist and moved to the cloud graylist).
- **Notes**: **no new permissions (still 7 APIs + `<all_urls>`), no new third parties, no new request targets, no new uploaded fields, no new local storage keys and no new network behaviour**. New tests: `tools/test-hosted-user-content.js` 26, `tools/test-optional-signals.js` 52, `tools/test-external-list-merge.js` 84; gates FireFox 94/94 (Chromium 131/131).
- Version bumped to **v4.26.16**.

## 🕘 上一版（v4.25.16）：与 Chromium 线同步（规则引擎 + 行为引擎 Phase 0/1、影子观测与本地只读诊断） / Synced with the Chromium line (rule engine + behavior engine Phase 0/1, shadow observations and local read-only diagnostics)

**中文**

- **同步第 41 个评分维度「行为证据」（`behaviorEvidence`，权重即上限 40，不计入组合升级）**：只读 `data.behaviorFacts`；活跃事实 B1 低手势下载（14）/ B1b 诱导点击（8）/ B2 壳页延迟注入下载入口（20）/ B3 运行时资源加载后绑定/触发下载（22），合计封顶 40 分（单独只到可疑 warn，不判危），官方 / 可信主机不判 B1b。
- **同步被动行为采集（只读、零权限新增）**：`src/app/content/behavior-trace` 观察点击 / DOM 插入聚合（140ms）/ 资源时序 / 显隐 / 焦点 / blur / 表单提交；总事件上限 192、基线单次采样（≤120 锚点）、累计 DOM 观察耗时 >120ms 且调用 ≥20 次自动降级；不记录 query / 表单值 / 键盘 / 剪贴板 / 正文。
- **同步影子事实（只观测、不评分）**：`BEH_DELAYED_ACTIVATION` / `BEH_CLOAK_TOGGLE` / `BEH_OFFSITE_NAV` / `BEH_REDIRECT_CHAIN`（后台按 tab 内存 5 跳 / 60s / 128 tab，连续同主机刷新时间戳；`webNavigation.onCommitted` 记链、关 tab 清链；`sf-check-chain` 回执 ≥2 跳时附带；内容侧只认以落地页结尾的 3s 尾部窗口内 ≥2 跳；不落盘、不上传）。
- **同步本地只读诊断（默认零写入）**：`storage.local.sfBehaviorProbe` 仅在影子命中 / 采集降级 / 截断时写入（≤20 条，事实 id / 去 www 主机 / 计数 / 首末时间戳，8s 同签名节流，不含 URL / query / 标题 / 表单值）；`sfBehaviorProbeOn=true` 时每页判定额外记录性能采样（事件数 / 耗时 / observerCalls / 降级 / 截断）。
- **同步时序修正**：重判按事实与影子 id 集合变化消耗 3 次配额、重判前同步移除旧提示条按新分数重绘；`sf-check-chain` 回执前让出 40ms 任务窗口；B7 只看尾部窗口。
- **说明**：**不新增权限、不新增第三方、不新增请求目标、不新增上送字段、不新增联网行为**（仍 7 项 API + `<all_urls>`）；B5「DOM 注入爆发」暂不启用为活跃评分（理由与影子方案见 `DEVELOP/DEVELOP4.md` §五）。`tools/test-behavior-trace.js` 100 项；门禁 FireFox 91/91（Chromium 128/128）。
- 版本号同步到 **v4.25.16**。

**English**

- **Synced the 41st scoring dimension "Behavior evidence" (`behaviorEvidence`, weight = cap 40, not in combo escalation)**: reads `data.behaviorFacts` only; active facts B1 low-gesture download (14) / B1b lure click (8) / B2 shell page delayed download injection (20) / B3 runtime resource-to-download bind/click (22), capped at 40 (warn only, never danger alone); official / trusted hosts never trigger B1b.
- **Synced the passive behavior trace (read-only, no new permissions)**: `src/app/content/behavior-trace` observes clicks / DOM insert aggregation (140 ms) / resource timing / visibility / focus / blur / form submits; total event cap 192, single baseline sample (≤120 anchors), observer degrades when cumulative DOM work exceeds 120 ms with ≥20 calls; no query strings, form values, keystrokes, clipboard or page text.
- **Synced shadow facts (observed only, never scored)**: `BEH_DELAYED_ACTIVATION` / `BEH_CLOAK_TOGGLE` / `BEH_OFFSITE_NAV` / `BEH_REDIRECT_CHAIN` (per-tab in-memory chain: 5 hops / 60 s / 128 tabs, same-host commits refresh the timestamp; recorded on `webNavigation.onCommitted`, cleared with the tab; `sf-check-chain` returns it when ≥2 hops; content records only the 3 s tail window ending at the landing page; never persisted or uploaded).
- **Synced local read-only diagnostics (zero writes by default)**: `storage.local.sfBehaviorProbe` is written only on a shadow hit / collector degradation / truncation (≤20 entries: fact id, www-stripped host, counts and timestamps, 8 s same-signature throttle; no URL, query, title or form values); with `sfBehaviorProbeOn=true` each verdict also stores a performance sample (events / workMs / observerCalls / degraded / truncated).
- **Synced timing fixes**: re-judgement consumes its 3-check budget only on facts + shadow id changes, stale warn hint removed synchronously for redraw; `sf-check-chain` yields a 40 ms task window; B7 only considers the tail window.
- **Notes**: **no new permissions, no new third parties, no new request targets, no new uploaded fields, no new network behaviour** (still 7 APIs + `<all_urls>`); B5 "DOM injection burst" stays off as an active signal (rationale and shadow plan in `DEVELOP/DEVELOP4.md` §5). `tools/test-behavior-trace.js` 100 checks; gates FireFox 91/91 (Chromium 128/128).
- Version bumped to **v4.25.16**.

## 🕘 上一版（v3.25.16）：与 Chromium 线同步（搜索页风险折叠、上报面板中英双语与声称品牌定位） / Synced with the Chromium line (search-result risk folding, bilingual site-report panel and host-aware claimed brand)

**中文**

- **搜索结果页 L1 风险折叠**：与 Chromium 线同步，已知风险结果默认折叠为带 SilverFoxBlocker 图标与来源的可逆占位条，支持逐条展开 / 再折叠与汇总条全部展开 / 全部折叠；仅折叠 L1 红色结果，设置 → 拦截行为新增开关（默认开启）。
- **上报面板中英双语**：英文界面下「站点上报 / 注册域 / 落地页 / 信号 / 声称品牌 / 域名注册 / ICP 备案 / 说明」等字段名与信号结论全部翻译；「域名注册 / ICP 备案」两行省略句首无实际意义的 `L4 `；声称品牌按结果主机定位官网条目（`bbs.huorong.cn` 官方论坛 → 「火绒安全论坛」，主站与子域 → 「火绒安全软件」）；英文评分依据中的中文品牌词按拉丁写法展示（火绒 → `huorong`）。
- **组合信号升级说明**：升级理由末尾注明小项已计入基础分、本行仅补足到判危线的差额、不会重复累加；不承诺总分上限。
- **同步名单与云端例外**：内置名单扩容与云端同步修复与 Chromium 线保持一致；本轮不新增权限、不新增第三方、不新增请求目标、不新增上送字段、不新增本地存储键。
- 版本号同步到 **v3.25.16**。

**English**

- **Search-result L1 risk folding**: synced with the Chromium line — known-risk results fold by default into a reversible placeholder row with the SilverFoxBlocker icon and source, with per-row expand / fold again and summary expand-all / fold-all controls; only red L1 results fold, and a new Behaviour switch (on by default) controls it.
- **Bilingual site-report panel**: in English, field labels ("Site report", "Registrable domain", "Landing page", "Signal", "Claimed brand", "Domain registration", "ICP filing", "Note") and verdict lines are fully translated; the meaningless leading `L4 ` is removed from the domain-registration and ICP-filing lines; claimed-brand matching is host-aware (`bbs.huorong.cn` official forum → "火绒安全论坛", main site and subdomains → "火绒安全软件"); Chinese brand words in English scoring reasons display as Latin names (火绒 → `huorong`).
- **Combined-signal note**: the escalation reason now states that the items above are already included in the base score and this line only tops up the gap to the danger threshold without counting them again; no total-score cap is promised.
- **List and cloud-exception sync**: the built-in list expansion and cloud-sync fixes match the Chromium line; no new permissions, third parties, request targets, uploaded fields or local storage keys.
- Version bumped to **v3.25.16**.

## 🕘 上一版（v3.24.16）：修复搜索结果页徽章重复与点击无响应；Firefox 线 ICP 备案核验改为默认开启 / Fix duplicate search-result badges and dead "Report this site" clicks; ICP filing verification now on by default on Firefox

**中文**

- **搜索结果页徽章修复（与 Chromium 线同步）**：徽章扫描不再在 URL 变化时清空已处理集合；结果锚点以 DOM 标记 `data-sf-serp-done` 跨实例去重，容器 / 锚点后已有徽章即跳过，新内容脚本安装时清理旧实例遗留；点击改为 `window` 捕获阶段统一委托（`mousedown` / `click` + `stopImmediatePropagation`），上报信息只从徽章 DOM 属性还原（克隆 / 重渲染副本同样可点），徽章与按钮加 `position: relative` + 高 `z-index` + `pointer-events: auto`，面板被移出 DOM 时重新挂载。打开面板 → 自动 L4 查询 → 面板内二次点击才发送的流程与字段不变。
- **Firefox 线 ICP 备案核验改为默认开启**：`icpApiVerify` 在 Firefox 上不再默认关闭（`background.js` 的 `DEFAULTS` 与 `ui/options.js` 的 `DEFAULTS` 同步为默认开），与 Chromium 同口径：仅当页面出现备案号需验真伪 / `.cn` 站点未找到备案号 / `.cn` 站点已判域名仿冒，或用户点击搜索结果徽章「上报此站点」时对结果主机查一次，才把**域名**（注册域）发给公开备案查询接口 `uapis.cn`（`cn.apihz.cn` 仍停用；境外域名不查；不发送页面内容、标题、Cookie 或任何个人标识），可在「设置 → 检测维度」关闭，关闭后零请求。该外发属 manifest 已声明的 `data_collection_permissions.required = ["browsingActivity"]` 范围（与默认开启的 RDAP 域名年龄查询同口径），权限（仍 7 项 API + `<all_urls>`）、第三方清单与请求目标均不变；README 与 PRIVACY 的默认值、网络请求清单与数据类别说明已同步更新（**不新增权限、不新增第三方、不新增请求目标、不新增上送字段、不新增本地存储键**）。
- **合作者名单（本地官网快照）在线更新（与 Chromium 线同步）**：新增 `PARTNER_UPDATE` 配置（`src/data/partner-scope.js`，下载源 `https://site-directory-cache.pages.dev/official-domains.json`），`src/app/intel/partner-official.js` 增加 `update(force)`：复用社区名单的「后台每日 alarm 检查 + 单飞锁 + 周期护栏 + 失败冷却 + 手动强制」——默认开启，距上次成功满 **15 天**才真正抓取一次（失败保留上一份可用名单，30 分钟内不自动重试）；校验 `updated` 日期、条目非空、作用域闸门且拒绝版本回退，通过后写入 `storage.local.sfPartnerOfficial` 与更新状态 `sfPartnerOfficialMeta`（上次成功时间 / 名单版本 / 条数 / 最近错误与尝试时间）。设置页「本地官网快照（合作者名单，无需 Key）」卡片新增「立即更新」按钮（先自动保存开关，再强制抓取一次）与状态行；界面逻辑为独立模块 `ui/options/rules/partner-snapshot.js`（只依赖 `ui/kit/form.js`）。`background.js` 新增两只闹钟 `sfPartnerSnapshotDaily` / `sfPartnerSnapshotManual`，新消息 `sf-partner-update`（入站）与 `sf-partner-updated`（出站）。
- **徽章面板文案与备案 / 品牌展示优化**：面板「信号」只显示结论（存在风险信号 / 存在可疑信号 / 暂未发现异常信号），不再暴露 `cloudBlack` / `blacklist` 等内部名单键与事实码；ICP 备案行直接显示查到的真实备案号与备案主体（如「粤ICP备XXXX号（主体名称）」）；「声称品牌」改为按本地官网映射表 + 内置中文品牌词表从结果标题匹配产品 / 品牌名——黑名单命中短路 L2/L3、标题不含「官网」断言时也能显示（如「向日葵远程控制」→ 向日葵远程控制、「图吧」→ 图吧工具箱、「火绒安全」→ 火绒安全软件、「火狐浏览器」→ 火狐浏览器），仅用于面板展示，不改判定、不联网、不新增存储或权限。`tools/test-serp-labels.js` 两线 87 项。
- **测试**：`tools/test-serp-labels.js` 46 → 53 项，新增 `tools/test-partner-update.js` 67 项。**不新增权限、不新增上送字段；新增 1 个请求目标（名单更新源 `site-directory-cache.pages.dev`，见《网络请求清单》第 3d 项）与 1 个本机状态键 `sfPartnerOfficialMeta`**；Firefox 门禁 89/89（Chromium 126/126）。
- 版本号同步到 **v3.24.16**。

**English**

- **Search-result badge fixes (synced with the Chromium line)**: the scan no longer resets its processed set on URL changes; result anchors carry a DOM marker `data-sf-serp-done` that deduplicates across instances, containers / anchors that already have a badge are skipped, and a newly installed content script removes stale badges left by an older instance; clicks are delegated at the `window` capture phase (`mousedown` / `click` + `stopImmediatePropagation`), report info is rebuilt from badge DOM attributes (so cloned / re-rendered copies still work), badges and buttons carry `position: relative` + a high `z-index` + `pointer-events: auto`, and a panel removed from the DOM is re-mounted. Flow and fields are unchanged.
- **ICP filing verification now on by default on Firefox**: `icpApiVerify` defaults to true on this line as well (`background.js` and `ui/options.js` defaults now match the Chromium line). Only when a filing number needs verification, a `.cn` site lacks a filing marker, a `.cn` site is judged an impersonation, or you click "Report this site" on a search-result badge does the extension send the **domain** (registrable domain) to the public filing API `uapis.cn` (`cn.apihz.cn` stays disabled; overseas domains are never sent; no page content, title, cookie or personal identifier is sent). It can be switched off under Settings → Detection; when off, no request is made. This falls under the declared `data_collection_permissions.required = ["browsingActivity"]` (same as the on-by-default RDAP domain-age lookup); permissions (still 7 APIs + `<all_urls>`), third parties and request targets are unchanged, and README / PRIVACY defaults, network-request list and data-category notes are updated to match. **No new permissions, third parties, request targets, uploaded fields or local storage keys.**
- **Partner official-domain list (local partner snapshot) now updates online (synced with Chromium)**: new `PARTNER_UPDATE` config in `src/data/partner-scope.js` (source `https://site-directory-cache.pages.dev/official-domains.json`) and `update(force)` in `src/app/intel/partner-official.js`, reusing the community-list orchestration (daily background alarm check + single-flight lock + period gate + failure cooling + manual force): on by default; it actually fetches only once **15 days** have passed since the last success, keeps the previous list on any failure and skips automatic retries for 30 minutes; the payload is accepted only when `updated` is a valid date, entries are non-empty, the scope gate passes and the version does not go backwards, then it is written to `storage.local.sfPartnerOfficial` with status in `sfPartnerOfficialMeta` (last success / list version / count / last error / last attempt). The settings card "Local partner snapshot (contributor list, no key needed)" gains an "Update now" button (saves the switch first, then forces one fetch) and a status line; the UI lives in `ui/options/rules/partner-snapshot.js` (only imports `ui/kit/form.js`). `background.js` registers two alarms `sfPartnerSnapshotDaily` / `sfPartnerSnapshotManual` and the messages `sf-partner-update` (inbound) / `sf-partner-updated` (outbound).
- **Badge panel wording, real ICP record and claimed brand**: the panel's "Signal" line now shows only the conclusion (risk signal / suspicious signal / no abnormal signals found yet) and no longer exposes internal list keys such as `cloudBlack` or `blacklist`; the ICP line shows the actual filing number and entity returned by the lookup (e.g. "粤ICP备XXXX号（entity name）"); the "Claimed brand" line is matched locally from the result title against the bundled official-site map plus the built-in Chinese brand keyword list — it now appears even when a blocklist hit short-circuits L2/L3 or the title has no official-site claim (e.g. "向日葵远程控制" → 向日葵远程控制, "图吧" → 图吧工具箱, "火绒安全" → 火绒安全软件, "火狐浏览器" → 火狐浏览器). Display only: no change to verdicts, no network, no new storage or permissions. `tools/test-serp-labels.js` 87 checks on both lines.
- **Tests**: `tools/test-serp-labels.js` 46 → 53 checks plus the new `tools/test-partner-update.js` (67 checks). **No new permissions and no uploaded fields; one new request target (the list update source `site-directory-cache.pages.dev`, network checklist item 3d) and one new local status key `sfPartnerOfficialMeta`**; Firefox gates 89/89 (Chromium 126/126).
- Version bumped to **v3.24.16**.

## 🕘 上一版（v3.23.16）：与 Chromium 线同步（合作者官网名单快照、第三方下载器代装与入口审计、加密压缩包探测、共享评分上限、自动学习黑名单文件名修正、搜索结果页站点徽章） / Synced with the Chromium line (partner official-site snapshot, third-party downloader signal, entry audit, archive probe, shared scoring caps, auto-learned filename fix and search-result site badges)

**中文**

- **同步随包官网名单快照**：新增 `partner/official-domains.json`（2026-10-24 快照清洗后 249,763 条，只读本地、不联网）；设置页新增独立的「本地官网快照（合作者名单，无需 Key）」开关（`partnerSnapshot.enabled`，默认开启），与威胁情报 API 总开关 / FoxAPI 子开关互不依赖。
- **同步三闸与可解释性**：`src/domain/intel/partner-list.js` 统一裁决作用域 / 已知恶意 / 方向与时效（未收录只在仿冒语境且正证不足两项时 +45；已收录仅新鲜 + 可疑区间 + 双源正证时 -12，不推翻 danger；>30 天只加分，>180 天停用）；结果带独立 `partnerRef`，弹窗单列「第三方官网名单（参考）」区块并说明 official:true / official:false 各做了什么或为何未生效；旧「合作者黑名单」判据更名为「合作者官网名单未收录」。
- **FoxAPI 与本地快照独立**：API 开启优先在线 API，关闭 / 无 Key / 失败时回退本地快照（若其开启），两者都关才不查询；API 结果同样走三闸。
- **同步模板站 / 流量池灰名单（仅 warn）**：新增 `src/data/brand-pool.js`、`src/domain/brand-pool/index.js` 与 `src/app/brand-pool/index.js`——同一落地页主机（按注册域归约）在最近 30 天内通过不同页面声称过**至少 2 个不同厂商**的品牌（如网易云音乐、ToDesk、向日葵），且页面存在下载入口时，判为模板站 / 流量池并把安全页抬到可疑线；只作 warn 级提示，不参与组合升级、不写域名级连坐、不进自动学习下载黑名单；只记注册域 + 品牌/厂商标识 + 时间（`sfBrandPool`，30 天过期、上限 300 主机，不存 URL / 标题 / 文案，不联网不上传）；共享托管 / 对象存储 / 短链 / IP 与受保护主机不参与；新增 `tools/test-brand-pool.js`（47 项）；随版本附带人工确认后的灰名单快照 `gray/template-sites.json`（只读本地；命中只抬到 warn，不硬拦、不连坐）；弹窗新增「上报此站点」（原「上报此模板站」）手动入口——展示将发送的字段预览，用户点「确认上报」后才经现有反馈 Worker（同一 `/send` 接口）发到作者邮箱，不自动上传。
- **测试与门禁**：新增 `tools/test-partner-gates.js`（97 项）；FireFox 门禁 **86/86**（Chromium 线 **123/123**）。**不新增权限、不新增第三方、不新增上送字段**；唯一新增本地键 `sfPartnerOfficial` 只在尚未启用的镜像刷新成功时写入。
- **同步第 40 个评分维度「第三方下载器代装」**（权重 40，可疑级，不计入组合升级；`src/data/wrapper-terms.js`）：标题含品牌词 + 非官方域 / 非信任下载平台 / 未命中域名仿冒 + 有下载入口 + 四类语义证据（先安装中转 / 通过中转完成 / 页面自述第三方下载服务 / 下载流程含自动调起或安装）中至少 2 类；不枚举厂商名，只认角色词；带「本地下载 / 普通下载 / 普通网络下载 / 通用网络下载 / 直接下载」等清洁通道文案时门槛升至 3 类，不做整条豁免。
- **同步下载入口按钮级审计**：`src/domain/entry-audit/index.js`、`src/app/content/entry-audit/index.js` 与 `src/data/entry-audit-data.js` 按「文案是线索、落点是主证」区分直链 / 第三方中转 / 疑似虚假 / 未知入口，识别中转路径参数、跨厂商落点、广告容器、覆盖层与 JS 伪链接；结果只作本次分析的域名摘要（`entryAudit`，不落盘、不上传），白名单站点（华军、ZOL 等）照常扫描并标注徽标，点击 wrapper / fake 入口先页面内确认（取消 / 仍要继续）；无确认直链且坏入口为主的模板页（`allBad`）直接触发 40 分可疑。
- **同步加密压缩包文件头探测**：只对页面自身直链压缩包（跳过网盘与内网，每页最多 3 个）由后台发一次 `Range: bytes=0-511` 只读 GET（不带 Cookie / Referer、1.2 秒超时、读到前 512 字节即取消剩余响应体），本地验 ZIP / RAR4 / 7z / RAR5 / GZIP 魔数与加密标志（ZIP bit0、RAR4 0x0080 / 0x0004）；不再凭整页「解压密码 / 提取码」文本命中，网盘提取码交回「网盘分发」维度。
- **同步共享评分上限**：`noahKit` + `runtimeDownload` 共享 50、`brandedExe` + `brandedSoftSite` 共享 20、`payloadNamePattern` + `doubleExt` 共享 40；单项分数、权重与组合升级不变。
- **同步维度顺序、文案与随包名单**：40 个维度按文档顺序排列并统一说明口径；设置页文案收敛；合作者官网快照仍为 2026-10-24 清洗后的 249,763 条。
- **测试与门禁**：新增 `tools/test-entry-audit.js`（21 项）、`tools/test-archive-probe.js`（21 项）；`test-grayware` 48 项；FireFox 门禁 **86/86**（Chromium 线 **123/123**）。**不新增权限、不新增第三方、不新增上送字段、不新增本地存储键**；唯一新增联网行为是对页面自身直链压缩包的一次 512 字节范围读取。
- **自动学习下载黑名单文件名修正**：入库前先把 URL 编码的文件名解码（`setup%e7%bd%91…` → `setup网易云音乐…`），超长时按「保留扩展名」截断（上限 80 字符：`前段….exe`），中文文件名不再出现 `.exe` 被截成 `.ex` 的情况；旧条目在被真实拦截（`updateFrom`）时顺带修正 sample，嗅探重复命中不覆盖；只改本地 `dlBlacklist` 条目的 `sample` 字段，不影响命中与拦截。同时条目新增**来源落地页** `fromPage`（主机 + 路径，去 query/hash、≤120 字符）：设置页「来源页」优先显示具体落地页（如 `es.wlygrowth.com/Music163.html`），旧条目无该字段时仍显示主机名；只作本机展示，不参与匹配与连坐（嗅探重复命中不覆盖，被拦下载 `updateFrom` 时刷新）。
- **搜索结果页站点徽章（打开前只读判定）**：新增 `src/data/serp-labels-config.js`、`src/domain/serp-labels/index.js` 与 `src/app/content/serp-labels/{index,feedback}.js`——只在已收录的搜索结果页（Bing / Google / 百度 / 搜狗 / 360 搜索 / DuckDuckGo / Yandex / Yahoo / Ecosia / Startpage / Brave）运行，不打开结果页即可对结果主机判级：命中黑名单（云端 / 内置 / 自定义，含例外矩阵）→ 红色「存在风险信号」；命中白名单 / 名单例外 → 绿色「暂未发现异常信号」；仅主机强仿冒（L2）或标题写「官网 / 官方平台」但主机不是该品牌官网域（L3；标题同时含「下载 / 下载站 / 安装包 / 破解版」等下载站语境时不判）→ 黄色「存在可疑信号」；其余（含华军、ZOL 等正规下载站与未收录站点）**不显示任何徽章**。目标地址先解引擎跳转（Bing `u=a1<base64url>`、Google `q=` / `url=`、DuckDuckGo `uddg=`、Yahoo `RU=`），解不出时退回结果条目的展示 URL（如 `es.wlygrowth.com/Music163.html`）；广告条目跳过。官方身份只认名单与官网表，不从标题或域名相似度反推；徽章只读、无评分、无跳转按钮。点徽章上的「上报此站点」才展开面板并自动触发 L4 查询（复用既有 `sf-domain-age` / `sf-icp-verify`，11 秒超时；本线 ICP 默认关闭，同受该开关控制），面板内**再次**点「上报此站点」才经现有反馈 Worker 发送（只含注册域、落地页路径（不含查询串）、信号类别、品牌标识与 L4 查询结果；不含标题、摘要、HTML、Cookie）；结果标题只在页面本地用于判级，不上传、不落盘。新增 `tools/test-serp-labels.js`（46 项）；弹窗原「上报此模板站」同步改名「上报此站点」；Firefox 门禁 88/88（Chromium 125/125）。**不新增权限（仍 7 项 API 与 `<all_urls>`）、不新增第三方、不新增请求目标、不新增本地存储键**。
- 版本号同步到 **v3.23.16**。

**English**

- **Synced the bundled official-site snapshot**: adds `partner/official-domains.json` (249,763 entries cleaned from the 2026-10-24 snapshot; local-only, no network); Settings adds an independent "Local official-site snapshot (partner list, no key required)" switch (`partnerSnapshot.enabled`, on by default), independent of the Threat Intelligence master switch and the FoxAPI sub-switch.
- **Synced the three gates and explainability**: `src/domain/intel/partner-list.js` decides scope / known-bad / direction and freshness (not listed adds +45 only in an impersonation context with fewer than two positive signals; listed applies -12 only when fresh, in the suspicious band and with two independent local positive signals, never overriding danger; older than 30 days it can only add, older than 180 days it is disabled); results carry a separate `partnerRef`, the popup shows a separate "Third-party official-site list (reference)" block explaining what official:true / official:false did or why nothing applied, and the old "collaborator blocklist" label is renamed to "partner official list: not listed".
- **FoxAPI and the local snapshot are independent**: with FoxAPI on, the online API is preferred; when off / missing key / failing it falls back to the local snapshot (if enabled); only when both are off is no lookup sent; API results pass the same gates.
- **Synced the template-site / traffic-pool gray list (warn only)**: new `src/data/brand-pool.js`, `src/domain/brand-pool/index.js` and `src/app/brand-pool/index.js` — when one landing host (collapsed to its registrable domain) has claimed **at least two different vendors** (e.g. NetEase Cloud Music, ToDesk, Sunlogin) across different pages within the last 30 days and a download entry is present, it is flagged as a template site / traffic pool and a safe page is raised to the suspicious line; warn-level only: no combination escalation, no domain-level chain blocking, never added to the auto-learned download blocklist; only the registrable domain + brand/vendor ids + timestamps are stored (`sfBrandPool`; 30-day expiry, 300-host cap; no URLs, titles or copy; no network, no upload); shared hosting / object storage / shorteners / IPs and protected hosts never participate; new `tools/test-brand-pool.js` (47 checks); a bundled manually-confirmed snapshot `gray/template-sites.json` (local-only; matches only raise a warn, never hard-block or chain-block); and a manual "Report this site" (renamed from "Report this template site") entry in the popup that previews the payload and sends only after the user clicks "Send report" through the existing feedback Worker (same `/send` endpoint), never auto-uploading.
- **Tests and gates**: new `tools/test-partner-gates.js` (97 checks); Firefox gates **86/86** (Chromium **123/123**). **No new permissions, no third parties, no new uploaded fields**; the one new local key `sfPartnerOfficial` is written only by a successful (not yet enabled) mirror refresh.
- **Synced the 40th signal, "third-party downloader wrapper"** (weight 40, suspicious tier, excluded from combination escalation; `src/data/wrapper-terms.js`): brand in the title + not official / not a trusted download platform / not flagged for impersonation + a download entry + at least two of four semantic evidence classes; vendor names are not enumerated, only role words; clean-channel wording ("local / normal / direct download") raises the bar to three classes, with no blanket exemption.
- **Synced the button-level download entry audit**: `src/domain/entry-audit/index.js`, `src/app/content/entry-audit/index.js` and `src/data/entry-audit-data.js` separate direct / wrapper / fake / unknown entries by "label is a clue, destination is the proof", detecting redirect parameters, cross-vendor destinations, ad containers, overlays and JS pseudo links; the result is only a per-domain summary for this analysis (`entryAudit`, never stored or uploaded); whitelisted sites (Huajun, ZOL and similar) are scanned and badged too, and clicking a wrapper / fake entry asks for an in-page confirmation first (cancel / continue); template pages with no confirmed direct link and mostly bad entries (`allBad`) score 40.
- **Synced the archive header probe**: for a page's own direct archive links only (netdisks and private addresses skipped, at most three per page) the background sends one read-only `Range: bytes=0-511` GET (no cookies, no Referer, 1.2 s timeout, the rest of the body cancelled after 512 bytes) and verifies ZIP / RAR4 / 7z / RAR5 / GZIP magic bytes and encryption flags (ZIP bit0, RAR4 0x0080 / 0x0004) locally; whole-page "extraction password / code" text no longer hits, and netdisk extraction codes return to the netdisk-distribution signal.
- **Synced the shared scoring caps**: `noahKit` + `runtimeDownload` share 50, `brandedExe` + `brandedSoftSite` share 20, `payloadNamePattern` + `doubleExt` share 40; single-signal scores, weights and combination escalation unchanged.
- **Synced signal order, copy and bundled list**: the 40 signals follow the documented order with unified wording; Settings copy is trimmed; the partner official-site snapshot is still the 249,763-entry clean from 2026-10-24.
- **Tests and gates**: new `tools/test-entry-audit.js` (21 checks) and `tools/test-archive-probe.js` (21 checks); `test-grayware` 48 checks; Firefox gates **86/86** (Chromium **123/123**). **No new permissions, third parties, uploaded fields or local storage keys**; the only new network behaviour is a single 512-byte range read of a direct archive link on the page itself.
- **Auto-learned download blocklist filename fix**: the stored file sample is percent-decoded before saving (`setup%e7%bd%91…` → `setup网易云音乐…`) and, when too long, shortened with the extension kept (80-character cap: `head….exe`), so a Chinese-named `.exe` is no longer cut to `.ex`; legacy entries are refreshed when the domain is really blocked again (`updateFrom`) and repeated sniff hits leave the sample alone; only the local `dlBlacklist` `sample` field changes — matching and blocking are untouched. Entries also carry a **landing page** `fromPage` (host + path only, no query or hash, at most 120 characters): Settings shows the specific page (e.g. `es.wlygrowth.com/Music163.html`) when present and falls back to the host for legacy entries; display only — never used for matching or domain inheritance (refreshed on a real blocked download, not overwritten by repeated sniff hits).
- **Search-result site badges (read-only, judged before you open a result)**: new `src/data/serp-labels-config.js`, `src/domain/serp-labels/index.js` and `src/app/content/serp-labels/{index,feedback}.js` — active only on the result pages of listed search engines (Bing / Google / Baidu / Sogou / 360 Search / DuckDuckGo / Yandex / Yahoo / Ecosia / Startpage / Brave). Each result host is graded without opening it: a blocklist hit (cloud / built-in / custom, exception matrix included) → red "Risk signals present"; a whitelist / exception hit → green "No abnormal signals found yet"; a strong host-only impersonation (L2) or a title claiming an "official website / official platform" on a host that is not that brand's official domain (L3 — skipped when the title also reads like a download portal: download / download site / installer / cracked build etc.) → yellow "Suspicious signals present"; everything else, including legitimate download sites such as Huajun and ZOL and unlisted sites, gets **no badge at all**. Targets are first decoded from engine redirects (Bing `u=a1<base64url>`, Google `q=` / `url=`, DuckDuckGo `uddg=`, Yahoo `RU=`), falling back to the result's displayed URL (e.g. `es.wlygrowth.com/Music163.html`); ad entries are skipped. Official status comes only from the lists and the official-site table, never from the title or domain similarity; the badge is read-only and carries no score and no redirect button. Clicking "Report this site" on the badge opens a panel and automatically runs the L4 lookups (reusing the existing `sf-domain-age` / `sf-icp-verify`, 11 s timeout; the ICP lookup is off by default on this line and follows that switch); only a **second** "Report this site" click inside that panel sends through the existing feedback Worker — only the registrable domain, landing path (no query string), signal class, brand id and those L4 results are included, never the title, snippet, HTML or cookies; the result title is used locally for grading only and is neither uploaded nor stored. New `tools/test-serp-labels.js` (46 checks); the popup's "Report this template site" is renamed "Report this site"; Firefox gates 88/88 (Chromium 125/125). **No new permissions (still 7 APIs + `<all_urls>`), no new third parties, no new request targets, no new local storage keys**.
- Version bumped to **v3.23.16**.

## 🕘 上一版（v3.22.16）：与 Chromium 线同步（内置名单扩容：ICP 豁免 / 假备案号黑名单 / 品牌官网与关键词） / Synced with the Chromium line (expanded built-in lists: ICP exemptions, fake filing blocklist, brand domains and keywords)

**中文**

- **同步 ICP 豁免名单（249 条）**：`src/data/icp-exemptions.js` 的 `ICP_EXEMPT_DOMAINS` 覆盖境外站点、政府 / 教育 / 科研后缀，以及无需中国 ICP 备案的非中国品牌官方域；作用域**只跳过「缺备案号」**，其余维度照常运行。
- **同步占位假备案号黑名单（124 条）**：31 个省级行政区 × `ICP备` / `ICP证` × `10000000号` / `10000000号-1`；新增第 **39** 个评分维度「**假备案号（占位黑名单）**」（权重 30），命中即单独计分且不当作有效备案号（`.cn` 缺备案 18 分照常），权威库确认有备案时不判；全零号码仍由「备案号格式可疑」处理，不重复计分。
- **同步品牌官网与关键词扩容**：白名单目录补入 44 个官方域名（1506 → 1550），品牌词表补入 336 个关键词与拼音（338 → 674）；并同步常用英文词停用词与通用缩写裸域护栏，避免 `rising` / `suning` / `dingding` / `blender` 等新词误伤正常英文域名。
- **其余名单核对**：UGC 平台白名单（50 条，含既有 44 条）、可信下载平台（40 条，含既有 37 条）、品牌 TLD（6 个）与完全信任后缀（5 个）均已覆盖，作用域不变。
- **测试与门禁**：新增 `tools/test-icp-lists.js`（60 项）；FireFox 线门禁 **80/80**（Chromium 线 **117/117**）。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段、不新增本地存储**。
- 版本号同步到 **v3.22.16**。

**English**

- **Synced the ICP exemption list (249 entries)**: `ICP_EXEMPT_DOMAINS` in `src/data/icp-exemptions.js` covers overseas sites, government / education / research suffixes and official domains of non-Chinese brands that need no mainland ICP filing; its scope is **only "missing ICP filing"**, all other signals run as before.
- **Synced the placeholder fake-ICP blocklist (124 entries)**: 31 provinces × `ICP备` / `ICP证` × `10000000号` / `10000000号-1`; adds the **39th** scoring dimension, **"Fake ICP filing number (placeholder)"** (weight 30), scoring on an exact hit without counting as a valid filing (a .cn site still gets the 18-point missing-filing score), suppressed when the authoritative registry confirms a real filing; all-zero numbers stay under "suspicious ICP format" with no double score.
- **Synced more official domains and keywords**: 44 official domains join the whitelist catalog (1506 → 1550) and 336 keywords / pinyin readings join the brand table (338 → 674), together with the common-English stopwords and the bare-domain guard for generic abbreviations so new words such as `rising` / `suning` / `dingding` / `blender` do not flag ordinary English domains.
- **Other lists checked**: the UGC platform allowlist (50 entries, including the existing 44), trusted download hosts (40 entries, including the existing 37), brand TLDs (6) and fully trusted suffixes (5) are all covered with unchanged scopes.
- **Tests and gates**: new `tools/test-icp-lists.js` (60 checks); FireFox gates **80/80** (Chromium **117/117**). **No new permissions, no new third parties, no new network requests, no new uploaded fields, no new local storage.**
- Version bumped to **v3.22.16**.

## 🕘 上一版（v3.21.16）：与 Chromium 线同步（临时对象存储桶检测、名单治理与样本校准） / Synced with the Chromium line (temporary object-storage bucket signal, blocklist governance and calibration)

**中文**

- **同步「临时对象存储桶」评分维度（38 维）**：与 Chromium 线同口径解析页面下载入口（链接 / 脚本 / iframe / meta refresh）中的同源跳转、明文参数与 base64 token；落点为阿里云 OSS 公开 Endpoint（显式清单）时，按桶名形态（0–8）、对象文件名形态（0–8）与页面风险背景（4 / 10）计分。原始上限 26，汇总时受**独立小帽 8**约束；不单独改变页面等级，也不计入组合升级；已备案可信站跳过，纯资源引用、无风险语境的语义桶、清单外/内网 Endpoint 不计分。**不新增权限、消息、网络请求或上送字段**。
- **同步自动学习名单治理**：`via=sniff` 低置信条目默认不再触发下载硬拦截，只参与页面评分；同一地址被独立嗅探命中 **2 次**后升格为可硬拦，真实被拦下载 / 解析器 / 302 观察 / token 解码来源仍直接硬拦；共享对象存储桶级条目过期时间改为 **14 天**（普通域名仍 90 天）。设置页「拦截行为」新增独立开关「**自动学习名单：嗅探条目直接硬拦截**」（`dlLearnHardBlock`，默认关；打开恢复旧行为）。
- **同步样本验收、校准与清单外诊断**：34 个负样本 + 24 个正样本验收（负样本 0/34 被推高、正样本 Δ≥8 19/24=79%、边际贡献 24/24）；修复资源类扩展名判定；`storage.local.sfOssUnlistedProbe` 仅记录清单外 OSS 风格主机名与 Endpoint（最多 30 条，不含完整 URL / 路径 / query / token），不计分、不拦截、不发请求、不上传。
- **测试与文档**：新增 `test-dl-governance`、`test-oss-unlisted`、`test-temp-bucket-acceptance` 等门禁；FireFox 线同步后全量门禁 **77/77**（Chromium 线 **114/114**）。
- 版本号同步到 **v3.21.16**。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段**；新增本地诊断键 `storage.local.sfOssUnlistedProbe`，设置新增 `dlLearnHardBlock`（默认 `false`）。

**English**

- **Synced the "temporary object-storage bucket" signal (38 signals)**: resolves download entries (links, scripts, iframes, meta refreshes) locally through same-origin jump endpoints, plaintext parameters and base64 tokens, identically to the Chromium line. When the destination is an Alibaba Cloud OSS public endpoint from the explicit list, it scores bucket-name form (0–8), object-key form (0–8) and page risk background (4 / 10). The raw cap is 26, reduced by its own **independent cap of 8** at aggregation; it never changes the page verdict on its own and is excluded from combination escalation. ICP-verified trusted sites skip it; pure asset references, neutral semantic buckets without risk context, and unlisted/internal endpoints do not score. **No new permissions, messages, network requests or uploaded fields.**
- **Synced auto-learned blocklist governance**: low-confidence `via=sniff` entries no longer hard-block downloads by default and only contribute to page scoring; an address independently sniffed **twice** is promoted to hard-blockable, while genuinely blocked downloads, resolver / 302 / token-decode sources still hard-block. Shared object-storage bucket entries now expire after **14 days** (ordinary domains stay at 90 days). The Behaviour section gains the switch "**Auto-learned blocklist: hard-block sniffed entries**" (`dlLearnHardBlock`, default off; turning it on restores the old hard-block behaviour).
- **Synced acceptance samples, calibration and unlisted-endpoint diagnostics**: 34 negatives / 24 positives (0/34 negatives raised, 19/24 = 79% positives gained ≥8 points, 24/24 marginal contribution); resource-extension handling fixed; `storage.local.sfOssUnlistedProbe` records unlisted OSS-style hostnames and endpoints only (max 30, no full URL / path / query / token) and never scores, blocks, sends requests or uploads.
- **Tests and docs**: new gates `test-dl-governance`, `test-oss-unlisted`, `test-temp-bucket-acceptance` and others; FireFox gates **77/77** after sync (Chromium **114/114**).
- Version bumped to **v3.21.16**. **No new permissions, no new third parties, no new network requests, no new uploaded fields.** New local diagnostics key `storage.local.sfOssUnlistedProbe`; new setting `dlLearnHardBlock` (default `false`).

## 🕘 上一版（v3.20.16）：与 Chromium 线同步（误报治理 P0–P2 与中档阈值重标定） / Synced with the Chromium line (false-positive reduction P0–P2 and medium-tier recalibration)



**中文**



- **P0 拆掉「单条推断型特征即判危」**：域名仿冒改为分层——强形态 **45 分**、弱形态 **10 分**（页面标题未声称品牌时 **5 分**），非 .cn 站点不再把缺备案的 18 分并入仿冒分；`brandedExe` 40 → **20 分**。只有硬证据（双扩展名 / 盗用备案 / Noah 套件 / 已知投递物 / 可疑载荷文件名）允许单条判危，其余推断型强特征需两条或「1 强 + 其他可疑信号」才升级。新增两条组合升级（脚本集中下载 + 占位按钮 + 反调试/官方话术；黑产指纹 + 任意下载分发入口），保住真实诱导页的拦截。
- **P1 恢复「正常站早退 / 减法」**：`gov.cn` / `edu.cn` / `ac.cn` / `gov.hk` / `gov.tw` 整后缀不参与评分；已取得 ICP 备案佐证（权威库通过，或 .cn 页面有备案号 + 官方核验链接）且域名仿冒未命中时，跳过链接分析、低质量、代码工程化、社工话术、网盘分发等弱内容维度，但仍保留盗用备案、可疑载荷、双扩展名等硬证据；标题未声称品牌且具备老域名 / 备案 / 可信外链或 generator 时，弱维度分值减半且不参与纯弱信号升级；老域名减分门槛改为 365 天，且只被强证据作废、不再被 2 条中风险一票否决。
- **P2 同类证据合并封顶与风险语境门控**：下载分发链（链接分析 / 跨域下载 / 直链可执行 / 网盘 / 脚本集中下载 / 品牌软件下载站）合计封顶 **40 分**；文案类弱维度（社工 / 假冒官方 / 诱饵主题 / 伪造更新 / 友链 / 品牌官方声称）须有仿冒、跨域分发、备案异常或新域名背景，且合计封顶 **20 分**；代码工程化 + 低质量合计封顶 **20 分**；脚本集中下载需跨域端点 / 仿冒 / 新域名语境，网盘分发觉需要风险语境，链接分析占比分只对跨域 / 网盘 / 可疑命名入口计分；短品牌词（≤3）只在整域名标签相等时作为弱信号，子串 / 编辑距离 / 数字形近只在注册域主干匹配。
- **中档单档校准与整数化减半**：设置页没有灵敏度切换入口，运行时固定为 `medium`。中档阈值重标定为 **可疑 40 / 危险 80**（low/high 仅保留 API 兼容、不对外暴露），`vmDetection` 35 → **40 分**（单条即可达到可疑线，但不到危险线）；可信档案「分数减半」改为**向上取整**（如 5 → 3、15 → 8），引擎/阈值/界面均按整数分工作，不出现 0.5 分。
- 版本号同步到 **v3.20.16**。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段、不新增本地存储**；仅本机评分规则、文案说明与测试变化。



**English**



- **P0 removes "one inferred signal = danger"**: domain impersonation is now layered — strong forms **45**, weak forms **10** (**5** when the page title does not claim the brand), and non-.cn sites no longer fold the 18-point missing-ICP score into impersonation; `brandedExe` drops 40 → **20**. Only hard evidence (double extension / stolen ICP / Noah kit / known payload delivery / suspicious payload filename) may trip danger on its own; inferred strong signals need two hits or one strong plus other suspicious signals. Two combination rules were added (central scripted download + placeholder buttons + anti-debug/official wording; grey-market fingerprint + any download distribution entry) so real lure pages are still blocked.
- **P1 restores "early exit / subtraction for normal sites"**: `gov.cn` / `edu.cn` / `ac.cn` / `gov.hk` / `gov.tw` suffixes skip scoring entirely; a site with verified ICP filing (authoritative lookup passes, or a .cn page with a filing number and official verification link) and no impersonation skips weak content dimensions (link analysis, low quality, code engineering, social-engineering wording, netdisk distribution, etc.) while hard evidence such as stolen ICP, suspicious payloads and double extensions still counts. A page whose title claims no brand and has an old domain / filing / trusted external link or generator gets weak dimensions halved and is excluded from weak-only escalation. The old-domain discount applies beyond 365 days and is voided only by strong evidence, not by two medium signals.
- **P2 merges same-evidence dimensions and gates by risk context**: the download distribution chain (link analysis / cross-domain download / direct executable / netdisk / central scripted download / branded software download site) is capped at **40** combined; wording-based weak dimensions (social engineering / fake official / lure theme / fake update / friendly links / brand official claim) require impersonation, cross-domain distribution, filing anomaly or a new domain and are capped at **20** combined; code engineering + low quality are capped at **20** combined; central scripted download needs a cross-domain endpoint, impersonation or a new domain, netdisk distribution needs risk context, and the link-analysis ratio score only counts cross-domain / netdisk / suspiciously named entries; short brand words (≤3) count as weak signals only when an entire domain label matches, and substring / edit-distance / digit-homoglyph matching applies only to the registrable-domain stem.
- **Medium-only calibration and integer halving**: the settings page has no sensitivity switch, and the runtime is always `medium`. The medium thresholds are recalibrated to **suspicious 40 / danger 80** (low/high remain API-compatible but are not exposed), and `vmDetection` moves 35 → **40** (a single hit reaches suspicious, not danger). The trusted-profile score halving now **rounds up** (5 → 3, 15 → 8); engine, thresholds and UI stay integer-only, with no 0.5-point scores.
- Version bumped to **v3.20.16**. **No new permissions, no new third parties, no new network requests, no new uploaded fields, no new local storage.** Local scoring rules, wording and tests only.

## 🕘 上一版（v2.20.16）：与 Chromium 线同步（「其他卸载工具」改名「其他清理工具」并新增 4 款工具） / Synced with the Chromium line ("Other cleanup tools" renamed, four cleanup tools added)

**中文**

- **「其他卸载工具」改名为「其他清理工具」**：「流氓软件清除工具」行的第二张卡、下钻子页标题与说明段落同步更新；子页顶部关于杀毒软件残留清理脚本的警告保持不变。
- **新增 4 款系统清理与维护工具**（接在 HiBit Uninstaller 之后）：Glary Utilities 6 Free、Wise Care 365 Free、LightC、Dism++，每款沿用「说明 / 优点 / 不足 + 前往官网下载」的卡片结构。Glary Utilities 与 LightC 各有两个官网入口，按钮分别指向 `glary-utilities` 主官网与 `lightc.app` 中文官网，两个链接都在卡片下方明文列出；Wise Care 365 与 Dism++ 的按钮直指文档给出的唯一官网链接。整页中英双语文案已补齐（词条随 `tools/i18n_extra.json` 收录并重建词典）。
- 版本号同步到 **v2.20.16**。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段、不新增本地存储**；仅界面文案与静态外链变化。

**English**

- **"Other uninstall tools" is renamed "Other cleanup tools"**: the second card in the "Adware removal tools" row, the subpage title and the intro paragraph are updated; the warning about antivirus cleanup scripts at the top of the subpage stays unchanged.
- **Four system cleanup and maintenance tools added** (after HiBit Uninstaller): Glary Utilities 6 Free, Wise Care 365 Free, LightC and Dism++, each reusing the description / pros / cons / "Download from official site" card layout. Glary Utilities and LightC each have two official links: the button points to the main Glary Utilities page and the Chinese LightC site respectively, and both links are listed in plain text under the card; Wise Care 365 and Dism++ have one official link, so their buttons point directly to it. Chinese and English copy is complete for the whole page (entries live in `tools/i18n_extra.json` and the dictionary was rebuilt).
- Version bumped to **v2.20.16**. **No new permissions, no new third parties, no new network requests, no new uploaded fields, no new local storage.** UI copy and static external links only.

## 🕘 上一版（v2.20.15）：与 Chromium 线同步（云端名单认日期 / 方案页跟随主页面明暗 / 第 21 篇 / 其他卸载工具） / Synced with the Chromium line

**中文**

- **云端名单可以识别版本**：`whitelist.json` / `blacklist.json` 顶层新增 `version`（分发日期 `YYYY-MM-DD`）；Worker 解析后放进响应头 `X-List-Version` 下发，缓存记录也带上版本。设置页手动同步和后台自动同步完成后，都会在状态里显示名单日期（两份日期不同时分别显示白 / 黑日期）。
- **旧名单 / 旧加密镜像拒绝写入**：扩展在本地元数据里记录上次同步的分发日期（`meta.white.version`、`meta.black.version`、`meta.dist`）。拉取候选通道时，若名单或加密镜像快照的日期早于上次更新日期，直接拒绝该通道并继续尝试后续通道；写入前再复核一次，不通过则整轮不写盘。后台自动同步同样带这道护栏，被拒绝时不写盘、不更新上次运行时间。
- **响应头读取**：手动与自动路径都会读取 `X-Data-Source`、`X-List-Version`、`Last-Modified`、`X-Cache-Age`、`X-Data-Stale`；Worker 的 CORS 头已把这些响应头暴露给扩展。标了 `X-Data-Stale: 1` 的旧缓存响应直接拒绝，不再覆盖本地。`Cloud/*.enc` 重新加密生成（信封带上 `version`）。
- **「应急处置方案参考」第 21 篇**：新增《浏览器首页被篡改请看我》（中英双语），方案总数到 22 篇。
- **方案页默认跟随扩展主页面的颜色**：`theme-mode.js` 额外写下已解析结果镜像 `localStorage.sfColorResolved`（light / dark），方案页优先读它；本页明暗开关改为标签页级 `sessionStorage.sfPlansTheme`，打开时清掉旧版遗留的 `localStorage` 覆盖（它曾让页面永久停在暗黑）；监听 `storage` 事件并在切回标签页时补同步，主页面改色立即跟随。
- **英文界面的判据说明不再残留中文**：判据文案唯一真源是 `src/i18n/catalog/facts.js`，但界面词典另存了一份按中文整串查表的副本，5 条更新过的判据说明没有同步。现以事实表为准全量对齐 `tools/i18n_analyzer.json` 并重建 `ui/i18n-en.js` / `content/i18n-content.js`，同时加入一致性门禁（以后改文案漏译文会直接报错）。
- **「流氓软件清除工具」新增第二张卡「其他卸载工具」**（副标题「更加彻底地卸载软件、清除残留」）：顶部是杀毒软件残留清理脚本的警告；收录 Geek Uninstaller、Uninstall Tool、IObit Uninstaller、Revo Uninstaller、Revo Registry Cleaner、Total Uninstall、BCUninstaller、HiBit Uninstaller 共 8 款，右侧按钮统一「前往官网下载」。有两条官网的（Revo、Revo Registry Cleaner、Total Uninstall、BCUninstaller）按钮按文档指向指定链接，并在卡片下把两条官网链接都以明文列出（可点、可复制）。
- 版本号同步到 **v2.20.15**。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段**；新增的本地数据只有界面明暗镜像 `localStorage.sfColorResolved`、方案页开关改为 `sessionStorage`，以及名单元数据里的分发日期字段。

**English**

- **Cloud lists now carry a version.** `whitelist.json` and `blacklist.json` gain a top-level `version` (release date `YYYY-MM-DD`); the Worker passes it in the `X-List-Version` response header and keeps it in its cache record too. After a manual or automatic sync, the settings status line shows the list date (white and black dates shown separately when they differ).
- **Older lists and older encrypted mirrors are refused.** The extension records the last synced release date locally (`meta.white.version`, `meta.black.version`, `meta.dist`). A candidate channel whose list or encrypted snapshot date is older than that is rejected and the next channel is tried; the check is repeated just before writing, and a failed check aborts the whole write. Background auto-sync applies the same guard and does not update its last-run time when rejected.
- **Response headers are read.** Manual and automatic paths read `X-Data-Source`, `X-List-Version`, `Last-Modified`, `X-Cache-Age` and `X-Data-Stale`, and the Worker's CORS headers expose them to the extension. A cached response marked `X-Data-Stale: 1` is rejected instead of overwriting local data. `Cloud/*.enc` snapshots were regenerated with `version` in the envelope.
- **Playbook 21 added**: "浏览器首页被篡改请看我" (browser homepage hijacking), in Chinese and English; 22 playbooks in total.
- **Playbook pages now follow the extension's actual light/dark color.** `theme-mode.js` also writes the resolved mirror `localStorage.sfColorResolved` (light / dark) and the playbook pages read it first. The in-page toggle now writes tab-scoped `sessionStorage.sfPlansTheme`, stale `localStorage` overrides from the old version are cleared on open (they could leave a page stuck in dark forever), and a `storage` listener plus visibility re-sync makes the page follow as soon as the main page changes.
- **No Chinese detection descriptions left in the English UI.** `src/i18n/catalog/facts.js` is the single source for detection wording, but the UI dictionary held a separate copy keyed by the Chinese text, and five updated descriptions were not mirrored. The analyzer dictionary was realigned from the facts table, `ui/i18n-en.js` and `content/i18n-content.js` were rebuilt, and a parity gate was added so a missing translation fails the test run.
- **A second card, "Other uninstall tools", joins "Adware removal tools"** (subtitle: uninstall software more thoroughly and clean leftovers): a warning about antivirus cleanup scripts at the top, then eight tools — Geek Uninstaller, Uninstall Tool, IObit Uninstaller, Revo Uninstaller, Revo Registry Cleaner, Total Uninstall, BCUninstaller and HiBit Uninstaller — each with a "Download from official site" button. Where two official links exist (Revo, Revo Registry Cleaner, Total Uninstall, BCUninstaller), the button points to the link named in the document and both links are shown in plain text under the card.
- Version bumped to **v2.20.15**. **No new permissions, no new third parties, no new network requests, no new uploaded fields.** The only new local data is the UI mirror `localStorage.sfColorResolved`, the tab-scoped playbook override in `sessionStorage`, and the release-date fields in list metadata.

## 🕘 上一版（v2.20.14）：30 秒没选就真的取消 / 备案号只对 .cn 说话 / Auto-cancel after 30 s, ICP filing only for .cn

**中文**

本线与 Chromium 线同步改动：

- **「暂停等确认」30 秒后真的取消，而不是只收走提示条**：以前到点只把页面上的确认条 remove 掉，下载仍停在「已暂停」—— 没有入口、也不会被取消，用户下次在浏览器下载栏点「继续」，文件照样落地，等于假拦截。现在到点 = 没确认 = 不要这个文件：页面先收起提示条，再通知后台取消这条下载并擦除条目，**超时同样计入一次「拦截下载」**。确认条的标题改成「已暂停一个可执行文件下载（30 秒内不选择将自动取消）」，正文注明「需要时请回到页面重新点击下载」。
- **页面关了也不会漏**：暂停成功时就把「这条只等到什么时候」写进 `storage.session`（只存下载 id、到期时刻与来源域名 / 文件名；关浏览器即清空），并挂一个一次性 alarm 兜底；后台页每次唤醒先恢复这批记录、把已经过期的立刻收尾。取消前按原口径复查（`lastError` → `search`）：**已经下完**或**已被 IDM / 迅雷等下载器接走**时不谎报「已取消」，也不计拦截次数，只如实提示「其实已经下完 / 未能取消，请到下载器里取消」。
- **「缺备案号(ICP)」只对 .cn 域名说话**：ICP 备案是**境内注册域名**的法定义务，而代码此前把「已判域名仿冒」也算成「中国语境」，于是对 `app-vivaldi.com` 这类全英文的境外品牌站也要扣 18 分、文案还写「该站点疑似面向国内用户」—— 这是事实错误（代码从来没有用页面语言或服务器位置判断「面向谁」）。现在非 .cn 站点一律不参与这项；依据文案改成「域名以 .cn 结尾（境内注册域名依法需要备案），但页面未找到 ICP 备案号」。
- **非 .cn 的仿冒站那 18 分并入「域名仿冒」**（60 → 78）：不是把分数丢掉，而是换一条理由说同一件事。这样**总分逐点不变**（60 + 18 = 78），「仅域名仿冒、其他信号都弱」的页面仍落在危险线 72 之上，判定分档不漂；卡片上从两条理由变成一条，依据末尾补一句「（该域名未找到 ICP 备案佐证）」。
- **权威备案查询也收窄**：只有「页面自己展示了备案号」「.cn 查不到备案标识」「**.cn 且已判仿冒**」三种情况才发起。境外站点不再把注册域发给国内备案接口白等 8–10 秒，也少一次第三方请求（本线 `icpApiVerify` 仍默认关闭，开启后才按这条口径发起）。
- **设置页「检测与拦截」加了一段说明**：把「国内站点 / 国际站点」的判定差别写清楚（.cn 才要求备案、境外站不按备案计分、仿冒分值 78 是怎么来的、查询在什么情况下发起），各项维度的小字说明同步改写。
- 版本号同步到 **v2.20.14**。**不新增权限、不新增第三方**。新增的本地存储只有一个会话键 `sfDlHolds`（`storage.session`：下载 id、到期时刻、来源域名与文件名，关浏览器即失效）；新增一个一次性 alarm 名字 `sfDlHoldExpire`；网络请求**只减不增**（境外站点不再触发备案查询）。

**English**

Both lines move together:

- **"Paused, waiting for you" now really cancels after 30 seconds** instead of just removing the bar. The old timer only removed the on-page bar; the download stayed *paused* — no entry point, no cancellation — so clicking "resume" in the browser's download list later still delivered the file (a fake block). Now the timeout means "no choice = you do not want this file": the page hides the bar, then asks the background to cancel the download and erase the entry, and **the timeout also counts as one blocked download**. The bar now reads "An executable download was paused (auto-cancelled in 30 s if you do not choose)", with a line telling you to click download again if you still need it.
- **Closing the page no longer skips the cleanup.** When the pause succeeds, the deadline is written to `storage.session` (only the download id, the deadline, the source host and the filename; cleared when the browser closes) and a one-shot alarm is set as a backstop; every time the background page wakes it restores those records and settles anything already expired. Before cancelling it re-checks exactly as before (`lastError` → `search`): if the file **already finished** or was **already taken over by IDM / Thunder / NDM**, it does not pretend to have blocked it, does not count it, and tells you plainly instead.
- **The "missing ICP filing" signal now speaks only about .cn.** An ICP filing is a legal requirement for **mainland-registered domains**, but the old rule also treated "judged as brand impersonation" as mainland context — so an all-English overseas brand site such as `app-vivaldi.com` lost 18 points and was told it "appears aimed at mainland users", which is simply false (the code never inferred the audience from page language or server location). Non-.cn sites are no longer scored here, and the wording now says what is actually checked: "the domain ends in .cn (mainland registrations must file), but no ICP filing number was found".
- **Those 18 points moved into "domain impersonation" (60 → 78) for non-.cn sites** — same fact, one reason instead of two. The **total score is unchanged point for point** (60 + 18 = 78), so pages flagged for impersonation alone still sit above the 72 danger line and no verdict tiers shift; the card now shows a single reason, with "(no ICP filing corroboration for this domain)" appended to the evidence.
- **The authoritative filing lookup is narrower too**: it now runs only when the page shows a filing number, when a .cn site shows no filing marker, or when a **.cn** site is judged an impersonation. Overseas sites are no longer sent to a mainland filing API (saving the 8–10 s wait and one third-party request); on this line `icpApiVerify` is still off by default, so the lookup only happens after you switch it on.
- **Settings → Detection & blocking gained a paragraph** explaining the domestic / international split (.cn-only filing checks, why overseas sites are not scored on filing, where the 78 comes from, and when the lookup runs); the per-dimension descriptions were rewritten to match.
- Version bumped to **v2.20.14**. **No new permissions, no new third parties.** The only new stored value is a session key `sfDlHolds` (`storage.session`: download id, deadline, source host and filename — gone when the browser closes); one new one-shot alarm name `sfDlHoldExpire`; network requests only went **down** (overseas sites no longer trigger a filing lookup).


## 🕘 上一版（v2.19.13）：工具页每行都有说明 / 方案页跟随扩展明暗

**中文**

本线与 Chromium 线同步改动：

- **「急救与工具」的四个中框，左侧真的写上了说明**：每一行都讲清「什么情况点这里、该读哪一篇方案」——急救工具（读第 9、10 篇；只是怀疑感染就读第 17 篇）、流氓软件清除（第 13 篇）、在线分析（可疑文件交给多引擎）、反勒索（不要关机、不要装新杀毒、已有杀毒别扫描、别轻易付赎金）。文字位从「空占位」改成固定宽（188～232px）的竖排块（一行小标题 + 1～2 段正文），四行同宽；并排断点从 1100px 提到 1500px，窄屏仍退回上下排。
- **「应急处置方案参考」的说明写在方框与卡片之间**：新增 `.hub-aside` 把「说明文字 + 方案卡」包成一组，整组靠右、顶边与第一行平齐；方案卡照旧是纯 `<a>` 外链卡、不在方框里。
- **银狐急救的卡片顺序调回来了**：火绒恶性木马专杀 → Kaspersky Virus Removal Tool → SilverFoxCleaner → 360 系统急救箱（两张 360 直链卡跟着它一起走）。
- **「应急处置方案参考」现在跟随扩展的明暗**：这几个静态页原来跟的是**系统**深浅（`prefers-color-scheme`），扩展选了暗黑、文档页却亮着。现在每页多一个 `theme.js`（这套页唯一的脚本，`<head>` 里同步加载，首帧就定色），按扩展的 `colorMode` 上色（黑暗 / 明亮 / 跟随系统 / 反转系统都照算）。页首另有一枚 `☾ 暗黑 / ☀ 明亮` 开关，**只改这一组静态页**（写 `localStorage.sfPlansTheme`），不碰扩展设置；打印仍一律白底。
- 版本号同步到 **v2.19.13**。**不新增权限、不新增第三方、不新增网络请求**；新增的本地存储只有方案页自己的 `sfPlansTheme`。

**English**

Both lines move together:

- **Every row of "Rescue & tools" now explains itself** — when to click it and which playbook to read (9/10, or 17 if you only suspect an infection; 13 for adware; online analysis for suspicious files; the ransomware no-shutdown / no-new-antivirus / no-payment rules). The label slot became a fixed-width column (188-232 px) with a small heading and one or two paragraphs, so the four rows stay the same width. The side-by-side breakpoint moved from 1100 px to 1500 px.
- **The "Emergency playbooks" note now sits between the box and the card**, in a new `.hub-aside` wrapper pushed to the far right and level with the first row. The card is still a plain `<a>` outside the box.
- **The rescue cards are back in their original order**: Huorong trojan killer → Kaspersky Virus Removal Tool → SilverFoxCleaner → 360 System Rescue Box, with its two direct-link cards.
- **The playbooks now follow the extension's light/dark setting** instead of the operating system's. One `theme.js` per page (the only script there, loaded synchronously in `<head>`) colors it from `colorMode`, covering dark / light / follow-system / inverted-system; the `☾ Dark / ☀ Light` button in the header changes these static pages only (it writes `localStorage.sfPlansTheme`) and never the extension setting. Printing stays white.
- Version bumped to **v2.19.13**. No new permissions, third parties or network requests; the only new stored value is the playbooks' own `sfPlansTheme`.

## 🕘 上一版（v2.19.12）：急救与工具扩成四张卡，方案库与工具清单中英双语

**中文**

本版把 Chromium 线冻结前的界面改动整体移植到本线（行为、版式、门禁口径一致），两线版本号自此对齐：

- **「急救与工具」从两张卡扩成四张**：在「银狐急救」「流氓软件清除」下方新增「应急处置方案参考」与「其他急救工具」，两行两列、四块同宽同高；窄屏自动退回一列。
- **应急处置方案参考（新）**：22 篇按场景整理的处置步骤，每篇一页、页面之间可互跳；全部由 `ui/plans/*.txt` 经 `tools/plans_build.py` 生成自包含静态页（内嵌样式、零脚本、零外链）。**每篇都有英文版**（`xxx.en.txt` → `xxx.en.html`，另有 `index.en.html` 目录）——扩展页在 `moz-extension://` 下同样不启用浏览器内置翻译，所以英文版必须是生成期产出的另一份页面，不能指望用户自己翻。
- **其他急救工具（新）**：12 件——Ventoy、FirPE、Kaspersky Rescue Disk、Dr.Web LiveDisk、奇安信顽固病毒专杀、Dr.Web CureIt!、ESET Online Scanner、F-Secure Online Scanner、HitmanPro、Emsisoft Emergency Kit、Microsoft Safety Scanner、Trellix Stinger。沿用「银狐急救」的卡片结构、下载与复制直链逻辑（清单单一来源在 `ui/options/rescue/tools.js`）：7 件有官方固定直链，点按钮即下载；Microsoft Safety Scanner 点按钮时后台先读微软下载页、再把 LinkId 跳转跟到带版本号的直链，然后从 `definitionupdates.microsoft.com` 下载（32 位是同版本换 `arch=x86`，两条直链都明文显示、可一键复制）；Trellix Stinger 直接下载 `downloadcenter.trellix.com` 的固定文件（64 位默认，32 位同为明文直链）；只有 Ventoy / FirPE / Dr.Web CureIt! 走普通外链。**整页文案（含 ESET 使用步骤）随语言开关切换中英文**。
- **首次安装时问一句装法**：首次安装（`reason === 'install'`）后第一次打开设置页，弹一条「先确认一下安装方式」——从 AMO 安装的版本由浏览器自动更新，通过 about:debugging 临时加载的版本重启即消失；点「确定」跳到「关于」并把版本行闪两下，点「取消」或 Esc 只关窗。一辈子只弹一次。
- **关于页的分隔线改成虚线**：实线太像表格，虚线读作「分段」；亮色主题下同样是深色虚线。
- **再加两张入口卡：在线分析平台 / 反勒索平台**：前者收录 14 个多引擎扫描与沙箱服务平台（含个人开发者维护的 BrewTotal）（VirusTotal、微步云沙箱、ANY.RUN、卡巴 OpenTIP、VirScan、Jotti、奇安信 / 360 / 深信服 / 安恒云沙箱、Hybrid Analysis、国家计算机病毒协同分析平台、OPSWAT MetaDefender），后者收录 9 个勒索家族查询与解密工具库（NoMoreRansom、ID Ransomware、VenusEye、360 / 奇安信勒索搜索、Avast / Emsisoft / 卡巴解密器、Bitdefender Labs）。两页沿用「其他急救工具」的卡片结构（介绍 / 优点 / 不足 / 登录要求），右侧按钮在新标签页打开官网；**纯静态外链、零脚本、不进下载表**。文案中英双语，末尾另有「不要支付赎金」提醒。
- **隐私面没有变化**：不新增权限（仍是 7 项 API + `<all_urls>`）、不新增第三方、不新增上送字段。新增的下载目标只有这 12 件工具的官方域名，且**只在你点按钮时请求**；新增的本地键只有一个布尔 `storage.local.sfEnvPromptPending`。

**English**

This release ports the Chromium line's pre-freeze UI work to this line (same behaviour, layout and gate criteria); both lines now share one version number:

- **"Rescue & tools" grows from two cards to four**: "Emergency playbooks" and "Other rescue tools" join "Silver Fox rescue" and "Adware cleanup", in a two-by-two grid of equal cards that collapses to one column on narrow screens.
- **Emergency playbooks (new)**: 21 scenario-based guides, one page each, cross-linked. Every page is generated from `ui/plans/*.txt` by `tools/plans_build.py` into a self-contained static page (inline CSS, no scripts, no external assets). **Each guide also has an English edition** (`xxx.en.txt` → `xxx.en.html`, plus an `index.en.html` index) — built-in browser translation is disabled on `moz-extension://` pages too, so the English edition has to be generated, not left to the reader.
- **Other rescue tools (new)**: ten tools — Ventoy, FirPE, Kaspersky Rescue Disk, Dr.Web LiveDisk, Qianxin, Dr.Web CureIt!, ESET Online Scanner, F-Secure Online Scanner, HitmanPro and Emsisoft Emergency Kit. They reuse the Silver Fox card, download and copy-link logic (one catalogue in `ui/options/rescue/tools.js`): seven have fixed official links and download on click, while Ventoy, FirPE and CureIt! only offer a download page and open as ordinary external links. **The whole section switches between Chinese and English with the language setting**, ESET's step-by-step instructions included.
- **A one-time install-method prompt**: after a fresh install (`reason === 'install'`), the first settings visit asks how the add-on was installed — AMO builds update themselves, while a temporary load via about:debugging disappears on restart. "OK" jumps to About and flashes the version row; "Cancel" or Esc just closes. It appears once, ever.
- **About-page separators are now dashed**: solid lines read like a table, dashed ones like section breaks; light theme uses a dark dash.
- **Two more entry cards: "Online analysis" and "Ransomware help".** The first lists 14 multi-engine scanning and sandbox services, BrewTotal included (VirusTotal, ThreatBook, ANY.RUN, Kaspersky OpenTIP, VirScan, Jotti, Qianxin / 360 / Sangfor / DBAPPSecurity sandboxes, Hybrid Analysis, the national collaborative platform, OPSWAT MetaDefender); the second lists 8 ransomware family lookups and decryptor libraries (NoMoreRansom, ID Ransomware, VenusEye, 360 and Qianxin search, the Avast / Emsisoft / Kaspersky decryptors). Both reuse the "Other rescue tools" card layout (overview, pros, cons, sign-in requirements) and the button opens the official site in a new tab. They are **plain static links with no script and no download-table entry**, bilingual, with a "do not pay the ransom" reminder at the end.
- **No privacy-relevant change**: no new permission (still 7 APIs + `<all_urls>`), no new third party, no new uploaded field. The only new download targets are the ten tools' official hosts, requested **only when you click**; the only new stored value is a boolean `storage.local.sfEnvPromptPending`.

## 🆕 本次更新（v2.17.12）：更新检查只问 Firefox Add-ons

**中文**

上一版（v1.17.12）把扩展内的更新检查整块停用了，理由是本线安装包必须经 AMO 签名、更新只能由商店推送。本版把它恢复成**一条通道、两枚开关**，并把在本线没有意义的部分全部去掉：

- **只留 `Firefox Add-ons`**：点「从 Firefox Add-ons 检查更新」向 AMO 的公开接口（`addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/`）读一次 `current_version.version`，与本机 `manifest.json` 比对。只读公开版本号，不上传任何本地数据、不下载安装包。
- **「自动检查更新」默认开启，「检查到更新时发送系统通知」默认关闭**：前者每 6 小时读一次 AMO 的公开版本号（无上送、无安装包，可在同一处一键关掉，关掉后一个请求都不发）；后者只在查到新版本时弹一条本机通知，同一版本只提醒一次。
- **去掉「从 GitHub 检查更新」**：Firefox 没有 Chromium 那种「开发人员模式」——临时载入的扩展重启即失效，日常只能装 AMO 签名版、由浏览器自动更新。再从 GitHub 找一个「版本号更高但装不上」的包，只会误导用户。
- **去掉「本地版」整行**（GitHub / Gitee / 蓝奏云三个下载入口与提取码提示）：同理，本线没有「手动替换文件」这种用法。
- **去掉「检查环境」按钮**：它原本回答「商店安装还是开发人员模式」，而 Firefox 根本不向扩展透露这件事（要 `management` 权限）；结论对用户也没有可执行的动作。
- **扩展商店那一行只保留事实**：「经过 Mozilla 审核、一键安装、由 AMO 自动推送更新」，不再比较「哪个版本更新、请自行选择」——本线只有一条安装途径。
- **网络请求变多了，但只在你自己打开开关之后**：默认状态下请求清单与 v1.17.12 完全一致；多出来的只有 AMO 版本号查询这一条，且只在对应开关打开或你点按钮时发生。详见 PRIVACY §4.3、§4.4。

**English**

v1.17.12 removed the in-extension update checker because installs on this line must be signed by AMO. This release restores it as **one channel with two switches**, and drops everything that has no meaning on this line:

- **Firefox Add-ons only**: "Check on Firefox Add-ons" reads `current_version.version` from AMO's public API (`addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/`) and compares it with the local `manifest.json`. Only a public version number is read — nothing local is uploaded and no installer is downloaded.
- **"Auto check" is ON by default, "notify me when an update is found" is OFF**: the former reads AMO's public version number every 6 hours (no upload, no installer) and can be switched off in the same row — once off, no request is made; the latter only shows a local toast, once per version.
- **"Check on GitHub" is gone**: Firefox has no Chromium-style developer mode — a temporarily loaded extension disappears on restart, so day-to-day use is the AMO-signed build updated by the browser. Offering a newer GitHub package that cannot be installed only misleads.
- **The "Local build" row is gone** (GitHub / Gitee / Lanzou download entries and the extraction-code hint): same reason, there is no "replace files by hand" workflow here.
- **The "Check environment" button is gone**: it answered "store install or developer build?", something Firefox never discloses (it would need the `management` permission), and the answer gave the user nothing to act on.
- **The store row now states facts only**: reviewed by Mozilla, one-click install, updated by AMO — no more "which version is newer, pick one", because there is only one way to install here.
- **The only new request is the AMO version lookup**, made on a 6-hour timer while "auto check" is on (the default) or when you press the button. It reads a public version number only — nothing local is uploaded and no installer is downloaded. See PRIVACY §4.3 and §4.4.

## ✨ 功能

> 🛈 **更新检查在 v2.17.12 恢复为「Firefox Add-ons」一条通道**：一枚「自动检查更新」（**默认开启**）与一枚「检查到更新时发送系统通知」（默认关闭）；「从 GitHub 检查更新」「检查环境」「本地版」在本线已下线（Firefox 没有开发人员模式）。下文凡提到这些开关的地方，均以此为准；云端名单同步（手动按钮 + 每 24 小时自动、可关）不受影响。

### 总览：这个扩展做了什么

| 模块 | 你能看到的功能 | 默认状态 | 是否联网 |
|---|---|---|---|
| **本地检测引擎** | 41 个加权检测维度（全部可独立开关、可调权重）：域名仿冒（333 条品牌关键词，走「精确匹配 / 编辑距离」与「重排 / 插字 / 分片拼接 / 数字形近」两条独立判定线）、缺/盗用/伪造 ICP 备案、域名年龄、代码工程化程度、AI 生成痕迹、链接跨域、双扩展名、密码压缩包、NOAH 投递组件、运行时取链、伪造更新、钓鱼话术，以及 2026-11-24 新增的 8 项「诱导下载 / 灰产推广」维度（占位下载按钮、脚本集中下载地址、多平台共用同一安装包、下载链接运行时改写、品牌冒充并声明官方身份、备案号格式可疑、黑产基础设施指纹、反开发者/反审查）；给出风险分与逐项理由 | 开启 | 否（纯本地） |
| **拦截与处置** | 按风险分分三级（安全 / 可疑 / 危险）：页面顶部横幅、警告浮层、**禁用页面全部下载与跳转链接**、系统通知；任意元素（`a`/`button`/`div`）上的下载入口拦截，含 `window.open`、`a.click`、`blob:`、`location` 跳转、`meta refresh`、`Content-Disposition: attachment` 自动下载；拦截浮层给三个出口：离开此网站 / 继续访问（仍拦截下载）/ **访问正确的页面** | 开启 | 否 |
| **分析闸门（判定前默认拒绝）** | 页面加载完成但判定尚未出来时，本页下载与下载跳转**先被阻止**（页面顶部常驻一条提示横幅），已进入浏览器的下载先**暂停**（条目留在下载栏、显示「已暂停」，不是取消），页面上的下载入口同时置灰（降低误点冲动），顶部横幅为深红警示色；判定安全则**自动恢复同一条下载**（继续传输，不重新发请求），判定危险则取消并擦除，判定超时（11 秒未出结论）则保持暂停、由你在下载栏自行恢复或删除。**不依赖「自动拦截下载」开关**。SPA（`pushState` 换路由）也会重新起闸并重判，旧路由的迟到结论按代数丢弃 | 开启 | 否 |
| **下载授权（每页 / 每站首次确认）** | 高危文件（exe / msi / zip / dmg / 网盘）**不再享受白名单豁免**：没有对应点击就自己开始的下载先暂停，并在右下角弹一条不阻塞页面的确认条（保持拦截 / 继续下载），「继续下载」是**恢复同一条下载**（续传，不重新发请求、文件名与 Referer 都保持原样）；本页确认一次即授权整页（刷新即失效），同站**第一次**下载可执行文件时必须再确认一次（按注册域记账、本机保存 180 天、点「保持拦截」不记账）；鉴定为「用户意图」而放行时，左下角显示一条 10 秒自动关闭的轻提示（可点「知道了」提前关），让你知道扩展看见了这次下载 | 开启 | 否 |
| **六类名单 + 三层例外** | 云端 / 内置 / 自定义，各有黑、白两份；**任意黑名单 > 任意白名单**；另有**三层例外**（云端 / 内置 / 自定义）可按优先级推翻对应层级的黑名单；支持域名级、`*` `?` 同级别通配、以及「域名/路径」条目 | 内置名单开启 | 否（查表在本地） |
| **云端黑 / 白名单** | 「关于 → 从云端更新名单」手动同步作者维护的名单；Worker 优先读 GitHub、失败回落 Gitee，扩展侧再按 GitHub raw → Gitee raw 逐级兜底（第三方公共反代自 2026-11-29 起全部停用）。**自 v1.14.10（2026-11-28）起，该行右侧多一枚「自动更新」开关（默认开）**：打开时后台每天自动同步一次（只走云端接口，两份名单同时成功才写盘），关掉后回到纯手动 | 开关默认开启（每 24 小时一次） | 是（自动同步时） |
| **威胁情报（可选）** | VirusTotal、URLhaus、NetAPI、Google Safe Browsing 四项，命中后横幅显示依据；VT 可展开逐引擎检出。另有 FoxAPI（银狐防护云端名单）：不显示横幅，仅作评分判据（未收录 +45 分） | 关闭 | 是（开启后） |
| **社区黑名单（可选）** | OpenPhish、PhishDestroy、HaGeZi TIF、uBlock Origin - Badware risks、Dandelion Sprout 五份，每日自动更新，本地比对；后三份用布隆过滤器位图 | 关闭 | 是（开启后） |
| **银狐急救** | 360 急救箱 / 火绒专杀 / KVRT / AdwCleaner / SoftcnKiller / **SilverFoxCleaner（自制银狐专杀，试验阶段）** 的官方下载与查杀顺序引导；hosts 修复、关闭内存完整性等分步说明 | 可用 | 是（点击时） |
| **应急处置方案参考** | 22 篇按场景整理的处置步骤，**每篇都有英文版**；由本机 `ui/plans/*.txt` 生成同名自包含 `.html`（内嵌样式、零脚本），方案页之间用普通超链接互跳，格式见 `ui/plans/README.md` | 可用（随扩展内置） | 否（纯本地页面） |
| **其他急救工具** | Ventoy、FirPE、Kaspersky Rescue Disk、Dr.Web LiveDisk、奇安信顽固病毒专杀、Dr.Web CureIt!、ESET / F-Secure Online Scanner、HitmanPro、Emsisoft Emergency Kit、Microsoft Safety Scanner、Trellix Stinger、Gridinsoft Trojan Killer 共 13 件，复用「银狐急救」的卡片与下载 / 复制直链逻辑（清单单一来源在 `ui/options/rescue/tools.js`）；**整页支持中英双语** | 可用 | 是（点击时下载或打开官网） || **其他急救工具** | Ventoy、FirPE、Kaspersky Rescue Disk、Dr.Web LiveDisk、奇安信顽固病毒专杀、Dr.Web CureIt!、ESET / F-Secure Online Scanner、HitmanPro、Emsisoft Emergency Kit 共 10 件，复用「银狐急救」的卡片与下载 / 复制直链逻辑（清单单一来源在 `ui/options/rescue/tools.js`）；**整页支持中英双语** | 可用 | 是（点击时下载或打开官网） |
| **在线分析平台 / 反勒索平台** | 14 个在线多引擎扫描与沙箱服务、9 个勒索家族查询与解密工具库，沿用「其他急救工具」的卡片结构（介绍 / 优点 / 不足 / 登录要求），右侧按钮只在新标签页打开官网；**纯静态外链、零脚本**，整页中英双语 | 可用 | 是（点击时打开官网） |
| **统计与界面** | 拦截/告警计数、近期记录、逐站评分；**黑暗 / 明亮 / 跟随系统 / 反转系统**四种明暗模式 + 5 套配色（classic / gold / neon / mist / space，另有隐藏彩蛋）+ 自定义主题导入、自定义背景、字号缩放；规则与名单可导出为 JSON 或导入他人分享的配置 | 开启 | 否 |
| **反馈与上报** | GitHub / Gitee Issue 预填、邮件反馈（经自建 Worker）、把自定义名单发给作者 | 需手动点击 | 是（点击时） |
| **版本更新**〔v2.17.12：只问 Firefox Add-ons〕 | 版本行一枚按钮「从 Firefox Add-ons 检查更新」，读 AMO 公开接口的 `current_version.version`；右侧两枚开关「自动检查更新」（**默认开**，每 6 小时查一次）与「检查到更新时发送系统通知」（默认关，同一版本只提醒一次）。查到新版本弹「发现新版本」窗；「扩展商店」一行给出 AMO 详情页。「从 GitHub 检查更新」「检查环境」「本地版」在本线已下线（Firefox 没有开发人员模式，无法手动替换安装包）。 | 自动检查默认开、通知默认关 | 是（每 6 小时查一次 AMO 版本号） |

> 一句话：**判定永远在本机做**；联网只用于「取公开名单 / 公开版本号」这类取数，且分成三类——默认关闭（威胁情报、社区名单）、必须你点一下（手动同步、反馈、工具下载、AMO 版本查询）、以及**可一键关掉的自动开关**（云端名单自动更新默认开；AMO 自动检查默认开）。
>
> **v2.17.12 口径**：默认装好后，本线有**两枚**不等点击就发起的周期请求 —— 每 24 小时同步一次云端名单（默认开，可关），以及每 6 小时向 AMO 读一次公开版本号（默认开，可关）。两者都只读公开数据，关掉即停；手动点「从 Firefox Add-ons 检查更新」则任何时候都能立刻查一次。

### 一、本地检测与拦截（默认全部开启）

- **实时网页分析**：解析 DOM 结构、下载入口、话术特征，而不是只比对域名黑名单。
- **判定顺序（先名单、后联网）**：先查六类名单（云端 / 扩展内置 / 自定义，各有黑、白两份）与三层“例外”（云端 / 内置 / 自定义，可推翻对应层级的黑名单），命中即按名单处理，均为本地查表、毫秒级，不发起任何外部请求；未命中才**并行**查询 ICP 备案与域名年龄，并保证**页面加载完成后 5 秒内**给出结论（超时即以现有信息判定，ICP / 年龄仅作加分项）。
- **名单优先级（宁可杀错，不可放过）**：**任意黑名单 > 任意白名单**；同色内部按 **云端 > 扩展内置 > 自定义** 归因。即同一域名只要出现在任一黑名单里就判危并拦截，即使同时出现在白名单里也不豁免——避免远端可变的云端白名单被误加或投毒后开出一条绕过样本 IOC 的通道。该顺序在页面判定、评分引擎、下载拦截三条链路上完全一致。
- **三层「例外」（2026-11-23）**：白名单只能「在没有任何黑名单命中时」生效，压不住误报；例外则是**能主动推翻黑名单**的放行层，判定顺序为 **云端例外 > 云端黑名单 > 扩展内置例外 > 扩展内置黑名单 > 自定义例外 > 自定义黑名单 > 三档白名单**。三层各管一件事：**云端例外**由作者随云端名单下发，用来热修「云端通配误伤知名企业官网」这类大面积误报（不必等发版）；**内置例外**写死在 `rules/iocs.js` 的 `EXCEPTION_DOMAINS`，处理内置黑名单的已知冲突；**自定义例外**在「规则与名单 → 自定义恶意域名黑名单」页里由用户自己填，用来拯救被自己写错的黑名单误伤的站点。刻意**不**让用户例外推翻云端/内置黑名单——否则钓鱼站只要诱导用户点一次「信任」就能突破整条防线。例外同样支持精确 / 后缀 / 通配 /（云端例外还支持）路径，但不允许通配顶级域：它是放行侧，一条写宽的例外等于给半个互联网开免检通道。三种途径的具体写法、操作步骤与排查方法见下文《🩹 如何添加例外》。
- **名单粒度（域名 / 链接两级）**：云端黑、白名单都支持纯主机名（`example.com`，覆盖该域名及其全部子域）与「主机名/路径」（`wwavz.lanzout.com/b01giikddg`）两种写法，后者只对匹配的链接及其子路径生效（前缀须落在 `/` 边界，`/b01giikddg2` 不命中；只比对 pathname，忽略查询串与锚点）。路径条目在**页面判定与下载拦截**两条链路上同时生效，适合「只信任某个网盘分享链接、同站其它页面照常检测」的场景。
- **多维加权评分**：官方域名早期退出、ICP 备案核验、域名仿冒检测（编辑距离 / 去连字符比对）、代码工程化与 AI 生成痕迹评估、诱导下载链路（占位按钮 / 脚本集中下载地址 / 多平台共用安装包 / 运行时改写）等 41 个可独立开关的检测维度。
- **域名仿冒：两条独立判定线（v1.13.6）**：判定顺序为「例外域名 / 官方域 / UGC 托管免判 → 品牌方自有域名豁免 → 权威备案跳过 → **basic**（段精确匹配、子串包含、编辑距离 typo、去连字符；最准，60 分；段精确匹配对「通用行业缩写 + 裸域」不计分，见下一条）→ **变体分支**（同一批品牌词另算字母多重集：纯重排、品牌词 + 2~3 个非构词词缀的字母、被连字符拆开的品牌词拼接后一致；45 分）→ **子串包含**（品牌词整段嵌在更长的标签里、前后只是填充片段；30 分）」。三级是**取最高并短路**的关系：basic 命中就不再跑后两级，一页只会出现一条「域名仿冒」理由，从结构上排除「两条线各加一次分」的双计。后两级一律标记为 soft，**不参与**「强特征组合升级」，所以单条近似拼写不会直接把页面判死（`webchat.com`、`deepseeker.com` 这类英文词撞车因此仍是 0 分）。两条线共用**同一道豁免闸门**（例外域名 / 官方域 / 内置白名单通配 / UGC 托管）与**同一份英文词排除表**，改一处两边同时生效；变体分支**不是独立维度**，跟随「域名仿冒」这一个开关，控制面板里没有单独入口。
- **数字形近（v1.13.6）**：把数字当成「一个字符的多种读法」而不是固定置换 —— `1` 既可以是 `l`、也可以是 `i`，`5`→`s`、`3`→`e`、`4`→`a`、`0`→`o`、`7`→`t`、`2`→`z`、`6`/`9`→`g`、`8`→`b`。判据很紧：**与品牌词等长 + 非数字位置逐字相同 + 数字顶替 1~2 处**，命中按 typo 计 60 分。修的是 `ba1du.com` 这类漏报：旧逻辑只把 `1` 折成 `l`，得到 `baldu`，与 `baidu` 首尾都咬不住（LCP/LCS 均 2），typo 的 `max(lcp,lcs) ≥ 4` 与变体分支的 `lcp ≥ 3` 双双失效，结果为 0 分；现在 `ba1du` / `b41du` / `al1pay` / `x1aomi` / `app1e` 均判危。反向不认：`hao123` / `51job` / `12306` 这类自带数字的品牌或普通域名不受影响（品牌词自己的数字位不参与替换）。它与 typo 同属「拼写对不上」，「访问正确的页面」照旧能反查官网（`ba1du.com` 会直接给出 `baidu.com`）。
- **本轮顺带修掉的四个既有问题（v1.13.6）**：① `normalizeHomoglyph` 会把 `deepseek10` 折成 `deepseeklo`、`deepseek2026` 折成 `deepseek2o26`，原本「品牌词 + 数字」的子串判定在剥掉数字后只剩 `lo` / `2o26` 这种**假剩余**，整条规则失效（只剩变体分支的 45 分）—— 改为**原始标签与形近折叠标签各扫一遍**（两组相同时只扫一遍，不做双倍开销），`deepseek10` 回到 60 分；② 剥首尾词缀的判断用了严格 `>`，`deepseekcn` / `deepseekapp` / `deepseekvip` 剥完与品牌词等长却被判「没有变化」而停在 45 分，改成 `>=` 后回到 60 分；③ typo 分支的两条结构护栏（`lcp ≥ 2`、`d=2` 要求两端咬合）实测把 900 个单字符变异样本漏掉 205 条（23%，含 `eepseek` / `aipay` / `penai` / `wchatpay`），**全部撤回**，改用「常用英文词排除表」治理 `discard.com` / `webchat.com` 这类真英文词误报：词表由 `tools/test-brand-variant.js` 拿 9424 个 google-10000-english 词离线扫描生成，只收**实测撞上**的词（当前 69 个），跑完 0 误报；④ 窗口拼接把 `my-deep-seek-app` 这类「品牌词 + 站点性质词」判成 45 分，改为按「品牌词之外还剩什么」分档 —— 只剩 `my` / `the` / `app` / `tool` / `open` / `fan` 这类词时降为 **30 分**（单独够不到可疑线 42），有实义词（`cnds-deep-seek-harness`）仍是 45 分。
- **ICP 权威核验：从「阻塞换源」改成「对冲 + 迟到重判」（v1.13.6）**：「盗用他人备案号」55 分必须同时满足「权威库查询成功 + 本域名无记录 + 页面展示了备案号」，**任何一次查询失败都等于这条规则静默失效**——这正是 `ai.deekseep-e.com.cn` 长期只有 45 分（仅变体分）的原因。实测两个公共接口的真实行为（本机多轮）：① `uapis` **有备案** 70~200ms 就回 `200 + serviceLicence`，**无备案**却要 **8~10 秒**才回 `HTTP 404 {"code":"NOT_FOUND"}`；② `apihz` 两个方向都在 0.9~2.8s 内回，但公开 demo key 限 10 次/分钟，超限返回 `code:400 + "调用频次过快"`；③ 同一域名两次请求，`apihz` 的「无记录」会出现**两种形状**——`code:400 + msg:"查询失败或没有备案。"` 与 `code:200 + type/icp 全为"查询失败"`，旧解析只认前者。上一版把单源超时压到 1.5s 想让第二源拿到预算，结果适得其反：8~10s 才到的那个 404 必然被掐断，「接受 404 = 无记录」那段逻辑成了**不可达代码**，于是永远 `queried:false`。现在的分工是：`uapis` 立刻发（有备案时 200ms 内定案）；`apihz` **延迟 400ms 对冲**，只有 `uapis` 没在 400ms 内给出确定结论时才真正发请求（既有备案的正常站不会把域名多披露给第二个接口，也省它的令牌）；谁先给出**确定结论**（确有备案 / 明确无记录）谁胜出，立刻 abort 另一个；单源上限 9s、总预算 10s，让那 8~10s 的 404 也能在预算内到达。同时把 `apihz` 的第二种「全字段查询失败」形状收进解析（限流文案仍排除在外，绝不把「查不到原因」当成「权威确认无备案」）。**内容脚本不再为 ICP 阻塞判定**：判定照旧在 5s 预算内出结论，权威结论若迟到则**再重判一次**——但只允许「变严」这一种（页面展示了备案号 + 权威库确认无记录 → 补上 55 分「盗用」），反向（迟到确认确有备案 → 少扣 18 分）故意不重判，避免「先报危、后变安全」的判定抖动；重判只发生一次，且带 SPA 代数校验（换路由即丢弃）。实测（真实网络 + `vm` 载入真实 `background.js`）：`ai.deekseep-e.com.cn` 4.9s 拿到 `{queried:true, hasIcp:false}`（来源 `apihz`），补强后判定 **100 分判危**（变体 45 + 盗用 55）；`baidu.com` 192ms 由 `uapis` 单源定案（对冲未触发）。回归用例见 `tools/test-icp-query.js`（15 条：404 口径、参数错误、限流、两种无记录形状、对冲不惊动第二源、慢 404 不被掐断、缓存）。
- **有界缓存改为 LRU（v1.13.6，纯内部优化）**：域名判定、仿冒检测、官网表查询、自定义名单通配编译这几处缓存，容量到顶时不再 `clear()` 整表，而是**只淘汰最旧的一条**（命中即移到队尾）。旧写法会在清空后让紧跟的几页集体落到冷路径（品牌词矩阵 + 编辑距离重算），表现为「偶发卡顿」，且被清掉的往往正是刚用过、马上还要用的热条目。容量仍然有界，单次淘汰 O(1)。
- **通用缩写 + 裸域：段匹配豁免（v1.13.6，已解决）**：`erp.com` 曾被「段精确匹配」直接判 60 分，加「缺备案 18」就是 78 分判危，而 `erp` 是行业通用缩写（企业资源计划），做 ERP 的公司注册 `erp.com` 完全合法，仿冒者也不会拿一个没有「官方」可冒充的缩写当目标。现在段匹配多一道判据 —— 三条同时成立才豁免：① 去掉公共后缀后**只剩一个标签**（域名主干就是这个词）；② 该标签**整体**等于品牌词；③ 该词在 `_GENERIC_ABBR`（`erp` / `crm` / `oa` / `mes` / `wms` / `bi` / `saas` / `vpn` / `api` 等 27 个）里。命中后只是**跳过这一条品牌词**，其余品牌词与子串 / 编辑距离 / 数字形近各分支照常跑。为什么不做成「把词从品牌词表删掉」：那会连 `erp-login.xxx.top`（标签 `erp-login` 拆分后命中 `erp`）与 `erp.evil.com`（多一层子域）这两类真仿冒一起废掉；为什么 `msi` 这类「既是缩写又是真实品牌名」的词不收 —— 收进来就等于放过裸域 `msi.net`。实测：`erp.com` / `www.erp.com` 0 分，`erp.cn` / `erp.com.cn` 只剩缺备案 18 分（安全）；`erp-login.xxx.top` 86 分、`erp.evil.com` 78 分仍是判危，`msi.net` 未受影响；9424 个英文词全量扫描后段匹配例外归零。当前品牌词表里只有 `erp` 落在这一格（`pdf` 早已被「通用词表」整体剔除，`data` / `crm` / `oa` 根本没进词表）。
- **下载页误报治理：扩展名 / 平台名 / 通用名词品牌词（v1.13.9）**：`www.libreoffice.org/download/` 与 `www.onlyoffice.com/zh/download-desktop` 曾被判 **116 分拦截**，逐条核对后**三条都是扩展自身的逻辑错误**，与站点行为无关：① **`.msi` 扩展名被当品牌词「msi」（微星）** —— `LibreOffice_26.8.3_Win_x86-64.msi` 里的后缀命中品牌词表，叠加「可执行/压缩包」判据直接触发「品牌仿冒安装包」+40 强特征；② **路径段 `android` 被当品牌词** —— `.../install/mobile/android/onlyoffice-documents.apk`；③ **`office` 作为通用名词参与拼接判定** —— `libre`/`only` + `office` 被当作「品牌词 + 填充片段」的拼接式仿冒 +30。修法分别是：新增 `_cleanBrandBlob()`，匹配前**只抹「点 + 扩展名」形式**（`.msi` / `.apk` / `.zip` …，绝不碰路径段 `/msi/` 与词内 `MSI_Afterburner`）并剔除平台/系统名（`android` / `windows` / `x64` …），`detBrandedExe` 与 `detBrandedSoftSite` 两个维度同口径；新增 `_VARIANT_SKIP_KW`（当前 `office` / `android`），只让它们**不参与「嵌入」与「插入」两条弱分支**，basic 的段匹配（`office-login.xxx.top` 仍 60 分）、编辑距离（`offlce.com` 仍 45 分）与数字形近全部照常。修复后两个页面降到 **38 / 28 分（safe）**，剩下的「链接分析异常 16 / 直链可执行文件 12 / 下载链接跨域 10」是官网下载页的**事实特征**，不再叠加仿冒分后已低于可疑线，无需加白名单即可正常访问；反向验证：`WeChat_Setup.exe`、`MSI_Afterburner_Setup.exe` 这类真木马化投递仍判 40 分「品牌仿冒安装包」。等价性：45,267 例对比中差异只有「含 `.msi`/`.apk` 的下载页 24,038 例（去掉误报）」与目标站 4 例，其余 `score/level/reasons` 逐字相同。回归用例见 `tools/test-brand-variant.js` 第 17 节（12 条）。
- **邮件反馈失败可诊断（v1.13.9）**：此前「发送反馈到作者邮箱」遇到任何失败都只显示「发送失败，请稍后重试。」—— `fetch` 的 `.catch` 不接参数，异常被整块吞掉，换台电脑发不出去时用户无从判断是断网、DNS、代理，还是服务端 429/500。现在按失败阶段分层显示：**① 网络层**（请求没到服务端）给出浏览器原始异常 + 四种常见原因，并附**本机扩展 ID**；**② HTTP 层**（服务端回了非 2xx）按状态码给解释（400/401/403/404/405/413/415/429/500/502/503/504），并**优先显示 Worker 在 body 里返回的 `{ error }` 中文说明**；**③ 主请求失败后再做一次可达性探测**：用 `mode:'no-cors'` + `HEAD` 复打同一地址，该模式不做 CORS 校验，只要网络层通就拿到 opaque 响应 —— 探测成功即说明「请求到达了服务端、是浏览器拒绝交付响应」，可直接指向「扩展 ID 不在服务端 `ALLOWED_ORIGINS` 白名单」；探测也失败才是真断网。顺带把请求超时从「无上限」改成 15 秒，网络黑洞时不再一直转圈。实测该接口：白名单内 Origin 返回 `400 + Access-Control-Allow-Origin`，未知 Origin 返回 `403 + 无 CORS 头`（浏览器侧因此只表现为 `TypeError: Failed to fetch`）——这正是「商店版能用、新电脑加载已解压版发不出去」的机制（403 也带 CORS 头，见下面 v1.14.9 条目）。探测只在失败时发一次、同接口、无响应体、无新目标；回归用例见 `tools/test-mail-failure.js`。
- **打开页面就学习：两处掐断点已修**：此前在 Firefox 上始终只能「点一下才学到」，根因不是网络、也不是运气，而是静态链路被自己掐断：① 内容脚本 `harvestPayloadTargets()` 的 `push()` 里写着 `if (!reg || reg === pageReg) return;` —— 银狐的「立即下载」指向**同源跳转端点** `/go/event?type=download&t=<token>`，真实分发域（本例 `www.nb1d5v.com`）就写在 token 里，于是这个地址在进入候选列表之前被丢掉，后台已有的解码逻辑根本没机会执行；② `probeHiddenDownloadResolvers()` 一进函数就 `_resolverProbedOnce = true;`，哪怕 `_blockedEls` 还空着（判危瞬间、或按钮是 `<button>` 没有 href）也算「这页的机会用掉了」，之后再无第二次。本版：同注册域但带跳转特征（`/go/`、`/event`、`type=`…）的地址允许进入嗅探，由后台解码后再判同域；探测器改为**只有真的发出至少一条**才置位，并在 `DOMContentLoaded`、`load`、2.5s 各重试一次；内联脚本里**相对路径**的跳转端点（`'/go/event?type=download&t=…'`）也会被抠出来。另外「自动学习」的提示现在能穿透 1.5s 去抖——之前判危瞬间的其它提示会把它顶掉，看着像「学到了但没提示」。**边界不变**：若按钮是纯 JS、点击时才拼出地址，DOM 与内联脚本里都没有字面量，静态嗅探仍然拿不到，只能等点击（走下面「302 提前学习」那条路）。不新增权限、不新增请求目标、不上送任何字段。
- **302 提前学习 + 学习提示**：点击后能学到 `nb1d5v.com`，但时机是「下载项已创建」—— 此时浏览器已经走完 302、连上分发域并收到响应头，学习与连接几乎同时发生，而且这条路径不弹任何提示，很容易被误判成「没学到」。本版补两处：① `onBeforeRedirect` 去掉 `types` 限制并新增 `_dlRedirectLearnCandidate()` 兜底 —— 即使探测标签页还没建立、`tabId` 为 -1、或这一跳被归为 `object` / `media` 等非文档类请求，也能在 **302 响应到达、浏览器发起下一跳连接之前**拿到明文目标域并入库。兜底只认「本次请求本身就是跳转端点」（`/go/`、`?url=`、`type=download` 等），普通直链的 302 不会被学成载荷域，广告与统计跳转不受影响；② `cancelDownload` 学到后回一条 `sf-dl-learned` 提示（「🔎 已记录分发域名：X，已加入下载黑名单（来自本次下载）」），与另外两条学习路径的可观测性对齐。**边界要说清：本版仍然无法阻断「当前这一跳」的连接** —— 首次点击时连接可能已经建立，被拦的是文件落地；要做到「零请求」需要后续版本的动态规则。不新增权限、不新增请求目标、不上送任何字段。
- **自动学习的可观测性**：出现「黑名单没变、`sf_dl_learn_log` 也一条没有」时，无法判断是「根本没触发 / 抛异常被吞 / 面板没刷新」。本版三处补强：① `_dlLearn` 外层加 `try/catch`，内部异常落一条 `kind: error` 记录（之前调用方是 `try{…}catch(e){}`，异常静默消失）；② DOM 静态嗅探（`learnPayloadHosts`）的每个分支也写诊断日志 —— **打开页面就会留痕，不必等点击**；③ 后台每次启动写 `storage.local.sf_bg_boot = { v: 版本, t: 时间 }`，Firefox 的「存储」面板不会自动刷新，用它确认新代码是否真的在跑。**行为、权限、请求目标全部不变，只增加本地诊断记录（最多 40 条，不上传、可清除）。**
- **token 改成「payload.signature」后仍能解出分发域，并补跟随兜底**：实测站点把下载 token 换成了两段式 `<base64url(payload)>.<base64url(signature)>`，此前的解码器拿**整串**做 base64 字符集校验，点号不在集合里 → 直接放弃解码 → 判定退化成「同注册域，非载荷」，`sf_dl_learn_log` 里只剩一条 `skip`。本版：① `_dlB64Urls()` 按点切段逐段试，payload 段解出地址即可（签名段解不出也无影响）；② 参数值是明文/内嵌 `http(s)://` 时直接抠出来；③ 仍然解不出时，对「跳转端点」用后台 `fetch(..., {redirect:'follow', credentials:'omit'})` 跟随一次，只读 `res.url` 拿重定向终点、拿到响应头就 `cancel()` 掉 body 并 `abort()`，不下载任何内容、不带 Cookie；同一 URL 60s 内只跟随一次、6s 超时，且受「运行时取链探测（解析器跟随）」开关控制（关掉则一次请求都不发）。跟随结果若仍落在同注册域则不记账。`sf_dl_learn_log` 的 `kind` 会区分 `decode`（本地解出）/ `fetch`（跟随取到）/ `skip`（附原因）。**不新增权限、不上送任何字段。**
- **自动学习统一入口：从跳转端点解出真实分发域**：解析器跟随此前只补了同域排除，但「自动学习」其实有四条入库路径，另外三条（`cancelDownload`、页面级 `sf-record-blocked-download`、判危后挂起下载）仍在直接 `parseHost(url)` 入库 —— 而这类下载的 url 往往就是**同源跳转端点**（`/go/event?type=download&t=…`），于是把落地页自己学成载荷域，真正的分发域一条都进不来。现在四条路径统一走 `_dlLearn()`：① 先解析 url 参数里的 `?url=` / `?u=` 与 base64(base64url) token，从中取出内嵌的 http(s) 地址，取到就直接记为真实分发域（`via: goto-decode`，纯本地解码、不发任何请求）；② 解不出且命中域与来源页**同注册域** → 跳过；③ 跨域但只是跳转端点且解不出目标 → 也不记，避免把中转站当 CDN。判定过程同时输出到控制台 `[dl-learn]` 与 `storage.local.sf_dl_learn_log`（最近 40 条），便于自检到底记了什么、为什么没记。**不新增权限、不新增请求目标、不上送任何字段。**
- **跳转探测补 `onBeforeRedirect`，修掉 Firefox 上「学到落地页自己」（v1.16.12）**：Firefox 的 `downloads.DownloadItem` **没有 `finalUrl`**，且 `url` 是**跳转前**的地址（Bugzilla #1624757；Chromium 的 `url` 同样是跳转前、跳转后只在 `finalUrl` 里），所以「`/go/event` → 真实载荷域」这一步在 Firefox 上只能靠 `webRequest` 拿。此前只有 `onBeforeRequest` 一条观察线，跳转后直接变成下载的那一跳在 Firefox 上不保证以 `main_frame` 触发，于是落到 `downloads.onCreated` 兜底、把 goto 端点学成载荷域（实测 `deepseek-nf.com/go/event` → 学到 `deepseek-nf.com`，真正的 `www.nb1d5v.com` 一条都进不来）。本版：① 新增 `onBeforeRedirect` 观察器（302 的 `redirectUrl` 是明文，Firefox 一定触发）；② `_resolverEnd()` 增加同注册域排除，不再自我污染；③ 探测标签的下载分支优先读 `item.finalUrl`，Firefox 无此属性时退化为「不误记」；④ 补 `/dsluc` `/dsnw` 这类拼写变体的载荷路径特征。**权限仍是 7 项 API + `<all_urls>`，不新增第三方、请求目标或上送字段。**
- **反馈渠道标识 ＋ Android 通道门槛（v1.16.11）**：① 两条线共用同一个 Worker 与收件邮箱，本版在 `ui/options.js` 新增 `SFB_BUILD`（本仓库自报 `Firefox 专用线` / `firefox`）与 `sfbRuntimeProbe()`（只看 `runtime.getURL('')` 前缀与 `manifest.background` 形态，**不看 UA**），`sfbBuildTag()` 在邮件正文末尾追加「渠道 / 扩展版本 / 判据」4 行，同一份短标识另以 `client` / `clientVersion` 字段上送（现有 Worker 会忽略，不必重新部署）。用户不可见、无开关、不读 `storage`；包串线时多一行「⚠ 构建与运行时不一致」。② `manifest.json` 的 `browser_specific_settings` 增加 `gecko_android.strict_min_version: "142.0"` —— `data_collection_permissions` 在 Firefox for Android 上 142 起才被识别，而 `gecko.strict_min_version` 同时约束桌面与 Android，桌面端保持 140.0。③ 版本号只认 `manifest.json`。**权限仍是 7 项 API + `<all_urls>`，没有新增第三方、请求目标或上送字段。**
- **Firefox 线（v1.16.10）：与 Chromium 线硬隔离**：`manifest.json` 只写 `background.scripts`、不写 `service_worker`（Firefox 的 MV3 后台是 event page；`service_worker` 会让 addons-linter 报「Unsupported background/service_worker」），并保留 `browser_specific_settings.gecko`（固定 ID、`strict_min_version 140.0`、`data_collection_permissions` 数据声明）。桌面端最低 140，Android 通道另用 `gecko_android.strict_min_version 142.0` 单独抬高 —— `data_collection_permissions` 在 Firefox for Android 上要到 142 才被识别，而 `gecko.strict_min_version` 同时约束两个通道，只写 140 会让 AMO 静态检查报「Manifest key not supported by the specified minimum Firefox for Android version」。**两仓库此后各自演进**，Chromium 线的反代与 `apihz` 备用源在本仓库保持停用，不再互通，**Edge 用户不受影响**（Edge 仍走 `background.service_worker`，检测与拦截的判定结果、下载闸门、更新与通知与 v1.15.10 逐项一致；Edge 侧唯一可见的差异是网络兜底少了几条 —— ICP 核验只剩 `uapis.cn` 一个源，社区名单 / 云端名单 / 版本号查询的第三方公共反代全部停用（只留上游官方源与自有通道），见 ⑥）。改动全部集中在「同一个 manifest 让两端都认」与「少数只在 Firefox 上才走的默认值」：① `manifest.json` 的 `background` 同时写 `service_worker` 与 `scripts`（Firefox 121+ 忽略前者、按后者把后台当 event page 加载；Chrome/Edge 121+ 反过来忽略 `scripts`），并新增 `browser_specific_settings.gecko`：固定扩展 ID `silverfoxblocker@silverfoxblocker.dpdns.org`、`strict_min_version 140.0`、`data_collection_permissions.required = ["none"]` + `optional = ["browsingActivity"]`（**v1.17.12 起已改为 `required = ["browsingActivity"]`，原因见上文差异表**；AMO 自 2025-11-03 起强制声明，缺失直接拦提交；该键自 **Firefox 140** 起才被识别，声明 128 会被 addons-linter 判为「manifest key not supported by the specified minimum Firefox version」，故下限随之上移到 140）；② `background.js` 顶层的 `importScripts` 加 `typeof … === 'function'` 守卫 —— Firefox 的 event page 里没有这个函数，原写法会抛 `TypeError` 让整个后台不启动；同时新增 `SF_IS_FIREFOX`（按 `moz-extension:` 前缀判断）供少数分支使用；③ Firefox 允许用户随时撤销「访问所有网站」，撤销后内容脚本不再注入、扩展看上去「什么都不做」，因此设置页与弹窗各加一条 `.perm-gate` 提示条：`permissions.contains({origins:['<all_urls>']})` 为假时出现，点按钮才在**点击手势里**调 `permissions.request`，恢复后自动隐藏（Chromium 装完即授予，这块永远不显示）；④ ICP 备案核验在 Firefox 默认**关闭**（把当前页域名发给 `uapis.cn` 属于 AMO 定义的 browsingActivity，须 opt-in），Chromium 维持默认开启；⑤ Firefox 的 `notifications` 不认 `buttons`、也不会触发 `onButtonClicked`，通知参数按环境展开，更新通知正文改成「点这条通知打开…」（点通知本体照旧打开本机「关于」页）；⑥ 删掉两个不该随包分发的东西：`apihz` 的公开 demo 凭据（id/key 均为 `88888888`，已 `enabled:false`，`queryIcp` 只跑启用源）与全部第三方公共反代（`background.js` 的 5 处名单源 + `ui/options.js` 的 `SF_GH_PROXIES`(6 条) 与 `SF_GH_API_PROXIES`(1 条) 全部注释停用；只留 jsDelivr、`raw.githubusercontent.com`、Gitee 与自有 Worker）——这两条同时减少了请求目标（对 Edge 也是净收益），但确实是行为差异：Edge 上 ICP 核验少了备用源（无备案域名只能等 `uapis.cn` 那 8~10 秒的 404）、社区名单少了 raw 不可达时的第三方兜底（只剩 jsDelivr），判定结果不变；⑦ 补 `fonts/OFL.txt`（得意黑 SIL OFL 1.1 全文 + 版权行），AMO 审核会查包里字体的许可证。**权限仍是 7 项 API + `<all_urls>`，一项没加**；新增的只有 manifest 里的 Firefox 专用字段与两条 `perm-gate` 提示条。回归用例：新增 `tools/test-firefox-boot.js`（12 条，按 `background.scripts` 顺序在**没有 `importScripts`** 的上下文里真跑一遍，确认 `SF_ANALYZER` / `queryIcp` / `sfUpdateBadgeApply` 全部就绪）与 `tools/test-perm-gate.js`（21 条）；`test-icp-query` / `test-update-badge` / `test-update-modal` 同步补 Firefox 分支断言。
- **关于页自动开关 ＋ 版本更新弹窗合并 ＋ 系统通知开关 ＋ 工具栏「新」红点修复（v1.15.10）**：把此前几轮「更新相关」的改动一次性收口。① 关于页新增「自动检查更新」（每 6 小时读一次公开版本号）与「自动更新」（每天同步一次云端名单）两枚**默认开启**的开关，浏览器启动 / 扩展更新时按「上次成功时间」补跑一次（闸门 = 周期的 90%，单轮锁 + 时间戳去重），关掉即不再发起任何周期请求；② 手动「检查更新」与后台自动检查合并成同一个出口 `sfAnnounceNewVersion()`：同一句版本行小字 + 同一个「发现新版本」弹窗（最新/当前版本 ＋「立即更新」/「稍后」），「稍后」只在本次页面加载内记忆，刷新或新开设置页会再提醒；打开设置页先显示 0.5~2.2 秒的「正在检查更新……」伪横幅（只挡鼠标、Esc 可撤），用户正在输入框打字时先挂起、最多 6 秒后不抢焦点地弹出；③ 新增第三枚开关「检查到更新时发送系统通知」（**默认关闭**）：查到更新时用 `chrome.notifications` 弹一条系统通知（同一版本只提醒一次），点通知打开本机「关于」页并高亮「版本更新」行；④ 修掉工具栏「新」红点消失的问题：徽标改为唯一出口 `sfUpdateBadgeApply()`，并新增**不联网**的 `sfUpdateBadgeRestore()`（按 `sfAutoUpdate` 缓存、以当前真实版本重算），worker 唤醒 / 闹钟被闸门跳过 / 扩展重载都会还原，不再依赖「刚好跑成功」。**不新增权限、不新增第三方、不新增上送字段**（仍是 7 项 API ＋ `<all_urls>`）；新增两个本地键：`storage.sync.notifyOnUpdate`（开关）、`storage.local.sfNotifiedVersion`（已提醒过的版本号）。回归用例：`tools/test-auto-update.js`（54）、`tools/test-update-modal.js`（105）、`tools/test-update-badge.js`（29）。
- **2026-11-29（这轮改动并入 v1.15.10）：版本更新合并成一个弹窗**：此前「检查更新」按钮只在版本行右侧写一行「检测到新版本：vX」，后台自动检查另写一行「后台自动检查（时间）发现新版本 vX，点『检查更新』可再确认一次」——两套说法、位置不同，且都没有下载入口。现在两条路径都走 `ui/options.js` 的 `sfAnnounceNewVersion()`：同一句小字 + 同一个「发现新版本」弹窗（最新版本 / 当前版本 / 「立即更新」/「稍后」）。「立即更新」不新开标签页，就在本页切到「关于」→ 滚到「版本更新」行并高亮两次；「稍后」记忆在 `storage.local.sfUpdatePopupDismissed`，同一版本的后台检查不再弹，手动检查仍弹。弹窗 DOM 复用既有 `.modal-overlay` / `.modal`，四套外观主题与明亮模式自动继承；「稍后」用新增的中性 `upd-secondary`（原来的 `btn-ghost` 是红色危险样式，语义不对）。**不新增权限、不新增网络请求**；回归用例 `tools/test-update-modal.js`（60 条）。
  - 同日再改（v2）：①「稍后」改为**仅本次页面加载内生效**——原来写进 `storage.local.sfUpdatePopupDismissed` 是永久的，按一次就再也提醒不到，与「只要没更新就每次打开都提一句」正好相反；现在刷新 / 重开 / 再开一个标签会重新评估，「同一页内的子页切换」由 `_sfUpdAnnouncedTag` 去重，不会反复弹。② 每次打开设置页先走一段「正在检查更新……」**伪横幅**：顶部胶囊 + 一层透明挡板（`z-index: 90`，低于 `.modal-overlay`），在 0.52~2.2 秒内只挡鼠标指针（光标变 `progress`），挡板加了 `Esc` 立即撤除、`reduce-motion` 下不转圈；同时向后台发一条 `SF_AUTO_CHECK_IF_DUE`，走**同一道闸门**（没到点直接回 `skipped`，不发任何请求），所以「多开几个设置页」不会变成多打几次接口。③ **焦点兜底**：弹窗前判 `document.activeElement`，是 `input` / `textarea` / `select` / `contenteditable`（用户在打字）就挂起，等 `focusout` 后再弹；最多等 6 秒，那一档只把窗摆出来、不 focus，绝不把光标从输入框里拽走。④ `background.js` 增加浏览器启动 / 扩展安装更新时的**补偿检查**（`onStartup` + `onInstalled`）：距上次成功 ≥ 周期 90% 才跑，跑成功才写时间戳，失败留给下个周期；用「上次成功时间 + 单轮锁」与 2 分钟后的首声闹钟去重。回归用例扩到 105 条（含「自动检查关着 → 不显示横幅、不发内部消息」）。
  - 同日修正（首版两处问题）：① 高亮从未出现——「版本更新」那一行在 HTML 里只有 `data-page-node-id="SF_UC_ROW_VER"`、**没有 `id`**，首版用 `document.getElementById` 取到的恒为 `null`，于是整段 `return`；现改为 `querySelector('[data-page-node-id="SF_UC_ROW_VER"]')`（`id` 仅作兜底），闪烁节奏 1.35s × 2，并在「减弱动画」下改为一段恒亮（否则那条全局 `animation-duration: .001ms !important` 会让它等于没反应）。② 取消「点弹窗外的空白处 = 稍后」——想点「立即更新」却点偏一点就会误关，现在只能点「稍后」或按 Esc。
- **v1.14.10：修掉官网表里一条字段错位的条目 ＋ 日志去噪**：`rules/iocs.js` 的 `CORRECT_SITE_CATALOG` 结构是 `[产品名, 品牌词, 官网, 备注]`，而「希沃白板」那行是从白名单表（`[名称, 主机名, 备注]`）照抄下来的三段 —— **品牌词位置写成了域名、官网位置留空**。后果有两个：① `normalizeCorrectSites` 解析不出站点，整条被丢弃，希沃相关仿冒站上点「访问正确的页面」只能落到说明页；② `iocs.js` 随内容脚本加载，于是**每个页面**的控制台都刷一条内容为空的告警「[SF_IOCS] 正确官网条目无法解析，已忽略: 」（就是这张截图）。现在该条与原本只写 `d.seewo.com` 的那条重复项合并为一条：品牌词 `seewo`，站点 `easinote.seewo.com`（希沃白板下载页）/ `www.seewo.com`（希沃官网）/ `d.seewo.com`（教学终端页），原重复行注释保底。同时把这条告警改干净：**空字段（`''` / 缺省 / `[]`）静默跳过**，只有「写了但解析不了」才告警，且带上产品名与原始值（`JSON.stringify`），不再出现看不出是谁的空文案；`tools/test-correct-site.js` 新增一节「内置表体检」（v1.14.10），逐条校验「每个条目都能解析出至少一个官网」且「解析过程零告警」，同类字段错位下次直接让测试变红。只改本地名单数据与一处日志文案，**不新增权限、不新增请求、不改判定结果**。
- **v1.14.9：反馈链路定型（失败提示定版 + HMAC 签名 + Turnstile 软降级）＋ 云端名单 5 分钟缓存 ＋ 人机验证等待窗口放宽 ＋ 版本号归并**：`v1.13.10` 至 `v1.13.15` 这六个版本号**从未合法发布**（版本序列不允许这样递增，商店侧也对不上号），所以它们对应的全部改动**并入本版 `v1.14.9` 一起发布**——下面的 ①–⑧ 就是这批内容，文中不再保留那些号。`manifest.json` 的 `version` 为 `1.14.9`，README / PRIVACY 的版本声明全部跟随它。
  - **① 反馈失败提示定版：版式 + 「诊断」行只在有证据时出现**：把临时拼的提示换成固定版式，并让「诊断」这一行只在**真有证据**时才出现。**版式**：网络层四行 —— `发送失败：无法连接反馈服务器（Failed to fetch）` / `常见原因：网络故障 / DNS 解析失败 / 使用代理或VPN / 被防火墙拦截 / 跨域被拒（扩展 ID 不在服务端白名单）` / `本机扩展 ID：<id>` / `诊断：<只写命中的那一条>`；HTTP 层两行 —— `发送失败：HTTP 429` / `提交过于频繁：已触发服务端限流，或达到当日发送上限`（服务端在 body 里给了**不同**的中文原因时，再补一行 `服务端说明：…`；与通用解释重复则不叠加，避免同一句话出现两遍）。**「诊断」的判定链**（按序短路，拿不到证据就**不写**这一行，绝不猜）：① `navigator.onLine === false` → `网络故障，您似乎没有连接到互联网`（硬证据，直接定案、不再探测）；② `no-cors` + `HEAD` 探测同址可达 → `跨域被拒，本机扩展 ID 可能不在服务端白名单`（请求到了服务端，是浏览器不肯交付响应）；③ 探测不通时再问一次公共 DoH（`dns.alidns.com` 优先，失败退 `cloudflare-dns.com`，各 2.5s）：域名**查无** → `DNS 解析失败，请检查您的 DNS 设置`；域名**解析得出**却连不上 → `出网与解析都正常、唯独这条连接被拦`，落 `被防火墙拦截，请在防火墙中为本扩展设置例外`；④ 两个 DoH 都不通 / 返回 SERVFAIL → 不下结论，只保留前两行固定文案。**代理/VPN 不单列**：它既可能表现为 DNS 失败、也可能表现为连接被拦，从网页侧无法与上述两类区分，因此固定在「常见原因」里由用户自行对照（代码里保留了该条文案常量，供将来能探测时启用）。**服务端（Worker）**：`ALLOWED_ORIGINS` 与环境变量都开始支持通配符 `*`（`chrome-extension://*` = 任意扩展，`https://*.example.com` = 任意子域，**不含** `example.com` 本身），默认即放行任意扩展来源（`ALLOW_ANY_EXTENSION = true`）—— 本地「加载已解压」的 ID 由解压路径决定、换台电脑就变一个，逐个往白名单里加 ID 根本追不上；放行扩展来源后普通网页仍被拦（`/list` 的数据本就托管在公开仓库，`X-API-Key` 随包分发、从不是秘密，白名单的真实作用只是不让网页在浏览器里读到响应）。匹配时**只有 `*` 是通配**，`.` `+` `(` 等一律按字面转义，否则 `https://a.b.com` 会宽松命中 `https://axbxcom`，白名单就成了筛子。另修一处**根因**：被拒的 403 现在也回显 `Access-Control-Allow-Origin`（只回显 Origin + `Vary`，不给数据相关的任何头），于是扩展侧能读到 `{"error":"Origin not allowed"}` 原文，而不是被浏览器折叠成一句 `Failed to fetch`——「来源被拒」和「网络不通」从此在日志里就分得开。回归用例：`tools/test-mail-failure.js`（48 条）、`tools/test-cors-origin.js`（32 条）。
  - **② 反馈接口改为「共享密钥 + HMAC 签名」鉴权，彻底不依赖 `ALLOWED_ORIGINS`**：此前把反馈接口从「精确 ID 白名单」放宽到 `chrome-extension://*`，代价是**任何装了的扩展**都能往作者邮箱灌垃圾，而退回精确白名单又追不上「换台电脑 ID 就变」。根因是**用来源当身份**——来源本来就不是身份。现在改成用密钥证明「自己人」：扩展端内置一把与 Worker 共享的密钥，把 `路径 + "\n" + 毫秒时间戳 + "\n" + 请求体原文` 交给 `crypto.subtle`（HMAC-SHA256），签名与时间戳分别放 `X-SF-Sig` / `X-SF-Ts` 两个请求头；Worker 端用 `SECRET_DATA`（Cloudflare Secret，**不进仓库、不进扩展包**）重算并**定长逐字节比对**（不做提前返回，避免用响应时间猜前缀），同时要求时间戳落在 **±5 分钟**内——截获的旧请求过一会儿自动作废。**验签位置在限流与发信之前**：没有密钥的请求连 KV 配额都碰不到、更不会触发 Brevo 发信，所以刷接口的成本从「一个 fetch」变成了「先逆出 32 字节密钥」。`/send` 从此**不做来源判定**（`corsFor(..., openSigned)` 直接放行并回 `Access-Control-Allow-Origin`），`ALLOWED_ORIGINS` 只剩 `/list` 与 `/health` 还在用，与反馈链路解耦。**如实说明边界**：密钥随扩展包分发、解包可见（本仓库公开，等于任何人都能直接读到），它挡的是「随手打接口」的爬虫与脚本，挡不住有决心的逆向；真被刷时 `npx wrangler secret put SECRET_DATA` 换一把密钥 + 发一版扩展即可止血。客户端失败文案也补齐了签名阶段：无密钥 / 环境不支持 → `发送失败：无法为反馈签名` 并明确「别去查网络」；服务端 401 会把 `TIMESTAMP_EXPIRED` / `BAD_SIGNATURE` 这类错误码原样带出；503 直接点明「服务端未配置密钥」。**部署要点**：密钥必须在 Cloudflare 后台以 Secret 形式配置（`wrangler secret put SECRET_DATA`），写进 `wrangler.toml` 的 `[vars]` 会被提交进仓库；两端密钥必须逐字一致（含首尾空格），改一端即全量 401。回归用例：`tools/test-feedback-auth.js`（25 条，含「真实扩展端签名 → 真实服务端验证」的端到端与反证）、`tools/test-mail-failure.js`（65 条）。
  - **③ 第二道闸：Cloudflare Turnstile 人机验证**：HMAC 密钥随扩展包分发（本仓库公开，等于人人可读），它挡得住随手打接口的脚本，挡不住把密钥抄出来的人。现在每次发送还必须附一张 Cloudflare 现场签发、**单次有效、5 分钟过期**的人机验证凭据，由 Worker 调 `siteverify` 核对。`POST` 的进门顺序变成 **验签 → 验人机 → 限流 → 发信**：签名不合格的请求连 `siteverify` 的子请求都不发，token 不合格的请求连 KV 配额都碰不到。**扩展侧真正的难点是 MV3 的 CSP 禁止远程脚本**（`script-src 'self'`），不能像网页那样直接引 `challenges.cloudflare.com` 的 `api.js`；改为由 Worker 自己吐一张挑战页 `GET /challenge`，扩展用 iframe 嵌它，验证通过后页面用 `postMessage` 把 token 交回来，扩展再把它拼进请求体、与正文**一起签名**（所以 token 也换不掉）。iframe 这一侧做了三重校验才采信消息：来源必须是本 Worker、窗口必须就是这张 iframe、载荷必须带 `sfb-challenge` 标记。**触发时机是「服务端说要才要」**：先照常发一次，回 `403 TURNSTILE_REQUIRED` 才弹验证框、验完自动重发——没开 Turnstile 的部署完全不受影响，也不存在「扩展配置与服务端不同步」。服务端**只认 secret**：只配 `TURNSTILE_SITE_KEY` 不配 secret 视为未开启（否则页面画得出来、服务端却验不了，是最坏的「看起来能用」）；只配 secret 不配 site key 时挑战页明确回 `no-sitekey` 并让人看到原因，绝不静默放行；挑战页本身**永不吐 secret**。回归用例 `tools/test-feedback-turnstile.js`（62 条：siteverify 各类返回、挑战页三种状态、扩展端三重校验、off/错误分支、401 不误触发）。
  - **④ 修「人机验证窗口无法加载」的两处坑**：① `wrangler.toml` 里的 `TURNSTILE_SITE_KEY` 默认是注释行，填了 key 却忘删行首 `#` 时 TOML 会把它当注释忽略，部署后挑战页返回 `reason:"no-sitekey"`，验证框永远弹不出来；已在配置里取消注释，并在 README 部署章节补了「一行 curl 自查」。② 失败文案原来对所有 `turnstile` 阶段失败都说「请确认能正常打开 challenges.cloudflare.com」——对 `no-sitekey` / `render` 这类**服务端配置问题**是误导，用户怎么查网络都没用。现在按 reason 分流：配置类明说「与你的网络无关，重试无用，请改走 GitHub Issue」；`script` / `timeout` 才保留「换网络再试」的建议。回归用例 66 条。
  - **⑤ 人机验证从「硬拦截」改成「软降级」：过不了验证也能发，只是配额更低**：最初的实现是「没有 token 一律拒绝」，可「拿不到 token」有两种完全不同的原因 —— 真是机器人，或者**用户的网络打不开 `challenges.cloudflare.com`**（大陆网络下并不罕见，验证框 12 秒都渲染不出来）。硬拦截把这两类判成同一类，后者重试多少次都会被挡，且没有任何自救手段。现在默认 `TURNSTILE_ENFORCE = "soft"`：**验证通过 = 正常配额（60 次/天）；验证没过（框没出来 / 凭据过期 / siteverify 连不上 / 服务端密钥配错）= 仍然放行，但只给 3 次/天**（`TURNSTILE_SOFT_QUOTA` 可调，上限 60）。三个刻意的设计点：① soft **不等于「不弹验证框」** —— 第一次请求照旧回 `403 TURNSTILE_REQUIRED` 触发弹框，只有扩展明确带 `turnstileFallback: true`（意思是「框我试过，确实出不来」）才降级，否则 soft 就退化成完全不验证；② 降级额度**单独计数**（`rate_limit_soft_*`）且**主计数照样累加**，堵住「先发满 60 次正常额度再靠降级继续发」的后门；③ 明显伪造（token 超长）仍然 400，不吃这套。**顺序也修正为「验签 → 解析 → 验人机（拿配额）→ 限流 → 发信」** ——原来限流写死 60 且在验人机之前，soft 模式下根本不知道这次该按哪个额度算。日志里新增 `[turnstile] 降级放行：原因=… 配额=…`，以后能直接统计「验证框坏了多少人受影响」。`/health` 增 `turnstileEnforce` / `turnstileSoftQuota` 两个字段，curl 一下就知道当前是软还是硬。回滚成硬拦截：`TURNSTILE_ENFORCE = "strict"` 再部署，无需改扩展。回归用例 96 条。
  - **⑥ 云端名单接入「5 分钟缓存」，顺手堵掉一条可无限刷上游的通道**：`GET /list` 此前**没有任何缓存、也没有任何限流** ——每个请求都真的去打一次 `api.github.com`（失败再依次打 Gitee 的 6 种「目录 × 分支」组合）。配合「任意扩展来源放行」，任何人写个循环就能把 GitHub token 的 5000 次/小时配额打光，**结果是真用户也拉不到名单**（我们的双源全 429/403 时只能回 502）。名单一天最多变几次，却按「每个请求一次上游」的代价去取，纯属浪费。现在的规则：① **命中 5 分钟内的副本就直接返回，一个上游子请求都不发**；② 过期才回源，拿到就写回 KV（留存 24 小时，只为让上游故障时还有旧副本可发）；③ **上游双源都失败时发旧副本**并标 `X-Data-Stale: 1`，比让用户看 502 有用；④ 同一 isolate 内并发未命中会**合并成一次上游**（防击穿）；⑤ `?diag=1` / `?force=gitee|github` 一律穿透缓存（诊断必须看到此刻的上游），`?nocache=1` **不读但写**（手动刷新顺手更新缓存）。**特意堵的一个洞**：`nocache` 参数写在公开代码里，谁都能带 —— 它本来会变成「绕过缓存的免费通道」，所以给它加了 **60 秒最短刷新间隔**（距上次拉取不足 60 秒就直接发那份副本），最多旧 60 秒，上游压力仍锁在 1 次/分钟。扩展端「从云端更新名单」按钮改带 `nocache=1`：手动点击多半是刚改完名单，拿到 5 分钟前的旧份会以为「没更新成功」。响应头新增 `X-Cache`（`HIT` / `MISS` / `REFRESH` / `STALE` / `BYPASS`）与 `X-Cache-Age`（秒），排障时一眼看出是不是缓存。**不需要新建 KV 命名空间**：复用已绑定的 `HEALTH`（没有的话自动降级成不缓存，行为与旧版一致）；想独立管理再绑 `LIST_CACHE`。回归用例 `tools/test-list-cache.js`（46 条，直接 import 真实 Worker 打真实 Request，不是把逻辑抄一遍）。
  - **⑦ 人机验证等待窗口放宽到 30 秒，并允许手动重试 1 次（本轮新增）**：12 秒对国内直连 `challenges.cloudflare.com` 太紧 —— 脚本从 CDN 下载 + 组件渲染，网络抖一下就是 13~20 秒，用户看到的却是「验证超时」，而 Turnstile 本身可能再等两秒就成。现在挑战页**每轮等 30 秒**；第一次超时不清空、不报错，只在原地显示 `人机验证加载超时` + **`点击重试`** 按钮，点一下重新拉 `api.js`（带缓存击穿参数 `&r=2`）再等 30 秒；**两次都超时**才回 `error/timeout`，扩展侧按原有 soft 逻辑带 `turnstileFallback:true` 降级重发（3 次/天）。重试上限写死在挑战页里（`used >= 2` 即报错、最多 2 次），不依赖扩展自觉，避免这个按钮变成无限重试的免费通道。扩展侧整体等待从 90 秒放宽到 **120 秒 = 30 + 30 + 60**（最后 60 秒是给用户发现按钮并点击的留白），且仅作为「iframe 压根没加载出来」的兜底，正常路径由挑战页自己回话。回归用例 `tools/test-feedback-turnstile.js`（新增 4 条：`slowMs:30000` 生效、`12000` 已不存在、「点击重试」存在、`used >= 2` 才报错）。
  - **⑧ 版本号只认 `manifest.json`（本轮）**：此前文档里的 `v1.13.10`–`v1.13.15` 是一路手写上去的，既没真的发布过，也让「包里的版本」和「文档里的版本」对不上号。现在 `manifest.json` 的 `version` 是**唯一事实来源**（本版 `1.14.9`）：README 的「当前版本」、打包命令里的 zip 名、PRIVACY 的「适用版本」全部跟随它；以后任何 bump 都**先读 `manifest.json` 再递增**，不凭记忆、不按本页最后一条 changelog 推算、不多处手写。回归用例 `tools/test-version-sync.js`（15 条）核对这几处声明与 zip 名，不一致即失败；扩展内部一律运行时 `chrome.runtime.getManifest().version`，兜底值写 `0.0.0`（不写一个看起来像真版本的旧号）。
- **阈值与权重标定（v1.12.6）**：纯分数判危线为 **72 分**（可疑线 42；灵敏度「低」为 88 / 55，「高」为 58 / 30），遵循「单维不越线、叠加才判危」。**37 个维度中没有任何一条单独够到 72 分**（最重的「域名仿冒」「盗用备案」为 55~60；本轮新增的 8 项里最重的是「黑产基础设施指纹」45 分与「脚本集中下载地址」34 分），所以单条弱信号不会把正常页面判死；危险结论要么来自硬强特征（仿冒 / 沙箱探测 / NOAH 投递 / 运行时取链，命中即判），要么来自「多项中/弱风险叠加」的组合升级规则。数值与其它工具**不可直接横向比较**——各家权重分配与维度数量不同，100 分制与 72 分制只是同一根尺子的不同刻度。本轮标定修正了三类偏差：① **过高**——「脚本集中下载地址」原 40 分（占判危线 56%，而国产 CMS 的官方下载页普遍存在 `GLOBAL_DOWNLOAD_URL = '/download/file.php?id=x'` 这类写法）下调到 34 分；「备案号格式可疑」由 16 分下调到 12 分（只看页脚字符串，与站点善恶无因果）；「黑产基础设施指纹」的 noah 规则改为先取主机名再判定，同站自身的 `/api.php` 与纯字母品牌词（`noahsoft` / `noah.com.cn`）不再计入。② **过低**——「反开发者/反审查」的下载入口门控原先只认 `<a href>` 里的真实文件，而最典型的一类页面上下载地址**本来就不写在 href 里**（`javascript:void(0)` / `#`），导致「既藏下载地址又反调试」的页面只拿 62 分停在可疑；现补认「脚本集中下载地址」与「链接运行时改写」两条门控。③ **分值与证据强度不匹配**（第二轮按实测改分值）——「黑产基础设施指纹」原 35 分低估：实测「只有 adseo 引用的页面」仅 35 分，连可疑线 42 都不到，而「adseo/noah + 脚本集中下载地址」两条硬机制证据叠加也只有 69 分、拦不住；它与「指向已拦截投递域名」（45）、「已知木马化投递物」（45）同属硬 IOC 量级，故提到 **45 分**（实测该两类页升到 79 分判危，单条 adseo 升到可疑）。「反开发者/反审查」原 18 分略低：门控补认脚本集中地址后，典型诱导页（占位按钮 18 + 集中地址 34 + 反调试）合计 70 分，仍差 2 分不判危（去掉「官方」话术即停在可疑），提到 **20 分**后同页 72 分达线；良性侧（防复制脚本 + 直链安装包）只从 30 分升到 32 分，远离阈值。**已知取舍**：若一个正规站同时具备「页脚备案号少写省份缩写 + 脚本集中下载地址 + 防复制脚本 + 直链 exe」四条，会被判危（78 分）——这类站可直接用「例外」放行，属本项目「宁可杀错」的一侧。
- **拦截任意下载入口**：`<a>` / `<button>` / `<div>` 等任意元素；同时覆盖 JS 程序化下载（`window.open` / `a.click` / `blob` / `location` 跳转）。
- **自动下载竞速兜底**：`<meta refresh>`、服务端强制下载（`Content-Disposition: attachment`）等「自动下载」场景也能拦截。
- **分析期下载入口置灰**：判定尚未出结论时，页面上识别得出的下载入口统一降透明度 + 去饱和（`cursor: not-allowed`），只改视觉、不摘 `href`、不禁用事件——真正的边界仍是点击拦截与后台闸门；判定一结束立刻原样恢复。
- **「无手势」自动下载拦截（增强）**：扩展自己维护一份「用户手势」时序（内容脚本在真实点击 / 回车时上报时间戳，只认 `isTrusted`，页面脚本合成的 `a.click()` 不算）。高危文件在**没有对应手势**时一律先暂停：分析期内 1.5 秒、分析结束后 4 秒的窗口；分「强手势」（点在链接 / 按钮 / `[download]` 上）与「弱手势」（滚页面、点空白、别的标签页操作），只有强手势能作为放行依据。**图片 / 音视频 / 字体等静态资源不参与这条判定**（2026-12-15）：右键「图片另存为」这类浏览器 UI 保存在系统保存对话框上停留的时间必然超过手势窗口，过去会被当成「页面自己开始的自动下载」拦掉、还计入「拦截下载」；现在这类文件直接放行且不计数，`exe` / 压缩包 / 网盘分发仍按原规则走首站确认与授权。
- **下载授权模型（每页 + 每站首次）**：本页确认过一次后，本页后续下载不再逐条询问（刷新 / 跳转即撤销）；新标签页若与父页同站，会继承父页授权。此外**每个站点第一次**下载可执行文件时必须再确认一次——这条优先于所有「用户意图」判定，因为流氓站正是用假的「下载」按钮骗取那一次点击。记录只存本机（`storage.local`），180 天后过期，点「保持拦截」不会写入。
- **下载闸门：暂停 / 继续，而不是取消 / 重下（v1.13.8）**：命中闸门时用 `chrome.downloads.pause()` 挂住**同一条**下载，用户点「继续下载」时用 `resume()` 让它接着跑；不再像旧实现那样 `cancel` + `erase` 之后再 `chrome.downloads.download({url})` 重新发一次请求。改的原因（实测三条）：① 重发出来的是「扩展发起的下载」，页面上没有 `mousedown → mouseup → click` 这条事件链，IDM / 迅雷 / Rayburst 这类把点击链上报给原生进程的下载器完全收不到信号，结果浏览器自己下完、下载器毫无反应；② 重发丢掉了原请求的 `Referer` 与 `Cookie`，需要站内鉴权的直链会 403；③ 取消发生在响应头解析前后，`Content-Disposition` 里的文件名拿不到，重下只能退化成 URL 末段——表现就是「下到一个乱码文件，手动补 `.zip` 后缀才正常」。现在下载栏里看到的是「已暂停」，判定安全后自动续传同一条，判定危险才真正取消并擦除。
- **与第三方下载器的协作（v1.13.8，逐个实测）**：本机核对了 IDM 6.43.18、NeatDownloadManager、Free Download Manager、AB Download Manager、Gopeed、Motrix、BitComet、迅雷、Ghost Downloader、Rayburst Connect 以及三个 qBittorrent 扩展的接管路径。结论是**普通下载两边互不干扰**（它们各自走原生通道与 `downloads` 事件，本扩展只读不抢）；只有「本扩展主动暂停的那一条」可能被下载器抢先 `cancel + erase` 接走——这种情况下扩展**不再弹确认条**，只提示「该下载已被 IDM / 迅雷 等下载器接管」，避免用户点「继续下载」后与下载器里那份撞成重复下载；「继续下载」时也会先确认同 URL 是否已有在跑的下载，有就不再重放。
- **放行名单收紧（v1.13.9）**：「继续下载」记下的放行条目不再按完整 URL 记账、也不再整会话有效——键归一为 `host + path`（对象存储直链每次都带新的 `Signature` / `Expires`，按完整 URL 记等于每次都是新条目），**10 分钟后自动失效**，且只对**当时那个标签页**生效，上限 200 条。这样一次放行不会再在别的站 / 别的标签页上绕过危险来源判定与硬黑名单。
- **`blob:` / `data:` 下载按 MIME 判高危（v1.13.9）**：页面用 `fetch` → `blob` → `a.click()` 发的包，URL 里没有任何后缀线索，旧逻辑只能归为「其它文件」，于是只要用户点过一次页面按钮就按「用户意图」放行。现在 `application/zip`、`application/x-msdownload`、`application/vnd.microsoft.portable-executable` 等 14 个 MIME、以及带高危后缀的 `blob:` 文件名，一律按高危文件走正常闸门（`application/octet-stream` 不单独算，需配合高危后缀文件名）。
- **拦截结果不再谎报（v1.13.9）**：`cancel` 之后会复查条目状态；若下载已被 IDM / 迅雷 等原生下载器接走、或已经下完，就不再显示「下载已被拦截」，改为提示「已完成下载，扩展未能拦截」/「请优先在下载器中取消；点击『继续下载』会重复下载相同的文件」。
- **放行轻提示**：判定为「用户意图」而放行时（非「本页已授权」），左下角显示一条青色提示：「已按你的点击放行下载」+ 文件名与站点，10 秒自动关闭、可点「知道了」提前关；只告知不拦截，若其实是误判可直接去下载列表取消。
- **下载器接管提示（静态）**：拦截 / 询问下载时附带一行「若你装了 IDM / 迅雷，它可能在点击瞬间就接管了链接」的说明（设置页可关）。这是**条件式提示而非检测结果**——扩展无法枚举其它扩展或原生进程，因此不会出现「已检测到 IDM」这种假判断。
- **跳转链污染追踪**：危险站跳转到新域名后，仍能识别并拦截下游下载。
- **下载发现层**：递归解析内联脚本里的直链、`.txt` 里藏的真实地址、meta refresh 目标、iframe 嵌套资源，弥补「只有指定 URL 才拦得住」的短板。
- **解析器跟随（「运行时取链」，2026-11-20；2026-12-23 改版）**：对**已判危且下载入口已被禁用**的页面，在后台以**只读 fetch 请求**跟随它自己的「同源跳转端点」（`/go/`、`download.php?id=…` 这类把真载荷藏在 302 里的地址），把最终落点的载荷域写进本机自动学习黑名单。**不打开标签页、不导航、不触发浏览器下载栈**（避免 302 到附件时被 IDM 等下载器截胡成真下载）；每页最多 2 个、6 秒超时、同一地址 1 分钟去重；不阻断也不改写，不新增任何第三方请求。可在「设置 → 拦截行为 → 运行时取链探测」关闭（默认开）。
- **载荷地址静态嗅探（2026-11-24）**：危险页的「下载」按钮常常**直接**指向第三方对象存储上的安装包（例：`https://qqqqwwee8899.tos-cn-beijing.volces.com/124322281030_setup.zip` 写在 `<a href>` 里，hover 就能看到），但因为没人点，`downloads.onCreated` 从不触发，「自动学习」也就学不到。现在页面判危后会**静态**扫一遍 DOM（被禁用的入口原地址 `data-sf-original-href`、全部 `href` / `data-*`、内联 `<script>` 里的绝对 URL、`meta refresh`），只收载荷扩展名与 `/download`、`/dsluc` 这类分发页地址；**只读页面、不发请求**。共享对象存储（火山 TOS / 阿里 OSS / 腾讯 COS / 七牛 / 又拍…）只记到**桶级**（`桶.区域.平台`），绝不已平台注册域记账 —— 否则会把整个对象存储（含大量正常文件）一起拦掉。
- **智能免误拦**：官方 / 搜索引擎 / 可信分发（GitHub、网盘等）白名单；`file://`、浏览器内部页、localhost 自动跳过。

### 二、作者维护的云端黑 / 白名单（手动同步，或每日自动同步一次）

触发方式有两种，发出的是同一组请求：① 在「关于 → 云端名单更新」点击一次 **从云端更新名单**；② 「关于」页的「自动更新」开关（**默认开启**，后台每 24 小时同步一次，两份名单同时成功才写盘）。**把该开关关掉就回到纯手动**，不点击永远不会拉取。

> 〔口径更正，2026-11-30〕本节原写作「**扩展不会自动定时同步**，建议每天手动更新一次」，那是 2026-11-28 增加「自动更新」开关之前的说法，与上文功能表、§七「其他」以及 `PRIVACY.md` §3.3 / §4.4 矛盾，现予更正。

- **数据来源**：作者维护的 `whitelist.json` / `blacklist.json` / `graylist.json`（托管在作者的私有 GitHub 仓库，作者侧另有 Gitee 私有镜像仓库作为 GitHub 不可达时的服务端备源），经自建 Cloudflare Worker 的 `GET /list?type=white|black|gray` 实时读取并转发。请求只带一个随扩展分发的只读 `X-API-Key`（用于 Worker 对扩展鉴权，不是你的身份标识），**不上传任何本地数据**。响应头 `X-Data-Source` 会注明这次数据取自 `GitHub` 还是 `Gitee`，设置页状态行显示为「数据源：云端接口·Gitee」。此外 Worker 每天对名单里的**正常网址**做一次存活巡检（结果在 `GET /health`，不回传给扩展；通配条目跳过）：先用带桌面浏览器 UA 的 GET 直接访问一次，**拿到任何 HTTP 响应（含 403/404/500）就算活着**；只有「连不上且 DNS 里查不到」或「连不上且注册局明确无记录 / 已注销」才记为疑似失效，其余「打不开但域名还在」的条目单列出来、**不自动删除**。注意巡检**会真的访问被拉黑站点**，Cloudflare 的出口 IP 会暴露给对方——这是判断「浏览器能不能打开」绕不开的代价（只问 RDAP 的旧做法不碰站点，但也答不了这个问题）。单次最多探 **25 条**，名单更长时按游标顺序往后探、走到名单尾部再回到开头（同一轮不会重复探刚探过的条目），分几天覆盖一轮；同时按**实际子请求数**（30 次）兜底截断，并在每批启动前预留「单条最坏耗时」（约 18 秒），确保整轮不超过 30 秒墙钟——免费版每个请求上限 50 次子请求，按条数估算会在「一堆死站、每条都要走 https+http+DoH+RDAP」时整轮失败，所以宁可少探几条、剩下的留到下一轮。巡检跑完会把结果**发一封邮件**到 `feedback@silverfoxblocker.dpdns.org`，再由 Cloudflare Email Routing 转发给作者：**私人邮箱地址不在代码和仓库里**，换邮箱只改面板里的路由规则；没配 `BREVO_API_KEY` 时自动跳过发信，巡检本身照常完成。
- **备用通道**：Worker 域名被污染或线路不通时，改用公开仓库里的**加密快照**（`Cloud/*.json.enc`）——按「GitHub raw → Gitee raw（最后一跳）」的顺序取回密文（第三方公共反代 2026-11-29 起停用），前一跳成功即停，在扩展本机解密后再走同一套清洗/落盘流程。密文用 AES-256-GCM 保护，口令内置在扩展里，因此它挡住的是「随手点开链接看名单」和「改一个域名试试」，挡不住解包阅读源码的人；真正的保密仍然靠 Worker（GitHub 令牌只在服务端）。解密失败（口令不符 / 文件被改）会直接报错中止，绝不会把名单当空写入。
- **落盘方式**：两份名单并行拉取、清洗校验后**整体覆盖**写入 `chrome.storage.local`（`sfCloudWhite` / `sfCloudBlack` / `sfCloudListMeta`）；后台收到 `storage.onChanged` 立即重新注入，并（2026-11-22 起）通知内容脚本挂一条蓝色的「**云端名单已更新，建议重新评估当前页面**」横幅。**通知只发给「焦点窗口里的活跃标签页」**（`tabs.query({ active: true, lastFocusedWindow: true })`），不再全量广播——否则标签页一多，几十个页面会同时挂横幅、同时倒计时重判，浏览器要排队跑几十次 analyze。其余「打开了但没在看」的标签页不发消息、不挂横幅、不产生任何重判负载；它们由内容脚本在**被切到前台时**（`visibilitychange` / `focus` / `pageshow`）自行比对「本页注入的名单版本」与「云端最新版本」，只有确实过期才提示一次（节流 3 秒，已是最新则完全不打扰）。横幅在页面被切到后台期间**倒计时自动冻结**，回到前台继续，剩余秒数保留。点「确认（重判）」会作废本页缓存的旧名单、按新名单整页重判（与 SPA 换路由共用同一套重置流程）；点「忽略」只收起横幅、不改动当前结论（名单已生效，刷新或下次访问时自然按新名单判）。横幅同时带 **30 秒倒计时**（显示在「确认」右侧），到点未操作则自动确认并重判；若到点时用户正在输入（焦点在文本类 `input` / `textarea` / `select` / 可编辑区域）或页面处于全屏，则**顺延一轮 30 秒**（最长共等 60 秒，第二轮到点无条件执行），顺延时横幅内会显示顺延原因。是「镜像覆盖」不是「合并追加」，所以云端删掉的误报条目会真正失效；任一份拉取失败则**两份都不写入**，不会出现半新半旧。空响应或全部条目非法时同样中止，不会把本地名单清空。
- **生效规则**：黑、白名单**都支持** `*` / `?` 同级别通配（`*` 不跨标签、`*.foo.com` 归一为后缀、TLD 位禁通配）；两份名单都支持路径条目。**2026-11-12 起前导 `*.` 可与其它通配混用**：`*.ab?.foo.com` 表示「`ab?` 的任意子域」（命中 `ab1.foo.com` 与 `x.ab1.foo.com`，但不再像过去那样整条作废）；危险写法（`*.*`、`*.com`、`foo.*`、没有品牌锚点的 `*a*.*`）仍会被丢弃并给出原因码。**通配与路径条目都不限条数**（2026-11-12 取消上限；通配按尾部标签分桶查找，条数只影响内存，不影响单页耗时）。状态行的「含 N 条通配」按**原始写法**统计：一条里只要出现 `*` 或 `?` 就计入 —— `*.foo.com` 虽然会被归一成整站后缀 `foo.com`，仍与 `*.*-deepseek*.*` 这类写法**走同一个计数器**（2026-11-22 统一口径，不再单列「整站后缀」）。被丢弃的条目及原因会在「关于 → 未生效条目」里列出，不会静默失效。
- **与内置名单的关系**：云端名单、`rules/iocs.js` 内置名单、你手写的名单始终是三份独立数据，互不覆盖；判定时由评分引擎做集合查找（内置 ∪ 云端）。
- **「访问正确的页面」官网映射（2026-11-12 起）**：拦截浮层的第三个出口。被拦的通常是仿冒域（`huorongsafe.com.cn`），它永远不会出现在白名单里，所以**不能靠白名单反查官网**；改为「品牌词 → 官网」映射：从被拦主机名里认出品牌，再打开该品牌的真实官网。数据以内置表 `rules/iocs.js` 的 `CORRECT_SITE_CATALOG` 为准（随发版，目前 **20 个大类 967 行映射 / 1091 个品牌词**，覆盖安全软件、浏览器、IM 与社交、输入法、办公与文档、影音娱乐、云盘与存储、AI 大模型、下载与压缩、系统工具、电商与支付、地图与出行、开发者与云服务、游戏与加速器、新闻与搜索、教育与考试、金融、企业机构、平台与生态、用户反馈与个人站点）；云端白名单的 `correct_sites` **只作补充**，仅收录「内置白名单未覆盖、官网确实存在」的品牌（原 5 条：腾讯会议 / Chromium / 讯飞开放平台 / 金山词霸 / 火绒论坛 —— 2026-11-22 已全部迁入内置表，云端仅留回滚副本），可热更新、不必发版。两级合并后按**最长品牌词**命中，同词**内置优先**；字面全都查不到时，再用检测链路的**编辑距离结论**兜底（2026-11-12 新增）：仿冒检测本来就会算出「`huorlong` 与品牌词 `huorong` 编辑距离 1」，把认出的品牌再查一次官网表，于是 `huorlong.cn` 这类错拼站也能跳到 `huorong.cn`；返回结果带 `confidence: typo` 标记，按钮提示语相应写成「已按「火绒安全软件」官网打开（当前域名拼写疑似有误）」。（2026-11-24 又接上了重排 / 插字变体这一层，见下面「接上变体分支 + DeepSeek Harness 双向关联」一条。）同一次改造还接上了仿冒检测的**另一种结论 `branddomain`**（同日）：对 `todesk.com.cn` 这类「注册域主干恰好等于品牌词、但后缀换了注册局」的站点，检测链路本来就会判定为「跨注册局抢注品牌名」；按钮侧现在也会读这个结论 —— 官网表里有的品牌直接给官网（`todesk.com.cn` → `todesk.com`），表里没有的品牌则按「主干同名」到官方域名表反查主站（`huawei.com.cn` → `huawei.com`，只收裸域或 `www.` 开头、且限 `.com`/`.net`/`.org`/通用 gTLD，避免把 `panda.tv`、`haozip.2345.cc` 这类同名子站或已停运站点当成官网），提示语写成「当前域名与品牌同名、但分属其它注册局，疑为仿冒站」；反查不到仍走说明页。这一步同样不联网、不引入任何模型（品牌词是有限闭集，编辑距离 + 首尾公共子串护栏足够，且结论必须可解释、可复现）；仍然认不出来就打开说明页 `ui/no-correct-site.html`（说明「暂未收录正确域名，或该页应被拦截」，并给出反馈入口）。**这张表不参与任何放行 / 拦截判定**，只决定一个按钮跳去哪儿，也不发起网络请求。
- **「访问正确的页面」改为先进说明页（2026-11-18）**：按钮不再直接跳官网，而是**无条件**打开 `ui/no-correct-site.html?host=…`，由说明页自行解析并列出该品牌**全部已收录的官方入口**；一条都没收录时才显示「暂未收录」与原反馈入口。改为这样是因为旧实现「替用户挑一个官网直接跳」有三个硬伤：一个品牌常有多个官网（WorkBuddy 有 `www.workbuddy.cn` 与 `www.codebuddy.cn/work/`），挑一个等于把另一个入口藏起来；有些软件根本没有主机名意义上的官网（qBittorrent Enhanced Edition 只发 GitHub Releases，「主机名」模型表达不了）；而且直接跳转会立刻离开扩展能解释的上下文，用户看不到「为什么把你送到这里」。数据结构同步升级：`CORRECT_SITE_CATALOG` 第三个字段可写**站点数组**，元素是字符串（`'win-rar.com'` 或带路径的 `'https://github.com/…/releases'`，带路径即「链接级」）或对象（`{url, label}`，`label` 为显示文案，如「中国官网」）；不写 `label` 时说明页自动编号为「官网1 / 官网2」。云端 `correct_sites` 同样支持 `sites` 字段（与 `domain` 二选一，同时存在以 `sites` 为准）。站点顺序即展示顺序，单条最多 8 个、重复地址自动去重，只接受 http(s) 且必须有 `.` 分隔的域名。WinRAR 是第一个样例：`https://www.win-rar.com` / `https://www.rarlab.com` / `中国官网：http://www.winrar.com.cn`。
- **白名单与官网表合并（2026-11-21）**：内置白名单（`WHITELIST_CATALOG`，决定「谁不用检测」）与「访问正确的页面」官网表（`CORRECT_SITE_CATALOG`，决定「被拦后去哪儿」）此前长期各自维护，官网表有 1115 个主机名级站点、白名单只覆盖其中一部分，于是出现「官网表认定是官网、白名单却当陌生站检测」的自相矛盾。本轮做**单向合并**：官网表里有、白名单里没有的主机名级站点，按同名大类补进白名单，每个大类末尾新增一行 `['官网表补录', …]`，共 18 个大类 **138 个主机名**（白名单主机名 1347 → 1485）；补录全部写成去 `www.` 的主机名（`www.temu.com` → `temu.com`），并跳过已被现有条目覆盖的域名，避免「域名重复归类、后出现的静默失效」。**链接级官网一律不复制**：白名单是主机名粒度的「整站免检」，表达不了 `https://github.com/pbatard/rufus/releases` 这种路径条目；把它降级成 `github.com` 塞进白名单，等于放行 GitHub 上任何人的仓库与用户页，正是钓鱼站最爱蹭的托管域。本轮 13 条链接级站点里，7 条的主机名本来就在白名单（`github.com` / `google.com` / `apple.com` / `browser.360.cn` / `cloud.tencent.com` …），另外 4 条（`broadcom.com`、`git.hiwiki.org`、`chiark.greenend.org.uk`、`codebuddy.cn`）**故意不加**，只通过按钮跳到具体页面，手动访问主站时照常检测。副作用（预期收益）：白名单域名会自动派生仿冒词（取紧邻 TLD 的标签、长度 ≥4 且非通用词），因此 `temu` / `grok` / `suno` / `mega` / `dropbox` 等新词从此参与仿冒检测，`temu-shop.top` 这类域名能被「域名段精确匹配品牌词」命中；不足 4 字符的短标签（`x.ai` 的 `x`、`pg.com.cn` 的 `pg`）不会进词库。两表是否又走散，跑 `node tools/check-site-merge.js` 就知道（有缺失时退出码 1，并列出「哪个大类的哪个产品」）。
- **「访问正确的页面」接上变体分支 + DeepSeek Harness 双向关联（v1.13.6）**：上一版检测链路已经能判 `ai.deekseep-e.com.cn` 45 分「拼写变体」，但点「访问正确的页面」仍落到「没有已收录的正确域名」——**两条线自相矛盾**。原因：官网回退只复用了 `detectSpoof`（basic 一条线），而重排 / 插字结论在隐藏变体分支 （`detectBrandVariantCached`）里，回退代码根本没看这一层。现在回退按与评分引擎**同一套顺序**取信号：basic 优先，落空再问变体，拿到品牌词才继续查官网表；返回 `confidence: variant`，说明页用专有措辞（「字母与该品牌高度重合：顺序被调换，或插入了个别字母」），不再笼统说「拼写相近」。**唯一拒绝的一类是 `variant-typo`**（编辑距离型变体）：`huolong.cn`（火龙）与 `huorong` 编辑距离 1，是**另一家公司**，把它送到火绒官网比留在说明页更糟（`tools/test-correct-site.js` 有这条反向护栏）。实测：`ai.deekseep-e.com.cn` / `cn.deeposieek.com.cn` / `deepaiseek.com.cn` / `deekseep-e.com` 均能给出 `deepseek.com`；`huolong.cn` 仍为说明页。
- **DeepSeek Harness 并入 DeepSeek 的双向关联官网（v1.13.6）**：新增一条链接级条目（`deepseek-harness` → `https://www.deepseek.com/harness/`），第 5 个字段写 `deepseek`，于是从 `deepseek.com` 的说明页能看到 Harness 产品页（分组「DeepSeek Harness」），从 Harness 条目反向也能拿到主站与网页版——**双向生效**，与 qBittorrent ↔ 增强版同一套机制。品牌词取整段 `deepseek-harness` 而**不单收 `harness`**：后者是英文常用词（`harness.io` 这类 CI 工具站），单收会把无关站点判成这个品牌。地址是主站下的路径，所以只能是链接级，改版后需复核（备注已写明）。连带效果：`382web.cnds-deepseek-harness.com.cn` 这类主机名反查得到 Harness 条目，列表第一项就是产品页，其后是主站与网页版。
- **英文词排除表补 6 词（v1.13.6）**：把自检从「只看 `rr.spoof`」改成「看全部仿冒理由」后，9424 个常用英文词复扫抓出 6 条此前被漏掉的变体碰撞：`accent`（↔antecc 重排）、`discovered`（↔discord 插 vee）、`officers`（↔office 插 rs）、`operating` / `operation`（↔openai 插 rtg / rto）、`tenant`（↔tencent 编辑距离 2）。它们既白拿 45 分误报，也会让「访问正确的页面」把 `discovered.com` 送到 `discord.com`；全部补进排除表后英文词误报回到 **0**，目标样本（`deekseep` / `deeposieek` / `deepaiseek`）不受影响。
- **关联品牌词支持跨数据源 + 云端官网补录并入内置（2026-11-22 同日第二轮）**：上一轮只把 rel 做在 `iocs.js` 的 `_flattenCorrectSites` 里，而那里只看得到内置表 —— 云端 `correct_sites` 的独立条目（如「火绒安全论坛 / huorongbbs」）根本不在同一个索引里，于是给内置 `huorong` 写 `rel` 会**静默失效**，官网页面上看不到论坛入口。本轮把合并挪到 `analyzer.js` 的 `_correctTables()`：内置 + 云端两级表都进 `Map` 之后，按 `IOCS.CORRECT_SITE_RELATIONS`（品牌词 → 关联品牌词）再跑一遍同一套规则（双向、按 url 去重、8 条上限、追加站点带 `group`），并把这结果同步给「同一行多品牌词」的兄弟条目。两层都跑是幂等的。同时把云端 `correct_sites` 的 5 条正确站点并入内置：`WHITELIST_CATALOG` 增 `chromium.org` / `meeting.tencent.com` / `voovmeeting.com` / `iciba.com` / `kingsoft.com`（`bbs.huorong.cn` 与 `xfyun.cn` 已被 `huorong.cn` / `xfyun.cn` 覆盖，不重复写），`CORRECT_SITE_CATALOG` 增「腾讯会议 / Chromium / 讯飞开放平台 / 金山词霸 / 火绒安全论坛」5 行，白名单主机名 1485 → **1490**、官网表 **974 行 / 1073 品牌词**。效果：`huorlong.cn`（错拼）与 `huorong.cn` 的官网页面上，「相关：火绒安全论坛」里直接给出 `bbs.huorong.cn`；仿冒论坛 `huorongbbs.com` 反向落到论坛条目并回指主站。
- **官网表支持「关联品牌词」（2026-11-22）**：`CORRECT_SITE_CATALOG` 的条目新增**可选第 5 个字段**，用来表达「同一产品的另一个官方发行版」——`['qBittorrent', 'qbittorrent', ['qbittorrent.org'], '…', ['qbittorrent-enhanced']]`。合并时把关联条目**自己的**站点追加到本条目后面（按 url 去重、仍受 8 条上限），并给追加进来的站点打 `group` 标记，说明页据此渲染「相关：qBittorrent Enhanced Edition」分组；标题与自动编号仍以本产品为准（`官网1 / 官网2` 只数本产品的入口，不会把关联版本的站点算进去）。关系**双向生效**：A 写了 B，B 也自动认 A，避免只补一边造成「点原版看得到增强版、点增强版看不到原版」。起因是 qBittorrent 这类「原版 + 社区增强版」混名的仿冒重灾区：`qbittorrent.org.cn` 过去只能查到 `qbittorrent.org`，而增强版的官方入口（GitHub Releases）被品牌词 `qbittorrent-enhanced` 独占，两边用户都拿不全入口。该字段只用于「同一产品的不同发行版 / 官方分支」，同公司不同产品（`uTorrent` 与 `BitTorrent`）不要连；云端 `correct_sites` 暂不支持该字段（云端条目按「一产品一条」维护）。
- **关联关系全表复查 + 区域版 / 国际版补齐（2026-11-22 第十一轮）**：对 20 个大类 973 行做了一次系统性复查（三种口径：①同一注册域散落在多条条目；②品牌词互为前缀 / 包含；③产品名英文片段未被自己的品牌词覆盖），找出并修掉 **5 组「同一产品、两套站点、互不可见」**：**飞书 ↔ Lark（larksuite.com）**、**抖音 ↔ TikTok**、**Steam ↔ 蒸汽平台**、**支付宝 ↔ 支付宝国际（alipayplus.com）**、**中国银联 ↔ 银联国际（unionpayintl.com）**。这些条目的备注里本来就写着「国际版已单列」，但点按钮时两边都看不到对方——`rel` 的适用范围因此从「不同发行版 / 官方分支」扩到「同一产品的区域版 / 国际版」，判据是**同一个产品的两套站点（共用账号体系 / 同一品牌授权）**，而不是「同一家公司的不同产品」。顺带合并了一条重复条目：**Aria2** 曾拆成 `aria2` 与 `aria2.github` 两行（同产品、同站点，长词优先导致前者永远不生效），现在是一行 `aria2 aria2.github`。复查后仍然**故意不连**的典型：`微信 ↔ QQ`、`淘宝 ↔ 天猫`、`百度 ↔ 百度网盘`、`阿里云 ↔ 阿里云盘`、`360 安全卫士 ↔ 360 极速浏览器`、`BitTorrent ↔ qBittorrent`、`Ubuntu ↔ 优麒麟`（同公司或同上游，但不是同一个产品的两套站点，连上去会让页面标题与列表自相矛盾）。
- **品牌词补全 + 冗余条目合并（2026-11-22 第十二轮）**：上一轮查的是「条目之间该连没连」，这一轮查「条目自己的品牌词够不够用」。两处病：①**国际版 / 子产品名没进品牌词**——`天工 Skywork` 只有 `tiangong`，`skywork-shop.top` 命中不了；`快手` 只有 `kuaishou`，`kwai-vip.top` 落说明页；`拼多多` 只有 `pinduoduo pdd`，`temu-shop.top` 看不懂；同理 `腾讯视频` 缺 `wetv`、`React` 缺 `react`（上轮改域名时漏改词）、`Google / Chrome` 缺 `chrome`、`智谱清言` 缺 `bigmodel`、`Adobe` 缺 6 个子产品名（Photoshop / Acrobat / Premiere / After Effects / Illustrator / Lightroom）、`Microsoft Office` 缺 `excel` / `powerpoint`、`Microsoft` 缺 `teams`。共补 **17 个品牌词**，`sogou-browser.top` 这类带连字符的写法也从「误落到搜狗搜索」修正为落到搜狗浏览器。②**同产品被拆成两条**——`小米商城`（同 `mi.com`）、`微信支付（商户）`（同 `pay.weixin.qq.com`）、`网易 163 邮箱`（同 `163.com`）、`搜狗浏览器（新域）`、`百度文心（旧入口）`、`百度输入法（旧入口）`、`支付宝（拼音域名）`，共 7 条与保留行站点完全相同的冗余条目，**先把各自的品牌词并入保留行、再注释掉**，改前改后逐条对比解析结果，无一条回退（只有「产品名」从子条目变成主条目，及 `mi.com` 的首站由 `mi.com` 变成 `xiaomi.com`——两点均属改善）。条目 **973 → 966 行**、品牌词 **1073 → 1090 个**。
  关于 `chrome`：**给官网表加词不会新增任何误报**——拦截判定用的是另一套词表（`rules/iocs.js` 的 `BRAND_KEYWORDS`，chrome 早已在其中，长度 6 且不在通用词表，参与「段精确匹配 + 子串 + 编辑距离」），而 `CORRECT_SITE_CATALOG` 只决定「点按钮跳哪儿」，不参与任何放行 / 拦截判定（文件头也这么写着）。所以 `chrome` 本来就在判危，本轮只是让**已经发生的拦截**有个正确出口。若确实要压低既有误报，正确的位置在判定侧、不在本表：①先把 chrome 从「编辑距离 typo」候选里摘出去（`chore.com` / `chrone` 这类与 chrome 差一个字母的无关域名会被判「疑似拼写仿冒」）；②把常被误伤的第三方 Chrome 相关站（`chromeunboxed.com`、`userchrome.org` 一类）补进白名单；③给它保留「段精确匹配」而不做泛子串匹配。
- **白名单域名按备注校正**：备注与域名严重不匹配时直接改域名（这是改判定，只在有确凿新域名、或“留着等于放行一个无关站点”时才做）。2026-11-12 处理了 8 处：`furmark.com`→`geek3d.com`（前者是皮草行业站）、`panda.com`→`pandasecurity.com`（前者是待售停放页）、`gdata.com`→`gdata-software.com`、补 `yhd.jd.com`（1 号店已并入京东）；移除 `safari.com`、`peerless.com`（美国嵌入式系统公司）、`returnbuy.com`（已挂出售页）、`zhangyu.com`（掌阅是 zhangyue.com）。其余只改备注文字的（如 `office.qq.com` 实为 TIM、`xinshuru.com` 是手心输入法、文心一言已更名「文心助手」、通义已统一称「千问」），域名均未动。没把握的映射不写进任何表，记在本地笔记 `rules/.README.md`（`.gitignore` 挡在仓库外），确认后再补。
- **通配护栏是可配置的（2026-11-12 起）**：六份名单（云端黑/白、内置黑/白、自定义黑/白）与三层例外（云端/内置/自定义例外，2026-11-23）共用同一套编译器（三份例外各持一份、与默认策略逐位相同：放行侧不放宽任何一条，TLD 通配只在云端黑名单上开），但「哪些写法合法」由 `rules/analyzer.js` 的 `WILD_POLICY` 逐份持有（`LIST_WILD_POLICY`，每份一份浅拷贝）。当前 **#1 已对六份名单全部放开**（`*.ab?.foo.com` 编译为「ab? 的任意子域」）；**#3 TLD 位通配只对云端黑名单放开**（`cloudBlack: Object.assign({}, WILD_POLICY, { tldWildcard: true, tldMultilevel: true })`，配套护栏 `minAnchorLen: 4` 要求「除 TLD 外至少一个标签保留 4 个字面字符」，所以 `*.*` / `*a*.*` / `foo.*` 依旧被丢弃）；其中 `tldMultilevel` 让 TLD 位的**裸 `*`** 同时匹配多级后缀（`com.cn` / `co.uk` / `com.hk`），否则 `app.vip-deepseek-offical.com.cn` 这类 4 级域名只能按后缀逐个列举；其它位置的 `*` 仍然不跨 `.`；**#9 `*` 跨标签**六份全关。改某一份只需改 `LIST_WILD_POLICY` 一行，编译器与六个调用点都不用动；`node tools/test-wildcard.js` 会核对「`cloudBlack` 只差 tldWildcard 一项、其余五份与默认策略逐位相同、把开关改回去立刻恢复旧行为、危险写法仍被拦」。设置页的「当前生效策略」文案也是从同一份策略生成的，不会出现「页面说不能写、其实能写」。
- **自定义名单同样支持通配**：「规则与名单」里的自定义信任白名单 / 自定义恶意黑名单都是「一行一个主机名」，现在也接受 `*` / `?`（如 `cdn*.example.com`、`*bot.qpefh.com`），语义与内置、云端完全一致（同一套编译器与护栏）；只匹配主机名，要按链接级生效请用云端名单的 `主机名/路径` 写法。**不限条数**：名单改存 `storage.local`（`storage.sync` 单键只有 8KB，约 550 条，超出会静默失败），小体积时仍镜像一份到 sync 保留跨设备同步。
- **内置名单也支持通配**（随扩展发版）：`rules/iocs.js` 的官方域名表与恶意域名表都接受 `*` / `?` 写法，例如 `*bot.qpefh.com`（同标签内任意前缀）、`abi0?.8msg8.com`（单字符）。`*` 不跨 `.`，**内置名单**的 TLD 位仍禁止通配（`*.com` 会被丢弃；TLD 通配只在云端黑名单开放）、`*.foo.com` 归一为后缀条目（`*.` 后面还能带通配，按「rest 的任意子域」编译）；通配只参与主机名命中判定，不参与「从官方域派生品牌词」，因此不会把 `*media` 变成一个仿冒品牌词。

### 三、名单上报（把你的自定义名单发给作者）

在「规则与名单 → 自定义信任域名白名单 / 自定义恶意域名黑名单」里，各有一个「发送白/黑名单到作者邮箱」按钮。**只有点击时才发送**，内容仅限该文本框里的域名（去重、去协议、小写，加一行类型标记），不含浏览记录、页面 URL、其它设置或联系方式；正文上限 3000 字符，超出会提示分批。经与「反馈与建议」相同的 Worker 以邮件送达作者，作者人工复核后择优并入云端名单。如果不想分享自己维护的域名，不点即可。

### 四、威胁情报 API（可选，默认关闭）

需要先打开「威胁情报 API」总开关，再单独开启各情报源。命中后会在网页顶部横幅提示，VT 横幅还可展开逐引擎检出明细。

| 情报源 | 是否需要 Key | 发送的数据 | 判定口径 |
|---|---|---|---|
| VirusTotal (API v3) | 需要（自有 Key，**AES-GCM 密文**存储） | 域名的 base64url / URL 的 base64url（查询 ID，不上传页面内容） | 按引擎可信度分三档：可能是误报 / 请保持谨慎 / 请提高警惕 |
| URLhaus (abuse.ch) | 不需要 | 域名、当前页面 URL | 仅「活跃」证据才判危；只剩历史记录时降级为「曾被标记」 |
| NetAPI | 不需要 | 域名 | 仅「当前在列（24h 内）」判危，历史记录只提示 |
| Google Safe Browsing (v4 Lookup) | 需要（自有 Key，**AES-GCM 密文**存储） | **完整页面 URL** | 命中即「疑似」，措辞带限定并附 Google 免责说明 |
| 银狐防护云端名单（FoxAPI） | 需要（自有 Key，**AES-GCM 密文**存储） | 域名 | **不显示横幅**。合作者维护的云端官网/信任名单：返回 `official:false` → 本地评分 +45 分，并记一条「合作者黑名单」判据；返回 `official:true` → 不影响本地判断（本地判 warn / danger 仍以本地为准）。扩展侧限流为每秒最多 1 次查询，单域名结果缓存 10 分钟 |

> 三个 Key 都只以 AES-GCM 密文保存在浏览器自身的存储中，不会发给作者；`storage.sync` 是否跨设备同步由你的浏览器账号决定，与作者无关。明文只在后台 Service Worker 内短暂解密，内容脚本拿不到；设置页只显示圆点掩码，绝不回显明文或密文。旧版本明文保存的 VT Key 会在你打开一次设置页时自动加密迁移，无需重新粘贴，迁移前后台也照常兼容明文查询。

### 五、社区维护的本地黑名单（可选，默认关闭）

同样是「总开关 + 单名单开关」两级结构，名单下载后存在本地，只用于本机比对，不会上传你的访问记录。

| 名单 | 规模 | 本地存储形式 | 更新 |
|---|---|---|---|
| OpenPhish | 数百条钓鱼域名 | `storage.local` 域名数组 | 每日自动 / 手动 |
| PhishDestroy | 约 14 万条 | `storage.local` 域名文本 | 每日自动 / 手动 |
| HaGeZi's TIF | 百万级 | IndexedDB 布隆过滤器位图（误判率 2.5e-5，无漏判） | 每日自动 / 手动（可选完整版 / 中等版） |
| uBlock Origin - Badware risks | 数千条整站域名 | IndexedDB 布隆过滤器位图（仅收录 `\|\|域名^` 规则） | 每日自动 / 手动 |
| Dandelion Sprout's Anti-Malware List | 万级整站域名 | IndexedDB 布隆过滤器位图（仅收录 `\|\|域名^` 规则） | 每日自动 / 手动 |

**「立即更新」会自动保存本区块的开关**（v1.13.7）：点任意一份名单的「立即更新」时，扩展先把本区块的开关状态（总开关 + 五份名单子开关 + HaGeZi 名单版本，共 6 个键）写进 `chrome.storage.sync`，等价于点一次「保存设置」，然后**强制**抓取一次最新名单（不受「24 小时内已更新」限制，也不受「距离上次失败不足 30 分钟」限制）。之所以要这样：社区名单开关原本也要点「保存设置」才落盘，如果只开开关、不保存就点更新，名单会下载成功却不参与拦截——界面上开关亮着，行为却对不上。两点边界需要知道：

- 只写这 6 个键，**不**顺带提交白名单、自定义名单、评分权重、外观等其它未保存的改动；
- 若总开关或该名单的子开关本来就没勾，仍然不会参与拦截，更新成功后的状态行会明确写出来（「这份名单不会参与拦截」），不再让人猜。

### 六、工具中心与版本更新源

全部由**用户主动点击**触发，扩展不会自动下载任何可执行文件。

| 工具 | 来源 | 触发方式 |
|---|---|---|
| 360 系统急救箱（独立版） | 先探测 `weishi.360.cn` / `baoku.360.cn` 页面拿最新直链，再从 `dl.360safe.com` 下载；失败回退内置备用直链 | `chrome.downloads.download` |
| 火绒恶性木马专杀（无签名版） | 在 `down3/down7/update/down2/down-tencent.huorong.cn` 之间探测最新版本号再下载 | `chrome.downloads.download` |
| Kaspersky Virus Removal Tool（KVRT） | 官方固定直链 `devbuilds.s.kaspersky-labs.com/kvrt/latest/full/kvrt.exe`，始终指向最新版，无需探测 | `chrome.downloads.download` |
| AdwCleaner（Malwarebytes） | 官方 release 直链 `adwcleaner.malwarebytes.com/adwcleaner?channel=release`，保存为 `adwcleaner.exe` | `chrome.downloads.download` |
| SoftcnKiller（流氓软件清除） | 蓝奏云分享页 `free.lanzoux.com/b0cpu1guf`（无需提取码） | 打开新标签页，按页面提示自行下载 |
| SilverFoxCleaner（自制银狐专杀，试验阶段） | 蓝奏云分享页 `wwavz.lanzout.com/b01gihf8he`，提取码 `fijy`（点按钮自动复制到剪贴板）；Rust 编写，YARA 规则 + 39 维评分，另带独立的「恢复程序」 | 打开新标签页，按页面提示自行下载 |
| 更多工具镜像 | 123 云盘、迅雷光鸭云盘分享目录（设置页「银狐急救」内链接） | 打开新标签页 |

「关于 → 版本更新」提供三个入口：**GitHub 仓库**、**Gitee 镜像**（`gitee.com/bbjj12345/SilverFoxBlockerforFireFox/releases/latest`，国内直连、内容与 GitHub Release 同步）与**蓝奏云镜像**（`wwavz.lanzout.com/b01giikddg`，提取码 `fzy7`）。点击蓝奏云按钮时会把提取码复制到剪贴板，方便在分享页粘贴；三个入口跳转都是普通的 `<a target="_blank" rel="noreferrer">`，扩展不拦截、不改写导航，也不读取目标页内容。GitHub 入口额外做了「直连探测 → 公共镜像改道」两级兜底，Gitee 与蓝奏云本身就在国内可达，不需要这一层。同一张卡片里「隐私政策」与「项目仓库」两行也各带一条 Gitee 镜像地址（`gitee.com/bbjj12345/SilverFoxBlockerforFireFox…`，与 GitHub 那条只差域名），GitHub 打不开时可以直接换这一行点开。

- 版本号右侧还有 **「从 Firefox Add-ons 检查更新」** 按钮：向 `addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/` 读一次 `current_version.version`，与 `manifest.json` 里的版本号比对——线上更高就显示「商店里没有更新的版本」之外的结果并弹「发现新版本」窗（最新版本 / 当前版本 + 「立即更新」/「稍后」），相同则显示「商店里没有更新的版本，当前已是最新。」。只读公开版本号，不下载安装包、不上传任何本地数据。〔v2.17.12 起「从 GitHub 检查更新」「检查环境」「本地版」三个入口在本线下线：Firefox 没有开发人员模式，装不了 GitHub 上的包〕

查询按四级接力，前一级成功即停：**① 直连 `github.com/releases/latest` → ② 直连 `api.github.com` 公开 JSON → ③ 公共反代 `gh-proxy.com` 读同一个 API → ④ Gitee 镜像**（Gitee OpenAPI，失败再读 `…/releases/latest` 的 302 跳转地址；社区名单与云端名单的第三方反代仍自 2026-11-29 起停用，与这一级无关）。每级开跑前会看总预算（12s）还剩多少，不够就直接跳到下一级，因此最坏情况也不会让按钮转上半分钟；提示行会随阶段显示「正在查询（GitHub 直连 / api.github.com / 公共代理 / Gitee 镜像）」。四级都不通时明确提示「查询失败」，不会谎称无更新。全过程只读版本号，不下载安装包、不上传任何数据。

银狐急救页还包含 hosts 修复、关闭内存完整性、查杀顺序等分步引导，以及 SoftcnKiller → AdwCleaner 的清理顺序建议。SilverFoxCleaner 是作者在原作者工具基础上自行维护的分支，**目前处于试验阶段、误报可能偏高**，页面上已明确标注「建议作为主流工具的补充，而不是唯一的急救手段」。

### 七、其他

- **防护统计**：拦截次数、告警次数、近期记录，仅存本地。
- **反馈与建议**：三种通道——「发送反馈到 GitHub Issue」打开预填的 Issues 新建页（内容会出现在地址栏并在 GitHub 公开）；「发送反馈到 Gitee Issue」同理，只是换成 Gitee 上的同名仓库（Gitee 新建页需登录，未登录会先跳登录页）。两个 Issue 通道点击时都会把标题与正文复制到本机剪贴板：新建页填好了就直接提交，若标题/正文为空（预填参数被拦、或平台要求重新登录）粘贴即可；「发送反馈到作者邮箱」把正文与选填联系方式 POST 到自建 Worker 转发邮件。三者共用同一个「问题类型 + 正文字数上限 3000」表单，弹窗里的「一键上报网站」只是快捷打开「关于」页。
- **界面**：多套配色、字号缩放、自定义背景、配置导入导出。
- **明暗模式（2026-11-23）**：设置页侧边栏底部（「防护中」上方）与工具栏弹窗底部各有四个文字按钮——**黑暗**（默认，沿用既有深色）、**明亮**（把底色与文字反色，取与深色最接近的浅色配色）、**跟随系统**、**反转系统**（系统深色→浅色、系统浅色→深色）。选择存在 `storage.sync` 的 `colorMode`，两处界面共用，系统主题变化时实时跟随。反转**只作用于设置页与工具栏弹窗自身**：绿色的「防护中」、红色的「高危」、黄色的「可疑」，以及威胁情报横幅、页面内 toast 等语义色一律不参与反转，避免风险等级被反色误读（页面内的横幅 / 浮层由内容脚本独立渲染，本来就不受这两处界面的主题影响）。
- **说明页「返回上一页」回到原标签页（2026-11-28）**：说明页由后台 `chrome.tabs.create` 打开、总是排在最右侧，旧实现只做 `window.close()`，Chrome 关掉它以后会把焦点交给**左邻**（也就是打开前的最后一个标签页），于是「返回上一页」实际只是「关掉说明页」。现在后台在开页时记下「新标签页 id → 来源标签页 id」（`storage.session` 的 `sfReturnTabs`，最多 20 条、点一次消费一条），点返回时由后台**先激活来源标签页、再关掉说明页**，焦点就落回触发拦截的那个页面（跨窗口时连来源窗口一起提到前台）；给新标签页补的 `openerTabId` 让手动 Ctrl+W 关闭时也优先回到来源页。来源页已被关掉、或本页是手动粘贴地址打开时，自动退回旧的本地关闭路径，不会出现「点了没反应」的死按钮。来源 tabId 由 `sender.tab.id` 取得，**没有为这件事新增任何权限**。回归用例见 `tools/test-return-tab.js`。
- **自动检查更新 / 自动更新（2026-11-28 起；v2.17.12 起只剩 AMO 一路）**：关于页「版本」「云端名单更新」两处各有开关，改动即时写进 `storage.sync`，不用点「保存设置」。**更新检查那枚（`autoCheckFirefox`）默认开**：后台用 `alarms` 每 **6 小时**向 AMO 查一次（关掉即停止）；查到新版本在工具栏图标标一个「新」并把结果记进 `storage.local.sfAutoUpdate`（关于页据此提示）。**手动与自动共用 `sfAnnounceNewVersion()`**：查到新版本就弹同一个「发现新版本」窗，窗里给出最新版本号、当前版本号与两个按钮——「立即更新」不打开新标签页，而是在本页切到「关于」并把「扩展商店」行滚进视野、高亮两次；「稍后」只关窗，且**只在本次页面加载内记住**（内存变量，不写盘）——同一页内的子页切换不会重复弹，但刷新 / 关掉重开 / 再开一个设置页标签会再提醒一次，直到你真的装上新版；手动点按钮则任何时候都会弹（那是用户主动要的）；若弹窗该出现时用户正在输入框里打字，会挂起到失焦后再弹（最多等 6 秒，那一档不抢焦点）；浏览器启动时若距上次成功检查已超过周期的 90%，会先补跑一次（失败不记时间戳，下个周期继续补），与首声闹钟靠「上次成功时间 + 单轮锁」去重，不会连发两轮。**云端名单那枚（`autoCloudUpdate`，默认开）不变**：每 **24 小时**从云端接口同步一次黑白名单 / 官网映射 / 云端例外，走的是与手动同步**同一套清洗规则**（后台直接复用 `rules/analyzer.js` 与 `rules/iocs.js`，不再另洗一遍），两份名单同时成功才写盘，失败整轮跳过。关掉开关即不再发起对应请求（不新增权限，仍为 7 项 API + `<all_urls>`）。回归用例见 `tools/test-auto-update.js` 与 `tools/test-update-channels.js`。
- **检查到更新时发送系统通知（2026-11-29 起；v2.17.12 起只剩 AMO 一路）**：关于页 AMO 那一行右侧有一枚独立开关（`storage.sync.notifyFirefox`，**默认关**）。它不是「查不查」的问题，而是「查到之后要不要叫你」：打开后，无论后台闹钟还是手动点按钮，只要查到比当前更新的版本，就用 `chrome.notifications` 在系统右下角弹一条通知（标题写最新版本号、正文写当前版本号）。**Firefox 的通知不支持按钮**，所以本线没有「查看更新」按钮，点通知本体只打开本机「关于」页并把「扩展商店」行滚进视野、闪两下。**同一版本只提醒一次**（`storage.local.sfNotifiedVersion`），6 小时一轮的检查不会反复打扰；装上该版本后这条记录自然失效。关掉开关一条都不弹，也不写这个键。工具栏「新」字红点只有一个出口 `sfUpdateBadgeApply()`，另加一个**不联网**的 `sfUpdateBadgeRestore()`（只读 `sfAutoUpdate` 缓存、按当前真实版本重算），worker 每次唤醒 / 闹钟被闸门跳过 / 设置页问一句时都会调一次。回归用例见 `tools/test-update-badge.js`。

---

## 🛡️ 工作原理

1. **采集**：页面域名、HTML、下载链接、代码特征。
2. **名单短路**：六类名单本地查表，命中黑名单直接判危、命中白名单跳过评分；例外（云端 / 内置 / 自定义）按优先级推翻对应层级的黑名单；未命中才进入评分。
3. **评分**：加权评分引擎得出 0–200+ 风险分，并行查询 RDAP / ICP 作为加分项，命中组合信号直接升级为危险。
4. **预警**：跨过阈值触发 `warn`（顶部提示）或 `danger`（拦截浮层 + 禁用下载入口）。
5. **兜底**：后台 `chrome.downloads` 监听，覆盖内容脚本判定前的自动下载。
6. **可选增强**：威胁情报 API 与社区黑名单命中后追加情报横幅；云端名单快照由你手动同步，或由默认开启的每日同步（「自动更新」开关）拉取。

---

## 🩹 如何添加例外（放行被误拦的站点）

**先分清「白名单」和「例外」**：白名单只是让一个站点**免于评分**，一旦这个域名出现在任何黑名单里，白名单照样不生效；例外才是**能推翻黑名单**的放行层。所以要救一个「被名单拉黑」的站点（尤其是被自己填错的黑名单误伤），要写**例外**，写白名单没用。

### 三条例外，各管一层

| 途径 | 在哪里写 | 能推翻什么 | 适合什么场景 |
|---|---|---|---|
| **自定义例外**（你自己就能改） | 设置 →「规则与名单」→「自定义恶意域名黑名单」下方的**「自定义黑名单例外」**文本框，一行一个域名 | 只推翻**自定义黑名单** | 手滑把官网填进了自己的黑名单 |
| **扩展内置例外**（随扩展发版） | `rules/iocs.js` 里的 `EXCEPTION_DOMAINS` 数组 | 推翻**扩展内置黑名单** | 内置名单与真实官网冲突，随版本修正 |
| **云端例外**（作者下发，只推翻云端黑名单） | 云端 `whitelist.json` 的 `exceptions` 数组，随云端名单同步到本地 | 只推翻**云端黑名单**（2027-01-01 起不能放行内置黑名单 / 自定义黑名单） | 云端通配误伤一堆官网，需要热修、不必等发版 |

判定顺序是固定的一条链，命中即停：

```
云端例外 → 云端黑名单 → 扩展内置例外 → 扩展内置黑名单
        → 自定义例外 → 自定义黑名单 → 云端白名单 → 内置白名单 → 自定义白名单
```

刻意**不让**自定义例外推翻云端 / 内置黑名单：否则钓鱼站只要骗你点一次「信任」，就能绕过整条防线。

云端数据的能力边界（2027-01-01 起）：**云端例外只推翻云端黑名单**，不能放行内置黑名单（随包发布、经人工审核的确定性恶意域名）或你自定义的黑名单（你的明确意志）——云端数据只能收紧、不能放宽，即使云端误发或签名私钥泄露也解不开这两层。另外云端更新载荷现在必须带作者 ECDSA P-256 签名（Worker 与加密镜像同规则），缺签名 / 内容被改 / 公钥不符一律拒绝写入。

**云端例外的粒度（2026-12-14）**：`exceptions` 里**显式写了 `www.`** 的条目只放行那一台主机，不再等价于主域及其全部子域。于是「黑名单写 `*.example.com` 拦整族、例外里逐台放行 `www.example.com` / `pay.example.com`」可以同时成立；不带 `www.` 的写法（`pay.example.com`）仍是后缀语义，连它的子域一起放行。白名单与黑名单里的 `www.` 保持旧语义（剥掉 = 整站），以免一次语法改动悄悄缩小既有名单的覆盖面。

### 最常用的一条：加自定义例外

1. 打开设置页：点工具栏图标 → 齿轮（或在 `chrome://extensions` 里点本扩展的「扩展程序选项」）。
2. 切到「规则与名单」，找到「自定义恶意域名黑名单」卡片下方的**「自定义黑名单例外」**。
3. 一行写一个域名。只放行某个子域就写 `bbs.example.com`；连同所有子域放行写 `*.example.com`（等价于 `example.com`）。
4. 点页面底部的**「保存设置」**（这个页面不会自动保存），然后**刷新那个网站**——已经打开的页面不会自己改结论。
5. 回到该站，工具栏弹窗应显示「已跳过评分」，原因一栏写着「自定义例外：该域名在自定义例外名单中……」，说明例外生效了。

写法与白名单完全一致：精确主机名、子域后缀、`*` / `?` 同级通配（`*` 不跨 `.`），**不支持顶级域通配**（`*.com`、`foo.*` 会被丢弃），条数不限。导出的配置 JSON 里字段名是 `exceptionDomains`，导入别人的配置时会一并带进来。

### 例外不生效时按这个顺序排查

| 现象 | 原因 | 怎么办 |
|---|---|---|
| 写了自定义例外，站点还是被拦 | 它命中的是**云端或内置**黑名单，自定义例外压不住 | 用「反馈与建议」报误报；作者可下发云端例外热修，或改内置表随版本修正 |
| 站点不在任何黑名单里，却仍被判危 | 是**评分引擎**判的（仿冒域名、缺 ICP、话术特征、下载行为等），例外只管名单 | 改用「自定义信任域名白名单」；确信是误判请反馈 |
| 写了条目但看起来没收录 | 写法被护栏丢弃（TLD 通配、`*.*`、`foo.*` 这类） | 在「关于 → 未生效条目」看原因码，改成具体域名 |
| 云端名单更新后例外没反应 | 云端名单**可能还没同步到最新**（默认每 24 小时自动同步一次，刚发布的新条目要等下一轮） | 到「关于 → 从云端更新名单」点一次手动同步，成功后再刷新页面；或确认「自动更新」开关是开着的 |

### 维护者：云端例外与内置例外怎么写

云端 `whitelist.json` 在 `domains` / `correct_sites` 同级加 `exceptions`，纯字符串数组，写法与云端黑名单一致（精确 / 后缀 / 通配 / `主机名/路径` 都支持）：

```json
{
  "domains": [ "..." ],
  "correct_sites": [ "..." ],
  "exceptions": [ "example.com", "*.example.com", "pan.example.com/s/abc123" ]
}
```

路径条目只对该链接及其子路径生效（前缀须落在 `/` 边界），适合「只放行某个网盘分享页、同站其它页面照常检测」。改完用 `node tools/encrypt_cloud.js` 重新生成 `Cloud/*.json.enc`（建议加 `--verify` 复核），扩展侧点一次「从云端更新名单」即生效，**不需要发版**。

内置例外则直接改 `rules/iocs.js` 的 `EXCEPTION_DOMAINS`（当前是空数组，作为「内置黑名单与真实官网冲突」的兜底位保留），改完跑 `node tools/test-exception.js` 核对优先级矩阵与通配护栏。

---

## 📦 安装

**正式安装（推荐）**：Firefox Add-ons（AMO）商店页 <https://addons.mozilla.org/zh-CN/firefox/addon/silverfoxblocker/> → 「添加到 Firefox」。商店版由 Mozilla 签名并按审核结果自动推送更新，不需要开发者模式。

**临时载入（开发调试 / 未过审版本）**：
- 打开 `about:debugging#/runtime/this-firefox` → 「临时载入附加组件」→ 选择本目录的 `manifest.json`（不是压缩包）。
- 临时载入的扩展**在 Firefox 重启后消失**，每次调试都要重新载入；改完代码点「重新载入」，并**刷新已打开的页面**（内容脚本不会注入到重载前就已存在的标签页）。
- 首次使用若想启用云端名单：进入「关于」→ 点「从云端更新名单」；状态行会显示黑 / 白各多少条、云端例外多少条与上次同步时间。
- 被误拦了想放行：先看《🩹 如何添加例外》分清「白名单」与「例外」，再动手。

---

## 📁 目录结构

```
SilverFoxBlocker/
├── manifest.json              # MV3 清单：版本、权限、CSP、内容脚本注入
├── background.js              # 后台事件页（event page，非 Service Worker）：下载兜底、跳转链、情报源查询、
│                              #   社区名单下载/落盘/布隆过滤器、云端名单热重注入、
│                              #   急救工具直链探测、统计、定时任务
├── content/
│   ├── content.js             # 内容脚本：页面采集、评分调用、拦截浮层、情报横幅、云端名单注入
│   └── content.css            # 页面内注入样式（浮层、横幅、按钮）
├── rules/
│   ├── iocs.js                # 特征库：官方域名表、恶意域名、可疑 TLD、话术词表、分类器
│   ├── analyzer.js            # 评分引擎：41 个检测维度（含域名仿冒的双线判定）+ 名单清洗/通配/路径匹配 + 结论护栏
│   └── resource-resolver.js   # 下载发现层：BFS 解析脚本/文本/跳转/iframe 中的直链
├── ui/
│   ├── popup.html/.js/.css    # 工具栏弹窗：当前站点评分、近期拦截、一键上报入口
│   ├── options.html/.js/.css  # 设置页：检测维度、拦截行为、规则与名单（含名单上报）、
│   │                          #   工具中心/急救、统计、关于（云端名单、蓝奏云更新、反馈）
│   ├── theme-mode.js          # 明暗模式控制器：黑暗 / 明亮 / 跟随系统 / 反转系统（只切 theme-light 类）
│   └── feedback-config.js     # 反馈 Worker 端点 + HMAC 共享密钥（均为字符码存储）
├── crypto-helper.js           # VT / GSB / FoxAPI API Key 的 AES-GCM 加密 / 解密
├── worker/index.js            # Cloudflare Worker：GET /list 转发云端名单（GitHub → Gitee 双源）+ POST 反馈/名单上报
│                              #   另有 GET /health（存活巡检，cron 每日一次；HTTP 探测为主，
│                              #   DNS / 注册局只做佐证；会真实访问被拉黑站点，结果邮件经
│                              #   Brevo → 域名邮箱 → Email Routing 转发给作者）
├── wrangler.toml              # Worker 部署配置（KV 绑定、日志开关），不随扩展运行
├── tools/rescue-scripts/      # 急救工具直链的本地更新脚本（开发用，不参与打包运行）
├── tools/build_release.py     # 发布打包：强制 Firefox 形态（只留 background.scripts + gecko），产出单个 zip
├── tools/encrypt_cloud.js     # 把私有仓库的明文名单打包成公开仓库用的加密快照（方案 C，需 Node）
├── tools/test-correct-site.js # 官网映射表自测（品牌词命中、多站点、链接级去重）
├── tools/test-brand-variant.js # 域名仿冒双线自测（basic 不变 / 重排·插字·分片拼接 / 数字形近 / 英文词 0 误报 / 缓存）
├── tools/test-grayware.js     # 灰产维度权重与门控自测（含 CATEGORIES 数量与阈值标定）
├── tools/test-icp-query.js    # ICP 权威核验自测（404 无记录 / 两种「查询失败」形状 / 对冲不惊动第二源 / 慢 404 / 缓存）
├── tools/check-site-merge.js  # 两表同步体检：WHITELIST_CATALOG 与 CORRECT_SITE_CATALOG 走散时报出来
├── tools/test-wildcard.js     # 六份名单的通配策略自测（含「放开前后行为不变」核对）
├── tools/test-exception.js    # 三层「例外」优先级矩阵自测（云端 > 云端黑 > 内置例外 > 内置黑 > 用户例外 > 用户黑）
├── tools/test-return-tab.js # 说明页「返回上一页」焦点的回归测试（记录/消费、先激活后关的调用顺序、异常兜底）
├── tools/test-auto-update.js # 关于页两枚自动开关的自测（版本比较 / 云端结构识别 / 默认值与后台接线）
├── tools/test-update-modal.js # 版本更新弹窗自测（手动/自动共用出口、稍后去重、「立即更新」只切页不新开标签）
├── tools/test-update-badge.js # 工具栏「新」徽标 + 系统通知自测（缓存还原、默认关、同版本只提醒一次、点通知落点）
├── tools/test-firefox-boot.js # Firefox 后台启动自检（无 importScripts 冷启动、manifest 双后台、gecko 字段、data_collection_permissions）
├── tools/test-perm-gate.js   # host 权限引导自测（提示条默认隐藏、request 只在点击里、缓存戳）
├── tools/test-health.js       # Worker 存活巡检的离线测试（fetch / RDAP / DoH 全部打桩）
├── tools/test-mail-failure.js # 邮件反馈失败诊断自测（网络层 / HTTP 层分流、错误码文案、可达性探测、扩展 ID）
├── tools/test-version-sync.js # 版本号一致性自测：以 manifest.json 为准，核对 README / PRIVACY 的版本声明与 zip 名
├── tools/pack-snapshot.html   # 同上，但零安装：双击用浏览器打包（加密逻辑内联，不依赖外部 js）
├── Cloud/*.json.enc           # 云端名单的加密快照（备用通道取它；内容不可直接阅读）
├── icons/                     # 扩展图标 16 / 48 / 128
├── fonts/                     # 界面字体（SmileySans，笑脸模式）+ OFL.txt（SIL OFL 1.1 全文，随包分发必需）
├── _locales/zh_CN/            # 扩展名称与描述
└── sponsors.json              # 赞助者名单
```

> `worker/` 与 `wrangler.toml` 用于部署作者侧的 Cloudflare Worker，`tools/` 只在维护直链时使用；扩展运行时都不会加载它们。云端名单的**内容**存放在独立的私有仓库中，不在本目录内。

---

## 🔑 权限说明

`manifest.json` 只申请 **9 项 API 权限 + 1 项主机权限**，每一条都对应一个你能直接看到的动作，没有「先申请着、以后可能用」的权限。

| 权限 | 具体用在哪 | 申请理由 | 不授予的后果 | 外发数据 |
|---|---|---|---|---|
| `storage` | `storage.sync` 存设置 / 权重 / 自定义名单 / 三个 API Key（VirusTotal / GSB / FoxAPI，AES-GCM 密文）；`storage.local` 存统计、云端名单快照、社区名单、下载黑名单；`storage.session` 存本会话的危险标签页 | MV3 的 Service Worker 空闲 30 秒即被回收，设置与状态只能放 storage；不存就无法「记住你调过的每一个开关」 | 每次重启恢复默认，名单与统计全丢 | 否（除非你开了浏览器账号同步，那是浏览器厂商的行为） |
| `unlimitedStorage` | 云端名单镜像、社区名单（PhishDestroy 域名表、HaGeZi 布隆位图、uBlock / Dandelion 的小位图）、自定义背景 | 这些体积超过扩展默认配额；超限时 `storage.local.set` 会**静默失败**，表现成「提示同步成功、名单却没变」 | 开启社区名单后可能写盘失败 | 否 |
| `downloads` | ① 命中黑名单 / 载荷特征时 `chrome.downloads.cancel` 真正阻断下载；② 命中分析闸门或「每站首次确认」时用 `pause` / `resume` **暂停并续传同一条**下载（v1.13.8 起不再取消后重下）；③ 「银狐急救」里你点工具时发起下载并指定文件名 | 只靠页面提示拦不住已经开始的下载；急救工具也需要一个可信的下载入口 | 只能弹提示，高危文件照样落地 | 否（只从官方域名下载，且必须你点击） |
| `webNavigation` | 顶层框架 `onCommitted`：页面开始加载即进入「检测中」，并把「危险页 → 新域名」串成跳转链 | 银狐常见「落地页再跳一次才下载」，只有导航时序能追上；DOM 就绪后才判会漏掉瞬间自动下载 | 快速自动下载漏拦、跳转链断裂 | 否（只读导航事件时序） |
| `notifications` | 高风险站点 / 下载被拦时发系统原生通知 | 页面被立刻关掉、或命中发生在后台标签页时，页面内横幅你看不到 | 只在页面里提示 | 否（内容本机生成） |
| `alarms` | ① 四组每日更新任务（OpenPhish / PhishDestroy / HaGeZi / 两份 AdBlock 格式名单共用一组），覆盖 **5 份**社区名单；② 「自动更新」云端名单的 24 小时同步；③ 「立即更新」一次性任务。**版本号查询的 6 小时闹钟随「自动检查更新」注册（默认开，关掉即不再排任务）** | MV3 不允许常驻定时器，`setInterval` 在 SW 回收后失效 | 社区名单与云端名单都只能手动刷新 | 否 |
| `webRequest` | **只读、非阻塞**监听真实导航的 302 跳转（`onBeforeRedirect`）做被动提前学习；**不阻断、不改写、不注入请求头**，因此不需要 `webRequestBlocking`；不再打开探测标签页 | `webNavigation` 只给顶层导航，看不到解析器跳转后的真实目标；同源端点后面的载荷域只能靠请求本身看见 | 「运行时取链」维度失效 | 否（不发往任何第三方） |
| `declarativeNetRequest` | 默认关闭的「危险页网络级硬拦截」（开关在「检测拦截」页底部）：开启后仅对已判危（danger）主机按 `initiatorDomains` 对该页发起的框架 / XHR / fetch / other 等子资源下载型请求下发本地 block 规则（顶层 `main_frame` 导航一律放行，避免把 AdGuard / uBlock 等拦截扩展的「继续访问」顶成错误页；带 `regexFilter` 的 main_frame 规则已注释预留，先观察放行效果）；不读取请求或响应内容、不改写 URL 或请求头；主机表 `sfNetBlockHosts` 存 `storage.session`（关浏览器即清、单条 24h 过期），关闭开关或「完全放行」后立即清空规则 | 外部下载器（IDM 等）能绕过浏览器下载栈；只有网络层能在请求发出前阻断 | 关闭时维持原有页面层 / 下载栈拦截；开启后危险页的下载请求发不出去 | 否（规则仅在本机） |
| `contextMenus` | 只增加一个图片右键菜单项「扫描二维码（本地解码）」：用户点击后由后台取该图片字节（`credentials: 'omit'`）或回退到当前标签页截图，本地解码（随包内置 jsQR，Apache-2.0）；解出的网盘 / 可执行文件 / 压缩包链接并入当前页面检测，其余内容只提示、不参与判定。图片与解码结果不出本机 | 浏览器只向申请该权限的扩展暴露图片右键菜单；它是用户主动触发二维码扫描的入口 | 右键菜单不出现，无法手动扫描页面里的网盘二维码（其余检测不受影响） | 否（全程本机） |
| `host_permissions: <all_urls>` | ① 内容脚本在 `document_start` 注入所有 http(s) 页面做实时检测与下载拦截；② 后台请求 RDAP / ICP / 情报源 / 名单 CDN / 工具官网；③ 扩展页面直接读名单镜像（Gitee raw 不带 CORS 头也能读） | 投放站每天换域名，无法预先枚举主机；要把「任意站点」都纳入检测，只能申请全站主机权限 | 只能对固定站点生效，等于没有防护 | 请求目标由代码里的固定清单决定（见下一节），该权限本身不产生任何请求 |
| `web_accessible_resources` | 页面内浮层加载打包字体 `fonts/SmileySans-Oblique.woff2`、搜索结果页折叠条加载打包图标 `icons/icon48.png`；「关于」页读 `sponsors.json` | 浮层渲染在第三方页面里，字体文件必须允许该页面请求 | 浮层回退系统字体，功能不受影响 | 否（只是把打包内静态文件暴露给页面，不含用户数据） |
| `content_security_policy` | `script-src 'self'`、`object-src 'self'`；`connect-src 'self' https:` | 前者保证「不执行远程代码」由浏览器强制；后者是连接 HTTPS 接口所必需，**没有做域名白名单**，实际目标仍由代码固定清单决定 | —— | 否 |

**未申请的敏感权限**：`tabs`（`tabs.create` / `tabs.sendMessage` 不需要它，读标签 URL 由主机权限覆盖）、`cookies`、`history`、`bookmarks`、`webRequestBlocking`（不做全量网络拦截、不阻断也不改写请求；`webRequest` 只作非阻塞观察；`declarativeNetRequest` 已申请，但仅在默认关闭的开关开启后对已判危主机下发本地 block 规则）、`scripting`（内容脚本走 manifest 静态声明）、`nativeMessaging`、`identity`、`management`、`clipboardRead` / `clipboardWrite`（复制提取码用 `navigator.clipboard.writeText`，扩展页面本身就有该能力）、`geolocation`。

> 审核备注：全部权限均可用「关于」页与工具栏弹窗里的功能逐条复现；把任一权限移除，上表「不授予的后果」一栏描述的功能就会消失。完整的逐项理由（含可直接粘贴到商店表单的版本）见 [PRIVACY.md § 八](./PRIVACY.md)。

---

## 📦 打包（Firefox 单包）

1. **打包**：只出 Firefox 包，一条命令。
   ```bash
   python tools/build_release.py
   ```
   产出 `Release/SilverFoxBlocker_for_FireFox/SilverFoxBlocker_v4.31.16.zip`：`background` 只有 `scripts`、保留 `browser_specific_settings.gecko`（固定 ID / 140.0 / 数据声明）与 `gecko_android.strict_min_version 142.0`。脚本会自检这几项，不合格直接报错、不产出「看起来成功」的包。

   只压**运行时**文件（`manifest.json` 必须在压缩包根目录，不能再套一层文件夹）。下列目录是开发/后端产物，**不要**打进包：`tools/`（打包脚本、网页加密工具）、`Cloud/`（密文快照）、`worker/` + `wrangler.toml`（Cloudflare Worker 后端）、`.bak_*` 与 `.bak/`、`.bg_*.js`、`.workbuddy/`。
   打包后核对：根目录第一层应只有 `manifest.json`、`background.js`、`crypto-helper.js`、`sponsors.json`、`content/`、`rules/`、`ui/`、`icons/`、`fonts/`、`_locales/`、`LICENSE`、`README.md`、`PRIVACY.md`。
2. **AMO 表单**：
   - 隐私政策 URL：`https://github.com/bbjj12345/SilverFoxBlockerforFireFox/blob/main/PRIVACY.md`（Gitee 镜像：`https://gitee.com/bbjj12345/SilverFoxBlockerforFireFox/blob/main/PRIVACY.md`）。
   - 「权限理由」逐项粘贴 [PRIVACY.md § 8.5](./PRIVACY.md) 的表格内容。
   - 「是否收集用户数据」：勾选 **Web 历史记录** 与 **网站内容**（内容脚本确实会读当前页的 URL 与 DOM，如实声明访问范围；隐私政策 §8.4 已按此口径写明「仅本机处理、不上传、不落盘」），其余全部不勾。**不要**因为「反正是本地处理」就全选「否」——审核看到 `<all_urls>` + 全站内容脚本却声明「不访问任何数据」，反而容易被判隐私声明不准确。
   - 「你正在使用远程代码吗」仍选 **否**，但**理由要写全**（v1.14.9 起多了人机验证，别让审核自己发现）：扩展页面不加载、不执行任何远程脚本（CSP 仍强制 `script-src self`）；云端 / 社区名单只是域名字符串数据，取回后经清洗才参与本地查表，不 `eval`、不 `new Function`。反馈与名单上报若在服务端开启了人机验证，扩展会在用户点击发送后**嵌一张由服务端提供的普通网页**（同域 `GET /challenge`）来完成验证——那是一个网页，不是扩展执行的代码：它的脚本跑在自己的源里，扩展只通过 `postMessage` 接收一个 token 字符串，再把 token 放进请求体发出去。不开人机验证时这一步完全不存在。
3. **版本号**：AMO 要求每次上传的 `version` 严格递增，下次改动记得同步 `README.md` 顶部与「关于」页显示（版本号由 `manifest.json` 读取，无需改代码）。
4. **审核可能追问的四点**（答案都已写在 `PRIVACY.md` 与本文件中）：
   - 为什么需要 `<all_urls>` —— 任意站点实时检测，见上表；
   - `connect-src https:` 为何不写死域名 —— 情报源/镜像可切换，实际目标由代码固定清单决定；
   - 为什么带 `web_accessible_resources` —— 页面内浮层字体、搜索结果页折叠条图标与「关于」页鸣谢名单；
   - 为什么新增 `webRequest` —— 只在已判危页面上以**非阻塞**方式观察扩展自己开的取链探测标签页，**没有** `webRequestBlocking`，不阻断、不改写、不新增第三方请求（表单「权限理由」里的 `webRequest` 一栏直接粘贴 [PRIVACY.md § 8.5](./PRIVACY.md) 对应行）。
   - **本次（v1.14.9）的失败提示与白名单改动只在文案与 CORS 判定**，**不新增权限、不新增第三方、不新增任何存储项**：① 扩展侧只改 `ui/options.js` 里提示文案的拼接方式，判定结果与是否发送完全不变；② 失败时新增一次「可达性探测」（`no-cors` + `HEAD`，同接口、无响应体）与**最多一次**公共 DoH 查询（`dns.alidns.com` → `cloudflare-dns.com`，仅当探测不通时才发），**查询对象只有反馈接口自己的域名**，不含用户访问的任何站点，也不带任何标识——这是本版唯一的「新请求」，且只在失败路径上；③ 服务端 `worker/index.js` 的 CORS 判定改为「精确 + `*` 通配」，默认放行 `chrome-extension://*`，被拒的 403 也回显 `Access-Control-Allow-Origin`（只回显 Origin 与 `Vary`，不返回任何名单数据）。均不涉及新权限、不改商店表单勾选。
   - **v1.13.9 的变化集中在「下载闸门判定」**，**不新增权限、不新增第三方、不新增任何网络请求**：① 放行名单从「完整 URL、整会话、全局」改为「`host + path`、10 分钟、绑定标签页」（键值只在本会话内存里，不落盘）；② `blob:` / `data:` 下载补上 MIME 与文件名兜底，用于识别 `fetch → blob → a.click()` 这条路；③ 拦截结果复查 `cancel` 后的条目状态，被下载器接走时不再谎报「已拦截」。**新增一个本地存储项**：`sfDlUnattributed`（走完全部判定却未被任何规则接住的高危下载，记 URL / 载荷主机 / 来源 / 判定等级 / 发起者扩展 id，**最多 20 条、仅本机、不上传、不参与任何判定**，用于事后定位「为什么没拦住」；可在设置页清空或跟随「清空统计」一并清除），商店表单的「网页浏览历史」勾选仍是「是（仅本机处理，不上传）」，无需改动。
   - **v1.13.8 的变化只在「本地下载状态操作」**，**不新增权限、不新增第三方、不新增任何网络请求、不新增任何存储项**：下载闸门从「`cancel` + `erase` 后用 URL 重新发起」改为「`chrome.downloads.pause()` / `resume()` 续传同一条下载」。这是对浏览器已有下载条目的状态操作（`downloads` 权限本来就已申请，理由不变），不读取文件内容、不写入磁盘新位置、不改变任何网络请求；待确认队列里多存一个**本条下载的数字 id**（会话存储，关浏览器即清，本就在 `sfAuthPending` 里，不新增键）；新增的两条页面提示（「已被下载器接管」「安全检查通过，已继续」）与系统通知上的两个按钮都是本机生成、不外发。商店表单的权限理由与「是否收集用户数据」勾选**均无需改动**。
   - **v1.13.7 的变化只有一处本地交互与写入时机**，**不新增权限、不新增第三方、不新增任何网络请求、不新增任何存储项**：设置页「社区维护的本地黑名单」里的五个「立即更新」按钮，现在会先把该区块的开关状态（总开关 + 五份名单子开关 + HaGeZi 名单版本，共 6 个键，均为此前已有的设置键）写入 `chrome.storage.sync`，再发起抓取，等价于点一次「保存设置」但只写这 6 个键。目的不是新增数据，而是修掉「只开开关、不点保存就点更新」时「名单下载成功却不参与拦截」的不一致；不点这些按钮就不会有任何写入。商店表单的权限理由与「是否收集用户数据」勾选**均无需改动**。
   - **v1.13.6 的变化仍只在「检测评分」**，**不新增权限、不新增第三方、不新增任何网络请求**：域名仿冒拆成两条独立判定线（basic 与「重排 / 插字 / 分片拼接」变体分支，取最高分并短路），新增「数字形近」判定（把数字当作 `1→i/l`、`5→s` 等多义读法，只有「与品牌词等长 + 非数字位逐字相同」才命中），并修掉四个既有缺陷（形近折叠吃掉数字、剥词缀的严格比较、typo 结构护栏造成的 23% 漏检、窗口拼接对「品牌词 + 站点性质词」的误伤）。变体分支**没有独立开关**，随「域名仿冒」维度一起开关；缓存淘汰由「整表清空」改为 LRU 单条淘汰。全部计算仍在本机完成、只读内容脚本已采集的数据，商店表单的权限理由与「是否收集用户数据」勾选**均无需改动**。
   - **v1.12.6 的变化集中在「检测评分」**，**不新增权限、不新增第三方、不新增任何网络请求**：新增 8 个诱导下载 / 灰产推广维度（占位下载按钮、脚本集中下载地址、多平台共用同一安装包、下载链接运行时改写、品牌冒充并声明官方身份、备案号格式可疑、黑产基础设施指纹、反开发者/反审查），并对其中 4 项做了权重与门控标定（40→34、16→12、35→45、18→20，noah 规则改为取主机名判定，反开发者门控补认脚本集中地址与运行时改写）。全部计算都在本机完成，用到的新数据全部来自已注入的内容脚本（DOM、`<a>` 的 href 与文案、内联脚本文本、页面展示的备案号字符串），不引入任何新的外部请求，也不落盘到 `storage` 之外的任何位置。商店表单的权限理由与「是否收集用户数据」勾选**均无需改动**。
   - v1.11.6 的变化集中在**名单判定**，**不新增权限、不新增第三方、不新增任何网络请求**：新增三层「例外」（云端 / 扩展内置 / 自定义），用于把被名单误伤的站点放回来，优先级为 云端例外 > 云端黑名单 > 内置例外 > 内置黑名单 > 自定义例外 > 自定义黑名单 > 三档白名单。数据全部走既有通道——云端例外是 `whitelist.json` 里新增的 `exceptions` 字段（纯域名，与名单同一次手动同步、同一套清洗），自定义例外存在本机 `storage.local` 的 `exceptionDomains`（与自定义黑白名单同处，不上传），内置例外随扩展打包。商店表单的权限理由与「是否收集用户数据」勾选**均无需改动**。
   - v1.10.x 当时需留意的两项（仍在生效）：① **「每站首次确认」名单**只存注册域名与时间戳（`storage.local`，180 天过期，不上传），用于决定「该站这次下载是否要先问一次」，不涉及任何浏览记录；② 此前**无开关**的「运行时取链探测」已补上显式开关（设置 → 拦截行为，默认开），与隐私政策 3.1④ 的表述一致。

---

## 🌐 网络请求清单

除下列请求外，扩展不会发起任何外部连接。**默认关闭的项在未开启前一次都不会请求；标注「需点击」的项只在用户操作时发生一次。**

### 自动发出（默认开启，可关闭）

| # | 目标 | 触发条件 | 发送内容 |
|---|---|---|---|
| 1 | `rdap.org` 及各注册局 RDAP | 页面未命中名单、进入评分流程时（用于域名年龄加分）；或用户在搜索结果徽章点「上报此站点」展开面板时，对**该条结果的主机**查一次（仅此一次，不打开结果页） | 注册域名（如 `example.com`，不含路径/参数） |
| 2 | `uapis.cn`（ICP 备案查询；`cn.apihz.cn` 自 2026-11-29 起停用） | 未命中名单，且：页面出现备案号需验真伪 / `.cn` 域名未找到备案号 / 已检出域名仿冒；或搜索结果徽章面板点「上报此站点」时对结果主机查一次（同受此开关控制） | 域名；两线默认开（v3.24.16 起 Firefox 与 Chromium 一致），可在设置 → 检测维度关闭 |
| 3 | 当前页面已引用的资源 | 下载发现层解析脚本跳转、`.txt` 藏链、meta refresh、iframe 时 | 无（只在页面上下文内按需读取，不发往作者服务器、不带跨域凭据） |
| 3b | 该**已判危**页面自己的同源跳转端点（以及它 302 到的新域名） | 页面判危、下载入口被禁用后自动触发（后台只读 fetch 跟随，**不打开标签页、不导航、不触发下载**）；每页 ≤2 个、6 秒超时、1 分钟去重 | 无新增第三方：请求发往该页自己的地址，不带 Cookie / 登录凭据；不附带参数、标识或本地数据，只读取最终落点；可在「拦截行为 → 运行时取链探测」关闭 |
| 3d | 「其他急救工具」12 件的官方域名：`rescuedisk.s.kaspersky-labs.com` / `cdn-download.drweb.com` / `dl.qianxin.com` / `download.eset.com` / `download.sp.f-secure.com` / `download.sophos.com` / `dl.emsisoft.com`（7 件固定直链，直接下载）；Microsoft Safety Scanner 点击时先读 `learn.microsoft.com` 的下载说明页、跟一次 `go.microsoft.com` 的 LinkId 跳转，再从 `definitionupdates.microsoft.com` 下载；Trellix Stinger 直接下载 `downloadcenter.trellix.com`（64 / 32 位均为明文直链）；`www.ventoy.net` / `firpe.cn` / `free.drweb.cn`（3 件只有下载页，只打开官网） | 你点对应卡片的按钮时 | 无（GET 官方文件或打开官网，不带参数、标识或本地数据；扩展不执行、不读取下载到的文件） |
| 3c | `addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/`（AMO 公开 API） | 「自动检查更新」**默认开启**：每 6 小时一次；或你点「从 Firefox Add-ons 检查更新」 | 无。GET 公开 JSON 里的 `current_version.version`，10s 超时、无鉴权、无 Cookie、无请求体；不下载安装包、不上传任何本地数据。Mozilla 侧能看到请求 IP 与时间 |
| 3d | `site-directory-cache.pages.dev`（`/official-domains.json`） | 合作者官网名单（本地官网快照）自动更新（默认开启；后台每日检查，距上次成功满 15 天才真正抓取一次），或设置页点「立即更新」强制一次 | 普通 GET 公开 JSON 名单（约 3.9 MB）；**不带 Cookie / 登录凭据 / 任何本地数据或标识符**（服务端可见 IP 与常规请求头）；可在设置 → 规则与名单关闭「本地官网快照」开关 |
| 3e | 当前页面自身**直链**指向的压缩包（跳过网盘与内网地址） | 下载入口审计发现直链压缩包时（每页最多 3 个） | 无（后台发一次带 `Range: bytes=0-511` 的只读 GET：不带 Cookie / 登录凭据、不带 Referer、1.2 秒超时，读到前 512 字节即取消剩余响应体；不整包下载、不落盘、不上传，只在本机读取压缩格式与加密标志） |

### 可选增强（默认关闭）

| # | 目标 | 触发条件 | 发送内容 |
|---|---|---|---|
| 4 | `www.virustotal.com` | 开启 VT 情报源 | 域名 / URL 的 base64url 查询 ID |
| 5 | `urlhaus-api.abuse.ch` | 开启 URLhaus | 域名、当前页面 URL |
| 6 | `netapi.com` | 开启 NetAPI | 域名 |
| 7 | `safebrowsing.googleapis.com` | 开启 GSB | 完整页面 URL |
| 7b | `api.silverfoxguard.dpdns.org` | 开启 FoxAPI | 域名（`/v1/domain/lookup`）；`Authorization: Bearer <你的 Key>`；扩展侧每秒最多 1 次、单域名缓存 10 分钟；只取回 `official / matched / source`，不渲染横幅 |
| 8 | `cdn.jsdelivr.net` / `fastly` / `gcore` / `testingcf` / `raw.githubusercontent.com`（第三方反代 2026-11-29 起停用） | 开启社区名单并每日自动 / 手动更新时（多镜像回退）。五份名单依次为 OpenPhish、PhishDestroy、HaGeZi TIF、uBlock Badware risks（`uBlockOrigin/uAssets`）、Dandelion Sprout Anti-Malware（`DandelionSprout/adfilt`） | 无（GET 公开名单文件；后两份是 AdBlock 语法，扩展只解析 `\|\|域名^` 规则，不入库、不执行任何规则） |

### 用户主动触发

| # | 目标 | 触发条件 | 发送内容 |
|---|---|---|---|
| 9 | `api.silverfoxblocker.dpdns.org/list` | 点「从云端更新名单」，或「自动更新」开关每日自动同步一次（默认开启，可关） | GET，仅 `type=white\|black\|gray`、`nocache=1`、时间戳与只读 `X-API-Key`（灰名单超时回退公开加密镜像 `Cloud/graylist.json.enc`）；**不上传本地数据**（服务端对该接口有 5 分钟缓存，手动请求带 `nocache=1` 并要求最多旧 60 秒） |
| 9b | `raw.githubusercontent.com`（**唯一的备用通道**；公共反代 `gh-proxy.com` / `ghfast.top` / `ghproxy.net` / `ghproxy.cc` / `geekertao` 系已于 2026-11-29 全部停用） | **仅当第 9 项直连失败（超时 / DNS 不通）时**自动重试，成功一次即停 | 只 GET 公开仓库 `Cloud/whitelist.json.enc` / `blacklist.json.enc`（**密文**）；这些是第三方代理，因此**不带 `X-API-Key`、不带任何本地数据**。反代只能转发、无法解密 |
| 9c | `gitee.com`（`…/raw/main/Cloud/*.json.enc`） | **仅当第 9 项与第 9b 项全部失败时**的最后一次重试（GitHub 域名与 raw 直链都不通） | 只 GET Gitee 公开仓库里同一份**加密快照**（密文）；**不带 `X-API-Key`、不带任何本地数据**，也不解密服务端任何东西——解密只在本机完成。Gitee 侧可能记录请求 IP |
| 10 | `api.silverfoxblocker.dpdns.org` | 点「发送反馈到作者邮箱」「发送白/黑名单到作者邮箱」，或弹窗 / 搜索结果徽章「上报此站点」→ 预览 → 「确认上报」（徽章需在面板内二次点击；弹窗按页面判定显示「上报疑似误报 / 上报疑似漏报 / 上报此站点」） | POST：反馈正文（≤3000 字）+ 选填联系方式、仅域名清单，或站点上报——弹窗为分级站点上报（上报类型 + 主机 / 路径（不含查询串）/ 品牌与厂商标识 / 入口审计计数、下载入口目标主机名与证据码 / 文案类别计数 / 规则事实码 / JSON-LD 摘要 / 行为计数 / 结构指纹摘要 sf-fp-4；疑似漏报附弱信号码），徽章为站点上报（注册域 / 落地页路径（不含查询串）/ 信号类别 / 品牌标识 / 域名年龄与备案查询结果）；见 [PRIVACY.md](./PRIVACY.md) |
| 10b | `api.silverfoxblocker.dpdns.org/challenge`（**同域，不是新目标**） | 仅当第 10 项被服务端回 `403 TURNSTILE_REQUIRED`（即作者开了人机验证）时，才在反馈卡片里嵌这张验证页 | GET，无请求体、不带任何本地数据；页面只吐出「site key + 一段加载 Cloudflare 组件的 HTML」 |
| 10c | `challenges.cloudflare.com`（Turnstile） | 第 10b 项的验证页加载时，以及 Worker 侧调 `siteverify` 核对凭据时（**服务端发起，扩展不直连**） | 扩展侧只是让 iframe 加载其官方组件；Cloudflare 会看到你的 IP 与常规请求头，**看不到反馈正文**。凭据单次有效、5 分钟过期 |
| 11 | `weishi.360.cn` / `baoku.360.cn` / `dl.360safe.com` / `*.huorong.cn` | 点击下载 360 急救箱 / 火绒专杀（先探测版本再下载） | 无 |
| 12 | `devbuilds.s.kaspersky-labs.com` / `adwcleaner.malwarebytes.com` | 点击下载 KVRT / AdwCleaner | 无 |
| 13 | 外链跳转：`free.lanzoux.com`（SoftcnKiller）、123 云盘、光牙盘、GitHub / GitHub Issues、爱发电 | 用户点击链接，普通新标签页打开 | 扩展不注入参数、不读取页面内容；后续行为受目标站点自身政策约束。〔v2.17.12 起「前往 Gitee / 蓝奏云查看更新」两个入口随「本地版」下线，本行不再含版本更新镜像〕 |
| 13b | ~~GitHub 全站镜像 `kkgithub.com` / `bgithub.xyz`~~（**v2.17.12 起本线已下线**：它只服务「前往 GitHub 查看更新」，该按钮已移除） | —（不再发生） | 无 |
| 13c | ~~`gh-proxy.com`（公共反代 `api.github.com`）~~（**v2.17.12 起本线已下线**：GitHub 更新通道随「本地版」一起移除） | —（不再发生） | 无。社区名单与云端名单也从不经第三方反代 |
| 13d | ~~`github.com/…/releases/latest`~~（**v2.17.12 起本线已下线**：不再有 GitHub 版本查询） | —（不再发生） | 无 |
| 13e | ~~`gitee.com`（OpenAPI `/api/v5/repos/…/releases/latest`）~~（**v2.17.12 起本线已下线**；`gitee.com` 仍用于仓库 / 隐私政策镜像与云端名单兜底） | —（版本查询不再发生） | 无 |
| 13f | `addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/`（AMO 公开 API） | 你点「从 Firefox Add-ons 检查更新」；或该通道的「自动检查更新」开着（每 6 小时一次） | 无。GET 公开 JSON 里的 `current_version.version`，10s 超时、无鉴权、无 Cookie、无请求体；不下载安装包、不上传任何本地数据。Mozilla 侧能看到请求 IP 与时间 |
| 14 | `api.silverfoxblocker.dpdns.org/auto-report`（同域，不是新目标） | 在「检测拦截」页底部开启「自动上报可疑站点（域名与结构指纹）」后（**默认关闭**）：每天最多一次自动批次（24 小时 + 0~3 小时抖动；积压 ≥80 条且距上次 ≥1 小时可提前；失败退避 1h / 6h / 24h，最多 3 次），或在「规则与名单 → 自动上报（本地记录）」点「立即上报一次」 | POST `sf-auto-batch-1`（≤30 条 / ≤256 KB）：仅含三态策略 `sf-rp-1` 的 1/2 态字段（判定 / 分数 / 理由码、结构指纹哈希、模板与 CMS / 框架 / 品牌槽位布尔、token 集合、文件名模式、入口与行为计数；主机 / 路径列表改传逐项 64-bit 哈希，≤24 项 / 组）；条目另带明文注册域 `siteDomain`（eTLD+1；2026-12-31 起）与每批轮换盐的主机哈希 `siteHostHash`，并默认附带 `reviewUrl`（完整 URL 与查询串 ≤1024 字符）与 `siteHost`（完整主机名 ≤120 字符）（对应子开关 `autoReportFullUrl` / `autoReportHost` 默认开启，可在设置页单独关闭）；**`host` / `landing` / `brands` / `vendors` / `publishers` / `generator` 等 0 态字段永不离机**；`X-SF-Ts` + `X-SF-Sig` HMAC-SHA256 签名（复用 `SECRET_DATA`，签名含 `/auto-report`），无 `X-API-Key`；Worker 原样存 Cloudflare KV 90 天（`auto_batch_*`，IP 每日 ≤10 批 `auto_rate_*` 24h），不发邮件、不调用 Brevo；Cloudflare 日志记录来源 IP |

### 部署反馈 Worker（v1.14.9 起必须配 `SECRET_DATA`，并建议同时开 Turnstile）

反馈接口现在只认 HMAC 签名，**没配密钥时接口会以 503 关闭**（`FEEDBACK_DISABLED`），这不是 bug，是刻意的「失败即关闭」。
首次部署或换密钥时按下面四步走（顺序不能反，否则中间那段时间反馈发不出去）：

```bash
# 0) 进目录（worker/ 与 wrangler.toml 在仓库根）
cd SilverFoxBlocker

# 1) 生成一把新密钥（32 字节随机 → 64 位 hex；也可以直接用现成的那把）
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# 2) 以 Secret 形式写进 Worker（会提示粘贴，输入不回显；不会进仓库、不进 wrangler.toml）
npx wrangler secret put SECRET_DATA --name silverfoxblocker

# 3) 部署
npx wrangler deploy

# 4) 确认密钥已生效（应看到 SECRET_DATA 在列表里，值不显示）
npx wrangler secret list --name silverfoxblocker
```

**扩展端必须同步这把密钥**：把同一串贴进 `ui/feedback-config.js` 的 `secretCodes`（字符码数组，控制台可用 `SFB_makeCodes('那串密钥')` 生成），
否则每条反馈都会 `401 BAD_SIGNATURE`。两端任何一处改动都要同时发布，密钥里**不要有空格/换行**（粘贴时最容易带进来）。

验证（不装扩展也能跑，两条都应得到 401，说明验签生效）：

```bash
BASE=https://api.silverfoxblocker.dpdns.org

# ① 裸请求：无签名 → 401 SIGNATURE_REQUIRED
curl -s -X POST "$BASE" -H 'Content-Type: application/json' -d '{"message":"hi"}'

# ② 有签名但密钥错 → 401 BAD_SIGNATURE；把 SECRET 换成真密钥就是正向路径（应返回 200）
SECRET='错误密钥'
TS=$(node -e 'console.log(Date.now())')
BODY='{"message":"hi"}'
SIG=$(printf '/\n%s\n%s' "$TS" "$BODY" | openssl dgst -sha256 -hmac "$SECRET" -r | cut -d' ' -f1)
curl -s -X POST "$BASE" -H 'Content-Type: application/json' \
  -H "X-SF-Ts: $TS" -H "X-SF-Sig: $SIG" -d "$BODY"
```

> 注意路径必须参与签名：`BASE` 后面没有子路径，所以待签名串里的第一段是 `/`。若以后把端点改成 `/send`，
> 扩展与 Worker 会各自取自己的 `pathname`，**不需要改代码**，但手写 curl 时要把 `/` 换成 `/send`。
>
> 密钥泄露/被刷时的止血流程：`npx wrangler secret put SECRET_DATA` 换一把新密钥 → 部署 → 同步改 `feedback-config.js` → 发版。
> 换密钥期间旧版扩展的反馈会全部 401（提示「签名校验失败」），这是预期代价；如需平滑过渡，可让 Worker 同时接受新旧两把密钥（`SECRET_DATA` 与 `SECRET_DATA_OLD`，各验一次）。

### `/list` 的 5 分钟缓存（v1.14.9 起，无需配置）

缓存复用已绑定的 `HEALTH` KV，**不需要新建命名空间、不需要加环境变量**，`npx wrangler deploy` 后即生效。
想让缓存数据独立放一个命名空间（不跟巡检结果混在一起）时：

```bash
npx wrangler kv namespace create LIST_CACHE
# 把输出的 id 填进 wrangler.toml 的 [[kv_namespaces]]，binding 写 LIST_CACHE，再 deploy
```

上线后自查（`X-Cache` 头会直接告诉你有没有生效）：

```bash
B=https://api.silverfoxblocker.dpdns.org
curl -s -o /dev/null -D - -H "X-API-Key: $LIST_API_KEY" "$B/list" | grep -i x-cache   # MISS
curl -s -o /dev/null -D - -H "X-API-Key: $LIST_API_KEY" "$B/list" | grep -i x-cache   # HIT（5 分钟内）
```

若两次都是 `BYPASS`，说明这个 Worker 没绑 `HEALTH`（或 `LIST_CACHE`）KV —— 功能会自动降级成不缓存，不会报错。

### 开启人机验证（Turnstile，可选但推荐）

人机验证是**纯服务端开关**：密钥配齐即生效、删掉即退回「只验 HMAC 签名」，**扩展侧不需要任何配置、也不用发版**。
需要新建的东西只有两样：一个 Turnstile widget（拿一对 key），和一个 Cloudflare Secret。

**第 1 步：在 Cloudflare 面板建 widget**

1. 控制台 → 左侧 **Turnstile** → **Add widget**（中文面板叫「添加站点」）。
2. *Widget name*：随便写，例如 `SilverFoxBlocker 反馈`。
3. *Hostnames*：填 **`api.silverfoxblocker.dpdns.org`**。
   —— 这里填的是**挑战页所在的主机名**（挑战页由 Worker 提供），不是你扩展的 ID、也不是 GitHub Pages 的域名。
   想同时兼容 `xxx.workers.dev` 预览域名，就再加一条 `*.workers.dev`（或你实际的子域）。
   **填错的表现是 widget 显示 `invalid-hostname`**（挑战页里会把这个码通过 `error-callback` 回传给扩展）。
4. *Widget Mode*：选 **Managed**（推荐，绝大多数人无感通过，可疑流量才出交互；`Invisible` 在部分浏览器上会静默失败，非必需别选）。
5. 建好后记下两个值：**Site Key**（公开）与 **Secret Key**（保密）。

**第 2 步：写进 Worker**

```bash
# ① Secret Key → Cloudflare Secret（输入不回显，不会进仓库）
npx wrangler secret put TURNSTILE_SECRET_KEY --name silverfoxblocker

# ② Site Key → wrangler.toml 的 [vars]（它是公开值，会出现在挑战页 HTML 里）
#    把文件里这行的注释去掉并填上真值 —— 注意行首那个 # 必须删掉：
#    TURNSTILE_SITE_KEY = "0x4AAAAAAA..."

# ③ 部署
npx wrangler deploy
```

**策略选择：soft（默认）还是 strict**

`TURNSTILE_ENFORCE` 决定「验证没过」能不能发出去，改动只需在 `wrangler.toml` 的 `[vars]` 里加一行再部署，**扩展不用动**：

| 值 | 验证通过 | 验证没过（框出不来 / 过期 / 服务端故障） |
|---|---|---|
| `soft`（默认） | 60 次/天 | **仍然放行**，3 次/天，日志记 `降级放行` |
| `strict` | 60 次/天 | 直接拒绝（`TURNSTILE_REQUIRED` / 对应错误码） |

推荐保持 `soft`。理由很直白：**你自己的网络能打开 `challenges.cloudflare.com`，不代表用户都能。**
硬拦截下，那部分人不是「被误判为机器人」，而是「一个字都发不出来」—— 而他们往往正是最需要反馈的人
（比如遇到页面被拦、需要报误报）。soft 把「验证」从门票变成了配额通行证：真用户最多就是额度小一点。

```toml
[vars]
TURNSTILE_ENFORCE = "soft"     # 想回到硬拦截就写 strict
TURNSTILE_SOFT_QUOTA = "3"     # 降级通道每天几次，默认 3，上限 60
```

**代价也要说清**：soft 之后，拿到扩展包的人可以不完成验证、直接带 `turnstileFallback: true` 走降级通道，
每天 3 次/IP。这个额度是按「个人项目收到多少条反馈」定的 —— 3 条足够真人说明问题，对批量灌垃圾等于封顶。
真要更严就切 `strict`，或者在 Cloudflare 侧把 Worker 路由加一条 Rate limiting 规则（按 IP 独立于 KV 计数）。

**客户端等多久**：挑战页每轮给组件 **30 秒**（原来 12 秒 —— 国内直连 `challenges.cloudflare.com` 时，脚本下载 + 渲染经常就卡在 12~20 秒）。第一次超时**不降级**，只在原地显示「人机验证加载超时」和 **`点击重试`** 按钮，点一下重新拉一次组件再等 30 秒；**两次都超时**才回 `timeout`，扩展带 `turnstileFallback: true` 降级为 3 次/天。重试次数写死在挑战页里（最多 2 轮），不是无限重试。扩展侧整体等待 120 秒只是「iframe 都没加载出来」的兜底。这两个数字都在服务端，改完重新 `npx wrangler deploy` 即可，扩展不用动。

**最容易漏的一步**：`wrangler.toml` 里那行 `TURNSTILE_SITE_KEY` 默认是**注释状态**（行首有 `#`）。
只把 key 填进去、忘了去掉 `#`，TOML 解析时它就是一个注释，**等于一个字都没配**。
部署后的表现是：验证框永远弹不出来，扩展提示「服务端只配了 TURNSTILE_SECRET_KEY，没配 TURNSTILE_SITE_KEY」。

改完不用装扩展，用这一行自查：

```bash
curl -s https://api.silverfoxblocker.dpdns.org/challenge | grep -o 'mode:"[a-z]*"\|reason:"[^"]*"'
#   期望：mode:"on"
#   若出现 mode:"error" + reason:"no-sitekey" → 就是这行没生效（还在注释里，或没有重新 deploy）
```

**（可选）第 2.5 步：先用 Cloudflare 的测试密钥把链路跑通**

不想一上来就动真 key？Turnstile 提供永远通过 / 永远拦截的测试密钥，配上去就能验证「挑战页能不能弹、token 能不能回传、Worker 会不会拒绝」：

```bash
# 永远通过的 secret（对应的 site key 是 1x00000000000000000000AA）
npx wrangler secret put TURNSTILE_SECRET_KEY --name silverfoxblocker
#   → 粘贴：1x0000000000000000000000000000000AA
# 并在 wrangler.toml 里填 TURNSTILE_SITE_KEY = "1x00000000000000000000AA"
npx wrangler deploy
```

此时发反馈应当无感通过（widget 直接显示「成功」）。再换成「永远拦截」的一对
（site key `2x00000000000000000000AB` / secret `2x0000000000000000000000000000000AA`）重发，
应当收到「人机验证未通过」且**邮箱里没有这封邮件**——两条都符合，说明闸门是真的在拦，而不只是画了个框。
测完记得换回真 key 再部署一次。

**第 3 步：确认生效**

```bash
# /health 需要名单接口的 Key（就是扩展里那个 X-API-Key）
curl -s -H "X-API-Key: $LIST_API_KEY" https://api.silverfoxblocker.dpdns.org/health | grep turnstile
#   "turnstile": "on"              → 已开启
#   "turnstile": "off"             → 没配 secret（或 secret 短于 16 字符）
#   "turnstile": "misconfigured"   → 配了 secret 但没配 site key，挑战页会报 no-sitekey
```

再打开扩展设置页发一条反馈：应看到验证框出现、勾选后自动发出（`wrangler tail` 里能看到 `[turnstile]` 相关日志）。
想验证「拒绝」路径：把 `TURNSTILE_SECRET_KEY` 换成错的 → 重发 → 应提示「人机验证未通过」，且邮件没有发出。

**上线顺序**：先 `secret put TURNSTILE_SECRET_KEY` + 填 site key → 再 `wrangler deploy`。
反过来也行（先 deploy 时 secret 还没配，接口在这一刻仍是「只验签名」，不会中断），但**不要只配 secret 不配 site key 就长期放着**：
那会让每条反馈都卡在 `no-sitekey` 上。**回滚**：`npx wrangler secret delete TURNSTILE_SECRET_KEY` + 重新部署，立刻退回「只验签、不验人机」的行为。

**费用与配额**：Turnstile 免费额度为每月 100 万次验证（2026 年政策，超出按量计费），对个人项目等于免费；
每次反馈只花 1 次验证，且**验签失败的请求根本不会走到 siteverify**，不会白烧额度。

### 后端链路（由 Worker 发起，不是扩展）

`GET /list` 由 Worker 先向 `api.github.com` 读取私有仓库里的 `whitelist.json` / `blacklist.json`（依次尝试仓库根目录与 `List/` 两种布局）；GitHub 不通或令牌失效时，自动改用 `gitee.com/api/v5/.../raw/...` 读取同一份文件的 Gitee 私有镜像仓库（依次尝试 `master` / `main` / 仓库默认分支）。时间分配上主源最多占 4.5s、总预算 9s（比扩展侧云端接口 10s 超时短），保证「GitHub 卡死」时备源一定还有时间跑。**v1.14.9 起这条链路前面加了一层 5 分钟缓存**：命中就直接发缓存副本、**不发任何上游子请求**，过期才回源并写回 KV（留存 24 小时）；上游双源全挂时发旧副本并标 `X-Data-Stale: 1`；`?nocache=1` 不读缓存但会刷新它，且受 **60 秒最短刷新间隔**约束（防止这个参数变成绕过缓存的刷接口通道）；`?diag=1` 与 `?force=...` 完全穿透缓存。响应头 `X-Cache` 取值 `HIT` / `MISS` / `REFRESH` / `STALE` / `BYPASS`，`X-Cache-Age` 是这份数据的年龄（秒）。缓存复用已绑定的 `HEALTH` KV，**不新增命名空间**；没绑 KV 时自动不缓存。两个源都读不到、或拿回来的内容不是名单（没有 `domains` 数组）时返回 502 并附逐通道的失败原因，扩展侧据此提示「名单同步失败」，不会把本地名单清空。`POST` 由 Worker 经 `api.brevo.com` 发信到 `feedback@silverfoxblocker.dpdns.org`，再经邮件路由转给作者。**POST 的进门顺序是「验签 → 解析 → 验人机（拿到本次配额）→ 限流 → 发信」**：先用 `SECRET_DATA` 复算 `X-SF-Sig`、并检查 `X-SF-Ts` 是否在 ±5 分钟内，不过就 401 直接返回——**不写 KV、不发信、不调 siteverify**；配了 Turnstile 时再用请求体里的 `turnstileToken` 调 `challenges.cloudflare.com/turnstile/v0/siteverify`（6s 超时，附 `remoteip` 把 token 绑到本机 IP），失败按原因返回 `TURNSTILE_REQUIRED` / `TURNSTILE_EXPIRED` / `TURNSTILE_FAILED` / `TURNSTILE_MISCONFIGURED`；两关都过才按「IP + 日期」计数（60 次/天/IP、24 小时过期）；soft 模式下没通过人机验证的请求走**降级通道**，额外受 `TURNSTILE_SOFT_QUOTA`（默认 3 次/天）约束，且主计数照样累加 —— 总量永远不超过 60。因此没有密钥的人连限流配额都碰不到；有密钥但没有真浏览器的人最多只能走 3 次/天 的降级通道。Worker 同时开启了调用日志，两类请求在服务端都可能留下来源 IP 记录。

> 排查用（两者都要 `X-API-Key`）：
> - `GET /list?type=black&diag=1` 只返回逐通道的尝试结果（哪个源、哪条路径、哪个分支、HTTP 状态、耗时），不返回名单正文。
> - `GET /list?type=black&force=gitee&diag=1` 跳过 GitHub，**只**走 Gitee，用来验证备源是否真的可用；`force=github` 反之。扩展同步永远不带 `force`，线上行为仍是 GitHub 优先、Gitee 兜底。

> 早期上游版本曾从 `site-directory-cache.pages.dev` 拉取第三方「官方域名库」并在 2026-11-01 移除；2026-12-25 起该地址重新用于「本地官网快照（合作者名单）」每 15 天一次的在线更新（见《网络请求清单》第 3d 项，只 GET 公开 JSON 名单）。**云端黑 / 白名单与灰名单仍是作者自行维护的，不是第三方官方站点清单，也不含任何可执行内容。**

---

## 🤖 关于 AI 功能

早期上游版本内置过「云端 AI 辅助研判」开关，**当前版本不再包含任何 AI 分析逻辑**：扩展不会把页面文本、URL 或文件特征发送给任何大模型服务商。`aiMaxMode` 等字段仅作为旧配置兼容保留，没有对应实现、UI 或网络请求。搜索结果页徽章与「上报此站点」同样不调用任何 AI 或云端模型：判级只用本地名单、域名规则与结果标题文本。

---

## 🔒 隐私

- **语料评测与透明度**：地址层误报 / 召回的官方语料数字、冻结基线、门禁预算与复现命令见 [docs/transparency/index.html](./docs/transparency/index.html)。

- 检测、评分、名单比对与拦截全部在本地完成；不建立账号、不接入统计或崩溃上报，**不保存、不上传任何浏览历史**（评分时只读当前这一页的 URL 与 DOM，读完即弃）。唯一的「自动跟随」是对**已判危**页面的同源跳转端点做一次后台重访（见《网络请求清单》第 3b 项）：不新增第三方、不附带任何本地数据，可在「拦截行为 → 运行时取链探测」关闭。
- **可选自动上报（父开关默认关闭）**：在「检测拦截」页底部开启父开关后，才会把候选页的本地明细记在本机（`sfAutoReportStore`：主机、注册域、完整 URL（默认记录）、落地路径（不含查询串）、品牌 / 厂商标识、目标主机与 `sf-auto-1` 载荷；≤300 主机 × 5 指纹、14 天过期），并每日最多发一个批次到既有 Worker 的 `/auto-report`；批次含 1/2 态字段、明文注册域名 `siteDomain`（用于云端复核聚类是否误伤正常站）、每批轮换盐的主机哈希 `siteHostHash`，并默认附带 `reviewUrl`（完整 URL 含查询串）与 `siteHost`（完整主机名）——对应「自动上报附带完整页面地址（含查询串）」/「自动上报附带完整主机名」两个子开关 v4.30.16 起默认开启，可在「检测拦截」页单独关闭，关闭后不记录、不附带；`landing` / 品牌 / 厂商 / 发布者 / generator 原文等 0 态字段永不离机，主机 / 路径列表改传逐项哈希；Worker 原样存 KV 90 天、不发邮件。可在卡片上随时清空本地记录或关掉开关。
- **会联网，但只发域名 / URL 或取公开名单**：默认开启的 RDAP / ICP 只发送**注册域名**；合作者官网名单（本地官网快照）默认每 15 天从 `site-directory-cache.pages.dev` 拉取一次公开 JSON（只发普通 GET，不带任何本地数据，可在设置页关闭）；威胁情报源（VirusTotal / GSB / URLhaus / NetAPI / FoxAPI）**默认关闭**，开启后发送当前页面的域名或 URL，绝不发送页面正文、Cookie、表单内容或任何标识符。完整清单见《网络请求清单》。
- 设置与统计只写本机 `storage` / IndexedDB；`storage.sync` 的跨设备同步由浏览器账号决定，**不经过作者服务器**。
- **两个例外需要你主动点击**：反馈邮件与名单上报会把你填写的内容发给作者，Worker 还会在邮件中附上来源 IP 用于限流与溯源；不想分享就不要点。搜索结果徽章只在结果页本地读取链接与标题判级（不打开结果页、不落盘、不上传）；点徽章上的「上报此站点」只对该结果主机查一次域名年龄与备案，且在面板内二次点击后才会发送站点上报。
- 完整数据流、存储项（含三个 API Key 的密文存储与旧明文迁移）与法律声明见 [PRIVACY.md](./PRIVACY.md)。

---

## ⚠️ 可能误拦与免责

本扩展采用**启发式特征评分**。虽已内置官方 / 可信分发白名单、`file://` 与浏览器内部页自动跳过等免误拦措施，但**仍可能把个别正常网站误判为风险**。

遇到误拦，先判断是**哪一类判定**在挡你（工具栏弹窗里会写依据）：

1. **命中了黑名单**（云端 / 内置 / 自定义）：白名单救不了这种情况，要加**例外**——自己填错的黑名单用「自定义黑名单例外」；云端或内置黑名单误伤，请报误报，由作者下发云端例外或随版本修正内置表。三种途径的写法与步骤见《🩹 如何添加例外》。
2. **评分引擎判危**（仿冒域名、缺备案、话术特征等）：在设置 →「规则与名单」→ 自定义信任域名白名单里加上该域名，立即放行（白名单只在这类「没被任何黑名单命中」的场合生效）。
3. 无论哪一类，都可以在「关于」页选「误报」提交反馈（GitHub / Gitee Issue 或邮件）。
4. 只是临时看一眼：拦截浮层里选「继续访问（仍拦截下载）」，需二次确认。

> 它只负责「在你被诱导下载前尝试阻止」，不能替代专业的安全软件；急救工具也请自行核对来源与扫描结果后再处理。发现漏报同样欢迎反馈。

## ⚠️ 已知限制：第三方下载器（IDM / 迅雷 / Rayburst 等）

浏览器扩展**只能在 Chrome / Edge 的下载与网络栈内动手**。下载器通常装一个原生 companion 进程 + 浏览器插件，在「点击 / 右键 / mousedown」阶段就把 URL 抢走、由它自己的进程下载——此时 `chrome.downloads.onCreated` **根本不会触发**，后台兜底层失效。

**页面侧的钩子也压不住它们**（v1.13.8 逐个核对过 IDM 6.43.18、NDM、FDM、ABDM、Gopeed、Motrix、BitComet、迅雷、Ghost Downloader、Rayburst Connect）：这些下载器普遍把监听挂在 `window` 的**捕获阶段**，而 DOM 事件链里 `window` 比 `document` 先到，本扩展挂在 `document` 的下载入口钩子（`mousedown` / `pointerdown` / `click`）抢不到前手；MV3 又拿不到 `webRequestBlocking`，无法在网络层取消它们的请求。所以「临时关闭下载器的浏览器接管」仍是风险页上最可靠的办法。

本扩展实际能做的有三层：

- **不让页面先拿到 URL**（`document_start` 即安装）：覆盖 `window.open`、`<a>.click` 原型、`location` 跳转，并把命中下载入口的元素置灰、移除 `href`、`pointer-events:none`、拦截 `contextmenu`；
- **在浏览器已经创建下载之后**：用 `pause` / `resume` 把它按住或放行（v1.13.8 起，见上文「下载闸门」）。暂停用的是**同一条下载**，所以下载器的接管流程与它兼容；如果下载器抢先 `cancel + erase` 接走了条目，扩展只提示「已被下载器接管」，不会硬塞一条确认条让你点；
- **警示提醒**：风险页浮层提示「临时关闭下载器的浏览器接管」；每次拦截 / 询问下载时，确认条与拦截弹窗里都会附一行静态提示「若你装了 IDM / 迅雷，它可能已接管该链接，请到下载器里检查并取消」（设置页可关）。
- **诚实边界**：这一行是**条件式提示，不是检测结果**——浏览器扩展无法枚举其它扩展或原生进程，因此不会声称「已检测到 IDM」。它的作用是消掉「扩展说拦住了、文件却在下」的困惑。

> 仍无法覆盖：手动复制 URL 粘进下载器、或把下载器设为系统默认下载器——这类下载完全不经过浏览器，任何扩展都拦不住。

## 💖 支持作者（爱发电）

如果这个扩展帮到了你，欢迎到 [爱发电](https://ifadian.net/a/SilverFoxBlocker) 支持作者。赞助者将列入公开感谢名单。

## 🦊 Firefox（AMO）适配

同一份源码同时伺候 Chromium 与 Firefox，差异全部收在 manifest 与三处运行时判断里（`SF_IS_FIREFOX`），Chrome/Edge 的行为**一个字没变**。

| 差异点 | Chromium | Firefox | 代码里的处理 |
|---|---|---|---|
| 后台模型 | `background.service_worker` | MV3 是 **event page**，只认 `background.scripts`，且**没有 `importScripts`** | manifest 两个键同时写；`background.js` 用 `typeof importScripts === 'function'` 判环境，Firefox 下依赖由 manifest 按 `iocs → analyzer → liststore → crypto-helper → background` 顺序加载 |
| 扩展 ID | 不需要 | MV3 签名必须固定 ID | `browser_specific_settings.gecko.id = silverfoxblocker@silverfoxblocker.dpdns.org` |
| 数据声明 | 无此字段 | 2025-11-03 起新扩展必须声明，缺失或不准确直接拦提交 | `data_collection_permissions.required = ["browsingActivity"]`，不写 `optional`。原因：**默认开启的 RDAP 域名年龄查询会把当前页的注册域名发给 `rdap.org`**，Mozilla 对 `browsingActivity` 的定义明确包含「網域 / URL」，所以它属于「安装即发生」的外发；原先报 `["none"]` 是低报。ICP 备案核验自 v3.24.16 起也默认开启（同样只发域名、仅按判定需要触发），与 RDAP 一并由这一项覆盖；其余外发项（五个情报源、社区 / 云端名单、可选自动上报）全部默认关闭或需点击；自动上报开启后仅发送 1/2 态脱敏字段（不含域名 / 路径 / 品牌 / 厂商 / 发布者原文，主机 / 路径列表为逐项哈希） |
| 主机权限 | 安装即授予 | 安装时也会授予（Firefox 127+），但**用户可随时撤销** | 设置页与弹窗各有一条 `.perm-gate` 提示条：`permissions.contains({origins:['<all_urls>']})` 为假时出现，点按钮才 `permissions.request`（必须在点击手势里） |
| ICP 备案核验 | 默认**开** | 默认**开**（v3.24.16 起与 Chromium 一致；仅按判定需要发送域名，可关） | 该项会把当前页 / 结果主机域名发给 `uapis.cn`，属 browsingActivity（已由 `required` 声明）；两处默认值必须同步（`background.js` 的 `DEFAULTS` 与 `ui/options.js` 的 `DEFAULTS`） |
| 系统通知 | 支持 `buttons` + `onButtonClicked` | **只支持** `type / title / message / iconUrl`，`buttons` 被静默忽略 | 通知参数按环境展开：Firefox 不传 `buttons`，文案改成「点这条通知打开……」 |
| 第三方镜像 | jsDelivr 任选 | 审核视「非官方源」为风险 | 第三方反代（`gh-proxy.com` / `ghfast.top` / `ghproxy.net` / `ghproxy.cc` / `geekertao` 系）已于 2026-11-29 全部停用，只留 jsDelivr 与 `raw.githubusercontent.com` |

上架前自检（按顺序做完再交）：

```bash
# 1) 有 npm 环境时最省事：先让 AMO 官方校验器把 error 清零（warning 可接受）
npx web-ext lint --source-dir .

# 2) 没有 npx 也能查的三件事
node --check background.js && node --check rules/analyzer.js && node --check crypto-helper.js
python -c "import json;json.load(open('manifest.json',encoding='utf-8'))"   # manifest 必须是合法 JSON
node tools/test-firefox-boot.js      # 按 background.scripts 顺序、在没有 importScripts 的环境里真跑一遍
```

3) **真机冒烟（最不能省）**：`about:debugging#/runtime/this-firefox` → 「临时载入附加组件」→ 选 `manifest.json`，然后确认：
   ① 打开任一 http 页面，页面顶部能出现检测横幅（说明内容脚本注入了）；② 设置页能打开、开关能保存；③ `about:addons` 里能看到扩展且无报错；
   ④ 把 `about:addons` → 权限里的「访问所有网站的数据」关掉，设置页应出现「网站访问权限未授予」提示条，点按钮能申请回来。

4) **打包**：跑 `python tools/build_release.py`（本仓库只出 Firefox 包，没有 `--firefox` 参数），产物在 `Release/SilverFoxBlocker_for_FireFox/SilverFoxBlocker_v2.17.12.zip`。manifest 只写 `background.scripts` 并保留 `browser_specific_settings`，addons-linter 的「service_worker 不支持」与「data_collection_permissions 超出最低版本」两类警告都不会出现。手工压包时同样**不要**带 `tools/`、`Cloud/`、`worker/`、`.bak*`、`.bg_*.js`。
   AMO 接受 `.zip`；包里不要有 `node_modules`，也不要把 `.git` 打进去。

5) **AMO 表单**（提交页逐项）：
   - 「Notes for Reviewers」要交代四件事：第三方数据源清单（见下表）、`<all_urls>` / `webRequest` / `downloads` 各自用途、**云端名单只含域名字符串数据、不含可执行内容**、`webRequest` 仅非阻塞观察；
   - 隐私政策 URL 用公网可访问的网页（仓库里的 `PRIVACY.md` 的 GitHub / Gitee 页面即可），不要只贴仓库首页；
   - 「是否使用远程代码」选**否**（判定依据见下）；
   - 数据声明**不要选「不收集任何数据」**——manifest 已声明 `required: ["browsingActivity"]`，与之保持一致：默认开启的 RDAP 域名年龄查询会把当前页的**注册域名**发给 `rdap.org`，按 Mozilla 定义就是浏览活动外发。ICP 备案核验自 v3.24.16 起也默认开启（只发送域名，按判定需要触发，可关），与 RDAP 同属已声明的 `browsingActivity`；五个情报源仍默认关，用户主动开启后才会把域名或 URL 发给对应服务。**不要为了「好看的徽章」把这一项改回 `none`**——那是低报，AMO 比对代码里的 `rdap.org` 请求就会判为声明不准确；
   - 上传后先在 AMO 生成**未列出（unlisted）**版本自签一次、装上跑一遍，再提交公开审核。

6) **第三方数据源**（全部**运行时拉取、不打包**，默认关闭）：HaGeZi TIF / uBlock Origin Badware / Dandelion Sprout Anti-Malware / OpenPhish / PhishDestroy，分发经 `cdn.jsdelivr.net` 与 `raw.githubusercontent.com`。

> 为什么「云端更新名单」不算远程代码：AMO 政策的分界线是「**数据**还是**可执行代码**」。云端返回的是 JSON 数组（域名 / 品牌词→官网映射 / 例外），落 `chrome.storage.local` 后**只做字符串比对**；全仓库没有 `eval` / `new Function` / 动态 `<script src>` / 远程 HTML-CSS 注入，CSP 仍是 `script-src 'self'`，也没有通过 `declarativeNetRequest` 下发或下载任何远程规则（本地动态 block 规则只在用户开启默认关闭的「危险页网络级硬拦截」后、对已判危主机在本机生成，不含远程规则或脚本）。审核若追问加密载荷（`Cloud/*.json.enc`），答复口径：AES-GCM 只包裹同一份域名清单，键随包分发、仅用于防篡改与缓存版本校验，解密后仍是纯数据。

---

## 🧩 第三方素材与许可

| 素材 | 位置 | 许可 | 说明 |
|---|---|---|---|
| 得意黑 Smiley Sans | `fonts/SmileySans-Oblique.woff2` | **SIL OFL 1.1** | 浮层标题字。OFL 要求随包附许可证全文与版权行 → 见 [`fonts/OFL.txt`](./fonts/OFL.txt)，未做字形修改，保留字体名 |
| 内置域名特征库 | `rules/iocs.js` | MIT（本项目） | 数据来源为 CNCERT / 安天的公开通报，写法参考 [Lolitide/VirusDetector](https://github.com/Lolitide/VirusDetector)；事实性域名清单不构成他人作品的复制 |
| 云端名单 | `storage.local` 的 `sfCloud*` | 本项目自有 | 运行时从 `api.silverfoxblocker.dpdns.org` 拉取，**不打包进 zip**，只含域名 / 品牌词映射 / 例外 |
| 社区名单（HaGeZi TIF、uBlock Badware、Dandelion Sprout、OpenPhish、PhishDestroy） | 不打包 | 各自上游许可 | **一律运行时拉取**（默认关闭），因此不构成再分发、无需随包附 LICENSE；上架时在审核备注里列出源地址即可 |
| 品牌图标 SVG | `ui/options.html` 顶部 `<symbol>` | Simple Icons（CC0）/ 各厂商商标 | 仅用于「哪个 AI 提供商」的视觉区分，不代表背书 |

---

## 📜 许可证

原算法与部分规则来自 [Lolitide/VirusDetector](https://github.com/Lolitide/VirusDetector)，其上游 SilverFox Guard 由 [@yinbo345](https://github.com/yinbo345) 维护，均以 MIT License 发布。
本仓库同样以 MIT License 发布，详见 [LICENSE](./LICENSE)。
版权声明：Copyright (c) Lolitide, yinbo345, bbjj12345。

---

# English

<sub>[← 返回中文](#silverfoxblocker)</sub>

This is the English reference for the Firefox build. The Chinese text above is the authoritative engineering record — it also documents the optional Cloudflare Worker, the test suite, the AMO submission checklist and the release process. This section covers everything a user, an AMO reviewer or a store listing needs, and it is updated on every release.

## Overview

SilverFoxBlocker is a Manifest V3 extension **for Mozilla Firefox 140+** (Firefox for Android 142+). It detects and blocks phishing sites, impersonated official websites and malicious download entry points associated with the "Silver Fox" (银狐 / 游蛇) trojan family.

This repository is the **Firefox-only line**. It is hard-isolated from the Chromium line (`../SilverFoxBlocker`): the manifest declares `background.scripts` only (Firefox runs MV3 backgrounds as an event page, and `service_worker` is rejected by addons-linter), plus `browser_specific_settings.gecko` with a fixed add-on ID and a data-collection declaration. The two lines share detection rules and user-visible copy but are built, packaged and published separately.

**All detection, scoring, list matching and blocking run on your device.** The extension works without any online service.

| Item | Value |
|---|---|
| Current version | v4.31.16 (`manifest.json` is the source of truth) |
| Platform | Mozilla Firefox 140+ / Firefox for Android 142+ |
| Add-on ID | `silverfoxblocker@silverfoxblocker.dpdns.org` (fixed, required for signing) |
| Permissions | 7 API permissions + host access to all sites |
| Detection | 41 weighted signals, six lists (cloud / built-in / custom × allow / block), three exception layers |
| Accounts | none — there is nothing to sign in to |
| Telemetry / analytics / ads | none |
| Remote code | none; `script-src 'self'` is enforced by the CSP |
| Update channel | AMO only — automatic store updates, plus an in-extension check against AMO (auto check ON by default, notification OFF) |
| License | MIT |

## What it does

| Module | What you get | Default | Network |
|---|---|---|---|
| **Local detection engine** | 40 independently switchable, individually weighted signals: domain impersonation (333 brand keywords, matched by exact hit, edit distance, letter shuffling, character insertion, fragment concatenation and digit look-alikes), missing, stolen or forged ICP filing numbers, domain age, code-engineering traces, AI-generation traces, cross-domain links, double extensions, password-protected archives, NOAH delivery components, runtime link resolution, fake update prompts, phishing wording, plus eight "lure to download / grey-market promotion" signals (placeholder download buttons, scripted download endpoints, one installer shared across platforms, download links rewritten at runtime, brand impersonation that claims official status, malformed filing numbers, criminal-infrastructure fingerprints, anti-developer / anti-review behaviour). Output: a risk score with a per-signal explanation | on | no |
| **Verdict and response** | Three levels (safe / suspicious / dangerous). Depending on the level: top banner, warning overlay, **all download and outbound links on the page disabled**, system notification. Blocks download entries on any element (`a`, `button`, `div`), including `window.open`, `a.click`, `blob:`, `location` redirects, `meta refresh` and `Content-Disposition: attachment` auto-downloads. The overlay offers three exits: leave the site / continue browsing (downloads stay blocked) / **go to the correct official site** | on | no |
| **Analysis gate (deny before verdict)** | While a verdict is pending, downloads from that page are held: entries already in the browser's download list are **paused** (visible, marked paused — not cancelled) and page-level download entries are greyed out. A safe verdict resumes the very same download; a dangerous verdict cancels and erases it; a timeout leaves it paused for you to decide | on | no |
| **Download authorisation** | High-risk files (exe / msi / zip / dmg / cloud-drive) lose allow-list exemptions. A download that starts without a matching real user click is paused and a non-blocking bar appears with *keep blocking* / *continue*; continuing resumes the same entry (file name and Referer preserved). One confirmation covers that page until it reloads, and the **first** executable download on each site needs one confirmation per site (keyed by registrable domain, kept 180 days locally) | on | no |
| **Six lists and three exception layers** | Cloud / built-in / custom, each with an allow and a block version. **Any blocklist beats any allowlist.** Three exception layers (cloud / built-in / custom) can override the blocklist of their own tier. Supports domain entries, `*` and `?` wildcards within a label, and `domain/path` entries | built-in lists on | no |
| **Cloud allow/block list** | "Sync list from cloud" on the About page pulls the author-maintained list; an "auto update" switch (on by default) syncs once a day. The Worker reads GitHub first and falls back to Gitee; the extension falls back through GitHub raw → Gitee raw (third-party GitHub mirrors are disabled on this line) | auto sync on (24 h) | yes, when it runs |
| **Threat intelligence (optional)** | VirusTotal, URLhaus, NetAPI and Google Safe Browsing; a hit adds evidence to the banner, and VirusTotal results can be expanded per engine. FoxAPI (the author's Silver Fox trust list) only contributes to local scoring | off | yes, once enabled |
| **Community blocklists (optional)** | OpenPhish, PhishDestroy, HaGeZi TIF, uBlock Origin – Badware risks and Dandelion Sprout, refreshed daily and matched locally; the last three are stored as Bloom-filter bitmaps | off | yes, once enabled |
| **Rescue tools** | Guided official downloads for 360 System Rescue, Huorong anti-rootkit, Kaspersky KVRT, AdwCleaner, SoftcnKiller and SilverFoxCleaner, plus step-by-step hosts repair and memory-integrity notes | available | yes, on click |
| **Statistics and interface** | Blocked / warned counters, recent events, per-site scores; four appearance modes (dark / light / follow system / inverted system), five colour schemes, custom theme import, background image, font scaling; rules and lists can be exported to JSON or imported from another user's export | on | no |
| **Feedback** | Prefilled GitHub / Gitee issue, e-mail feedback through the author's Worker, and sending your custom lists to the author | click required | yes, on click |
| **Updates** | **Not available inside the extension on this line.** Installs must be signed by AMO, so updates arrive from the store; the "check for updates" button, the "auto check" and "notify me" switches and the "version update" row are commented out in this build. The About page still links to the public download pages (GitHub / Gitee / Lanzou) for people who install manually | — | no |

## How detection works

1. The content script is injected at `document_start` on every http(s) page.
2. It collects the domain, the visible text, script and link structure, download targets, redirects, iframe behaviour and hidden-resource indicators, and scores them against the built-in library in `rules/iocs.js`.
3. The analyser in `rules/analyzer.js` combines signals, applies combination upgrades (several weak signals can escalate the verdict) and consults the six lists.
4. Official and trusted domains suppress false positives; unknown domains with several impersonation signals escalate quickly.
5. The verdict is passed to the background event page, which enforces the download gate and the per-site confirmation.

The scoring engine is derived from [@Lolitide](https://github.com/Lolitide)'s VirusDetector (MIT) and this repository is a derivative of [@yinbo345](https://github.com/yinbo345)'s SilverFox Guard 1.6.3 (MIT), extended with weighted scoring, combination upgrades, automatic-download racing protection and redirect-chain tracking.

## Interface language

The settings page has a two-button switch, `中文版本` / `English Version`, directly above the appearance controls in the left sidebar. Chinese is the default. Pressing the other button stores `uiLang` in `storage.sync` and reloads the settings page, so the page never shows a half-translated state; a following modal explains that pages you already have open switch automatically: in-page warnings are torn down and the page is re-analysed in the new language, because each risk-signal explanation is a generated sentence (`minimal DOM (61) with no mainstream framework`) that no dictionary can translate. Translation is also reversible — switching back to Chinese restores the original wording instead of leaving English titles next to Chinese explanations (fixed 2026-12-01, see `tools/test-lang-switch.js`).

Three language layers do the work: a dictionary for the settings page, popup and explainer page (`ui/i18n-en.js`), a generation-time engine for in-page overlays, banners and toasts (`content/i18n-content-engine.js`), and `SFBG.t(zh, en)` in the background for notifications and threat-intel verdicts. Sentences that only interpolate a number or a domain are handled by rules; strings assembled with `+` are handled by fragment pairs that only join when both halves translate. `chrome.i18n` is used only for the name and description shown by Firefox and AMO (`_locales/en`).

## Allowing a site that was wrongly blocked

| You want to… | Use | Effect |
|---|---|---|
| Tell the extension "this domain is fine" | Settings → Rules & lists → **custom trusted domains (allowlist)** | The analyser stops scoring it. It does **not** override a blocklist hit |
| Override a specific blocklist entry | Settings → Rules & lists → **custom blocklist exception** | Cancels one blocklist entry without trusting the whole domain |
| Override a cloud or built-in blocklist entry | Report it, or wait for a cloud exception | Only the author can issue cloud exceptions; built-in entries are fixed in the next release |

If a download is blocked by the per-site first-download confirmation rather than by the analyser, confirming once is enough and the site will not be asked again for 180 days.

## Install

- **Signed build (recommended):** install from [addons.mozilla.org](https://addons.mozilla.org/zh-CN/firefox/addon/silverfoxblocker/). Firefox refuses unsigned extensions in release builds, so a local zip cannot simply be dropped in.
- **Temporary load (development):** `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → pick `manifest.json`. It disappears when Firefox restarts.
- **Package:** `python tools/build_release.py` produces `Release/SilverFoxBlocker_for_FireFox/SilverFoxBlocker_v<version>.zip`. Only runtime files are packed; the zip must contain `manifest.json` at its root.
- **Lint before submitting:** `npx web-ext lint --source-dir .` (errors must be zero), then `node tools/test-firefox-boot.js`, which loads the background scripts in manifest order in a context **without** `importScripts`.

## Permissions

Every permission maps to a feature you can see.

| Permission | Used for | Why it cannot be narrower |
|---|---|---|
| `storage` | Settings, weights, custom lists, API keys (AES-GCM encrypted), statistics, cloud-list snapshot, download blocklist, per-site confirmation list; session storage for per-tab danger marks and pending downloads | The background event page is suspended when idle, so state has to be persisted |
| `unlimitedStorage` | Cloud list mirror, community blocklists (about 140k domains plus a ~4.8 MB bitmap), background images | Above the default quota `storage.local.set` fails silently |
| `downloads` | Cancel dangerous downloads, pause and resume the same entry while a verdict or a confirmation is pending, fetch rescue tools from official domains on click | A page-level warning cannot stop a download that already started |
| `webNavigation` | Mark a page as "analysing" on `onCommitted` and link "dangerous page → new domain" chains | Silver Fox landing pages redirect once more before downloading; DOM-ready is too late |
| `notifications` | Native warning when a page is dangerous or a download is blocked, including in background tabs. Firefox ignores `buttons`, so the notification itself is the click target | An in-page banner is invisible if the tab is already gone |
| `alarms` | Daily refresh of the five optional community blocklists, the 24-hour cloud-list sync (the "auto update" switch, on by default), plus one-off "update now" jobs. The 6-hour version check is registered only for channels whose auto-check switch is on (off by default) | MV3 forbids persistent timers |
| `webRequest` | **Read-only, non-blocking** observation of the single hidden probe tab the extension opens on an already-blocked page, to see where a same-origin redirect endpoint lands | `webNavigation` only exposes top-level navigation and cannot see the resolver's own XHR / fetch |
| `contextMenus` | Adds one right-click menu item on images ("Scan QR code (local only)"): on click the background fetches the clicked image (`credentials: 'omit'`) or falls back to a screenshot of the visible tab, decodes the QR locally with a bundled decoder (jsQR, Apache-2.0) and feeds a netdisk / executable / archive link into the current page check; anything else is only shown as a toast. The image and the decoded text never leave the device | The browser only exposes image context menus to extensions that request this permission; it is the user-initiated trigger for QR scanning | the menu item does not appear and page QR codes cannot be scanned manually (all other checks are unaffected) | No (local only) |
| `host_permissions: <all_urls>` | Content script on every http(s) page at `document_start`; background requests to RDAP / ICP / intelligence / list CDN; reading public list mirrors without CORS headers | Delivery domains rotate daily and cannot be enumerated; a fixed host list would protect nothing. The permission itself makes no request |

**Firefox lets you revoke "access your data for all websites" at any time.** If you do, the content script stops being injected and the extension appears to do nothing. Both the settings page and the popup then show a *permission not granted* bar with a re-authorise button; the request is only made inside that click. Nothing is requested and no page is read until you press it.

**Deliberately not requested:** `tabs`, `cookies`, `history`, `bookmarks`, `scripting`, `webRequestBlocking`, `nativeMessaging`, `identity`, `management`, `clipboardRead`, `clipboardWrite`, `geolocation`. In particular there is no blocking `webRequest` (`webRequestBlocking`); the optional, off-by-default `declarativeNetRequest` switch only generates local dynamic block rules for requests initiated by hosts already judged dangerous, and it never reads response bodies, rewrites URLs or injects headers.

## Privacy


- **Corpus evaluation & transparency**: official address-layer false-positive / recall numbers, the frozen baseline, gate budgets and the reproduce command are published at [docs/transparency/index.html](./docs/transparency/index.html).
The complete data flow — every request, every stored key, every third party, and a per-field justification for reviewers — is in [PRIVACY.md](./PRIVACY.md), which carries a full English policy in addition to the Chinese one.

The manifest declares `data_collection_permissions.required = ["browsingActivity"]` (no `optional` list), because the on-by-default RDAP domain-age lookup sends the current page's registrable domain to `rdap.org` — Mozilla's `browsingActivity` covers "sites the user visits, such as URLs and domain names". ICP verification is also **on by default** since v3.24.16 (it sends only the domain, only when it can change the verdict, and can be switched off); threat-intelligence sources remain **off by default** and only send the domain or URL you explicitly ask about.

In short:

- Detection, scoring, matching and blocking are local. No account, no analytics, no crash reporting, no telemetry.
- Browsing history, cookies, credentials, form input and page content are never uploaded, and no history list is ever written to disk. The **current** page's registrable domain is what the on-by-default RDAP lookup sends — that is the only browsing-derived data that leaves the device without a click, and it is disclosed in the manifest declaration above.
- RDAP and ICP lookups send **only the registrable domain**; both are on by default since v3.24.16 and can be switched off entirely.
- Threat-intelligence sources and community blocklists are **off by default** and need your own API key or an explicit opt-in.
- E-mail feedback and list reports go out **only when you press the button**; the mail carries your IP, because any mail server records the sending host unless a relay strips it. Don't press the button if that matters to you. Search-result badges only read result links and titles locally on the search page (the result page is never opened, nothing stored or uploaded); clicking "Report this site" on a badge runs one domain-age and one ICP lookup for that result host, and a site report is sent only after a second click inside the panel.
- The extension's own Worker is used for the public list and for relaying those two user-initiated messages. It is not a telemetry endpoint.
- **Optional automatic reporting is off by default.** Only after you enable it on the Detection and blocking page does the extension keep local candidate records (`sfAutoReportStore`: up to 300 hosts × 5 fingerprints, 14-day expiry) and send at most one daily batch to the Worker path `/auto-report`. Batches carry state-1/2 fields only — host, landing path, brand / vendor names, JSON-LD publishers and generator text never leave the device; host/path lists become per-item 64-bit hashes — and the Worker stores them in KV for 90 days without sending e-mail. You can clear local records or switch it off at any time.

## Network requests

Every destination the extension can reach is listed here — nothing outside this table is contacted.

| Target | When | What is sent |
|---|---|---|
| `rdap.org` and registry RDAP servers | page is scored (domain-age signal); or once for a result host when you click "Report this site" on a search-result badge to open its panel (the result page itself is never opened) | registrable domain only |
| `uapis.cn` | ICP number needs verification (on by default; same switch on both lines); or once for a search-result host when you open its report panel | domain only |
| resources the current page already references | hidden-resource discovery (script redirects, `.txt` link stashes, meta refresh, iframes) | nothing leaves the page context |
| the blocked page's own same-origin redirect endpoint | after the page is judged dangerous; ≤2 per page, 5 s timeout, 1 min de-duplication | equivalent to you clicking that link yourself |
| `www.virustotal.com`, `urlhaus-api.abuse.ch`, `netapi.com`, `safebrowsing.googleapis.com`, `api.silverfoxguard.dpdns.org` | the corresponding source is enabled (all off) | domain, or the page URL for Google Safe Browsing |
| jsDelivr, GitHub raw and similar mirrors | community blocklist refresh (off) | nothing; a plain GET of a public file |
| `api.silverfoxblocker.dpdns.org` | cloud list sync (click, or the daily switch) | `type`, a cache-busting timestamp, a shared read-only `X-API-Key` |
| `api.silverfoxblocker.dpdns.org` (POST `/send`, HMAC-signed) and `api.brevo.com` (via the Worker) | you send feedback or a list report, or a site report from the popup / a search-result badge (badge reports require a second click inside the panel) | your message, optional contact, build tag, source IP; a site report carries only the registrable domain, landing path (no query), signal class, brand id and domain-age / ICP lookup results |
| `challenges.cloudflare.com` (inside the Worker-served challenge page) | you press send and the server has the human check enabled | your IP and ordinary request headers; never the text you typed |
| `weishi.360.cn` / `baoku.360.cn` / `dl.360safe.com` / `*.huorong.cn` / `devbuilds.s.kaspersky-labs.com` / `adwcleaner.malwarebytes.com` | you click a rescue-tool download | nothing; the file itself, which the extension never executes or reads |
| `gitee.com`, Lanzou, 123pan, Afdian | you click a link in the About page | nothing; a normal tab open, with no injected parameters |
| `api.silverfoxblocker.dpdns.org/auto-report` (same host, new path; **off by default**) | only after you enable "Auto-report suspicious sites (sanitized fingerprint)" (daily batch, at most once per 24 h + 0–3 h jitter, early flush when ≥80 items are pending and ≥1 h since the last send, or "Report now" in Settings) | POST `sf-auto-batch-1` (≤30 items / ≤256 KB), HMAC-SHA256 signed (`X-SF-Ts` / `X-SF-Sig`, same `SECRET_DATA`, path in signature), no `X-API-Key`: state-1/2 fields only (verdict, score, reason codes, fingerprint/template hashes, CMS/framework/brand-slot booleans, token sets, filename pattern, entry/behaviour counts; host/path lists as per-item 64-bit hashes, ≤24 per group); **state-0 fields `host`, `landing`, `brands`, `vendors`, `publishers`, `generator` never included**; stored as-is in Cloudflare KV for 90 days, ≤10 batches/day/IP, no e-mail |

**Update checks are opt-in and only ask AMO.** Since v2.17.12 the version row has a single button — `Check on Firefox Add-ons`, which reads `current_version.version` from AMO's public API. Only a public version number is read; nothing is uploaded and no installer is downloaded. The background repeats that lookup every 6 hours while its auto-check switch is on (**ON by default**, one click to turn off), and the notification switch stays OFF until you enable it — so a fresh install makes two periodic requests: the 24-hour cloud-list sync and the 6-hour AMO version check, both reading public data only. The GitHub check, the "check environment" button and the "local build" row were removed on this line: Firefox has no developer mode, so a package downloaded from GitHub cannot be installed anyway.

## Known limitations

- **Third-party download managers.** IDM, Thunder, NDM, FDM, Gopeed, Motrix, BitComet and similar tools grab the URL at the `mousedown` capture phase and fetch it with their own process. `downloads.onCreated` never fires, so the extension cannot see or stop that transfer. This is a platform boundary, not a bug.
- **Heuristic false positives.** The engine scores signals; a legitimate site can occasionally be flagged. Use the allowlist or the exception list, and consider reporting it.
- **Static analysis has a boundary.** If a site builds its download URL in JavaScript at click time, with no literal address in the DOM, the extension cannot learn the payload domain before the click.
- **No self-update.** Firefox only installs signed add-ons, so updates come from AMO — manually installed copies must be replaced by hand.

## Differences from the Chromium line

| Item | Chromium line (Chrome / Edge) | This line (Firefox) |
|---|---|---|
| Background | `background.service_worker` | `background.scripts` (event page, no `importScripts`) |
| Add-on ID | not needed | fixed `gecko.id`, required for signing |
| Data declaration | field does not exist | `data_collection_permissions` required/optional |
| Host permission | granted at install, cannot be revoked | **revocable any time** → re-authorise bar |
| ICP verification | on by default | on by default since v3.24.16 (only when it can change the verdict; sends the domain to a public filing API; can be switched off) |
| System notifications | supports `buttons` | text-only; the notification body is the click target |
| Third-party GitHub mirrors | available | disabled (official and own sources only) |
| Update check | four-step self-check + three download routes | disabled; updates come from AMO |

## Non-commercial

SilverFoxBlocker is free and non-commercial, released under the MIT License. There is no advertising, no sponsored or promoted content, no affiliate or referral link, no paid tier, no in-app purchase, and no sale, rental or sharing of user data. The only money-related element is an optional "support the author" link that opens the author's Afdian page in a new tab: it is not part of any warning or blocking flow, it unlocks nothing, and it collects nothing.

## License and attribution

The algorithm and part of the rules come from [Lolitide/VirusDetector](https://github.com/Lolitide/VirusDetector); its upstream SilverFox Guard is maintained by [@yinbo345](https://github.com/yinbo345). Both are MIT licensed. This repository is also MIT licensed — see [LICENSE](./LICENSE). Copyright (c) Lolitide, yinbo345, bbjj12345.

Bundled third-party assets: Smiley Sans (得意黑) under SIL OFL 1.1, with the full licence text in [`fonts/OFL.txt`](./fonts/OFL.txt); brand icons from Simple Icons (CC0).
