# 薄壳对照表（background.js）

> 由 `node tools/shell-map.js --write` 生成，请勿手改。
> 「薄壳」= 函数体只有一条 `return` 的转发函数。它们存在的理由是测试锚点、
> 延迟求值（TDZ）与调用点可读性；`shell-map` 会拦住「往壳里塞逻辑」与「壳转发壳」。

共 61 个：可退化为别名 37 个，必须保持函数包装 24 个。

| 行 | 壳 | 转发到 | 形态 |
|---|---|---|---|
| 231 | `cloudReady()` | `_cloudReady` | 可别名 |
| 316 | `safeTabMsg(tabId, msg)` | `_dlActions.tabMsg(tabId, msg)` | 必须包装（TDZ） |
| 341 | `_fileOfUrl(u)` | `URLX.fileOfUrl(u)` | 可别名 |
| 345 | `_hasGesture(winMs)` | `_G.hasWeak(winMs)` | 可别名 |
| 346 | `_hasStrongGesture(winMs)` | `_G.hasStrong(winMs)` | 可别名 |
| 347 | `_strongEvidence(item)` | `_G.evidence(item.url)` | 可别名 |
| 505 | `_anyAnalyzingTab()` | `_gate.anyAnalyzingTab()` | 必须包装（TDZ） |
| 512 | `_cancelAndErase(id)` | `_dlActions.cancelAndErase(id)` | 必须包装（TDZ） |
| 545 | `_pauseDownload(id, cb)` | `_dlActions.pause(id, cb)` | 必须包装（TDZ） |
| 548 | `_resumeDownload(id, cb)` | `_dlActions.resume(id, cb)` | 必须包装（TDZ） |
| 550 | `_bumpBlockStatOnce()` | `_dlActions.bumpBlockStatOnce()` | 必须包装（TDZ） |
| 566 | `blockAutoDownload(item, tabId, reason)` | `_dlActions.blockAutoDownload(item, tabId, reason)` | 必须包装（TDZ） |
| 575 | `confirmHighRiskDownload(item, tabId, reason, siteKey)` | `_dlActions.confirmHighRiskDownload(item, tabId, reason, siteKey)` | 必须包装（TDZ） |
| 693 | `_notifyAuthAllow(item, tabId, reason)` | `_dlActions.notifyAuthAllow(item, tabId, reason)` | 必须包装（TDZ） |
| 979 | `foxApiLookup(host)` | `FOX_API.lookup(host)` | 可别名 |
| 1099 | `loadOpenPhishDomains()` | `INTEL.get('openphish').load()` | 可别名 |
| 1100 | `loadPhishDestroyDomains()` | `INTEL.get('phishdestroy').load()` | 可别名 |
| 1101 | `loadHaGeZiFilter(force)` | `INTEL.get('hagezi').load(force)` | 可别名 |
| 1103 | `maybeUpdateOpenPhish(force)` | `INTEL.get('openphish').update(force)` | 可别名 |
| 1104 | `maybeUpdatePhishDestroy(force)` | `INTEL.get('phishdestroy').update(force)` | 可别名 |
| 1105 | `maybeUpdateHaGeZi(force)` | `INTEL.get('hagezi').update(force)` | 可别名 |
| 1107 | `openPhishHit(host)` | `INTEL.get('openphish').hit(host)` | 可别名 |
| 1108 | `phishDestroyHit(host)` | `INTEL.get('phishdestroy').hit(host)` | 可别名 |
| 1109 | `haGeZiHit(host)` | `INTEL.get('hagezi').hit(host)` | 可别名 |
| 1193 | `loadState()` | `_tabState.load()` | 必须包装（TDZ） |
| 1194 | `saveState(state)` | `_tabState.save(state)` | 必须包装（TDZ） |
| 1197 | `refreshReleasedCache()` | `_tabState.refresh()` | 必须包装（TDZ） |
| 1231 | `getSettings()` | `_settings.get()` | 必须包装（TDZ） |
| 1254 | `parseHost(url)` | `BG.NET_PURE.hostOf(url)` | 可别名 |
| 1277 | `_regDomain(host)` | `BG.NET_PURE.registrableDomain(host)` | 可别名 |
| 1401 | `_riskyFileExt(name)` | `/\.(exe|msi|zip|rar|7z|dmg|pkg|apk|scr|bat|cmd|ps1|vbs|iso|img)$/i.test(String(name || '').trim())` | 可别名 |
| 1467 | `isMaliciousDanger(danger)` | `danger === 'content' || danger === 'url' || danger === 'host'` | 可别名 |
| 1493 | `isTainted(state, tabId)` | `BG.TABSTATE_PURE.isTainted(state, tabId)` | 可别名 |
| 1586 | `queryDomainAge(domain)` | `_age.query(domain)` | 必须包装（TDZ） |
| 1609 | `_dlRegDomain(h)` | `BG.NET_PURE.registrableDomain(h)` | 可别名 |
| 1611 | `_isSharedStorageHost(host)` | `_dlBlPure.isSharedStorageHost(host)` | 可别名 |
| 1612 | `_dlKeyFor(host)` | `_dlBlPure.keyFor(host, _dlRegDomain)` | 可别名 |
| 1701 | `_dlBlLoad()` | `DL_BL.store.load()` | 可别名 |
| 1703 | `_dlBlPrune()` | `DL_BL.store.prune()` | 可别名 |
| 1704 | `_dlLearnLog(kind, url, host, note)` | `DL_BL.learnLog(kind, url, host, note)` | 可别名 |
| 1723 | `_dlLearn(url, meta)` | `DL_BL.learn(url, meta)` | 可别名 |
| 1724 | `dlBlacklistAdd(host, meta)` | `DL_BL.add(host, meta)` | 可别名 |
| 1726 | `dlBlacklistHas(host)` | `DL_BL.store.has(host, _dlKeyFor, _dlRegDomain); } */` | 可别名 |
| 1738 | `dlBlacklistDomains()` | `DL_BL.store.domains()` | 可别名 |
| 1739 | `learnPayloadHosts(msg)` | `DL_BL.learnPayloadHosts(msg)` | 可别名 |
| 1746 | `_dlRedirectLearnCandidate(d)` | `_dlBlPure.redirectLearnCandidate(d, _dlRegDomain)` | 可别名 |
| 1831 | `queryIcp(domain)` | `_icp.query(domain)` | 必须包装（TDZ） |
| 2046 | `updateStats(data, hostnameFromMsg, sender)` | `_stats.record(data, hostnameFromMsg, sender)` | 必须包装（TDZ） |
| 2055 | `_analyzingTabBySource(item)` | `_gate.analyzingTabBySource(item)` | 必须包装（TDZ） |
| 2056 | `holdDownload(tabId, item)` | `_gate.hold(tabId, item)` | 必须包装（TDZ） |
| 2057 | `flushHeld(tabId)` | `_gate.flush(tabId)` | 必须包装（TDZ） |
| 2058 | `dropHeld(tabId, reason)` | `_gate.drop(tabId, reason)` | 必须包装（TDZ） |
| 2059 | `keepHeldPaused(tabId)` | `_gate.keepPaused(tabId)` | 必须包装（TDZ） |
| 2060 | `resolveAnalysis(tabId, level)` | `_gate.resolve(tabId, level)` | 必须包装（TDZ） |
| 2061 | `armAnalysis(tabId)` | `_gate.arm(tabId)` | 必须包装（TDZ） |
| 2269 | `cancelDownload(id, host, tabIds, url, filename, extBlock)` | `_dlActions.cancelDownload(id, host, tabIds, url, filename, extBlock)` | 必须包装（TDZ） |
| 2350 | `sfUpdateBadgeApply(latest, local)` | `AUTO_BADGE.apply(latest, local)` | 可别名 |
| 2351 | `sfUpdateBadgeRestore()` | `AUTO_BADGE.restore()` | 可别名 |
| 2365 | `sfUpdateNotify(latest, local)` | `AUTO_NOTIFY.fire(latest, local)` | 可别名 |
| 2366 | `sfUpdateNotifyOpen(nid)` | `AUTO_NOTIFY.open(nid)` | 可别名 |
| 2463 | `sfAutoMarkRun(key)` | `AUTO_FLAGS.markRun(key)` | 可别名 |

## 判据

* **可别名** —— 被转发对象在壳之前就已装配（`const _A = ...` / 导入的命名空间）。
* **必须包装** —— `_dlActions` / `_gate` / `_settings` 等在文件后半段装配；
  `const x = _dlActions.y` 会在模块顶层立即求值并撞 TDZ，只能留函数体（调用时才求值）。
* 函数体只允许一条 `return`；出现 `if` / `const` / 赋值即视为「壳长出了逻辑」，本工具会失败。
