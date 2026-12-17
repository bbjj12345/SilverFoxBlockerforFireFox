/*
 * src/app/autoupdate/check.js —— 自动检查更新编排（5.3 / FF 版 2026-12-04）
 *
 * 与 Chromium 线的差别只有一个：**通道集不同**。
 *   Chromium：GitHub + Edge 商店 + Chrome 商店（后两条走原生 requestUpdateCheck，拿不到版本号）。
 *   Firefox ：GitHub + Firefox Add-ons（AMO）。两条都是 HTTP 接口，都能拿到版本号，
 *             所以这里不需要「只报有没有」的那套分支，也不需要原生更新检查。
 *
 * 开关语义：**每条通道一枚**「自动检查更新」。一轮里把所有开着的通道都查一遍，
 *   取其中最高的版本写记录 / 点徽标；通知按「拿到最高版本的那条通道」的开关决定发不发。
 *   这样「只开 AMO」的用户不会因为装的是开发版就什么都查不到 —— 两条通道都是公开接口，
 *   没有 Chromium 那种「浏览器只肯问自己的商店」的硬限制。
 *
 * 单轮锁（sfAutoVerInFlight）、90% 闸门、徽标还原都在这里编排。
 * 徽标 / 通知 / 闸门 / fetch / 常量全部端口注入 —— 本模块不 import 兄弟模块，
 * 也不碰任何宿主 API（R-10 / R-2b）。
 */

export function createCheck(port) {
  const p = port || {};
  const flags = p.flags;            // { read, due, markRun }
  const fetchJson = p.fetchJson;
  const releaseApi = p.releaseApi;
  const headers = p.headers || { 'Accept': 'application/vnd.github+json' };
  const timeoutMs = p.timeoutMs || 12000;
  const UPDATE_KEY = p.UPDATE_KEY;
  const LAST_VER_KEY = p.LAST_VER_KEY;
  const storage = p.storage;
  const runtime = p.runtime;
  const normTag = p.normTag;
  const cmpVersion = p.cmpVersion;
  const badge = p.badge;            // { apply, restore }
  const notify = p.notify;          // { fire }
  /* 通道表：本宿主支持哪几条，由编排层回答（Chromium 三条 / Firefox 两条）。
     notifyKeys 是通道 → 通知开关键。 */
  const channels = Array.isArray(p.channels) ? p.channels.slice() : ['github'];
  const notifyKeys = p.notifyKeys || { github: 'notifyGithub' };
  /* AMO 通道的取版本函数：() => Promise<string>（最新版本号）。缺省 = 不支持这条通道。 */
  const fetchAmo = p.fetchAmo || null;
  const log = p.log || function () {};
  const warn = p.warn || function () {};

  let inFlight = null;

  /* flags.read 的回调形状：{ autoVer: { <channel>: boolean }, autoCloud }。
     每条通道的开关必须分别读，不能用一个布尔值代表「要不要自动检查」。 */
  function readFlag() {
    return new Promise(function (r) { flags.read(function (f) { r(f || {}); }); });
  }

  /**
   * 「记下这次查到的版本 + 更新徽标 + 发通知」的唯一出口。
   *
   * 手动路径（设置页查到版本后发 SF_UPDATE_NOTIFY）与自动路径都调这里 ——
   *   记录结构一改只需改一处（否则就是「改 A 必须记得改 B」）。
   *
   * afterWrite：自动检查要求「先 markRun(写上次成功时间) 再动徽标/通知」保持原副作用顺序；
   *   手动路径不需要 markRun，传空即可。顺序由调用方决定，本函数不猜。
   */
  function record(latest, local, afterWrite, notifyKey) {
    const tag = normTag(latest);
    let cur = normTag(local);
    if (!cur) { try { cur = normTag(manifestVersion()); } catch (e) { cur = ''; } }
    const newer = !!tag && cmpVersion(tag, cur) > 0;
    try {
      storage.local.set({ [UPDATE_KEY]: { at: p.now ? p.now() : Date.now(), latest: tag, local: cur, newer: newer } });
    } catch (e) {}
    if (typeof afterWrite === 'function') { try { afterWrite(); } catch (e) {} }
    badge.apply(tag, cur);
    // 通知按通道读自己的开关（缺省 = GitHub 那一枚）
    notify.fire(tag, cur, notifyKey || notifyKeys.github);
    return { tag: tag, cur: cur, newer: newer };
  }

  function manifestVersion() {
    try { return (runtime.getManifest() || {}).version || ''; } catch (e) { return ''; }
  }

  /** GitHub：读 release 的 tag。返回 { ok, latest } 或 { ok:false, error }。 */
  async function probeGithub() {
    let json = null;
    try {
      json = await fetchJson(releaseApi, { headers: headers }, timeoutMs);
    } catch (e) {
      // 网络失败不改既有状态：上一周期查到的「有新版本」不该被一次超时抹掉
      warn('[SilverFoxBlocker][自动检查更新] GitHub 查询失败：', e && e.message ? e.message : e);
      return { ok: false, error: String(e && e.message ? e.message : e) };
    }
    const latest = normTag((json && (json.tag_name || json.name)) || '');
    if (!latest) return { ok: false, error: '响应里没有版本号' };
    return { ok: true, latest: latest };
  }

  /** Firefox Add-ons：读 AMO 上当前发布的版本号。 */
  async function probeFirefox() {
    if (!fetchAmo) return { ok: false, error: 'no-amo-port' };
    try {
      const latest = normTag(await fetchAmo());
      if (!latest) return { ok: false, error: '响应里没有版本号' };
      return { ok: true, latest: latest };
    } catch (e) {
      warn('[SilverFoxBlocker][自动检查更新] Firefox Add-ons 查询失败：', e && e.message ? e.message : e);
      return { ok: false, error: String(e && e.message ? e.message : e) };
    }
  }

  async function once() {
    const flagsNow = await readFlag();
    const autoVer = flagsNow.autoVer || {};
    // 只查「自己那枚开关开着」的通道；一枚都没开就什么都不做（也不点徽标）
    const on = channels.filter(function (ch) { return autoVer[ch] === true; });
    if (!on.length) { badge.restore(); return { skipped: 'off' }; }

    const local = manifestVersion();
    const parts = [];
    let best = null;

    // 顺序执行：通道只有两条，串行更容易读日志，也避免同时打两个接口
    for (const ch of on) {
      const r = (ch === 'firefox') ? await probeFirefox() : await probeGithub();
      parts.push({ channel: ch, ok: !!r.ok, latest: r.latest || '', error: r.error || '' });
      if (r.ok && r.latest && (!best || cmpVersion(r.latest, best.latest) > 0)) {
        best = { channel: ch, latest: r.latest };
      }
    }

    if (!best) {
      // 全部失败：不写「上次成功」，下个周期还会再试
      warn('[SilverFoxBlocker][自动检查更新] 本轮没有任何通道拿到版本号');
      return { ok: false, results: parts };
    }

    // 记录 / 徽标 / 通知统一走 record()；markRun 夹在写盘与徽标之间，保持原副作用顺序。
    // 通知只发一次，用「拿到最高版本的那条通道」的开关 —— 两条都开时不会弹两条。
    const rec = record(best.latest, local, function () { flags.markRun(LAST_VER_KEY); }, notifyKeys[best.channel]);
    log('[SilverFoxBlocker][自动检查更新] ' + best.channel + ' 最新 v' + rec.tag + '，当前 v' + rec.cur +
      (rec.newer ? '（有新版本）' : '（已是最新）'));
    return { ok: true, channel: best.channel, latest: rec.tag, local: rec.cur, newer: rec.newer, results: parts };
  }

  // 所有调用方（闹钟 / 启动补偿 / 设置页开关）都走这里
  async function run(force) {
    if (inFlight) { badge.restore(); return { skipped: 'busy' }; }
    if (!force && !(await flags.due(LAST_VER_KEY, p.verPeriod))) {
      // 没到点也还原徽标：扩展重载 / 重启会清掉浏览器 UI 状态，但缓存还在
      badge.restore();
      return { skipped: 'not-due' };
    }
    inFlight = once();
    try { return await inFlight; }
    finally { inFlight = null; }
  }

  return { once: once, run: run, record: record, isBusy: function () { return !!inFlight; } };
}
