#!/usr/bin/env node
/**
 * tools/test-firefox-boot.js —— Firefox（AMO）后台启动自检（2026-11-29）
 *
 * 跑法：node tools/test-firefox-boot.js
 *
 * 为什么单独测这个：
 *   Firefox 的 MV3 后台是 **event page**（普通页面上下文），没有 `importScripts`。
 *   旧版 background.js 第一行就是 importScripts(...)，在 Firefox 里会直接 TypeError，
 *   表现为「扩展装上了、图标也在，但什么都不拦」—— 不报错给用户、只进控制台。
 *   这类问题只能靠「按 Firefox 的加载顺序真的跑一遍」来钉住。
 *
 * 做法：按 manifest 里 background.scripts 的顺序，把 4 个依赖 + background.js
 *   依次放进**同一个** vm 上下文（模拟页面里多个 <script> 共享全局作用域），
 *   全程**不提供** importScripts，chrome / indexedDB 用万能桩。
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const MANIFEST = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));

let pass = 0, fail = 0;
function t(name, ok, extra) {
  if (ok) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (extra ? '  → ' + extra : '')); }
}

// ---- 断言 1：本仓库已与 Chromium 线硬隔离 → 只能有 scripts，且 background.js 排在最后 ----
// ★ 2026-11-29：原来断言「双后台键并存」（一份源码两端共用）；硬隔离后改为
//   「只允许 background.scripts」——留着 service_worker 会让 addons-linter 报不支持。
console.log('\n【manifest：Firefox 单后台声明】');
const bg = MANIFEST.background || {};
t('只声明 background.scripts（不含 service_worker）', !bg.service_worker && Array.isArray(bg.scripts));
t('保留 browser_specific_settings.gecko（AMO 签名必需）',
  !!(MANIFEST.browser_specific_settings && MANIFEST.browser_specific_settings.gecko && MANIFEST.browser_specific_settings.gecko.id));
t('scripts 以 background.js 结尾（依赖必须先加载）',
  (bg.scripts || [])[bg.scripts.length - 1] === 'background.js',
  JSON.stringify(bg.scripts));
t('scripts 覆盖 background.js 里 importScripts 的同一批依赖',
  ['rules/iocs.js', 'rules/analyzer.js', 'rules/liststore.js', 'crypto-helper.js']
    .every((f) => (bg.scripts || []).indexOf(f) !== -1));
t('gecko.id 是自有域名（不依赖 GitHub Pages）',
  !!(MANIFEST.browser_specific_settings && MANIFEST.browser_specific_settings.gecko &&
     /@silverfoxblocker\.dpdns\.org$/.test(MANIFEST.browser_specific_settings.gecko.id || '')));
t('data_collection_permissions 已声明（2025-11-03 起新扩展必填）',
  !!(MANIFEST.browser_specific_settings.gecko.data_collection_permissions || {}).required);
const dcp = MANIFEST.browser_specific_settings.gecko.data_collection_permissions;
/* ★ 2026-11-30：改为如实声明。默认开启的 RDAP 会把当前页注册域名发给 rdap.org，
   Mozilla 的 browsingActivity 明确含「網域 / URL」，报 none 属低报（AMO 可拒签）。 */
t('如实声明浏览活动外发（required 含 browsingActivity、且不含 none）',
  JSON.stringify(dcp.required) === '["browsingActivity"]' &&
  (dcp.optional || []).indexOf('browsingActivity') === -1, JSON.stringify(dcp));
// ★ 2026-11-29：AMO 报「Manifest key not supported by the specified minimum Firefox
//   for Android version」—— data_collection_permissions 在 Android 上要 142 才识别，
//   桌面端仍留 140，所以必须用 gecko_android 单独把 Android 门槛抬到 142。
const ga = (MANIFEST.browser_specific_settings || {}).gecko_android || {};
t('gecko_android.strict_min_version >= 142.0（否则 AMO 报 Android 版本不支持该键）',
  parseInt(ga.strict_min_version, 10) >= 142, JSON.stringify(ga));

// ---- 断言 2：按 Firefox 的顺序真的跑一遍（无 importScripts）----
console.log('\n【Firefox event page：无 importScripts 冷启动】');
function anyFn() {
  const f = function () { return anyFn(); };
  return new Proxy(f, {
    get: (o, p) => (p === 'then' || p === Symbol.toPrimitive || p === 'toString' ? undefined : anyFn()),
    apply: () => anyFn(),
  });
}
const chromeStub = new Proxy(function () {}, { get: () => anyFn(), apply: () => anyFn() });

const ctx = {
  console: { log() {}, warn() {}, error() {}, info() {}, debug() {} },
  chrome: chromeStub,
  setTimeout, clearTimeout, setInterval, clearInterval,
  Promise, Date, Math, JSON, URL, URLSearchParams, TextEncoder, TextDecoder, atob, btoa,
  AbortController, fetch: () => Promise.reject(new Error('no network in test')),
  indexedDB: anyFn(), IDBKeyRange: anyFn(), caches: anyFn(), crypto: anyFn(),
  navigator: { userAgent: 'Mozilla/5.0 (X11; Linux x86_64; rv:141.0) Gecko/20100101 Firefox/141.0' },
  // 注意：**故意不提供 importScripts**，这正是 Firefox 的真实环境
};
ctx.self = ctx;
ctx.window = ctx;
ctx.globalThis = ctx;
const context = vm.createContext(ctx);

let bootError = null;
try {
  for (const rel of bg.scripts) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    vm.runInContext(code, context, { filename: rel });
  }
} catch (e) {
  bootError = e;
}
t('按 manifest 顺序加载 4 个依赖 + background.js 不抛错', !bootError,
  bootError && (bootError.name + ': ' + bootError.message));
t('importScripts 不存在时没有 TypeError', !(bootError && /importScripts/.test(String(bootError.message))));

// 依赖是否真的挂到了全局（Firefox 下靠 scripts 顺序，不靠 importScripts）
t('rules/iocs.js 已注入全局分析器', !!(ctx.SF_ANALYZER || (ctx.self && ctx.self.SF)),
  Object.keys(ctx).filter((k) => /^SF/.test(k)).join(','));
t('background.js 的 queryIcp 已定义', typeof ctx.queryIcp === 'function');
// 注意：顶层 const 不会变成 globalThis 的属性（浏览器里也一样），必须在本上下文里求值。
t('background.js 的 SF_IS_FIREFOX 被识别为 false（桩是 chrome-extension://）',
  vm.runInContext('SF_IS_FIREFOX', context) === false,
  vm.runInContext('typeof SF_IS_FIREFOX', context));

// ---- 断言 3：真实的 Firefox URL 前缀下 SF_IS_FIREFOX 必须为 true ----
console.log('\n【SF_IS_FIREFOX：moz-extension 前缀】');
const ctx2 = vm.createContext(Object.assign({}, ctx, { chrome: new Proxy({}, {
  get: (o, p) => (p === 'runtime' ? { getURL: () => 'moz-extension://11111111-2222-3333-4444-555555555555/' } : anyFn())
}) }));
// 只截取常量的那一小段，避免整个 background.js 再跑一遍
const src = fs.readFileSync(path.join(ROOT, 'background.js'), 'utf8');
const i = src.indexOf('const SF_IS_FIREFOX = (function () {');
const j = src.indexOf('})();', i) + 5;
/* 这段常量走平台层（PF.runtime.getURL），不是裸 chrome —— 切片时必须把 PF 也造出来，
   否则 catch 兜底成 false，测试看起来「识别失败」其实是桩不全（2026-12-04 踩到）。 */
vm.runInContext('var chrome = this.chrome; var PF = { runtime: this.chrome.runtime };' + src.slice(i, j), ctx2);
t('moz-extension:// → SF_IS_FIREFOX === true',
  vm.runInContext('SF_IS_FIREFOX', ctx2) === true,
  vm.runInContext('typeof SF_IS_FIREFOX', ctx2));

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
