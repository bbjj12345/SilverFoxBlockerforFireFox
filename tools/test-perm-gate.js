#!/usr/bin/env node
/**
 * tools/test-perm-gate.js —— host 权限引导（Firefox 适配）自检（2026-11-29）
 *
 * 跑法：node tools/test-perm-gate.js
 *
 * 背景：Firefox 的 MV3 把 host_permissions 当作用户可随时撤销的权限。用户在 about:addons
 *   里关掉「访问所有网站的数据」后，content_scripts 不再注入，扩展看起来「装好了但没反应」。
 *   这里锁住三件事：
 *     1) 提示条默认 hidden（Chrome/Edge 永远看不到）；
 *     2) 关 -> 开 的请求只能发生在按钮点击里（permissions.request 要求用户手势，
 *        写在加载路径上会直接抛错，变成静默失效）；
 *     3) 权限恢复后提示条要能自己消失（contains -> hidden）。
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

let pass = 0, fail = 0;
function t(name, ok, extra) {
  if (ok) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (extra ? '  → ' + extra : '')); }
}

const oHtml = read('ui/options.html');
const pJs = read('ui/popup.js');
const oJs = read('ui/options.js');
const oCss = read('ui/options.css');
const pCss = read('ui/popup.css');
const pHtml = read('ui/popup.html');

console.log('\n【设置页：提示条结构】');
t('settings 有 permGate 且默认 hidden', /<div class="perm-gate" id="permGate" hidden>/.test(oHtml));
t('settings 有 permGrant 按钮', /id="permGrant"/.test(oHtml));
t('提示条位于 main.content 内（不破坏版式流）',
  oHtml.indexOf('id="permGate"') > oHtml.indexOf('<main class="content" id="content"'));

console.log('\n【弹窗：提示条结构】');
t('popup 有 permGate 且默认 hidden', /<div class="perm-gate" id="permGate" hidden>/.test(pHtml));
t('popup 有 permGrant 按钮', /id="permGrant"/.test(pHtml));

console.log('\n【行为：实现只有一份（ui/perm-gate.js），两个页面各自挂一次】');
/* 2026-12-04：两个页面原来各写一遍（40 行 × 2），改文案要改两处 —— 违反 C-0。
   现在实现集中在 ui/perm-gate.js，options.js / popup.js 只留一行挂载调用。
   这样「删掉实现，两个页面都 import 失败」而不是「删了一个另一个还在」。 */
const gate = read('ui/perm-gate.js');
t('实现只有一份：ui/perm-gate.js 存在', !!gate);
t('用 permissions.contains 判断是否已授权', /permissions\.contains\(|perms\.contains\(/.test(gate));
t('用 permissions.request 申请（<all_urls>）', /perms\.request\(\s*REQ/.test(gate));
t('授到权后把提示条隐藏（apply(granted)）', /box\.hidden\s*=\s*!!granted/.test(gate));
const clickIdx = gate.indexOf("btn.addEventListener('click'");
const reqIdx = gate.indexOf('perms.request(REQ');
t('request 位于 click 监听之内（满足用户手势要求）', clickIdx > -1 && reqIdx > clickIdx);
t('没有在加载路径上直接 request', (gate.match(/perms\.request\(/g) || []).length === 1);
t('没有 permissions 能力时直接隐藏（Chromium 行为不变）', /if \(!perms \|\| !perms\.contains\)/.test(gate));
[['options.js', oJs], ['popup.js', pJs]].forEach(function (pair) {
  const name = pair[0], src = pair[1];
  t(name + ' import 了共用实现', /import \{ mountPermGate \} from '\.\/perm-gate\.js'/.test(src));
  t(name + ' 调用了 mountPermGate(PF, $)', /mountPermGate\(PF, \$\)/.test(src));
  t(name + ' 自己不再直接摸 permissions', !/permissions\.(contains|request)\(/.test(src));
});

console.log('\n【样式：hidden 时不占位】');
t('options.css 里 .perm-gate[hidden] 会被压掉', /\.perm-gate\[hidden\]\s*\{\s*display:\s*none\s*!important/.test(oCss));
t('popup.css 里 .perm-gate[hidden] 会被压掉', /\.perm-gate\[hidden\]\s*\{\s*display:\s*none\s*!important/.test(pCss));
t('两套样式都有浅色模式覆盖', /html\.theme-light \.perm-gate/.test(oCss) && /html\.theme-light \.perm-gate/.test(pCss));

console.log('\n【缓存戳：改了 js/css 必须换戳】');
/* 断言「戳不早于某个日期」，不写死具体值：同一天多次改入口脚本时戳会带序号，
   写死日期等于给「顺手改断言」留口子（见重构指南 4.2 ⑦）。 */
function tagOf(src, file) {
  const m = src.match(new RegExp(file.replace('.', '\\.') + '\\?v=(\\d{8})'));
  return m ? parseInt(m[1], 10) : 0;
}
t('options.html 引用 options.js 且缓存戳不早于 20261130', tagOf(oHtml, 'options.js') >= 20261130);
t('options.html 引用 options.css 且缓存戳不早于 20261130', tagOf(oHtml, 'options.css') >= 20261130);
t('popup.html 引用 popup.js 且缓存戳不早于 20261130', tagOf(pHtml, 'popup.js') >= 20261130);

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
