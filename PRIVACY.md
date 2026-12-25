# 隐私政策 / Privacy Policy

**SilverFoxBlocker**（以下简称「本扩展」）

生效日期：2026-12-25　|　适用版本：v3.24.16（**v3.24.16 的数据面变化**：**Firefox 线 ICP 备案核验改为默认开启**（`icpApiVerify` 默认 `true`，与 Chromium 同口径：仅在页面出现备案号需验真伪 / `.cn` 站点未找到备案号 / `.cn` 站点已判仿冒，或点击搜索结果徽章「上报此站点」时对结果主机查一次，才把**域名**发给公开备案查询接口 `uapis.cn`；`cn.apihz.cn` 仍停用、境外域名不查、不发送页面内容 / 标题 / Cookie，可在「设置 → 检测维度」关闭，关闭后零请求；`data_collection_permissions.required = ["browsingActivity"]` 已覆盖该默认外发，权限与数据声明清单不变）。另修复搜索结果页徽章重复显示与点击无响应（不改变数据面：仍只在结果页本地读取结果链接 / 标题，不落盘、不上传；徽章面板查询与上报字段沿用上一版说明，不新增字段）；**不新增权限、不新增第三方、不新增请求目标、不新增上送字段、不新增本地存储键**）。**上一版说明**：v3.23.16（**v3.23.16 的数据面变化**：随扩展打包只读的合作者官网名单快照 `partner/official-domains.json`（不联网）；新增设置布尔项 `partnerSnapshot.enabled`（默认开启）；本地查询不发送任何数据；唯一新增本地键 `storage.local.sfPartnerOfficial` 只在（当前尚未启用的）镜像刷新校验通过时写入，内容为同结构名单 JSON；会联网的 FoxAPI 仍在用户开启并配置 Key 后才把域名发给原有接口（与之前一致）；弹窗「第三方官网名单（参考）」说明全部由本地计算。另新增一次只读的「压缩包文件头探测」——仅对页面自身**直链压缩包**（跳过网盘与内网地址，每页最多 3 个），由后台向该地址发一次带 `Range: bytes=0-511` 的 GET（不带 Cookie、不带 Referer、1.2 秒超时，读到 512 字节即取消剩余响应体，不整包下载、不落盘、不上传），仅用于本机判断压缩格式与加密标志；新增第 40 个评分维度「第三方下载器代装」与下载入口**按钮级审计**（仅在本机读取当前页 DOM 并显示徽标 / 点击确认，结果只留在本次分析的内存里，不写入存储、不上传）；新增本机灰名单键 `storage.local.sfBrandPool`（同一注册域近 30 天宣称 ≥2 个不同厂商品牌且页面有下载入口时，只记注册域 + 品牌/厂商标识 + 时间；30 天过期、上限 300 主机，不存 URL / 标题 / 文案，不联网不上传；仅作 warn 级提示，不写域名级连坐、不进自动学习下载黑名单）；随包附带只读的灰名单快照 `gray/template-sites.json`（人工确认后的模板站 / 流量池域名，命中仅作 warn 级提示，不硬拦、不连坐、不写存储）；云端灰名单经同一条 `/list?type=gray` 同步（Worker 超时 / 失败时回退到公开加密镜像 `Cloud/graylist.json.enc`，本机解密），结果写入本机 `storage.local.sfCloudGray`（仅域名数组 + 分发版本 + 来源 + 同步时间，只读本地、不上传）；弹窗新增**手动**「上报此站点」（原「上报此模板站」）入口：仅在用户点「上报此站点」→ 预览字段 → 点「确认上报」后，才把主机、规范化路径（不含查询串）、品牌/厂商标识与下载入口审计计数经现有反馈 Worker（同一 `/send` 接口）发到作者邮箱，不自动发送、不新增权限 / 第三方 / 请求目标；新增**搜索结果页站点徽章**（`src/data/serp-labels-config.js`、`src/domain/serp-labels/`、`src/app/content/serp-labels/`）：仅在已收录搜索引擎的结果页本地读取结果链接与标题文本，按本地名单 / 域名仿冒 / 标题是否声称官网给出只读徽章（不打开结果页、不落盘、不上传）；点徽章上的「上报此站点」才对该结果主机触发一次既有 RDAP / ICP 查询（同第 2 项，本线 ICP 默认关闭，可在设置开启），并须在面板内**再次**点「上报此站点」才经同一反馈 Worker `/send` 发送注册域、落地页路径（不含查询串）、信号类别、品牌标识与上述查询结果（不含标题、摘要、HTML、Cookie）；维度重排、三组共享评分上限、判据与设置页文案、自动学习下载黑名单的文件名解码与保留扩展名截断修正、条目中新增的来源落地页路径（仅主机与路径，不含查询串 / hash，最多 120 字符，只作本机展示、不参与匹配）只改本地评分与本地记录显示。**不新增权限（仍 7 项 API 与 `<all_urls>`）、不新增第三方、不新增上送字段、不新增本地存储键**。）。**上一版说明**：v3.22.16（**v3.22.16 无隐私面变化**：本版只扩充随扩展打包的内置名单与本地评分维度——ICP 豁免域名、占位假备案号黑名单、品牌官网与关键词；全部在本机比对，不新增权限、不新增第三方、不新增网络请求、不新增上送字段，也不新增或改动本地存储。）。**上一版说明**：v3.21.16（**v3.21.16 的隐私面变化**：新增本地诊断键 `storage.local.sfOssUnlistedProbe`（仅存清单外 OSS 风格主机名与 Endpoint，最多 30 条，不含完整 URL/路径/query/token，不上传、不参与评分与拦截）；设置新增布尔项 `dlLearnHardBlock`（默认 false，控制自动学习名单中「页面嗅探」低置信条目是否直接硬拦）；共享对象存储桶级条目的自动学习名单过期时间改为 14 天（普通域名仍 90 天）；新增「临时对象存储桶」评分维度，只读取当前页已有的链接/脚本/iframe/meta 地址并在本机解析。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段**。）。**上一版说明**：v3.20.16（**v3.20.16 无隐私面变化**：本版仅调整本机评分规则（规则分值、中档可疑 40 / 危险 80 阈值、可信档案减半向上取整、可信域跳过与组合升级），不新增权限、不新增第三方、不新增网络请求、不新增上送字段，也不新增或改动本地存储。以下为上一版说明：v2.20.16（**v2.20.16 无隐私面变化**：只把「其他卸载工具」改名为「其他清理工具」并新增 4 款工具卡（Glary Utilities 6 Free、Wise Care 365 Free、LightC、Dism++），补充中英双语文案；不新增权限、不新增第三方、不新增网络请求、不新增上送字段，也不新增本地存储。以下为上一版说明：v2.20.15（**v2.20.15 仍不涉及浏览内容**：新增的本地数据只有界面明暗镜像 `localStorage.sfColorResolved`（light / dark）与方案页开关改为标签页级 `sessionStorage.sfPlansTheme`；云端名单元数据增加分发日期 `meta.white.version` / `meta.black.version` / `meta.dist`，同步时读取 `X-List-Version` / `X-Data-Stale` 等响应头（只读响应，不上送任何内容）。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段**。以下为上一版说明：**v2.20.14 的数据面变化只有两处，且都不涉及浏览内容**：① 新增一个**会话级**本地键 `sfDlHolds`（`storage.session`），只存「被暂停的下载 id、到期时刻、来源域名与文件名」，用于「30 秒没选择就自动取消」，关浏览器即失效；② 网络请求**只减不增** —— 「缺备案号」收窄为只对 .cn 判定后，境外站点不再把注册域发给公开备案查询接口。**不新增权限、不新增第三方、不新增上送字段**。以下为上一版说明：v2.19.13（**v2.19.13 无隐私面变化**：本版只动界面 —— 「急救与工具」四个中框左侧补上说明文字、方案卡的说明移进方框与卡片之间、银狐急救的卡片顺序调整，以及「应急处置方案参考」跟随扩展明暗（新增的 `ui/plans/theme.js` 随扩展打包、只读 `localStorage`、不发起任何请求）。**不新增权限、不新增第三方、不新增网络请求、不新增上送字段**；新增的本地存储只有一个页面级键 `localStorage.sfPlansTheme`（方案页自己的明暗覆盖，设置页从不读写）。以下为上一版说明：v2.19.12（**v2.19.12 无隐私面变化**：把 Chromium 线冻结前的界面改动整体移植过来 —— 「急救与工具」的四张入口卡、「应急处置方案参考」21 篇中英双语方案页、「其他急救工具」12 件工具（含 Emsisoft Emergency Kit、Microsoft Safety Scanner、Trellix Stinger）、首次安装时的「先确认安装方式」提示。新增的下载目标只有这 10 件工具的官方域名，**仅在你点击按钮时请求**；方案页与英文译文都是随扩展打包的本地文件，不发起任何请求、不读取浏览记录。新增的本地存储只有一个布尔键 `storage.local.sfEnvPromptPending`（首次安装后是否还需弹那条提示），点确定或取消即写为 `false`，只有一个 true/false，不含 URL / 时间 / 设备或任何浏览信息。**不新增权限（仍是 7 项 API + `<all_urls>`）、不新增第三方、不新增上送字段。**以下为上一版说明：v2.17.12（本版把 v1.17.12 停用的**扩展内更新检查**恢复了，只保留 **Firefox Add-ons** 一条公开接口通道：「自动检查更新」**默认开启**（每 6 小时向 `addons.mozilla.org` 读一次公开版本号，可一键关掉），「检查到更新时发送系统通知」默认关闭 —— 后者只允许本机弹一条通知，本身不产生任何请求。手动点「从 Firefox Add-ons 检查更新」时才会请求 `https://addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/` 读 `current_version.version`，**只读公开版本号，不上送任何本地数据、不下载安装包**。涉及的存储键是原有的 `storage.local.sfAutoUpdate`（时间 / 最新版本号 / 本机版本号 / 是否有新版）、`sfAutoLastRunVer`（上次成功检查时间）与 `sfNotifiedVersion`（已提醒过的版本号），以及 `storage.sync` 的 `autoCheckFirefox`（默认 `true`，缺键按开）/ `notifyFirefox`（默认 `false`）；`autoCheckGithub` / `notifyGithub` 与更早的 `autoCheckUpdate` / `notifyOnUpdate` 已不再读写（GitHub 更新通道随「本地版」一起下线，见 §4.3）。**权限仍是 7 项 API + `<all_urls>`，一项没加**（本线不使用 `management`，也不判断「商店安装还是开发人员模式」）。**v1.17.12 曾停用这一整块功能**，本版恢复为一条通道；停用与恢复都不改变检测、拦截结果。下面这段是历史版本的完整说明：关于页新增两枚**默认开启**的自动开关——「自动检查更新」（每 6 小时读一次公开版本号）、「自动更新」（每天同步一次云端名单），它们是本扩展**唯一不等你点击**的周期请求，关掉即不再发起，详见 §4.4；（2026-11-29 晚补充：这两项在**浏览器启动时**会按「上次成功时间」补跑一次，**每次打开设置页**也会向后台问一句「到点了没」—— 都是同一道闸门的又一次触发机会，不增加请求次数、不新增权限、不新增第三方、不上送任何字段，只多两个本地时间戳 `sfAutoLastRunVer` / `sfAutoLastRunCloud`；「稍后」改为仅本次页面内记忆，**不再写任何存储**）；v1.14.10 只修了**内置官网表里的一条数据**（希沃白板条目字段错位，已与同品牌另一条合并）和**一句本地控制台日志**（不再对空字段打内容为空的告警）——权限、第三方、网络请求、上送字段、本地存储键**全部没有变化**，判定与拦截结果也不变；下面这段仍是 v1.14.9 起的完整说明。**权限仍是 7 项 API + 1 项主机权限，没有新增存储项，也没有新增任何上送字段；但相对上一份公开版本（v1.13.9），新增了一个第三方 Cloudflare Turnstile（人机验证），反馈接口的鉴权方式也整体换掉了**。这一版把此前文档里 `v1.13.10`–`v1.13.15` 六个**从未合法发布**的版本号所对应的改动全部并入，逐项说明如下。① **反馈接口改为共享密钥 + HMAC-SHA256 签名**：扩展端用内置密钥对「路径 + 毫秒时间戳 + 请求体」算一次签名，放在 `X-SF-Sig` / `X-SF-Ts` 两个请求头里，Worker 用只有服务端知道的 `SECRET_DATA` 复算并比对，时间戳须在 ±5 分钟内。这把密钥随扩展包分发、解包可见（与内置的云端名单 API Key 同一性质），不含任何用户信息，作用只是让没有密钥的脚本与网页无法调用该接口。② **人机验证（Cloudflare Turnstile，服务端开启时）**：点击发送后，扩展会嵌一张由作者 Worker 提供的验证页（`GET /challenge`，同域 `api.silverfoxblocker.dpdns.org`），该页再去加载 Cloudflare 的验证组件；**Cloudflare 因此会看到你的 IP 与常规请求头，但看不到你填的正文与联系方式**（正文要等验证通过后才由扩展单独发出）。通过后得到的凭据单次有效、5 分钟过期，不落盘、不进邮件正文、不写日志。验证过不了（组件加载失败、超时、服务端没配好）时**不再等于发不出去**：请求会带一个布尔标记 `turnstileFallback: true` 走降级通道，每 IP 每天 3 次（作者可配，最高 60），服务端只记一条「降级放行」用于统计。③ **失败提示与诊断**：发送失败时的提示改为固定版式，并按失败阶段分层显示；在**主请求失败、且同址 `HEAD` 探测也不通**时，会额外发**最多一次**公共 DNS-over-HTTPS 查询（`dns.alidns.com`，不通退 `cloudflare-dns.com`，各 2.5 秒），查询对象**只有反馈接口自己的域名**，不带 Cookie、不带标识、不落盘。失败提示里会显示**本机扩展 ID**，该值只渲染在设置页上，不随任何请求外发。④ **服务端 CORS 白名单支持 `*` 通配**（`chrome-extension://*`，默认放行任意扩展来源），被拒的 403 也回显 `Access-Control-Allow-Origin`（只回显 Origin 与 `Vary`，不返回任何名单数据）。这是服务端行为，不影响你的设备。⑤ **`GET /list` 增加 5 分钟缓存**：同一份名单在 5 分钟内被多次请求时，Worker 直接返回缓存副本，不再向 GitHub / Gitee 重复拉取；KV 里存的就是那份**公开名单文件本身**（与云端仓库内容相同），不含 IP、不含扩展 ID、不含任何与你有关的信息，最长留存 24 小时后自动过期，只用于「上游故障时还能把旧副本发给你」。⑥ **人机验证的等待窗口由 12 秒放宽到 30 秒**，第一次超时只显示「点击重试」，最多重试 1 次（合计 60 秒），两次都超时才降级为 3 次/天。**这只是等待时间变长**：请求目标、请求次数与上送内容都没有变化，重试仍然只加载 Cloudflare 的验证组件。⑦ **版本号只认 `manifest.json`**：本文件的「适用版本」与 README 的「当前版本」都跟随它，不再凭记忆或按文档推算。上一版（v1.13.9）：上一版（v1.13.9）：**权限没有增减**，仍为 7 项 API 权限 + 1 项主机权限，没有新增第三方、没有新增网络请求、没有新增数据外发。改动集中在**下载闸门的判定方式**：① 你在「继续下载」时记下的放行条目，从「完整 URL、整个会话、全局有效」改为「`host + path`、10 分钟后失效、只对当时那个标签页生效」，键值只存在**本会话内存**里，不落盘、不上传；② `blob:` / `data:` 形式的下载补上 MIME 与文件名兜底（`application/zip`、`application/x-msdownload` 等），只用于判断「这条下载是否属于高危文件类型」，不读取文件内容、不发起请求；③ 取消下载后复查条目状态，被第三方下载器接走时不再显示「已拦截」。**新增一个本地存储键 `sfDlUnattributed`**：把「走完全部判定却未被任何规则接住」的高危下载记下来（URL、载荷主机、来源、判定等级、发起者扩展 id），**上限 20 条、仅存本机、不上传、不参与任何判定**，只为事后定位「为什么没拦住」；随「清空统计」一并清除。上一版（v1.13.8）：**权限没有增减**，仍为 7 项 API 权限 + 1 项主机权限，也没有新增任何第三方、没有新增任何网络请求、没有新增任何数据外发、没有新增任何存储键。变化只在**本地下载状态的操作方式**：命中分析闸门或「每站首次确认」时，不再 `cancel` + `erase` 之后重新发起一次下载，而是用 `chrome.downloads.pause()` 暂停**同一条**下载、你点「继续下载」时用 `resume()` 续传。全程只操作浏览器下载列表里的状态位，不读取文件内容、不写入新文件、不产生新请求；待确认队列（`storage.session`，关闭浏览器即清空）里多记一个本条下载的数字 id，仍是原有键、不新增存储项。新增的两条页面内提示（「已被下载器接管」「安全检查通过，已继续」）与系统通知上的两个按钮均为本机生成、不外发。上一版（v1.13.7）：**权限没有增减**，仍为 7 项 API 权限 + 1 项主机权限，也没有新增任何第三方、没有新增任何网络请求、没有新增任何数据外发。变化只有一处**本地交互与写入时机**：设置页「社区维护的本地黑名单」里的五个「立即更新」按钮，现在会先把你在这个区块勾选的开关状态（社区名单总开关 + 五份名单的子开关 + HaGeZi 名单版本，共 6 个键）写入 `chrome.storage.sync`，再发起抓取——等价于点一次「保存设置」，但只写这 6 个键，不触碰白名单、自定义名单、评分权重、外观等任何其它设置，也不是新增的存储项（这 6 个键本来就在设置里）；不点这个按钮就不会有任何写入。数据仍然只存在浏览器本地，不上传、不外发。上一版（v1.13.6）的变化在**本地域名仿冒的评分规则**：把仿冒检测拆成「精确匹配」与「重排 / 插字 / 分片拼接变体」两条独立判定线（取最高分并短路，变体分支没有独立开关、随「域名仿冒」维度），新增「数字形近」判定（把域名里的数字当作字母的多种读法，只有与品牌词等长且非数字位逐字相同才命中），并修掉四个既有判定缺陷（形近折叠吃掉数字、剥词缀的严格比较、typo 结构护栏造成的漏检、窗口拼接对「品牌词 + 站点性质词」的误伤）；缓存淘汰由「整表清空」改为 LRU 单条淘汰；仿冒判定对「通用行业缩写 + 裸域」（如 erp.com）不再计分；并适配 ICP 备案查询接口的改版（「无备案」由 200 文案改为 HTTP 404）与应答延迟差异（有备案约 200ms、无备案要 8~10 秒），查询改为两个原有接口对冲并发、权威结论可能晚于首屏判定到达；仍然只查原来那两个公共接口，没有新增请求目标、没有新增任何存储。以上全部只读内容脚本**已经在读取**的域名与页面内容，不新增外部请求、不新增存储项。另修正三处**本地评分误报**（下载文件名里的 `.msi` 扩展名被当作品牌词、路径段 `android` 被当作品牌词、`office` 作为通用名词参与拼接判定），只调整判定规则，不涉及任何新的数据采集、请求或存储。「发送反馈到作者邮箱 / 名单上报」在**失败后**会额外向同一接口发一次 `HEAD` 探测（用于区分「网络不通」与「跨域被拒」），只在失败时发生、无请求体、不新增目标地址；失败提示里会显示**本机扩展 ID**，该值只渲染在设置页上，不会随任何请求外发。上一版（v1.12.6）新增的 8 个「诱导下载 / 灰产推广」维度与 v1.11.6 引入的三层「例外」放行层语义均不变，见 §3.3）））

**2026-11-29 补充**：关于页新增第三枚开关「**检查到更新时发送系统通知**」（**默认关闭**；v2.17.12 起按通道拆成 `storage.sync.notifyGithub` / `notifyFirefox`，旧键 `notifyOnUpdate` 不再读写）。它只控制本机的一条系统提醒（`chrome.notifications`，用的是原本就有的 `notifications` 权限），**不发起任何请求、不上送任何字段、不新增权限、不新增第三方**；同一版本只提醒一次（`storage.local.sfNotifiedVersion`），点通知只打开本机「关于」页。同日还修了一处**纯本地**的显示问题：扩展重载 / 浏览器重启后，工具栏的「新」字红点会按 `sfAutoUpdate` 里缓存的版本号自动还原（只读本地，不联网）。详见 §4.4 与 §5。

**2026-11-29 晚：端点跟随兜底**：下载 token 出现两段式（`payload.signature`）后，本地解码可能失效，因此「解析器跟随」在**原已声明的行为**上补了一条等效实现：当页面上的下载地址只是跳转端点、且本地解不出目标时，扩展会在后台对**该端点 URL** 发起一次 GET（`credentials: 'omit'`，不带 Cookie，6 秒超时，同一 URL 60 秒内只一次），只读取重定向后的最终地址（`response.url`），拿到响应即取消响应体，**不下载、不保存、不解析任何文件内容**。该行为受设置项「运行时取链探测（解析器跟随）」控制，关闭后不会发出任何此类请求。**权限（仍是 7 项 API ＋ `<all_urls>`）、第三方、上送字段均无变化**；写入本地黑名单的仍只是域名。
**2026-11-29 晚：自动学习统一入口**：把「自动学习的下载黑名单」的四条写入路径合并为一个入口，新增**纯本地**的 URL 参数解码（`?url=` / `?u=` 与 base64 token），用于识别「同源跳转端点背后真正的分发域」。解码只针对**已经出现在页面或下载项里的地址**，不发起任何请求、不连接任何服务器；写入的仍只是域名。**权限（仍是 7 项 API ＋ `<all_urls>`）、第三方、请求目标、上送字段均无变化**；拦截与放行判定不变。本地新增一个自我诊断用的 `storage.local.sf_dl_learn_log`（最近 40 条「学了什么／为什么没学」，不上传、可随时清除）。
**2026-11-29 晚（v1.16.12）跳转探测修复**：只改动本机「危险页跳转端点跟随」的判定细节 —— 新增 `webRequest.onBeforeRedirect` 观察（读 302 的 `redirectUrl`）、同注册域命中不计入载荷、探测标签的下载项优先读 `finalUrl`。**不新增权限（仍是 7 项 API ＋ `<all_urls>`）、不新增第三方、不新增请求目标、不上送任何字段**；`onBeforeRedirect` 只取跳转目标地址，不读取、不记录任何响应头或响应体。行为上只影响「自动学习的下载黑名单」记哪个域名（从「落地页自己」改为「真实载荷域」），拦截与放行判定本身不变。
**2026-11-29 晚（v1.16.11）反馈渠道标识 ＋ Android 通道门槛**：① 邮件反馈的请求体新增 `client`（本线为 `firefox`）与 `clientVersion`，并在正文末尾自动追加 4 行「渠道 / 扩展版本 / 判据」，只为区分反馈来自 Firefox 线还是 Chromium 线。渠道来自本仓库源码常量并经 `runtime.getURL` 前缀与 `manifest.background` 形态交叉校验，版本取自本机 `manifest.json`；**不含浏览器版本、操作系统、语言或 UA，也不含任何网页内容**；界面不可见、无开关、不读设置，不点「发送」就不产生。② `browser_specific_settings` 增加 `gecko_android.strict_min_version: "142.0"`，仅用于声明 Android 通道的最低版本（该字段自 142 起才被识别），桌面端仍是 140.0。**权限、第三方、请求目标、拦截判定与本地存储键均无变化。**
**2026-11-29（v1.16.10）跨浏览器版本**：本版唯一的目的，是让 **Mozilla Firefox 140+ 也能安装**。**本版本属于 Firefox 专用线**：与 Chromium 线（`SilverFoxBlocker` 仓库）硬隔离，本仓库只发布 Firefox 包，`manifest.json` 只写 `background.scripts` 并保留 `browser_specific_settings`（固定 ID、`strict_min_version 140.0`、Android 通道 `gecko_android.strict_min_version 142.0`、数据声明）；对 Edge 用户的行为没有任何变化** —— 检测、拦截、下载闸门、名单、更新与通知逐项与 v1.15.10 一致。数据面同样没有变化：**没有新增权限（仍是 7 项 API + `<all_urls>`）、没有新增第三方、没有新增请求目标、没有新增上送字段**；反而**删掉了两个** —— `apihz` 备案接口的公开演示凭据（原为 ICP 核验的第二源，现已停用，实际只剩 `uapis.cn`），以及全部第三方公共反代 `gh-proxy.com` / `ghfast.top` / `ghproxy.net` / `ghproxy.cc` / `geekertao` 系（社区名单改走 jsDelivr 与 `raw.githubusercontent.com` 官方源；云端名单兜底只留 GitHub raw 与 Gitee raw；「检查更新」当时只留 GitHub 直连、`api.github.com` 与 Gitee；其中 `gh-proxy.com` 后来作为「检查更新」读取 release JSON 的一级恢复，只用于版本号查询，社区名单与云端名单仍不经任何公共反代，见 §4.3）。Firefox 侧有三处**只会更保守**的默认值：① **ICP 备案核验默认关闭** —— 把当前页域名发给第三方，按 AMO 的定义属于浏览活动（browsingActivity），必须由你主动开启，Chromium 维持默认开启；② **系统通知不带按钮** —— Firefox 不支持 `buttons`，改为点击通知本体打开本机「关于」页；③ 新增一条「网站访问权限未授予」提示条 —— Firefox 允许你随时撤销「访问所有网站」，撤销后扩展不再向页面注入脚本，设置页与弹窗里会出现这条提示，点它才在你的点击手势里调用 `permissions.request`，不点不发起任何请求、也不读取任何页面。manifest 新增 `browser_specific_settings.gecko`：固定扩展 ID `silverfoxblocker@silverfoxblocker.dpdns.org`、最低版本 140.0（`data_collection_permissions` 自 Firefox 140 起才被识别，下限必须与之一致，否则声明不生效）、数据声明 `required: ["none"]` / `optional: ["browsingActivity"]`，该字段本身不含任何用户数据。**扩展仍然不加载、不执行任何远程代码**：Firefox 上云端与社区名单同样只是域名字符串数据，取回后只做本地比对。详见 §4.4 与 §5。

---
## 一、概述

本扩展的**检测、评分、名单比对与拦截全部在你的设备上完成**；不建立账号、不向分析平台上报数据，**不保存、不上传任何浏览历史**（评分时只读当前这一页的 URL 与 DOM）。默认开启的 RDAP 域名年龄查询只发送**注册域名**（例如 `example.com`，不含路径与参数）；ICP 备案核验自 v3.24.16 起在本线也**默认开启**（只发送域名，可在「设置 → 检测维度」关闭，关闭后零请求）。「解析器跟随」只在**已被判危**的页面上、在后台用只读请求跟随该页自己的跳转端点（不打开标签页、不触发下载，见 3.1④）。除此之外，只有你**主动开启**的威胁情报源 / 社区名单、**主动点击**的云端名单同步、工具下载、反馈与名单上报，才会产生对应的外部请求。

**请特别注意用户主动提交的数据（「名单上报」自 v1.6.1 起提供，未改动其数据范围）**：点击「发送反馈到作者邮箱」或「发送白/黑名单到作者邮箱」时，你填写的文字会发送到作者自建的后端并通过邮件送达作者，邮件中会包含来源 IP；不点击不会自动发送。完整的请求目标与内容见下文。

---

## 二、本地完成的部分

以下能力运行时**不产生任何外部请求**：

- 页面结构、下载入口、话术特征的采集与加权评分（`rules/analyzer.js`）；
- 官方域名表、恶意域名、可疑 TLD、话术词表等内置特征库（`rules/iocs.js`）；
- **六类名单的查表比对**（云端 / 扩展内置 / 自定义，各有黑、白两份）——包括优先级判断、域名后缀回溯、通配符与「主机名/路径」匹配。云端名单同步是一次性 GET，同步之后的判定全在本地；
- **三层「例外」的查表比对**（2026-11-23 起：云端 / 扩展内置 / 自定义）——用来把被名单误伤的站点放回来，规则同样是纯字符串、纯本地比对。自定义例外只写在本机（`storage.local` 的 `exceptionDomains`），云端例外随 `whitelist.json` 的 `exceptions` 字段一次取回（见 §3.3），内置例外随扩展打包；
- 下载拦截、跳转链追踪、拦截浮层与提示；
- **下载授权与「用户手势」判定**（2026-11-23 起）：内容脚本在你真实点击 / 回车时向本扩展后台发一条消息（只含「发生了一次点击」的时间戳，以及被点元素上的链接地址、主机名、文件名——用于判断这次下载是不是你点的），后台只在内存 / `storage.session` 里做比对，**不写日志、不上传、不落盘**；页面脚本用 `a.click()` 合成的事件不算手势；
- **「每站首次确认」名单**（2026-11-23 起）：只在本机记「哪些站点的第一次可执行文件下载已经问过」，见第五节；
- 判定为「用户意图」而放行时的左下角轻提示（纯本地 UI，10 秒自动关闭）；
- 社区黑名单的比对（名单下载是一次性的 GET，比对本身全在本地）；
- 防护统计、界面设置、配置导入导出；
- 情报查询结果与评分结果的短期内存缓存（10 分钟）；
- API Key 的 AES-GCM 加密 / 解密（`crypto-helper.js`）：在扩展页面与后台 SW 内完成，不联网；三个需 Key 的情报源（VirusTotal / Google Safe Browsing / FoxAPI）现在都只以密文落盘。

---

## 三、自动发出的网络请求

### 3.1 辅助核验（① RDAP 默认开启；② ICP 默认开启，可关；④ 仅已判危页面）

**① 域名年龄查询（RDAP）**
为判断站点是否新注册（银狐常用新域名投递），扩展只把**注册域名**（例如 `example.com`，不含路径、参数、页面内容）发给公共 RDAP 服务（`rdap.org` 及各注册局）。不携带任何个人信息。

**② ICP 备案核验（默认开启；可在「设置 → 检测维度」一键关闭）**
当页面出现备案号需要核实、或 **.cn 站点**查不到备案标识、或 **.cn 站点**已被判域名仿冒时，扩展才把**域名**发给公开的备案查询接口 `uapis.cn`。**境外（非 .cn）域名不会被送去查询** —— ICP 备案是境内注册域名的法定义务，境外站本来就不需要备案；「缺备案号」也只在 .cn 域名上算一条弱信号（非 .cn 仿冒站的对应 18 分已并入「域名仿冒」权重，总分不变）。

> **2026-12-25（v3.24.16）起与 Chromium 同口径**：`icpApiVerify` 默认 `true`。把当前页 / 结果主机域名发给 `uapis.cn` 属 `browsingActivity`，已由 manifest 的 `data_collection_permissions.required = ["browsingActivity"]` 如实声明（RDAP 原本即默认外发域名）；可在「设置 → 检测维度」关闭，关闭后不会发起任何 ICP 请求。`cn.apihz.cn` 自 2026-11-29 起**已停用**（`ICP_PROVIDERS` 中 `enabled: false`，公开 demo 凭据不适合随包分发），两线实际只走 `uapis.cn` 一个端点。

**③ 页面自身的资源解析**
为识别脚本跳转、内嵌直链、`.txt` 隐藏地址、meta refresh 等伪装投递，扩展会在**你所访问页面的上下文内**，对该页面已引用的资源发起有限的读取（同源或该页面原本就会访问的地址）。这类请求：只用于本地判定；不发往本扩展的运营方；跨域时不携带 Cookie / 登录凭据；不收集、不上传任何信息。

**④ 解析器跟随（「运行时取链探测」，2026-11-20 起，仅对已判危页面，可在设置中关闭）**
银狐常见的投递方式是「同源跳转端点」：页面上的下载按钮指向本站一个 `/go/`、`download.php?id=…` 之类的地址，真正的载荷域藏在它的 302 跳转里，DOM 上看不到、hover 也看不到。为验证这类端点，扩展会在**已判定为危险、且下载入口已被禁用**的页面上，在后台对该端点发起一次**只读 fetch 请求**（`credentials: 'omit'`、`redirect: 'follow'`；每页最多 2 个、6 秒超时、同一地址 1 分钟内只探一次），**不打开任何标签页、不导航、不把响应体写入磁盘**（拿到响应头即取消响应体并中止），只读取重定向后的最终域名，命中后写入本机「自动学习下载黑名单」。

- **没有新增任何第三方**：请求发往的仍是**该页面自己（同注册域）**的地址；若它跳转到别的域名，那个域名收到的也只是一次只读请求，扩展不额外附带参数、标识或本地数据（不带 Cookie / 登录凭据）。
- **扩展不上传任何东西**：结果只写进本机 `chrome.storage.local`，不发给作者，也不进任何请求体。
- **可关闭**：在「设置 → 拦截行为」关掉「运行时取链探测」后，不再发起任何跟随请求、不打开任何标签页（内容脚本与后台各判一次该开关）。

**⑤ 压缩包文件头探测（2026-12-24 起）**
为核实页面上的「加密压缩包」是否真的是带密码的压缩包（不再仅凭整页「解压密码 / 提取码」文字判断），扩展只对页面自身**直链**指向的压缩包（跳过网盘与内网 / 本机地址，每页最多 3 个）由后台向该地址发一次**带 `Range: bytes=0-511` 的 GET**：不带 Cookie / 登录凭据、不带 Referer、1.2 秒超时，读到前 512 字节即取消剩余响应体；**不下载整包、不写磁盘、不上传**，只在内存里读取 ZIP / RAR / 7z / GZIP 文件头与加密标志用于本机判定。返回的不是压缩包（魔数不符）即不命中。

> 命中任意一份名单时会直接短路判定，上述 RDAP / ICP 请求**不会发生**；④ 只在页面**已判危**之后才触发，关掉「运行时取链探测」开关即完全停止。

### 3.2 默认关闭（需要手动开启）

| 情报源 | 发出的数据 | 说明 |
|---|---|---|
| VirusTotal | 域名的 base64url 或 URL 的 base64url（作为查询 ID） | 使用你自己的 API Key；不上传页面内容或文件 |
| Google Safe Browsing | **完整页面 URL**（v4 Lookup API 的查询方式） | 使用你自己的 API Key；命中只作「疑似」提示 |
| URLhaus | 域名、当前页面 URL | 公开接口，无需 Key |
| NetAPI | 域名 | 公开接口，无需 Key |
| 银狐防护云端名单（FoxAPI） | 域名（`/v1/domain/lookup`） | 使用你自己的 API Key；合作者 Yinbo 维护的云端官网/信任名单。**不显示横幅**，只用于本地评分：`official:false` 时 +45 分，`official:true` 时不影响本地判断。扩展侧每秒最多 1 次、单域名缓存 10 分钟，只取回 `official / matched / source` |

> 提示：上述服务由各自厂商运营，其数据处理受其隐私政策约束。若你极度在意 URL 外泄会导致隐私泄露，请勿开启 Google Safe Browsing，也请注意 URLhaus 会收到当前页面 URL。

**社区黑名单更新（默认关闭，需先开总开关）**
开启后，扩展会按天（或手动点击「立即更新」时）从 jsDelivr / fastly / gcore / testingcf / raw.githubusercontent.com 等镜像**下载**公开名单文件（第三方公共反代自 2026-11-29 起停用）（OpenPhish、PhishDestroy、HaGeZi's TIF、uBlock Origin - Badware risks、Dandelion Sprout's Anti-Malware List）。这是单向 GET，**不上传任何内容**，也不包含你的访问记录。

点击某份名单的「立即更新」时，扩展会**先**把本区块的开关状态（总开关 + 五份名单子开关 + HaGeZi 名单版本共 6 个键）写入 `chrome.storage.sync`，再发起下载——等价于点一次「保存设置」，但只写这 6 个键，不触碰白名单、自定义名单、权重与外观，也不会因此产生任何额外请求。

### 3.3 云端黑 / 白名单同步（手动点击，或由「自动更新云端名单」每日一次）

这是由作者维护的名单（v1.6.1 起提供，v1.7.2 增加 Gitee 兜底通道），作者会不定时更新。触发方式有**两种**，发出的是**同一组请求**：① 在「关于」页点击「从云端更新名单」；② 「关于」页的「**自动更新**」开关（**默认开启**，每 24 小时一次，详见 §4.4）。两种方式都会并行发起两次 GET：

> 〔口径更正，2026-11-30〕本节原文为「**但浏览器扩展端不会自动定时同步**：只有在『关于』页点击『从云端更新名单』时，扩展才会并行发起两次 GET」。这句话在 2026-11-28 增加「自动更新」开关（默认开启、`chrome.alarms` 每 24 小时调度）之后**已经不成立**，且与本文件 §4.4、§7、§8.1 自相矛盾，现予更正。

```
https://api.silverfoxblocker.dpdns.org/list?type=white&_=<时间戳>
https://api.silverfoxblocker.dpdns.org/list?type=black&_=<时间戳>
https://api.silverfoxblocker.dpdns.org/list?type=gray&_=<时间戳>
```

- **发出什么**：只有查询参数 `type`、缓存规避用的时间戳，以及一个随扩展分发的只读 `X-API-Key`（用于接口鉴权，**不是你的身份标识**）。**不发送你的浏览记录、本地名单、设置、设备标识或任何个人信息**。
- **收到什么**：作者维护的域名清单（纯数据，不含代码）。自 2026-11-12 起，白名单文件还可附带一份「品牌词 → 正确官网」映射（`correct_sites`），同样是纯数据，仅用于拦截浮层的「访问正确的页面」按钮，不参与放行 / 拦截判定；自 2026-11-23 起，白名单文件还可附带一份 exceptions（云端例外：可推翻云端黑名单的放行规则），同样是纯域名数据，在本地参与放行判定。Worker 实时从作者的私有 GitHub 仓库读取后转发；GitHub 不可达时改从作者的私有 Gitee 镜像仓库读取同一份文件（此过程完全发生在服务端，你的浏览器不直接访问 Gitee）。响应经清洗校验后整体覆盖写入本机 `storage.local`，任一份失败则两份都不写入。
- **日志**：该 Worker 开启了 Cloudflare 调用日志，因此服务端可能记录请求时间、来源 IP 与请求路径；日志中不含有你填写的内容。
- **备用通道（仅当上述接口不通时）**：会改为从公开仓库（GitHub 的 `raw.githubusercontent.com`；失败时再改用 `gitee.com` 上的同一份文件；第三方公共反代自 2026-11-29 起停用）GET 一份**加密快照**（`Cloud/*.json.enc`），顺序上始终是「GitHub 优先、Gitee 兜底」。文件本身是密文，只有扩展用内置口令在本机解密后才能得到名单；此请求**不带 `X-API-Key`、不带任何本地数据**；GitHub / Gitee 作为托管方能看到请求方 IP 与所取文件名。解密失败（口令不符 / 文件被篡改）时同步中止，不会把名单清空。

早期上游版本的第三方「云端官方域名库」（`site-directory-cache.pages.dev`）已于 2026-11-01 完整移除，当前版本拉取的是作者自行维护的黑 / 白名单，不含官方站点整库。

---

### 3.4 「访问正确的页面」按钮（点击后也不联网）

拦截浮层上的「访问正确的页面」按钮**不发起任何网络请求**：扩展在本机用「品牌词 → 官网」映射表（内置 `rules/iocs.js` 的 `CORRECT_SITE_CATALOG`，加上云端白名单同步下来的 `correct_sites`）从被拦主机名推断品牌，然后**打开扩展自带的说明页**（`ui/no-correct-site.html`），在页面上列出该品牌全部已收录的官方入口（自 2026-11-18 起不再直接跳转：一个品牌常有多个官网，直接挑一个跳等于替用户做选择；说明页读到的是同一份本地数据，同样不联网）；一条都没收录时，说明页显示「暂未收录」与反馈入口。整个判断在本地完成，不向作者、也不向任何第三方发送被拦域名或其它数据——之后发生的只是你浏览一个普通网页，与直接输入网址没有区别。

---

## 四、由你主动触发的请求

### 4.1 反馈与建议（三个通道）

**① GitHub Issue**：点击「发送反馈到 GitHub Issue」会在新标签页打开项目 Issues 新建页，并把问题类型与正文预填进 URL 的查询参数。这些文字会出现在浏览器地址栏、浏览器历史以及公开的 GitHub Issue 中；请在提交前自行确认内容，不要写账号密码等敏感信息。为防预填参数被浏览器或平台拦掉时丢内容，扩展在点击的同一瞬间把这段文字写入**本机剪贴板**——这是本地操作，不上传、不落盘、不读取剪贴板里的任何旧内容；提示语会告诉你「若标题/正文为空，直接粘贴即可」。扩展本身不向第三方表单服务提交数据。

**①b Gitee Issue（2026-11-28 新增）**：点击「发送反馈到 Gitee Issue」会在新标签页打开 Gitee 上同名仓库的 Issues 新建页，同样把问题类型与正文预填进 URL 的查询参数。Gitee 的新建页要求登录，未登录会先跳到登录页、登录后再跳回；剪贴板兜底与 ① 完全相同（点击时把标题与正文写入本机剪贴板，不上传、不落盘、不回读）。提交后内容会公开在 Gitee Issue 中，同样会留在地址栏与浏览器历史里。

**② 邮件反馈**：点击「发送反馈到作者邮箱」（以及弹窗「上报此站点」→「确认上报」，或搜索结果徽章「上报此站点」→ 面板内二次「上报此站点」）会把 `{ message, contact, client, clientVersion }` POST 到作者自建的 Cloudflare Worker（`api.silverfoxblocker.dpdns.org`）；站点上报的 `message` 只含站点与判定相关字段——弹窗模板站上报为主机、规范化路径（不含查询串）、品牌/厂商标识与下载入口审计计数，搜索结果徽章上报为注册域、落地页路径（不含查询串）、信号类别、品牌标识与域名年龄 / 备案查询结果——不含标题、摘要、HTML、Cookie 或任何个人标识，且必须先经用户预览并确认：

- `message`：问题类型 + 你输入的正文，上限 2000 字符；
- `contact`：你**选填**的联系方式，留空则 Worker 记为「未提供」；
- **构建标识（2026-11-29 起，自动附加、不可关闭）**：`message` 末尾会自动追加 4 行「渠道 / 扩展版本 / 判据」——渠道写明这条反馈来自 **Firefox 线**还是 **Chromium 线（Chrome / Edge）**，版本取自本机 `manifest.json`，判据是运行时读到的扩展地址前缀（`moz-extension:` / `chrome-extension:`）与后台声明形态。三项都是**扩展自身的构建信息**：不含浏览器版本、操作系统、语言或 UA，也不含任何浏览内容。同一份短标识另以 `client` / `clientVersion` 两个字段上送，便于服务端分拣。它不改你输入框里的文字（只在发出的请求体末尾追加）、没有开关、也不读任何设置——点发送就会带上；不愿附带这份标识的唯一做法是不点发送。
- Worker 通过 Brevo（`api.brevo.com`）把正文、联系方式与**来源 IP**（`CF-Connecting-IP`）写进邮件，发往 `feedback@silverfoxblocker.dpdns.org`，再经邮件路由转交作者。邮件会被邮件服务商与作者邮箱留存；
- Worker 用 Cloudflare KV 保存 `rate_limit_{IP}_{日期}` 的提交次数用于限流（每 IP 每天 60 次，24 小时过期），**不把反馈正文存入数据库**。不填联系方式时内容仍是匿名的，但网络层的 IP 依然会出现在邮件与限流键中。
- **人机验证（v1.14.9 起，服务端开启时）**：发送前会先在你点击的位置嵌一张由 Worker 提供的验证页（`GET /challenge`），页面只加载 Cloudflare Turnstile 的官方组件。你在组件里完成的验证由 Cloudflare 判定，它能看到你的 IP 与常规请求头，但**看不到你填写的正文与联系方式**（这些要等验证通过后才由扩展单独发出）。验证凭据（token）随反馈提交给 Worker 并由 Worker 调 `siteverify` 核对，**单次有效、5 分钟后过期**，不写入数据库、不进入邮件正文。验证页在完成或失败后立即从页面移除；不点发送就不会创建它。服务端未开启时这一步完全不存在。

### 4.2 名单上报（v1.6.1 起提供）

在「规则与名单 → 自定义信任域名白名单 / 自定义恶意域名黑名单」页各有一个「发送白/黑名单到作者邮箱」按钮。点击后会：

- **只读取该文本框里的域名**，逐行去空、去重、剥离协议、统一小写，前面加一行「问题类型：自定义白名单 / 自定义黑名单」；
- POST 到与 4.1② 相同的 Worker，复用 `{ message, contact }` 契约，`contact` 为空字符串；
- **不发送**浏览记录、页面 URL、其它设置项、统计、Key 或设备信息；域名过多导致正文超过 2000 字符时会提示分批，不会静默截断；
- 经作者人工复核后，才可能择优并入云端名单；上报不等于立即生效。

> 这些域名是你自己填写的，可能间接反映你常访问或关注的站点。若你不想让作者看到这份清单，**不要点击这两个按钮**——除此之外，本地名单永远不会上传。名单上报与邮件反馈都会在作者侧附带来源 IP。
> 作者**不建立浏览记录、不做用户画像**，也不会把你提交的内容用于检测规则以外的用途；但**必须如实说明**：来源 IP 会随邮件与限流计数到达作者侧，无法避免，上面两句已写明。希望你能把日常使用中遇到的误报、漏报定期反馈给作者——这有助于改进检测规则，作者维护的黑/白名单也得以建立。（本段前半句原文为「作者承诺不会收集用户的历史记录和 IP」，与同段上文的「邮件会附带来源 IP」直接冲突，已于 v1.17.12 更正。）

### 4.3 工具下载与更新源

全部为**用户点击才发生**，扩展不会自动下载或执行任何文件：

- 360 系统急救箱：先读取 `weishi.360.cn` / `baoku.360.cn` 页面探测最新直链，再由浏览器下载 API 从 `dl.360safe.com` 取回；失败时回退到内置备用直链。
- 火绒专杀（无签名版）：在 `down3 / down7 / update / down2 / down-tencent.huorong.cn` 间用 HEAD / Range 探测版本号，再从对应 CDN 下载。
- KVRT：`devbuilds.s.kaspersky-labs.com` 官方固定直链，始终指向最新版。
- AdwCleaner：`adwcleaner.malwarebytes.com` 官方 release 直链，保存为 `adwcleaner.exe`。
- 「其他急救工具」（2026-12-05 起 10 件；2026-12-11 补入 Microsoft Safety Scanner 与 Trellix Stinger，共 12 件）里有 **7 件是官方固定直链**，点按钮即从对应域名下载 —— Kaspersky Rescue Disk（`rescuedisk.s.kaspersky-labs.com`）、Dr.Web LiveDisk（`cdn-download.drweb.com`）、奇安信顽固病毒专杀（`dl.qianxin.com`）、ESET Online Scanner（`download.eset.com`）、F-Secure Online Scanner（`download.sp.f-secure.com`）、HitmanPro（`download.sophos.com`）、Emsisoft Emergency Kit（`dl.emsisoft.com`）；**Microsoft Safety Scanner** 点按钮时由后台先读微软的下载说明页（`learn.microsoft.com`）、再把页面给的 LinkId 跳转（`go.microsoft.com`）跟到底，取到带版本号的文件地址后**从 `definitionupdates.microsoft.com` 下载**（32 位是同版本换 `arch=x86`，两条直链都明文显示、可一键复制）—— 只读那一页与那一次跳转的响应头，不解析你的任何浏览内容；**Trellix Stinger** 直接下载 `downloadcenter.trellix.com` 上的固定文件（64 位为默认，32 位同样明文显示），条款页只作为明文链接；另外 3 件官方只给下载页，点按钮只是**在新标签页打开官网**（Ventoy `www.ventoy.net`、FirPE `firpe.cn`、Dr.Web CureIt! `free.drweb.cn`），扩展不下载任何文件、也不读取页面内容。
- **「在线分析平台」与「反勒索平台」两页（2026-12-05 起，共 22 个站点；2026-12-06 补入 BrewTotal，2026-12-11 补入 Bitdefender 免费解密工具博客页，现为 23 个）只有外链**：点卡片右侧的「打开官网」只是在新标签页打开对应站点（扩展不注入参数、不带 Cookie、不读取页面内容，也不代表扩展向它发起请求）。你在那些站点里上传的样本、填写的邮箱等，均按各站自己的隐私政策处理，与本扩展无关。
- 上述请求不含个人信息；扩展**不会执行、解压或读取**下载到的文件内容。

**普通外链跳转**（扩展只调用 `chrome.tabs.create` 或 `<a target="_blank" rel="noreferrer">`，不注入参数、不读取目标页内容）：
- ~~蓝奏云版本更新镜像 `wwavz.lanzout.com/b01giikddg`~~（**v2.17.12 起随「本地版」下线**；蓝奏云仍用于 SoftcnKiller / SilverFoxCleaner 分享页）
- ~~Gitee 版本更新镜像~~（**v2.17.12 起下线**；Gitee 仍用于仓库与隐私政策镜像）
- Gitee 仓库镜像 `gitee.com/bbjj12345/SilverFoxBlockerforFireFox`（「关于」页的隐私政策与项目仓库两行各附一条，内容与 GitHub 相同、仅域名不同）
- SoftcnKiller 蓝奏云分享页 `free.lanzoux.com`
- 123 云盘 / 迅雷光鸭云盘工具目录
- GitHub 仓库、GitHub Issues、Gitee 仓库与 Gitee Issues
- 爱发电赞助页
- 这些站点有自己的隐私政策与 Cookie；点击后你在其中的行为与本扩展无关。

**「检查更新」按钮（关于页版本行）——v2.17.12 起只查 Firefox Add-ons**

版本行只有一枚按钮，只在点击时发一次请求，不打开任何标签页、不下载安装包：

- **从 Firefox Add-ons 检查更新**：`GET https://addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/`，只取 `current_version.version`。公开接口、无鉴权、无 Cookie、无请求体；Mozilla 侧能看到请求 IP 与时间，扩展不上送任何本地数据。查到比本机新的版本时本页弹「发现新版本」窗，同时给后台发一条内部消息（`SF_UPDATE_NOTIFY`，只在本扩展内传递）刷新工具栏徽标；若「检查到更新时发送系统通知」开着，再由 `chrome.notifications` 弹一条本机通知。请求失败时只提示「查询失败」，不会谎称「无可用更新」。
- **已下线（v2.17.12）**：`从 GitHub 检查更新`（含 `github.com` / `api.github.com` / `gh-proxy.com` / `gitee.com` 四级接力）、`检查环境`（读 `manifest.update_url` 与 UA）、`本地版` 的 GitHub / Gitee / 蓝奏云三个下载入口。原因与本线无关的功能边界有关：Firefox 没有开发人员模式，临时载入的扩展重启即失效，用户装的只能是 AMO 签名版、由浏览器自动更新；再提供「另找新版 / 手动替换文件」既装不上，也会让用户误以为需要自己动手。旧实现按惯例注释保留，**不再发出任何请求**。

> 下拉菜单里的「一键上报网站」只是快捷打开「关于」页，本身不发送任何数据。

### 4.4 两处周期请求：「自动检查更新」（默认开）与「自动更新云端名单」（默认开）

本扩展有**两处**不等你点击、自己发起的周期请求，各自都有开关，**可随时关掉**：

- **自动检查更新（一枚，默认开，v2.17.12 起）**：关于页「版本」行的开关，默认 `true`（存储里缺这个键也按开处理）。打开时每 **6 小时**向 `GET https://addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/` 读一次 `current_version.version`。**只读公开版本号**：不上传任何本地数据、不带键值、不下载安装包；Mozilla 侧能看到你的 IP 与请求时间。查到新版本时在工具栏图标显示「新」字，并写 `storage.local.sfAutoUpdate`（`{时间, 最新版本号, 本机版本号, 是否有新版}`）供「关于」页提示与弹窗；`sfAutoLastRunVer` 记上次**成功**的时间（失败不记，下个周期还会再试）。浏览器启动时若距上次成功已超过周期的 90% 会补跑一次；打开设置页时页面向后台问一句「到点了没」（内部消息，不联网），没到点就跳过，因此多开几个设置页不会增加请求次数。**关掉后一个请求都不发**，`alarms` 里也不再为它排任务；工具栏「新」字也会在下次唤醒时按真实版本还原。
- **检查到更新时发送系统通知（一枚，默认关）**：纯本机提醒，**不发起任何请求、不增加任何上送字段**。开着时，只要查到比当前更新的版本（后台自动检查或你手动点按钮），就由 `chrome.notifications` 弹一条本机通知（标题写最新版本号、正文写当前版本号）。Firefox 的通知不带按钮，点通知本体只打开本机「关于」页。**同一版本只提醒一次**（`storage.local.sfNotifiedVersion`），装上该版本后这条记录自然失效；关掉就一条都不弹，也不读写该键。
- **自动更新云端名单**（开关名「自动更新」，默认开，每 24 小时一次）：用 `GET https://api.silverfoxblocker.dpdns.org/list?type=white|black` 拉取与手动同步**完全相同**的两份公开名单（请求头带内置的 `X-API-Key`，与手动同步同一把密钥，随扩展包分发、不含任何用户信息），写入 `chrome.storage.local` 的 `sfCloudWhite` / `sfCloudBlack` / `sfCloudCorrect` / `sfCloudException` 与同步元数据 `sfCloudListMeta`（多一个 `auto: true` 标记）。请求经 Cloudflare，因此 Cloudflare 调用日志里会有来源 IP，与手动同步时完全一样；名单本身是公开数据，不含任何关于你的信息。**失败就整轮跳过**（两份名单同时成功才写盘，不会出现半新半旧），下个周期再试。
- **自动更新云端名单**的开关状态存在 `chrome.storage.sync` 的 `autoCloudUpdate` 布尔键里（默认 `true`，老版本升级后没有该键时按默认值处理）；关掉开关时后台闹钟只是空转一次就返回，不产生任何网络请求。**更新检查的开关**存的是 `autoCheckFirefox`（默认 `true`）与 `notifyFirefox`（默认 `false`）；已下线的 `autoCheckGithub` / `notifyGithub` 不再读写，v1.17.12 之前的旧键 `autoCheckUpdate` / `notifyOnUpdate` 不再读写，残留旧值不影响任何行为。
- 这两个周期从扩展安装 / 浏览器启动后开始计时（云端名单首次延迟 5 分钟，版本号查询首次延迟 2 分钟），周期本身写在 `chrome.alarms` 里，由浏览器调度；浏览器关闭时不运行。手动点按钮的行为、请求目标与频率不受开关影响。

---

### 4.5 搜索结果页站点徽章与「上报此站点」（2026-12-25 新增）

- **只在本地判定**：扩展在已收录搜索引擎的结果页（Bing / Google / 百度 / 搜狗 / 360 搜索 / DuckDuckGo / Yandex / Yahoo / Ecosia / Startpage / Brave）读取结果条目的链接、展示 URL 与标题文本（不打开结果页、不抓取结果站点），按「本地名单 / 域名强仿冒 / 标题声称官网但主机非该品牌官网」给出只读徽章；白名单 / 黑名单 / 强证据之外的结果不显示徽章。读取的标题与链接只用于本次页面内的判定与展示，不写入存储、不上传。
- **徽章上的「上报此站点」**：第一次点击只展开本页面板，并对**该条结果的主机**自动发起一次既有的域名年龄（RDAP）与 ICP 备案查询（与 §3.1 同一接口、同一开关；只发送该结果的主机名 / 注册域，11 秒超时，不发送当前搜索词、标题或页面内容）。
- **二次点击才发送**：在面板里再次点「上报此站点」后，才把以下纯文本经与 §4.1② 相同的 Worker `/send`（同一 HMAC 签名与可选人机验证）发给作者：注册域、落地页路径（不含查询串 / hash）、信号类别（黑名单 / 白名单 / 仿冒 / 标题声称）、品牌标识、域名年龄与备案查询结果；**不含**搜索结果标题、摘要、HTML、Cookie 或任何个人标识。不点第二次不会发送任何上报内容。
- **不新增**：无新增权限、无新增第三方、无新增请求目标、无新增本地存储键；结果标题与 URL 不落盘。

## 五、本地存储了什么

| 位置 | 内容 | 说明 |
|---|---|---|
| `chrome.storage.sync` | 开关、权重、灵敏度、自定义关键词、界面偏好、情报源配置 | 由**浏览器账号**同步机制决定是否跨设备同步，**不经过作者服务器**；卸载扩展后本机副本被清除 |
| `chrome.storage.sync` | VirusTotal / Google Safe Browsing / FoxAPI 的 API Key（均为 **AES-GCM 密文**，含随机 salt 与 IV） | 明文只在后台 Service Worker 内短暂解密，内容脚本拿不到；设置页只显示圆点掩码，不回显明文或密文。v1.6.1 及更早版本明文保存的 VT Key 会在打开一次设置页时自动加密迁移（迁移前后台仍兼容明文查询）。三者都只用于向对应服务鉴权，绝不发给作者 |
| `chrome.storage.local` | 防护统计（拦截/告警计数、近期记录）、OpenPhish 域名数组、PhishDestroy 域名文本、社区名单元数据、自动学习的下载黑名单（含在已判危页面上静态嗅探到的载荷域；共享对象存储只记桶级主机名）、连坐域名集合、自定义例外名单（exceptionDomains） | 仅本机 |
| `chrome.storage.local` | `sfBrandPool`：模板站 / 流量池灰名单（同域近 30 天宣称的互不相关品牌聚类） | 仅本机、**只存注册域 + 品牌/厂商标识 + 时间戳**（不含 URL / 路径 / 标题 / 文案）、不联网不上传、不参与域名级连坐与下载黑名单；30 天过期、上限 300 主机 |
| 随包文件 `gray/template-sites.json` | 人工确认后的模板站 / 流量池灰名单（域名 + 版本日期） | 随扩展版本分发、只读本地；不联网拉取、不上传、不写存储，命中只作 warn 级提示 |
| `chrome.storage.local` | `sfDlUnattributed`：未被任何规则接住的高危下载诊断记录（URL、载荷主机、来源、判定等级、发起者扩展 id） | 仅本机、**最多 20 条**、不上传、不参与任何判定；用于事后定位「为什么没拦住」，随「清空统计」一并清除 |
| `chrome.storage.local` | 「每站首次确认」名单 `sfSiteFirstSeen`：注册域名 + 最近一次确认时间 | 仅本机。只用来决定「该站这次下载是否要先问一次」，**不含链接、文件名或访问记录**；180 天未再确认自动失效，最多保留 2000 条 |
| `chrome.storage.session` | 页面级下载授权、「强手势」时间戳（最多 12 条、只留 10 秒内的）、待确认下载队列（含那条下载的数字 id，用于「继续下载」时续传同一条）、本会话的危险标签页 | 存在浏览器的**会话存储**里，关闭浏览器即清空，不落盘、不跨设备、不上传 |
| `chrome.storage.local` | 自定义信任域名白名单 / 自定义恶意域名黑名单（2026-11-12 起以本地为准） | `storage.sync` 单键上限 8KB（约 550 个域名），超出会**静默写入失败**，故名单改存本地；体积小于 8KB 时仍镜像一份到 sync 以保留跨设备同步，超过则只存本机 |
| `chrome.storage.local` | `sfCloudWhite` / `sfCloudBlack`（云端名单快照）、`sfCloudListMeta`（同步时间、条数、被丢弃条目及原因）、自定义主题与背景 | 仅本机；由你手动同步产生，云端名单不含任何关于你的信息 |
| `chrome.storage.local` | `sfUpdatePopupDismissed`：旧版「稍后」记录（2026-11-29 起写入，同日晚起**不再写入也不再读取**） | 仅本机、只是一个版本字符串；旧值可留可删，不参与任何判定，不含时间、URL 或任何浏览信息 |
| `chrome.storage.local` | `sfAutoLastRunCloud`：上一轮自动同步云端名单**成功**的毫秒时间戳 | 仅本机一个数字；用于「浏览器启动时是否该补跑一次」的判断，不含任何浏览信息。〔`sfAutoLastRunVer`（更新检查用）在自动检查成功后写入；该开关默认开，所以第一次成功查询后就会出现这个键〕 |
| `chrome.storage.sync` | `autoCheckFirefox` / `notifyFirefox`：「自动检查更新」与「检查到更新时发送系统通知」开关（v2.17.12 起只剩 AMO 一条通道） | 各一个布尔值，**默认全 `false`**；纯开关，不含任何浏览信息。〔`autoCheckGithub` / `notifyGithub` 自 v2.17.12 起不再读写，旧值无害〕 |
| `chrome.storage.local` | `sfAutoUpdate`：最近一次查到的版本信息（时间 / 最新版本号 / 本机版本号 / 是否有新版） | 仅本机；只含版本号与时间戳，不含 URL 或浏览记录 |
| `chrome.storage.local` | `sfNotifiedVersion`：已经弹过系统通知的版本号 | 仅本机一个版本字符串；用于「同一版本不重复打扰」，不上传、不参与任何判定 |
| IndexedDB（`sfLocalLists`） | 三份布隆过滤器位图：HaGeZi TIF（约 4.8 MB）、uBlock Badware（约 7 KB）、Dandelion Sprout（约 24 KB） | 仅本机；不含明文域名，离线无法还原名单 |
| 剪贴板 | 点击蓝奏云更新按钮时写入提取码 `fzy7`；点击「发送反馈到 GitHub Issue」/「发送反馈到 Gitee Issue」时写入该条反馈的标题与正文 | 由浏览器接管，扩展不回读 |
| 内存 | 名单 Set / 位图、评分缓存、情报查询缓存（10 分钟） | 关闭浏览器或 SW 回收即消失 |

**除第四节所述的用户主动提交外，我们收集什么：无。** 不收集浏览历史、书签、Cookie、表单输入、账号凭据，也不收集姓名、邮箱、电话等信息（联系方式一栏完全由你选填）。**唯一的例外是 IP**：点击反馈 / 名单上报时会随邮件与限流计数到达作者侧，云端名单同步与所有 Worker 请求也会在 Cloudflare 调用日志中留下来源 IP；详见第三、四、六节。

---

## 六、远程代码与服务端链路

本扩展**不加载任何远程脚本**。所有检测逻辑、规则与评分引擎都随安装包发布；网络请求只用于取回**数据**（域名清单、情报查询结果、RDAP / ICP 响应），不会 `eval` 或注入远程代码。云端名单在写入前会经过格式清洗（黑白名单都允许通配，但 `*` 不跨标签、TLD 位禁通配；通配与路径条目均不设条数上限），被丢弃的条目与原因在设置页可见。

`manifest.json` 的 CSP 为 `script-src 'self'; object-src 'self'; connect-src 'self' https:; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'`。**需要如实说明**：`connect-src` 允许连接任意 HTTPS 主机，并**没有**做域名级白名单；实际请求目标由代码内的固定清单决定，且默认关闭的项在未开启前不会请求。

服务端链路（由作者侧 Worker 发起）：
`api.github.com`（读取私有仓库的名单 JSON）、`gitee.com/api/v5`（GitHub 不可达时的私有镜像备源）、`api.brevo.com`（代发邮件）、Cloudflare KV（限流计数）与 Cloudflare 调用日志。Worker 不把反馈正文写入数据库；名单文件会在 KV 里缓存最多 24 小时（v1.14.9 起，仅为减少对上游的重复拉取，内容就是那份公开名单本身）。这些内容会留存在邮件服务商与作者邮箱中。

---

## 七、第三方清单

| 第三方 | 用途 | 默认 |
|---|---|---|
| RDAP 注册局 / `rdap.org` | 域名年龄 | 开 |
| `uapis.cn`（`cn.apihz.cn` 自 2026-11-29 起停用：原用的公开 demo 凭据不适合随包分发） | ICP 备案核验 | Chromium / Firefox：默认开（可关；v3.24.16 起 Firefox 与 Chromium 一致）；仅按判定需要发送域名，境外域名不查；关闭后零请求 |
| VirusTotal | 域名/URL 信誉 | 关 |
| abuse.ch（URLhaus） | 恶意 URL 情报 | 关 |
| NetAPI | 失陷情报 | 关 |
| Google Safe Browsing | 安全浏览判定 | 关 |
| 银狐防护云端名单（FoxAPI） | 云端官网/信任名单判据（不成横幅，只影响评分） | 关 |
| jsDelivr（cdn / fastly / gcore / testingcf）、`raw.githubusercontent.com`（第三方公共反代 2026-11-29 起全部停用） | 社区名单分发 | 关 |
| Cloudflare（Worker） | 云端名单转发、反馈/名单上报邮件、限流与日志 | 手动点击，**或每日自动同步一次**（「自动更新」开关，默认开启，可随时关闭；见 §4.4） |
| Cloudflare Turnstile（`challenges.cloudflare.com`） | 反馈/名单上报前的人机验证：挑战页加载其验证组件，Worker 调 `siteverify` 核对凭据。**只在你点击发送后发生，且不携带你填写的任何内容**；Cloudflare 会看到你的 IP 与常规请求头 | 服务端开启时生效（作者可关，关掉即退回纯签名） |
| GitHub（私有仓库 / Issues） | 云端名单内容源、公开反馈 | 需点击 |
| ~~`api.github.com` / `gh-proxy.com`~~（**v2.17.12 起本线已下线**：GitHub 更新通道随「本地版」移除） | —（不再有请求） | — |
| `addons.mozilla.org`（AMO 公开 API） | 「从 Firefox Add-ons 检查更新」与自动检查：只读 `current_version.version` | 自动检查默认开（可关），或需点击 |
| `kkgithub.com` / `bgithub.xyz`（GitHub 网页镜像） | 直连 `github.com` 不通时，把刚打开的标签页改道到同一更新页**供你浏览**；扩展不解析、不注入其内容 | 需点击 |
| `gitee.com`（公开仓库加密快照、仓库镜像） | 「从云端更新名单」在云端接口与 GitHub raw 全部失败时取 `Cloud/*.json.enc` 密文（仅本机解密）；关于页的仓库 / 隐私政策外链；「从 GitHub 检查更新」的最后一级（只读公开版本号） | 需点击 |
| Brevo | 代发反馈邮件 | 需点击 |
| Kaspersky / Malwarebytes | KVRT / AdwCleaner 官方直链 | 需点击 |
| 360 / 火绒官方域名 | 急救工具版本探测与下载 | 需点击 |
| 蓝奏云 / 123 云盘 / 光牙盘 | 版本更新镜像、工具分享页 | 需点击（外链） |
| 爱发电 | 赞助入口 | 需点击（外链） |

**不接入**任何广告、统计（Analytics）、崩溃上报、热更新、用户画像或遥测服务。

---

## 八、权限与用途

本扩展只申请 **7 项 API 权限 + 1 项主机权限**。原则很简单：**每一项权限都对应一个你能直接看到的功能，移除任何一项，对应的功能就会消失**；没有「先申请着、以后可能用」的权限。

### 8.1 API 权限

| 权限 | 用来做什么 | 为什么必须 | 不授予会怎样 |
|---|---|---|---|
| `storage` | `storage.sync`：设置、权重、自定义关键词、三个情报源 API Key（VirusTotal / GSB / FoxAPI，**AES-GCM 密文**）；`storage.local`：自定义黑白名单（默认本地，小体积镜像回 sync）、防护统计、云端名单快照、社区名单、下载黑名单；`storage.session`：本会话内的危险标签页、页面级下载授权、「强手势」时间戳与待确认下载队列（关闭浏览器即清空） | MV3 的 Service Worker 空闲 30 秒即被回收，所有状态必须落到 storage；否则「记住你的每一次开关」无从实现 | 重启即恢复默认，名单与统计全部丢失 |
| `unlimitedStorage` | 云端名单镜像、社区名单（PhishDestroy 域名表、HaGeZi 布隆位图、uBlock / Dandelion 位图）、自定义背景 | 这些数据超过扩展默认配额；超限时 `storage.local.set` 会**静默失败**，用户会看到「同步成功但名单没变」 | 开启社区名单后可能写盘失败 |
| `downloads` | ① 命中黑名单 / 载荷特征时 `chrome.downloads.cancel` 真正阻断下载；② 命中分析闸门 / 每站首次确认时 `pause` 暂停、`resume` 续传**同一条**下载（v1.13.8 起，不再取消后重下）；③ 「银狐急救」中你点击工具时发起下载并指定文件名 | 仅靠页面提示拦不住已经开始的高危下载；急救工具也需要可信下载入口 | 只能提示、不能阻断；急救工具需自行去官网找 |
| `webNavigation` | 只在顶层框架 `onCommitted` 记录时序：页面开始加载即进入「检测中」，并把「危险页 → 新域名」串成跳转链 | 银狐常见「落地页再跳一次才自动下载」，只有导航事件能追上；等到 DOM 就绪已经晚了 | 瞬间自动下载漏拦、跳转链断裂 |
| `notifications` | 高风险网站 / 下载被拦时发系统原生通知 | 页面被立刻关闭、或命中发生在后台标签页时，页面内横幅看不到 | 只在页面内提示 |
| `alarms` | ① 四组每日更新任务（OpenPhish / PhishDestroy / HaGeZi / uBlock 与 Dandelion 两份 AdBlock 格式名单共用一组，合计覆盖 **5 份**社区黑名单）；② 「自动更新」云端名单的每 24 小时同步（默认开启，见 §4.4）；③ 「立即更新」的一次性任务；④ AMO 版本号查询的 6 小时周期（「自动检查更新」默认开；关掉后不再排任务） | MV3 不允许常驻定时器，`setInterval` 在 SW 回收后失效 | 社区名单与云端名单都只能手动刷新 |
| `webRequest` | **只读、非阻塞**地监听真实导航的 302 跳转（`onBeforeRedirect`）做被动提前学习，以及被动兜底学习跳转端点；**不阻断、不改写、不注入请求头**（因此不需要 `webRequestBlocking`）；不再打开探测标签页 | 「同源跳转端点」的真实跳转目标要靠请求本身才能看到：`webNavigation` 只给顶层导航 | 「运行时取链」维度失效，端点后面的载荷域只能等它真正落地后才看得见 |

### 8.2 主机权限、可访问资源与 CSP

| 项目 | 用途 | 为什么必须 | 说明 |
|---|---|---|---|
| `host_permissions: <all_urls>` | ① 内容脚本在 `document_start` 注入所有 http / https 页面做实时检测与下载拦截；② 后台请求 RDAP / ICP / 情报源 / 名单 CDN / 工具官网；③ 扩展页面直接读取名单镜像（Gitee 的 raw 响应不带 CORS 头，靠主机权限才可读） | 银狐投放站每天更换域名，无法预先枚举；检测必须在**任意**站点现场完成，否则防护无意义 | 该权限本身**不产生任何请求**；所有外部请求的目标都在代码的固定清单里（见第七节），不会因为权限宽就四处连接 |
| `web_accessible_resources` | 页面内拦截浮层加载打包字体 `fonts/SmileySans-Oblique.woff2`；「关于」页读取 `sponsors.json` 鸣谢名单 | 浮层渲染在第三方页面里，字体必须允许该页面请求 | 只暴露打包内的静态文件，其中**不含任何用户数据** |
| `content_security_policy`（`extension_pages`） | `script-src 'self'`、`object-src 'self'`：禁止远程脚本与插件对象；`connect-src 'self' https:`：允许连接 HTTPS 接口 | 前者让「不执行远程代码」成为浏览器强制约束，而不只是口头承诺；后者是跨域读取公开接口所必需 | `connect-src` **未做域名白名单**，实际目标由代码固定清单决定；默认关闭的项在开启前一次都不会请求 |

### 8.3 未申请的敏感权限

`tabs`（`tabs.create` / `tabs.sendMessage` 不需要该权限，读取标签页 URL 由主机权限覆盖）、`cookies`、`history`、`bookmarks`、`declarativeNetRequest` / `webRequestBlocking`（不做全量网络拦截、不阻断或改写任何请求；`webRequest` 已申请，但只作**非阻塞**观察）、`scripting`（内容脚本由 manifest 静态声明）、`nativeMessaging`、`identity`、`management`、`clipboardRead`、`clipboardWrite`（复制提取码走 `navigator.clipboard.writeText`，扩展页面自带该能力）、`geolocation`、`downloads.open`、`proxy`。

### 8.4 数据分类声明（AMO `data_collection_permissions` 与商店表单逐项）

| 数据类别 | 是否收集 | 说明 |
|---|---|---|
| 个人身份信息（姓名、邮箱、地址、电话） | **否** | 不建账号；只有你主动点「发送反馈到作者邮箱」时才可**自愿**填写一个联系方式，它随邮件发给作者，不进入任何数据库，也无从关联到你 |
| 健康 / 财务 / 支付信息 | **否** | 不涉及 |
| 身份验证信息（密码、凭据、Cookie） | **否** | 不读取、不存储、不上传；未申请 `cookies` 权限 |
| 个人通信（邮件、短信、聊天内容） | **否** | 不读取页面内的私信、邮件正文 |
| 位置信息 | **否** | 不申请地理定位；不使用 IP 反查位置 |
| 网页浏览历史 | **是 —— 本机处理，且默认会把当前页的注册域名发给 RDAP** | 只有读取**当前这一页**的 URL 与导航时序，才能判断它是不是「刚换域名就跑」的仿冒站；扩展**不写历史记录、不保存访问列表**。**必须如实说明**：默认开启的 RDAP 域名年龄查询会把当前页的**注册域名**（`example.com` 这一级，不含路径与参数）发给 `rdap.org`，这正是 manifest 声明 `required: ["browsingActivity"]` 的原因；ICP 备案核验自 v3.24.16 起在本线同样默认开启、只发送域名（按判定需要触发，可关闭）；VirusTotal / URLhaus / NetAPI / Google Safe Browsing / FoxAPI 发送域名或 URL，且**默认关闭** |
| 用户活动（点击、滚动、鼠标轨迹） | **否** | 不埋点、不统计交互 |
| 网站内容（页面正文、超链接、内联脚本） | **是（仅本机处理，读完即弃）** | 评分需要读当前页的 DOM（下载入口、话术文本、内联脚本）；结果只留在内存，页面内容不进任何请求体、不落盘。**表单里输入的内容从不读取**（不申请 `clipboardRead`，也不监听输入事件取值） |
| 设备标识符 | **否** | 不生成、不读取设备指纹 |

**其余承诺**：不售卖、不出租、不共享用户数据；不用于广告、信贷、保险或信用评估；不接入任何第三方分析 / 崩溃上报 SDK。

**与 AMO `data_collection_permissions` 的对应关系（manifest 里写什么、为什么）**：

| 声明项 | 本线取值 | 依据 |
|---|---|---|
| `required` | `["browsingActivity"]` | 默认开启的 RDAP 每次都把当前页的**注册域名**发给 `rdap.org`（第三方）。Mozilla 对 `browsingActivity` 的定义明确包含「使用者造訪的網站，如 URL、網域」，因此这属于**安装即发生**的数据外发，必须列进 `required`；此前报 `["none"]` 属低报 |
| `optional` | 无（不写该键） | 其余会外发浏览数据的功能（五个情报源、社区名单、云端名单、云端名单同步）**全部默认关闭或需点击**，可随时关掉，均已默认覆盖在 `required` 范围内，无需重复声明；ICP 备案核验自 v3.24.16 起默认开启（只发域名，与 RDAP 一并由 `required` 覆盖） |

> 为什么不再写 `optional: ["browsingActivity"]`：`browsingActivity` 已是 `required`，重复列入 `optional` 只会让安装页显示两遍；`optional` 里也没有别的类别可填（本扩展不收集身份、健康、财务、鉴权、通信、位置、用户活动、设备标识或书签）。
> 一句话：**改成 `browsingActivity` 不是为了新增什么，而是承认 RDAP 一直在做的事**。请求次数、目标、上送字段、权限与判定结果一个都没变。

### 8.5 商店审核用权限理由（可直接粘贴）

| Permission | Justification | 中文 |
|---|---|---|
| `storage` | Persists user settings, custom allow/block lists, statistics, the cloud-list snapshot, and the per-site first-download confirmation list (registrable domain + timestamp only); per-page download grants, gesture timestamps and pending downloads live in session storage and are cleared when the browser closes. MV3 service workers are terminated when idle, so state cannot live in memory. No personal data is stored off-device. | 保存设置、自定义名单、统计、云端名单快照与「每站首次确认」名单（仅注册域名 + 时间戳）；页面授权 / 手势 / 待确认下载存会话存储，关浏览器即清（MV3 后台会被回收，状态必须落盘） |
| `unlimitedStorage` | Blocklist data (≈140k domains plus a ~4.8 MB Bloom-filter bitmap) exceeds the default storage quota; without it, writes fail silently. | 社区黑名单体积超过默认配额，超限会静默写入失败 |
| `downloads` | Cancels high-risk downloads (`.exe`/`.msi` payloads) after local detection, and downloads cleanup tools from official vendor domains only when the user clicks. | 取消高危下载；仅在用户点击时从官方域名下载查杀工具 |
| `webNavigation` | Reads top-level navigation timing to detect a page as soon as it starts loading and to follow redirect chains; used only for local decisions. | 读取顶级导航时序，页面开始加载即检测并追踪跳转链，仅用于本地判定 |
| `notifications` | Shows a native warning when a risky page or download is blocked, in case the tab is closed or in the background. | 风险页 / 下载被拦时发系统通知，防止标签页已关闭或处于后台 |
| `alarms` | Schedules the daily refresh of the 5 optional community blocklists (4 alarm groups), the 24-hour cloud-list sync (the 'auto update' switch, on by default) and the opt-in 6-hour per-channel version check; MV3 service workers cannot keep timers. | 为可选的社区名单与云端名单安排每日更新（MV3 无法常驻定时器）；版本号查询的 6 小时闹钟只在对应通道的自动检查打开时注册 |
| `webRequest` | Read-only, **non-blocking** observation (`onBeforeRequest`, no `webRequestBlocking`) of the single hidden probe tab the extension opens on an already-blocked page, to see which domain a same-origin download redirect endpoint finally lands on. It never blocks, rewrites, or injects headers, and no third-party request is added: the probe loads the page own endpoint, exactly as if the user had clicked it. Can be disabled entirely in Settings → Behavior. | 只读、非阻塞地观察扩展自己开的取链探测标签页，看同源跳转端点最终落到哪个域名；不阻断、不改写、不注入请求头，也不新增第三方 |
| `host_permissions: <all_urls>` | The content script must analyze any http(s) page the user opens, because phishing domains rotate daily and cannot be enumerated in advance. The permission also lets the extension read public blocklist endpoints that do not send CORS headers. No requests are made because of the permission alone. | 内容脚本需在任意页面实时检测（投放域名每天更换、无法预先枚举），并读取不带 CORS 头的公开名单；权限本身不产生任何请求 |
| `web_accessible_resources` | Exposes a bundled font (used by the in-page warning overlay) and a static credits JSON to pages; no user data. | 仅暴露打包内的字体与静态鸣谢文件，不含用户数据 |
| `content_security_policy` | Enforces `script-src 'self'` / `object-src 'self'` (no remote code) and allows HTTPS connections required by the documented endpoints. | 强制不加载远程代码，并允许访问文档中列出的 HTTPS 接口 |


---

## 九、你的控制权

- 随时用工具栏弹窗关闭整体防护；「检测维度」里单独关闭会联网的检测项。**ICP 备案核验与 RDAP 域名年龄查询自 v3.24.16 起在本线均为默认开启**（只发送域名 / 注册域名），可在同一处一键关掉，关闭后不再发出任何请求。
- 威胁情报 API 与社区黑名单默认关闭，不开启即不会产生对应请求；社区名单还有一道总开关，关闭后后台不加载、不更新、不比对并释放内存。
- **云端名单：手动点击，或由默认开启的每日同步**。「关于」页的「自动更新」开关默认开启，每 24 小时同步一次（§4.4）；**把它关掉**，就变成只有你点「从云端更新名单」时才会同步。已同步的快照可随卸载扩展一并清除。
- **名单上报与反馈都是手动按钮**：不会主动上传任何文字；反馈可不填联系方式，也可改用公开的 GitHub Issue。
- 清空本地统计、删除白名单/黑名单、卸载扩展即清空本机数据；`storage.sync` 的跨设备副本由你的浏览器账号管理。
- 工具下载与网盘外链均需要主动点击。

---

## 十、儿童

本扩展不面向儿童，也不会收集儿童信息。

---

## 十一、政策变更

功能（尤其是联网功能）变化时会同步更新本文件与 `README.md` 的「网络请求清单」。重大变更会在扩展「关于」页与本文件中标注生效日期与适用版本。

---

## English Summary

**Playbook and tools port (v2.19.12):** ports the Chromium line's pre-freeze UI work: the four-card "Rescue & tools" hub, 21 bilingual emergency playbooks (generated local pages, no requests), ten "other rescue tools" with fixed official downloads (click-only), two link-only pages ("Online analysis", 14 services; "Ransomware help", 8 sites) whose buttons only open the vendor site in a new tab — nothing injected, nothing read, no request made by the extension — and a one-time install-method prompt whose only stored value is a local boolean. No new permission, third party, uploaded field or storage key beyond that boolean.

**SilverFoxBlocker v3.24.16** enables the ICP filing lookup by default on the Firefox line (`icpApiVerify` now defaults to true, matching the Chromium line: the domain is sent to the public filing API `uapis.cn` only when a filing number needs verification, a `.cn` site lacks a filing marker, a `.cn` site is judged an impersonation, or you click "Report this site" on a search-result badge; overseas domains are never sent; no page content, title, cookie or personal identifier is sent; it can be switched off under Settings → Detection, after which no request is made; this falls within the declared `data_collection_permissions.required = ["browsingActivity"]` and adds no permission, third party, request target, uploaded field or storage key). It also fixes duplicate search-result badges and the unresponsive "Report this site" button (no data-surface change). **Previous release (v3.23.16):** it synced the Chromium-line bundled read-only partner official-site snapshot (local only, no network), the default-on `partnerSnapshot.enabled` setting, the separate popup reference panel and the optional `storage.local.sfPartnerOfficial` cache (written only by a validated mirror refresh, not yet enabled); no new permissions, third parties or uploaded fields. It also adds one read-only network behaviour — a single `Range: bytes=0-511` GET to a page's own direct archive links (at most three per page, no cookies, nothing downloaded in full, stored or uploaded) — and otherwise only local changes synced from the Chromium line: a 40th signal for third-party downloader wrappers, a local-only button-level entry audit, shared scoring caps for three evidence-overlapping groups, the documented signal order, and percent-decoded, extension-preserving truncation for the file sample stored in the auto-learned download blocklist, and a normalized landing-page path on each entry (host + path only, no query or hash, at most 120 characters; local display only, never used for matching); also adds a search-result site badge (read-only, local only: result links and titles are read on the search page and never stored or uploaded; the first click on "Report this site" opens a panel and runs one RDAP and one ICP lookup for that result host, and a second click sends a site report through the same feedback Worker `/send` — registrable domain, landing path without query, signal class, brand id and those lookup results only, never titles, snippets, HTML or cookies); no new permissions, third parties, uploaded fields, request targets or storage keys. The previous release (v3.22.16) synced the expanded built-in lists (ICP exemption domains, placeholder fake-ICP numbers, brand official domains and keywords) used for local scoring, with no new permissions, third parties, network requests, uploaded fields or stored keys. The previous release (v3.21.16) syncs the temporary object-storage bucket scoring signal, blocklist governance and calibration with the Chromium line. Data-wise it adds one local diagnostics key, `storage.local.sfOssUnlistedProbe` (unlisted OSS-style hostnames and endpoints only, at most 30 entries, no full URL, path, query or token; never uploaded, scored or blocked), the boolean settings field `dlLearnHardBlock` (default false; whether auto-learned low-confidence sniff entries hard-block downloads), a 14-day expiry for shared object-storage bucket entries in the auto-learned blocklist (ordinary domains remain 90 days), and a scoring signal computed locally from already-collected page links, scripts, iframes and meta refreshes. No new permissions, third parties, network requests or uploaded fields. The previous release (v3.20.16) was a local detection-scoring calibration release: it adjusts rule weights, recalculates the medium thresholds to 40 (suspicious) / 80 (danger), rounds halved scores up to integers, adds trusted-domain skips and combination escalation, and changes no permissions, third parties, network requests, uploaded fields or stored keys. The previous release (v2.20.16) was a UI-only release: "Other uninstall tools" (the second card in the "Adware removal tools" row) is renamed "Other cleanup tools", and four more cards — Glary Utilities 6 Free, Wise Care 365 Free, LightC and Dism++ — join the subpage, with complete Chinese/English copy. No new permissions, no new third parties, no new network requests, no new uploaded fields and no new stored keys. The previous release (v2.20.15) added cloud-list version awareness and more, without touching page content. The cloud lists now carry a release date (`version`), exposed by the Worker as `X-List-Version` and shown in the settings status line; the extension stores the last synced release date and refuses an older list or encrypted mirror instead of overwriting local data, and reads `X-Data-Stale` / `X-Data-Source` / `Last-Modified` / `X-Cache-Age`. Playbook 21 ("browser homepage hijacked") joins the emergency playbooks, and playbook pages now follow the extension's actual light/dark color through a resolved `localStorage.sfColorResolved` mirror, with the in-page toggle kept in tab-scoped `sessionStorage` and stale overrides cleared. Detection descriptions in the English UI are realigned with the single-source facts table, and a new "Other uninstall tools" card lists eight uninstallers with plain-text official links. No new permissions, no new third parties, no new network requests, no new uploaded fields; the only new local values are the UI mirror `sfColorResolved`, the tab-scoped `sfPlansTheme` override and the release-date fields in list metadata. Previous release: v2.20.14 hardened two things and is otherwise unchanged. (1) The "paused, waiting for you" prompt now really cancels the download after 30 seconds instead of only removing the bar — the deadline is kept in a session-scoped `storage.session` key (download id, deadline, source host, filename) with a one-shot alarm as a backstop, the timeout also counts as a blocked download, and a download that already finished or was taken over by a download manager is reported honestly instead of being counted. (2) The "missing ICP filing" signal now applies to `.cn` domains only; for non-.cn impersonation sites those 18 points are folded into the impersonation weight itself (60 → 78, so every total score is unchanged), and the authoritative filing lookup is no longer sent for overseas sites. No new permissions, no new third parties, no new uploaded fields. Also adds a local-only gray-list key `storage.local.sfBrandPool` (registrable domain + brand/vendor ids + timestamps only; 30-day expiry, 300-host cap; at least two unrelated vendors within 30 days plus a download entry raises a safe page to the suspicious line as a warn-only template-site / traffic-pool hint; no URLs, titles or copy stored; no network; never used for domain-level chain blocking or the download blocklist). Adds a bundled read-only gray-list snapshot `gray/template-sites.json` (manually confirmed template-site / traffic-pool domains; matches only raise a warn, never hard-block or chain-block) and a manual "Report this site" (formerly "Report this template site") action in the popup: after previewing the fields and clicking "Send report" it sends only the host, normalized path (no query string), brand/vendor ids and download-entry audit counts through the existing feedback Worker `/send` endpoint — never automatic, no new permissions, third parties or request targets.

**The previous release (2.19.13)** was a UI-only release: a note beside every row of "Rescue & tools", the "Emergency playbooks" note moved between the box and the card, the rescue cards back in their original order, and playbook pages that now follow the extension's light/dark setting. The new `ui/plans/theme.js` ships inside the package and only reads `localStorage`; the toggle on those pages writes a page-local `localStorage` key and never changes the extension setting. **No new permission, third party, network request, uploaded field or stored key** beyond that page-local key.

**SilverFoxBlocker v3.24.16** runs all detection, scoring, list matching and blocking **on your device**. There are no accounts, no analytics, no telemetry, and no upload of browsing history, cookies, credentials or page content.

**v2.17.12 restores the in-extension update check as one opt-in public channel.** Installs on this line must be signed by AMO and are updated by the browser; on top of that, the version row can ask the Firefox Add-ons (AMO) public API for the latest version number. Each request reads `current_version.version` from `addons.mozilla.org` only — nothing local is uploaded and no installer is downloaded. The row has two switches: 'auto check' (**ON by default** — a 6-hourly read of a public version number, one click to turn off) and 'notify' (OFF by default — a purely local toast). Turning auto check off stops the request and the alarm job immediately. Stored keys are the existing `sfAutoUpdate` / `sfAutoLastRunVer` / `sfNotifiedVersion` plus `storage.sync.autoCheckFirefox` / `notifyFirefox`; `autoCheckGithub` / `notifyGithub` and the older `autoCheckUpdate` / `notifyOnUpdate` keys are no longer read or written. Permissions are unchanged (still 7 API permissions + `<all_urls>`), and verdicts are identical. The GitHub check, the 'check environment' button and the 'local build' row were removed because Firefox has no developer mode: a temporarily loaded extension disappears on restart, so a package from GitHub cannot be installed in the first place. The previous (v1.16.12) note follows.

**Firefox-only line (v1.16.12):** this repository is hard-isolated from the Chromium line and ships Firefox packages only (Edge / Chrome), and **nothing changes for Edge users**. Permissions, third parties, request targets, uploaded fields and stored keys are unchanged; two request paths were actually **removed** (the public demo credential of the `apihz` ICP endpoint, and **all third-party GitHub mirrors** — `gh-proxy.com` / `ghfast.top` / `ghproxy.net` / `ghproxy.cc` / `geekertao` — used for community lists, the cloud-list fallback and the release-version lookup; only jsDelivr, `raw.githubusercontent.com` and `gitee.com` remain). Since v3.24.16 the ICP registry check is **on by default** on this line as well (it sends only the domain to `uapis.cn` in the same verdict-changing cases as the Chromium line and can be switched off; see the latest release note above), system notifications carry no buttons (Firefox does not support them; clicking the notification itself opens the local About page), and a "re-grant site access" banner appears if you revoke the host permission in `about:addons`. The manifest declares `data_collection_permissions.required = ["browsingActivity"]` (no `optional` list). This is a correction, not a new behaviour: the on-by-default RDAP domain-age lookup has always sent the current page's **registrable domain** to `rdap.org`, and Mozilla's definition of `browsingActivity` explicitly covers "sites the user visits, such as URLs and domain names". Declaring `["none"]` under-reported it and contradicted section 3.1 of this same document. The extension still loads and executes **no remote code**; cloud and community lists are domain strings only, compared locally.

**Built-in list data fix (v1.14.10):** one entry in the built-in "correct official site" table (Seewo / EasiNote) had its columns misaligned (a domain written into the brand-word column, the site column left empty), so it was dropped at load and the console showed an empty warning on every page. It is now merged with the existing Seewo entry (three sites) and empty values are skipped silently instead of being logged. Local list data and one console message only: **no permission, third-party, request, uploaded field or storage key is added or changed**, and detection results are unchanged.
**Version alignment (v1.14.9):** that release only aligned the version number with `manifest.json` (`1.13.15` → `1.14.9`). Permissions, third parties, network requests, uploaded fields and stored keys are unchanged.

**Download-gate hardening (v1.13.9):** the allow-list entry created when you press \"continue\" is no longer keyed by the full URL for the whole session; it is normalized to `host + path`, expires after 10 minutes, and is bound to the tab that approved it (in-memory only, never persisted). Downloads whose URL is a `blob:` / `data:` URI are now classified by MIME type and suggested filename as well, so a `fetch → blob → a.click()` package can no longer lose its "high-risk" status; no file content is read. After cancelling, the entry state is re-checked, and if a native download manager already grabbed it the UI no longer claims it was blocked. One new local key, `sfDlUnattributed`, stores up to 20 diagnostic records of high-risk downloads that no rule caught (URL, payload host, source, verdict level, initiator extension id) — local only, never uploaded, never used for any decision, cleared together with the counters.. Three local scoring false positives were also fixed (the `.msi` file extension being read as a brand word, the path segment `android` being read as a brand word, and the generic noun `office` taking part in the "brand + filler" concatenation test); these only change local decision rules — no new data collection, request or storage; and a failed "send feedback by email / report list" now performs one extra `HEAD` probe to the same endpoint (to tell "network unreachable" apart from "blocked by CORS"), which only happens after a failure, carries no body and targets no new host. The failure message shows your local extension ID on the settings page only - it is never sent anywhere. **Soft fallback (v1.14.9):** if the human-check widget cannot load (e.g. your network cannot reach `challenges.cloudflare.com`), feedback can still be sent through a degraded channel limited to 3 submissions per IP per day (configurable by the maintainer, max 60). No new request, no new data field: the only difference is a boolean `turnstileFallback: true` in the request body, and the server logs that the fallback was used. The maintainer can switch back to strict mode (`TURNSTILE_ENFORCE = "strict"`), in which case such submissions are rejected as before. **Human check (Turnstile, v1.14.9):** when the maintainer enables it server-side, "send feedback / report list" now requires a Cloudflare Turnstile challenge. After you click send, the extension first tries the normal signed request; if the Worker answers `TURNSTILE_REQUIRED`, it embeds a tiny page served by the Worker itself (`GET /challenge`, same origin as the feedback endpoint) in an iframe. That page loads Cloudflare's official widget and, once you pass it, hands a one-time token back via `postMessage`; the extension then adds that token to the request body and signs it again. Cloudflare therefore sees your IP and ordinary request headers (exactly as on any Turnstile-protected site) but **never the text you typed** - the feedback body is only sent afterwards, by the extension, directly to the Worker. The token is single-use, expires after 5 minutes, is not stored, and never appears in the email body or logs. The challenge page is created only after you click send and is removed as soon as it succeeds or fails; if the maintainer does not configure it, this step does not exist at all. **Feedback authentication (v1.14.9):** the feedback endpoint no longer identifies the extension by Origin / extension ID; each request carries an HMAC-SHA256 signature (`X-SF-Sig`) over "path + timestamp + body" plus the timestamp itself (`X-SF-Ts`), and the Worker verifies it against `SECRET_DATA`, a server-side Cloudflare Secret, within a ±5 minute window. The shared key ships inside the extension package and is readable by anyone who unzips it (same nature as the bundled cloud-list API key) - it contains no user data and is not a secret you need to guard; it only prevents scripts and web pages that lack the key from calling the endpoint. What is sent, when it is sent, and where it goes are all unchanged. **Failure-diagnostic copy (v1.14.9):** the failure message of "send feedback / report list" now follows a fixed layout (four lines for network failures, two for HTTP errors, including your local extension ID, shown on the settings page only). On the same failure path, at most one public DNS-over-HTTPS lookup (`dns.alidns.com`, falling back to `cloudflare-dns.com`, 2.5 s each) is performed to tell "DNS resolution failed" apart from "resolved but the connection is blocked"; it is sent **only after the main request failed and a same-origin `HEAD` probe also failed**, it queries **only the feedback endpoint's own hostname** (never any site you visit), carries no cookies and no identifier, and is never stored. The server-side CORS allow-list (Cloudflare Worker, not the extension) now supports `*` wildcards and allows any `chrome-extension://` origin by default; rejected 403 responses echo `Access-Control-Allow-Origin` (plus `Vary`) but still return no list data.

**Download gating (v1.13.8):** when a download is held by the analysis gate or by the first-executable-per-site confirmation, the extension now **pauses that very download** with `chrome.downloads.pause()` and resumes it with `resume()` when you press "continue" — it no longer cancels and re-issues the request through `chrome.downloads.download()`. This only flips a state bit on an existing entry in the browser's download list: no file content is read, no new file is written, and no new request is made. The pending-confirmation queue (session storage, cleared when the browser closes) additionally records the numeric download id of that entry — same key as before, no new storage item. Two new in-page notices ("already taken over by a download manager", "check passed, download resumed") and two buttons on the system notification are generated locally and never leave the device. No permission, no third party and no new network request was added.

**Community blocklists (v1.13.7):** the five "update now" buttons in Settings → Community-maintained local blocklists now first persist the toggles of that very section (master switch + five per-list switches + the HaGeZi variant — six keys that already exist in your settings) into `chrome.storage.sync`, then start the fetch. It is the same write as pressing "Save settings", but limited to those six keys: allowlists, custom lists, scoring weights and appearance are untouched, nothing new is stored, nothing is uploaded, and no request is made unless you press one of those buttons.

**Automatic requests (on by default, disableable):** registrable domain → public RDAP servers (`rdap.org` and the registry servers it redirects to) for domain age; limited reads of resources already referenced by the page you are visiting, for download discovery. The ICP filing lookup, when you enable it, is sent only if it can change the verdict (the page shows a filing number, a `.cn` site has no filing marker, or a `.cn` site is judged an impersonation); overseas (non-`.cn`) domains are never sent. Any list hit short-circuits these lookups. **Since v3.24.16 the ICP filing check is on by default on this line too** — it sends only the page's domain to `uapis.cn` when it can change the verdict, and can be switched off; `cn.apihz.cn` has been disabled entirely since 2026-11-29, leaving `uapis.cn` as the only endpoint.

**Download handling (v1.10.x, updated v1.13.8):** high-risk files (`.exe`/`.msi`/`.zip`/`.dmg` and cloud-disk share links) are **not** exempted by allowlists any more. A download that starts without a matching user gesture is paused and a small non-blocking bar offers "keep blocked / continue"; one confirmation authorizes the rest of that page (revoked on navigation or reload), and the **first** executable download from each site must be confirmed once (registrable domain + timestamp kept locally, 180-day expiry, ≤2,000 entries, never uploaded; declining does not record it). Page grants, gesture timestamps and pending downloads live in `chrome.storage.session` and are cleared when the browser closes. When a download is allowed as user intent, a 10-second dismissible notice appears in the bottom-left corner. After a **safe** verdict, previously held downloads are **resumed in place** (the same entry continues downloading; nothing is re-requested); if the verdict is `danger` they are cancelled and erased; if the check times out they stay paused so you can resume or delete them yourself in the download list. Since v1.13.8 the hold is a pause, not a cancel — see the paragraph above. The resolver-follow probe (dangerous pages only) now has an explicit on/off switch (Settings → Behavior, on by default).

**Domain-spoofing scoring (v1.13.6):** spoof detection now runs two independent lines — exact matching (segment / substring / edit distance / de-hyphenation) and a variant line (letter-set anagrams, brand word plus 2–3 non-affix letters, brand split by hyphens and re-joined), the higher-scoring line wins and the other is skipped. A digit-lookalike rule treats digits in a hostname as alternative readings of letters (`1` → `l` or `i`, `5` → `s`, `3` → `e`, …) and only fires when the label has the same length as the brand word and every non-digit position matches exactly. Four existing defects were fixed along the way (homoglyph folding swallowing digits, a strict comparison when stripping affixes, edit-distance guards that dropped 23% of one-character variants, and token-joining false positives on "brand + site-nature word" hosts). Everything reads only the hostname and page data the content script already collects — no new request, no new storage key, no new permission. A generic-abbreviation rule now exempts bare hostnames that consist solely of an industry abbreviation (e.g. erp.com). The ICP lookup parser was also adapted to an upstream API change ("no record" now comes back as HTTP 404 instead of a 200 message) and to very different response times (about 200 ms when a record exists, 8-10 s when it does not): the two existing endpoints are now queried concurrently and an authoritative answer may arrive after the first verdict. It still talks to the same two public endpoints and stores nothing new.

**Detection scoring (v1.12.6, unchanged):** eight additional local heuristics target lure-download and greyware-promotion pages — placeholder "download" buttons, a single scripted download endpoint reused by every button, one archive offered as the "Windows / Mac / Android" build, `href` values rewritten at runtime, a spoofed brand claiming to be "official", a malformed ICP licence number shown in the footer, references to known blackhat infrastructure, and anti-devtools scripts. All of them read only what the content script already collects from the page you are on (DOM, anchor `href` and text, inline script text, the licence string displayed in the footer). No new request, no new storage key, no new permission.

**Lists and exceptions (v1.11.6, unchanged in v1.12.6):** beyond the six local lists (cloud / builtin / custom, each with a block and an allow side), three "exception" layers can override blocklists: **cloud exceptions** arrive as the `exceptions` field inside the same `whitelist.json` you already fetch only when you click "update from cloud" (plain domain strings, no new request), **builtin exceptions** ship inside the extension, and **your own exceptions** are typed into the options page and kept in `chrome.storage.local` (`exceptionDomains`) — never uploaded. Your own exceptions override only your own blocklist, never the cloud or builtin ones. No new permissions, no new network requests, no new data collection.

**Optional requests (off by default):** VirusTotal receives base64url domain/URL IDs; Google Safe Browsing receives the **full page URL** (v4 Lookup); FoxAPI receives the **domain**. All three use your own API key, stored **only as AES-GCM ciphertext** (`v1.salt.iv.ciphertext`); plaintext exists only briefly inside the background service worker, never in storage or page scripts. FoxAPI results never render a banner — they only adjust the local score (`official:false` adds 45 points), and calls are throttled to 1/second with a 10-minute per-domain cache. URLhaus receives domain + page URL; NetAPI receives the domain; community blocklists (OpenPhish, PhishDestroy, HaGeZi TIF, uBlock Origin Badware risks, Dandelion Sprout Anti-Malware) are downloaded as one-way GETs from jsDelivr/GitHub mirrors; the two AdBlock-format lists are reduced to `||domain^` host rules only — IPs, paths, regexes, cosmetic and exception rules are discarded and never executed. VT keys saved as plaintext by older versions are automatically re-encrypted once you open the options page; until then the background still accepts them.

**Author-maintained cloud allow/block lists:** two triggers, one request set — clicking "从云端更新名单", or the About-page "auto update" switch (ON by default, every 24 hours; section 4.4). Either way, two GETs are sent to our Cloudflare Worker (`api.silverfoxblocker.dpdns.org/list?type=white|black`) with a bundled read-only `X-API-Key`. Nothing about you or your device is uploaded. The Worker reads `whitelist.json` / `blacklist.json` from a private GitHub repository (falling back to a private Gitee mirror if GitHub is unreachable, server-side only) and returns plain domain strings, which are validated and stored locally in `chrome.storage.local` (`sfCloudWhite`, `sfCloudBlack`, `sfCloudListMeta`).

**User-initiated uploads:** posting feedback, or clicking "发送白/黑名单到作者邮箱", sends only the text you typed (feedback body + optional contact, or just your domain list; 2000-character cap) to the same Worker, which emails it to the author via Brevo. Those emails include the source **IP**; a Cloudflare KV key (`rate_limit_{IP}_{date}`, 60/day, 24h TTL) is used for rate limiting. Feedback text is not stored in a database, but it is retained by the mail provider and the author's mailbox. Browsing history, page URLs, settings, API keys and statistics are never included. Site reports ("Report this site" in the popup, or on a search-result badge after opening its panel and clicking a second time) send only the site fields described in 4.1 / 4.5 — never search-result titles, snippets, HTML or cookies. Do not click these buttons if you do not want to share that content.

**Automatic requests:** two kinds, each with its own switch. 'Auto update cloud lists' (**ON by default**) pulls the two public lists from `api.silverfoxblocker.dpdns.org/list` every 24 hours and stores them locally (the bundled read-only list key is sent, no user data; both must succeed or nothing is written); its flag is `storage.sync.autoCloudUpdate`. The 'auto check for updates' switch (`autoCheckFirefox`) is **ON by default** (a missing key also counts as on): AMO is polled every 6 hours for its public version number only, and a local notification may be shown if `notifyFirefox` is also on. Turning a switch off stops its requests immediately.

> **Update checks (v2.17.12+).** One channel, AMO, with two switches — 'auto check' (**ON by default**) and 'notify' (OFF by default). When auto check is on, `addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/` is polled every 6 hours for its public version number only. The notify switch (`storage.sync.notifyFirefox`) only controls a local `chrome.notifications` toast, deduplicated per version in `storage.local.sfNotifiedVersion`. Firefox notifications carry no buttons; clicking the notification opens the local About page.

**Other user-initiated requests:** the version-row button 'Check on Firefox Add-ons' (`addons.mozilla.org` public API) reads only the public version number and compares it locally; nothing is uploaded and no installer is downloaded. Also rescue-tool downloads from 360 / Huorong / Kaspersky (KVRT) / Malwarebytes (AdwCleaner) official hosts, plus ordinary external links (SoftcnKiller share page, SilverFoxCleaner share page, 123pan, GitHub, GitHub Issues, Afdian) opened in new tabs without injected parameters.

**Local storage:** settings and custom lists in `chrome.storage.sync` (browser-account sync only, never via our servers), including the three API keys (VirusTotal, Google Safe Browsing, FoxAPI) as AES-GCM ciphertext; statistics, downloaded lists, cloud-list snapshot and metadata, the optional partner-list snapshot cache (`sfPartnerOfficial`), plus the per-site first-download confirmation list, in `chrome.storage.local`; HaGeZi's Bloom-filter bitmap (~4.8 MB) plus two much smaller bitmaps for the uBlock and Dandelion lists in IndexedDB. No remote code is loaded; the MV3 CSP is `script-src 'self'; object-src 'self'; connect-src 'self' https:` — note that `connect-src` **allows any HTTPS host** rather than a domain allowlist, so actual destinations are governed by the fixed list in code.

**Permissions.** The extension requests only `storage`, `unlimitedStorage`, `downloads`, `webNavigation`, `notifications`, `alarms`, `webRequest` (read-only, non-blocking observation of the extension own probe tab) and `<all_urls>` — nothing else (no `cookies`, `history`, `tabs`, `bookmarks`, `declarativeNetRequest`/`webRequestBlocking`, `scripting`, `nativeMessaging`). Each permission maps to a user-visible feature: persisting settings and lists; storing blocklists that exceed the default quota; cancelling malicious downloads and pausing/resuming the same entry while a verdict is pending; reading top-level navigation timing; showing a native warning; scheduling the daily community-list refresh, the 24-hour cloud-list sync and the opt-in 6-hour version check; and injecting the detection content script into any http(s) page (required because phishing domains are rotated daily). A ready-to-paste justification for every permission is in section 8.5 above.

**Data categories.** Nothing is transmitted off the device except the documented lookups. Because the content script does read the current page URL, its navigation timing and its DOM in order to score it, the store form discloses **Web history** and **Website content** as processed locally (never stored as a history list, never uploaded, discarded right after scoring). The extension does **not** collect personal identity, health, financial, authentication, communications, location, user activity or device identifiers; it does not sell, rent or share data, and does not use it for advertising, credit or insurance. The only user-supplied content is text you explicitly submit via the feedback / list-report buttons, which is emailed to the author and not stored in a database. No ads, analytics, crash reporting or telemetry.

For questions, use the in-extension feedback form or open an issue on GitHub or Gitee.
