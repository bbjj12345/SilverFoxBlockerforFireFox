# 薄壳对照表（background.js）

> 由 `node tools/shell-map.js --write` 生成，请勿手改。
> 「薄壳」= 函数体只有一条 `return` 的转发函数。它们存在的理由是测试锚点、
> 延迟求值（TDZ）与调用点可读性；`shell-map` 会拦住「往壳里塞逻辑」与「壳转发壳」。

共 61 个：可退化为别名 37 个，必须保持函数包装 24 个。

| 行 | 壳 | 转发到 | 形态 |
|---|---|---|---|
| 230 | `cloudReady()` | `_cloudReady` | 可别名 |
| 315 | `safeTabMsg(tabId, msg)` | `_dlActions.tabMsg(tabId, msg)` | 必须包装（TDZ） |
| 340 | `_fileOfUrl(u)` | `URLX.fileOfUrl(u)` | 可别名 |
| 344 | `_hasGesture(winMs)` | `_G.hasWeak(winMs)` | 可别名 |
| 345 | `_hasStrongGesture(winMs)` | `_G.hasStrong(winMs)` | 可别名 |
| 346 | `_strongEvidence(item)` | `_G.evidence(item.url)` | 可别名 |
| 504 | `_anyAnalyzingTab()` | `_gate.anyAnalyzingTab()` | 必须包装（TDZ） |
| 511 | `_cancelAndErase(id)` | `_dlActions.cancelAndErase(id)` | 必须包装（TDZ） |
| 544 | `_pauseDownload(id, cb)` | `_dlActions.pause(id, cb)` | 必须包装（TDZ） |
| 547 | `_resumeDownload(id, cb)` | `_dlActions.resume(id, cb)` | 必须包装（TDZ） |
| 549 | `_bumpBlockStatOnce()` | `_dlActions.bumpBlockStatOnce()` | 必须包装（TDZ） |
| 565 | `blockAutoDownload(item, tabId, reason)` | `_dlActions.blockAutoDownload(item, tabId, reason)` | 必须包装（TDZ） |
| 574 | `confirmHighRiskDownload(item, tabId, reason, siteKey)` | `_dlActions.confirmHighRiskDownload(item, tabId, reason, siteKey)` | 必须包装（TDZ） |
| 692 | `_notifyAuthAllow(item, tabId, reason)` | `_dlActions.notifyAuthAllow(item, tabId, reason)` | 必须包装（TDZ） |
| 980 | `foxApiLookup(host)` | `FOX_API.lookup(host)` | 可别名 |
| 1100 | `loadOpenPhishDomains()` | `INTEL.get('openphish').load()` | 可别名 |
| 1101 | `loadPhishDestroyDomains()` | `INTEL.get('phishdestroy').load()` | 可别名 |
| 1102 | `loadHaGeZiFilter(force)` | `INTEL.get('hagezi').load(force)` | 可别名 |
| 1104 | `maybeUpdateOpenPhish(force)` | `INTEL.get('openphish').update(force)` | 可别名 |
| 1105 | `maybeUpdatePhishDestroy(force)` | `INTEL.get('phishdestroy').update(force)` | 可别名 |
| 1106 | `maybeUpdateHaGeZi(force)` | `INTEL.get('hagezi').update(force)` | 可别名 |
| 1108 | `openPhishHit(host)` | `INTEL.get('openphish').hit(host)` | 可别名 |
| 1109 | `phishDestroyHit(host)` | `INTEL.get('phishdestroy').hit(host)` | 可别名 |
| 1110 | `haGeZiHit(host)` | `INTEL.get('hagezi').hit(host)` | 可别名 |
| 1194 | `loadState()` | `_tabState.load()` | 必须包装（TDZ） |
| 1195 | `saveState(state)` | `_tabState.save(state)` | 必须包装（TDZ） |
| 1198 | `refreshReleasedCache()` | `_tabState.refresh()` | 必须包装（TDZ） |
| 1232 | `getSettings()` | `_settings.get()` | 必须包装（TDZ） |
| 1255 | `parseHost(url)` | `BG.NET_PURE.hostOf(url)` | 可别名 |
| 1278 | `_regDomain(host)` | `BG.NET_PURE.registrableDomain(host)` | 可别名 |
| 1402 | `_riskyFileExt(name)` | `/\.(exe|msi|zip|rar|7z|dmg|pkg|apk|scr|bat|cmd|ps1|vbs|iso|img)$/i.test(String(name || '').trim())` | 可别名 |
| 1468 | `isMaliciousDanger(danger)` | `danger === 'content' || danger === 'url' || danger === 'host'` | 可别名 |
| 1494 | `isTainted(state, tabId)` | `BG.TABSTATE_PURE.isTainted(state, tabId)` | 可别名 |
| 1587 | `queryDomainAge(domain)` | `_age.query(domain)` | 必须包装（TDZ） |
| 1610 | `_dlRegDomain(h)` | `BG.NET_PURE.registrableDomain(h)` | 可别名 |
| 1612 | `_isSharedStorageHost(host)` | `_dlBlPure.isSharedStorageHost(host)` | 可别名 |
| 1613 | `_dlKeyFor(host)` | `_dlBlPure.keyFor(host, _dlRegDomain)` | 可别名 |
| 1686 | `_dlBlLoad()` | `DL_BL.store.load()` | 可别名 |
| 1688 | `_dlBlPrune()` | `DL_BL.store.prune()` | 可别名 |
| 1689 | `_dlLearnLog(kind, url, host, note)` | `DL_BL.learnLog(kind, url, host, note)` | 可别名 |
| 1708 | `_dlLearn(url, meta)` | `DL_BL.learn(url, meta)` | 可别名 |
| 1709 | `dlBlacklistAdd(host, meta)` | `DL_BL.add(host, meta)` | 可别名 |
| 1711 | `dlBlacklistHas(host)` | `DL_BL.store.has(host, _dlKeyFor, _dlRegDomain); } */` | 可别名 |
| 1723 | `dlBlacklistDomains()` | `DL_BL.store.domains()` | 可别名 |
| 1724 | `learnPayloadHosts(msg)` | `DL_BL.learnPayloadHosts(msg)` | 可别名 |
| 1731 | `_dlRedirectLearnCandidate(d)` | `_dlBlPure.redirectLearnCandidate(d, _dlRegDomain)` | 可别名 |
| 1816 | `queryIcp(domain)` | `_icp.query(domain)` | 必须包装（TDZ） |
| 2031 | `updateStats(data, hostnameFromMsg, sender)` | `_stats.record(data, hostnameFromMsg, sender)` | 必须包装（TDZ） |
| 2040 | `_analyzingTabBySource(item)` | `_gate.analyzingTabBySource(item)` | 必须包装（TDZ） |
| 2041 | `holdDownload(tabId, item)` | `_gate.hold(tabId, item)` | 必须包装（TDZ） |
| 2042 | `flushHeld(tabId)` | `_gate.flush(tabId)` | 必须包装（TDZ） |
| 2043 | `dropHeld(tabId, reason)` | `_gate.drop(tabId, reason)` | 必须包装（TDZ） |
| 2044 | `keepHeldPaused(tabId)` | `_gate.keepPaused(tabId)` | 必须包装（TDZ） |
| 2045 | `resolveAnalysis(tabId, level)` | `_gate.resolve(tabId, level)` | 必须包装（TDZ） |
| 2046 | `armAnalysis(tabId)` | `_gate.arm(tabId)` | 必须包装（TDZ） |
| 2254 | `cancelDownload(id, host, tabIds, url, filename, extBlock)` | `_dlActions.cancelDownload(id, host, tabIds, url, filename, extBlock)` | 必须包装（TDZ） |
| 2335 | `sfUpdateBadgeApply(latest, local)` | `AUTO_BADGE.apply(latest, local)` | 可别名 |
| 2336 | `sfUpdateBadgeRestore()` | `AUTO_BADGE.restore()` | 可别名 |
| 2350 | `sfUpdateNotify(latest, local)` | `AUTO_NOTIFY.fire(latest, local)` | 可别名 |
| 2351 | `sfUpdateNotifyOpen(nid)` | `AUTO_NOTIFY.open(nid)` | 可别名 |
| 2427 | `sfAutoMarkRun(key)` | `AUTO_FLAGS.markRun(key)` | 可别名 |

## 判据

* **可别名** —— 被转发对象在壳之前就已装配（`const _A = ...` / 导入的命名空间）。
* **必须包装** —— `_dlActions` / `_gate` / `_settings` 等在文件后半段装配；
  `const x = _dlActions.y` 会在模块顶层立即求值并撞 TDZ，只能留函数体（调用时才求值）。
* 函数体只允许一条 `return`；出现 `if` / `const` / 赋值即视为「壳长出了逻辑」，本工具会失败。
