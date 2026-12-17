#!/usr/bin/env node
'use strict';
/**
 * tools/test-return-tab.js —— 「返回上一页」域的回归（2026-12-04 重写，适配源码树）
 *
 * 旧的版本从 background.js 里按行抽自由函数（sfRememberReturnTab / sfCloseTabAndReturn）。
 * 5.13 之后这两件事已经搬进 src/app/tabreturn/（store + closeReturn 两个工厂），
 * 所以这里直接吃 bg/background-main.js 导出的 TABRETURN，行为断言一条不丢：
 *
 *   1) 记录与消费：只收数字、拒绝自指、超过 20 条丢最旧；
 *   2) 正常路径：先激活来源页 →（跨窗口时）提窗口 → 再关自己 —— 顺序错就「先关后激活」，
 *      焦点仍可能落回左邻；
 *   3) 没记录（手动粘贴打开）/ 来源页已关：只关自己，returned=false 让页面走旧兜底；
 *   4) 消费后清账：同一条记录不会被第二次使用。
 *
 * 跑法：node tools/test-return-tab.js
 */
const path = require('path');
const ROOT = path.join(__dirname, '..');
const BUNDLE = require(path.join(ROOT, 'bg', 'background-main.js'));

let pass = 0, fail = 0;
function t(name, cond, extra) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (extra === undefined ? '' : '  →  ' + JSON.stringify(extra))); }
}

/* ---- 假 storage：只认 set(payload, cb) / get(defaults, cb) ---- */
function mkStorage(initial) {
  const box = Object.assign({}, initial || {});
  const calls = [];
  return {
    calls: calls,
    box: box,
    set: function (payload, cb) { calls.push(['set', Object.keys(payload)]); Object.assign(box, payload); if (cb) cb(); },
    get: function (defaults, cb) {
      const out = {};
      Object.keys(defaults || {}).forEach(function (k) { out[k] = (k in box) ? box[k] : defaults[k]; });
      calls.push(['get', Object.keys(defaults || {})]);
      cb(out);
    }
  };
}

console.log('\n【store：记住 / 拒绝 / 溢出 / 落盘】');
{
  const st = mkStorage();
  const store = BUNDLE.TABRETURN.createReturnTabsStore({ storage: st, runtime: { lastError: null } });

  store.remember(10, 3);
  let seen = null;
  store.read(function (m) { seen = m; });
  t('数字 id 被记住', seen && seen['10'] === 3, seen);
  t('记住后立刻落盘（键名仍是跨版本契约 sfReturnTabs）',
    st.calls.some(function (c) { return c[0] === 'set' && c[1].indexOf('sfReturnTabs') !== -1; }), st.calls);

  store.remember('abc', 3);
  store.remember(11, 11);
  store.read(function (m) { seen = m; });
  t('非数字 id / 自指不被记住', !seen.abc && seen['11'] === undefined, seen);

  for (let i = 100; i < 125; i++) store.remember(i, 1);
  store.read(function (m) { seen = m; });
  const keys = Object.keys(seen);
  t('最多保留 20 条', keys.length === 20, keys.length);
  t('溢出时丢最旧（100 已不在、124 在）', seen['100'] === undefined && seen['124'] === 1, keys.slice(0, 4));

  store.forget(124);
  store.read(function (m) { seen = m; });
  t('消费后清账', seen['124'] === undefined);
  store.forget(999);
  t('forget 不存在的 id 不抛', true);
}

console.log('\n【closeReturn：四条出口】');
function mkTabs(opts) {
  const log = [];
  const o = opts || {};
  return {
    log: log,
    get: function (id, cb) {
      log.push('get:' + id);
      if (o.originGone) return cb(new Error('no tab'), null);
      cb(null, { id: id, windowId: o.windowId === undefined ? 7 : o.windowId });
    },
    activate: function (id, cb) { log.push('activate:' + id); cb && cb(); },
    remove: function (id, cb) { log.push('remove:' + id); cb && cb(); }
  };
}

function runCase(storeMap, curId, opts) {
  const st = mkStorage({ sfReturnTabs: storeMap });
  const store = BUNDLE.TABRETURN.createReturnTabsStore({ storage: st, runtime: { lastError: null } });
  const tabs = mkTabs(opts);
  const windows = { focus: function (id, cb) { tabs.log.push('focus:' + id); cb && cb(); } };
  const close = BUNDLE.TABRETURN.createCloseReturn({ store: store, tabs: tabs, windows: windows });
  let res = null;
  close.run(curId, function (r) { res = r; });
  return { res: res, log: tabs.log, store: store };
}

{
  const r = runCase({}, 'x', {});
  t('调用方没给标签 id → no-tab，什么都不做', r.res.reason === 'no-tab' && r.log.length === 0, r);
}

{
  const r = runCase({}, 20, {});
  t('没有来源记录 → 只关自己（no-origin）',
    r.res.reason === 'no-origin' && r.res.returned === false && r.log.indexOf('remove:20') !== -1, r.log);
}

{
  const r = runCase({ 20: 3 }, 20, { originGone: true });
  t('来源页已关 → 只关自己（origin-gone）',
    r.res.reason === 'origin-gone' && r.res.returned === false && r.log.indexOf('remove:20') !== -1, r.log);
}

{
  const r = runCase({ 20: 3 }, 20, { windowId: 7 });
  const iAct = r.log.indexOf('activate:3');
  const iFocus = r.log.indexOf('focus:7');
  const iRm = r.log.indexOf('remove:20');
  t('正常路径 returned=true', r.res.returned === true, r.res);
  t('顺序：激活来源页 → 提窗口 → 关自己', iAct !== -1 && iFocus > iAct && iRm > iFocus, r.log);
  t('跨窗口时把来源窗口提到前台', iFocus !== -1, r.log);
}

{
  const r = runCase({ 20: 3 }, 20, {});
  let after = null;
  r.store.read(function (m) { after = m; });
  t('消费后对照表清空（同一条不会被第二次使用）', after['20'] === undefined, after);
}

console.log('\n结果：' + pass + ' 通过 / ' + fail + ' 失败');
process.exit(fail ? 1 : 0);
