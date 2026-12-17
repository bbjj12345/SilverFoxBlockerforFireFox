#!/usr/bin/env node
/**
 * tools/test-update-channels.js —— FF 线的两条更新通道 + 「检查环境」（2026-12-04）
 *
 * 跑法：node tools/test-update-channels.js
 *
 * FF 线只发在 GitHub Releases 与 Firefox Add-ons（AMO）两处。两条都是公开 HTTP 接口、
 * 都能拿到版本号 —— 所以这里没有 Chromium 那套「原生 requestUpdateCheck 只回答有没有」
 * 的分支，也没有「只有商店版才问商店」的限制。
 *
 * 这个测试钉住四件事：
 *   ① 结构：两行按钮、每行一组开关（自动检查 / 通知），四枚默认全关；
 *   ② 前台：AMO 检查拿得到版本号、GitHub 仍走四级接力、两条通道的通知按自己的开关走；
 *   ③ 后台：只查「开关开着」的通道，都开时取最高版本、只发一条通知；
 *   ④ 「检查环境」只说事实、不动任何开关（Firefox 不暴露安装方式，详见 updater.js 注释）。
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');

const HTML = read('ui/options.html');
/* 2026-12-04（FF 线）：GitHub 通道 / 「检查环境」/「本地版」的节点按惯例注释保留在 HTML 里，
   所以「界面上没有这个东西」必须拿剥掉注释后的 HTML 判，不能直接 includes()。 */
const HTML_LIVE = HTML.replace(/<!--[\s\S]*?-->/g, '');
const CSS = read('ui/options.css');
const UPD = read('ui/options/about/updater.js');
const OPT_JS = read('ui/options.js');
const SRC_CHECK = read('src/app/autoupdate/check.js');
const SRC_PORTS = read('src/app/autoupdate/ports.js');
const SRC_CONFIG = read('src/app/autoupdate/config.js');
const BG = read('background.js');

let pass = 0, fail = 0;
function t(name, cond, extra) {
  if (cond) { pass++; console.log('  ✓ ' + name); }
  else { fail++; console.log('  ✗ ' + name + (extra ? '  ← ' + extra : '')); }
}
function group(n) { console.log('\n' + n); }

const AUTO_IDS = ['autoCheckGithub', 'autoCheckFirefox'];
const NOTIFY_IDS = ['notifyGithub', 'notifyFirefox'];

/* ------------------------------------------------------------------ 1. 结构 */
group('1) 结构（ui/options.html / options.css）');

t('只剩一枚检查按钮：Firefox Add-ons',
  HTML_LIVE.includes('id="checkUpdateFirefoxBtn"') && !HTML_LIVE.includes('id="checkUpdateBtn"'));
t('按钮文案是「从 Firefox Add-ons 检查更新」',
  />从 Firefox Add-ons 检查更新</.test(HTML_LIVE) && !/>从 GitHub 检查更新</.test(HTML_LIVE));
t('「检查环境」按钮已下线（Firefox 没有开发人员模式）',
  !HTML_LIVE.includes('id="checkEnvBtn"') && !HTML_LIVE.includes('id="checkEnvTip"'));
t('GitHub 通道的两枚开关已下线',
  !HTML_LIVE.includes('id="autoCheckGithub"') && !HTML_LIVE.includes('id="notifyGithub"'));
t('旧节点按惯例注释保留（不是删掉）',
  HTML.includes('id="checkUpdateBtn"') && HTML.includes('id="checkEnvBtn"') &&
  HTML.includes('id="manualCheckUpdate"'));
t('没有留下 Edge / Chrome 商店的按钮与开关',
  !HTML.includes('checkUpdateEdgeBtn') && !HTML.includes('checkUpdateChromeBtn') &&
  !HTML.includes('autoCheckEdge') && !HTML.includes('notifyChrome'));
t('旧文案「建议每天检查一次」已删除', !HTML.includes('建议每天检查一次'));
t('版本号独占一行头（#verAbout 后面没有按钮）',
  /id="verAbout"[\s\S]{0,120}<\/span><\/span>/.test(HTML_LIVE) && !HTML_LIVE.includes('checkEnvBtn'));
t('只剩一行通道按钮（一个 .upd-line）', (HTML_LIVE.match(/class="upd-line"/g) || []).length === 1);
t('只剩两枚通道开关（Firefox 那一组）',
  HTML_LIVE.includes('id="autoCheckFirefox"') && HTML_LIVE.includes('id="notifyFirefox"'));
t('「自动检查更新」与「通知」在同一行内相邻',
  /id="autoCheckFirefox"[\s\S]{0,1200}id="notifyFirefox"/.test(HTML_LIVE));
t('开关文字沿用「自动检查更新」「检查到更新时发送系统通知」',
  (HTML_LIVE.match(/自动检查更新/g) || []).length >= 1 &&
  (HTML_LIVE.match(/检查到更新时发送系统通知/g) || []).length >= 1);
t('只在「商店版」一行说明（「本地版」整行下线）',
  !HTML_LIVE.includes('>本地版<') && />商店版</.test(HTML_LIVE));
t('本地版三个下载入口与提取码提示已下线',
  !HTML_LIVE.includes('id="manualCheckUpdate"') && !HTML_LIVE.includes('id="lanzouUpdate"') &&
  !HTML_LIVE.includes('id="lanzouPwdTip"'));
t('扩展商店只有一枚按钮，指向 AMO',
  HTML.includes('id="amoStoreLink"') && /href="https:\/\/addons\.mozilla\.org\//.test(HTML) && !HTML.includes('edgeStoreLink'));
t('商店说明写的是 Mozilla 审核 + AMO 推送更新',
  HTML_LIVE.includes('经过 Mozilla 审核') && HTML_LIVE.includes('AMO'));
t('商店说明不再比较「GitHub 上的最新版」',
  !HTML_LIVE.includes('版本号必然落后') && !HTML_LIVE.includes('请自行选择需要使用的版本'));
t('隐私政策 / 项目仓库指向本线仓库（SilverFoxBlockerforFireFox）',
  HTML.includes('github.com/bbjj12345/SilverFoxBlockerforFireFox/blob/main/PRIVACY.md') &&
  HTML.includes('gitee.com/bbjj12345/SilverFoxBlockerforFireFox') &&
  !HTML.includes('github.com/bbjj12345/SilverFoxBlocker/blob/main/PRIVACY.md'));
t('关于页整屏宽（.content:has(#about.active) → max-width: none）',
  /\.content:has\(#about\.active\) \{\s*max-width: none;/.test(CSS));
t('其它页仍是 920px 版心（整屏只给关于页）', /\.content \{[^}]*max-width: 920px/.test(CSS));
t('版本行没有被提前闭合（两枚开关都在 #SF_UC_VER_WRAP 里，本地版行已注释）',
  (() => {
    const start = HTML_LIVE.indexOf('id="SF_UC_VER_WRAP"');
    const ff = HTML_LIVE.indexOf('id="SF_UC_LINE_FF"');
    const tail = HTML_LIVE.indexOf('id="autoUpdateTip"');
    return start > 0 && ff > start && tail > ff &&
      HTML_LIVE.indexOf('id="autoCheckFirefox"') < tail &&
      HTML_LIVE.indexOf('id="notifyFirefox"') < tail &&
      HTML_LIVE.indexOf('id="SF_UC_ROW_VER"') === -1;
  })());

/* ------------------------------------------------------- 2. 前台：两条通道 */
group('2) 前台（ui/options/about/updater.js）');

t('两条通道 → 各自那枚自动检查的存储键',
  /SF_CHANNEL_AUTO_KEY = \{ github: 'autoCheckGithub', firefox: 'autoCheckFirefox' \}/.test(UPD));
t('AMO 接口是 addons.mozilla.org 的公开 v5 接口',
  UPD.includes('https://addons.mozilla.org/api/v5/addons/addon/silverfoxblocker/'));
/* 旧实现按惯例以 // 注释保留（含「原生 requestUpdateCheck」这个说法），
   所以这里要剥掉注释再扫 —— 否则「保留了旧代码」反而被判成「还在用」。 */
function stripComments(src) {
  return String(src)
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '');
}
const UPD_CODE = stripComments(UPD);
t('不再使用原生 requestUpdateCheck（Firefox 不支持）', !UPD_CODE.includes('requestUpdateCheck'));
t('GitHub 通道与「检查环境」的绑定已注释（函数保留）',
  !/^\s*(const gh = \$\('checkUpdateBtn'\)|const envBtn = \$\('checkEnvBtn'\))/m.test(UPD_CODE) &&
  UPD_CODE.includes('function runGithub') && UPD_CODE.includes('function runEnvCheck'));
t('Firefox Add-ons 的绑定仍在', /const ff = \$\('checkUpdateFirefoxBtn'\)/.test(UPD_CODE));
t('检查环境不再按商店 ID / update_url 猜装法（不申请 management 权限）',
  !UPD.includes('SF_STORE_IDS') && !UPD.includes('management.getSelf'));
t('AMO 通道的手动检查会带上 channel=firefox',
  /type: 'SF_UPDATE_NOTIFY', latest: sfNormTag\(tag\), current: cur, channel: 'firefox'/.test(UPD));
t('AMO 查询有超时兜底（AbortController + 10s）', /AbortController/.test(UPD) && /ms \|\| 10000/.test(UPD));
t('AMO 三种回执都在：查询中 / 已是最新 / 失败',
  UPD.includes('正在向 Firefox Add-ons 查询') && UPD.includes('商店里没有更新的版本') &&
  UPD.includes('addons.mozilla.org 不可达'));
t('「检查环境」仍不写任何开关（虽已下线，实现里没有 storage.sync.set）',
  (() => {
    const i = UPD.indexOf('function runEnvCheck');
    const j = UPD.indexOf('function bind()', i);
    return i > 0 && j > i && !UPD.slice(i, j).includes('storage.sync.set');
  })());

/* ------------------------------------------------------------- 3. 默认值口径 */
group('3) 默认值（前台与后台同一口径）');
/* 2026-12-04：AMO 那条「自动检查更新」改为默认开（本线只剩一条通道，默认开只多一次
   每 6 小时的公开版本号查询）；通知仍默认关。 */
t('DEFAULTS：autoCheckFirefox 默认开，其余三枚默认关',
  OPT_JS.includes('autoCheckFirefox: true') &&
  ['autoCheckGithub', 'notifyGithub', 'notifyFirefox'].every((id) => OPT_JS.includes(id + ': false')));
t('collectSettings 读四枚、缺元素按 false',
  AUTO_IDS.concat(NOTIFY_IDS).every((id) => OPT_JS.includes(id + ": ($('" + id + "')")));
t('绑定：自动检查按「缺键 = 开」，通知两枚按「缺键 = 关」且不触发请求',
  OPT_JS.includes("bindOne('notify' + ch, 'notify' + ch, null, false)") &&
  OPT_JS.includes("bindOne('autoCheck' + ch, 'autoCheck' + ch, 'SF_AUTO_CHECK_NOW', true)"));
t('页面只绑 Firefox 这一路（GitHub 清单已注释）',
  OPT_JS.includes("const VER_CHANNELS = ['Firefox'];") &&
  OPT_JS.includes("// const VER_CHANNELS = ['Github', 'Firefox'];"));
t('后台：AMO 缺键按开（!== false），GitHub 仍按关',
  SRC_PORTS.includes('autoCheckFirefox: true') && SRC_PORTS.includes('firefox: s.autoCheckFirefox !== false') &&
  SRC_PORTS.includes('autoCheckGithub: false'));
t('云端名单那枚仍默认开（与渠道无关）', /autoCloudUpdate: true/.test(SRC_PORTS));
t('通知开关键按通道定义（config）',
  SRC_CONFIG.includes("VER_NOTIFY_KEYS = { github: 'notifyGithub', firefox: 'notifyFirefox' }"));
t('GitHub Release 接口指向本线仓库', SRC_CONFIG.includes('SilverFoxBlockerforFireFox/releases/latest'));

/* ------------------------------------------------------------- 4. 后台装配 */
group('4) 后台装配（background.js / check.js）');
t('后台通道表只剩 firefox（GitHub 通道注释保留）',
  /^\s*channels: \['firefox'\]/m.test(BG) && /\/\/ channels: \['github', 'firefox'\]/.test(BG));
t('AMO 取版本读 current_version.version',
  /current_version\.version/.test(BG) && /AUTO\.AMO_API/.test(BG));
t('check 有 channels / fetchAmo / notifyKeys 三个端口',
  /const channels = Array\.isArray\(p\.channels\)/.test(SRC_CHECK) &&
  /const fetchAmo = p\.fetchAmo \|\| null;/.test(SRC_CHECK) &&
  /const notifyKeys = p\.notifyKeys \|\|/.test(SRC_CHECK));
t('只查「开关开着」的通道；一枚没开直接 skipped',
  /const on = channels\.filter\(function \(ch\) \{ return autoVer\[ch\] === true; \}\)/.test(SRC_CHECK) &&
  /if \(!on\.length\) \{ badge\.restore\(\); return \{ skipped: 'off' \}; \}/.test(SRC_CHECK));
t('两条通道都查完后取最高版本（不是「最后一条覆盖」）',
  /cmpVersion\(r\.latest, best\.latest\) > 0/.test(SRC_CHECK));
t('通知只发一次，用拿到最高版本那条通道的开关',
  /record\(best\.latest, local, function \(\) \{ flags\.markRun\(LAST_VER_KEY\); \}, notifyKeys\[best\.channel\]\)/.test(SRC_CHECK));
t('全部失败时不写「上次成功」（下个周期还会再试）',
  /if \(!best\) \{[\s\S]{0,260}return \{ ok: false, results: parts \}/.test(SRC_CHECK));

/* --------------------------------------------------- 5. 前台行为（真代码） */
group('5) 前台行为（假 DOM 跑真代码）');

function mkEl(id) {
  const h = {};
  return {
    id: id, textContent: '', hidden: true, className: '', checked: false, disabled: false,
    addEventListener: function (ev, fn) { (h[ev] = h[ev] || []).push(fn); },
    fire: function (ev) { (h[ev] || []).forEach((f) => f({ target: this })); }
  };
}

/* 只取「通道表 + 三个按钮」这一段真实代码；切到「旧实现」注释为止。 */
const CODE = UPD.slice(UPD.indexOf('const SF_CHANNEL_AUTO_KEY'), UPD.indexOf('// ---- 旧实现（5.37 之前）'));

function makeEnv(opts) {
  opts = opts || {};
  const els = {};
  ['checkUpdateBtn', 'checkUpdateFirefoxBtn', 'checkEnvBtn',
    'checkUpdateTip', 'checkUpdateFirefoxTip', 'checkEnvTip',
    'autoCheckGithub', 'autoCheckFirefox', 'notifyGithub', 'notifyFirefox'].forEach((id) => { els[id] = mkEl(id); });
  els.checkUpdateBtn.textContent = '从 GitHub 检查更新';
  els.checkUpdateFirefoxBtn.textContent = '从 Firefox Add-ons 检查更新';
  els.checkEnvBtn.textContent = '检查环境';

  const calls = { sent: [], saved: [], announced: [], fetchedUrls: [] };
  const PF = {
    runtime: {
      lastError: null,
      getManifest: function () { return opts.manifest || { version: '2.17.12' }; },
      sendMessage: function (msg) { calls.sent.push(msg); }
    },
    storage: { sync: { set: function (o, cb) { calls.saved.push(o); if (cb) cb(); } } }
  };
  const doc = { readyState: 'complete', addEventListener: function () {} };
  const $ = function (id) { return els[id] || null; };
  const nav = { userAgent: opts.ua || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:141.0) Gecko/20100101 Firefox/141.0' };

  /* AMO 的假 fetch：默认返回 opts.amoVersion；opts.amoFail 模拟不可达 */
  function fakeFetch(url) {
    calls.fetchedUrls.push(url);
    if (opts.amoFail) return Promise.reject(new Error('network down'));
    const body = { current_version: { version: opts.amoVersion || '2.17.12' } };
    return Promise.resolve({ ok: true, status: 200, json: function () { return Promise.resolve(body); } });
  }
  const fakeTimeout = function (fn, ms) { if (!ms || ms >= 5000) fn(); return 0; };

  const factory = new Function('PF', 'document', '$', 'navigator', 'setTimeout', 'fetch', 'console', '__announced',
    'var sfOwnVersion = function () { return "2.17.12"; };\n' +
    'var sfNormTag = function (s) { return String(s || "").replace(/^v/i, "").trim(); };\n' +
    'var sfCmpVersion = function (a, b) {\n' +
    '  a = sfNormTag(a); b = sfNormTag(b);\n' +
    '  var pa = String(a).split(".").map(Number), pb = String(b).split(".").map(Number);\n' +
    '  for (var i = 0; i < Math.max(pa.length, pb.length); i++) {\n' +
    '    var d = (pa[i] || 0) - (pb[i] || 0); if (d) return d > 0 ? 1 : -1;\n' +
    '  }\n' +
    '  return 0;\n' +
    '};\n' +
    'var sfReleaseResult = null;\n' +
    'var sfFetchLatestRelease = function () { return Promise.resolve(sfReleaseResult); };\n' +
    'var sfAnnounceNewVersion = function (tag) { __announced.push(tag); };\n' +
    CODE + '\nreturn { setRelease: function (r) { sfReleaseResult = r; } };');
  const api = factory(PF, doc, $, nav, fakeTimeout, fakeFetch, { log: function () {}, error: function () {} }, calls.announced);
  return { els: els, calls: calls, api: api };
}

const tick = () => new Promise((r) => setTimeout(r, 0));

(async function run() {
  // 5.1 AMO：有新版本 → 播报 + 只发一条带 channel=firefox 的消息
  {
    const e = makeEnv({ amoVersion: '2.18.0' });
    e.els.checkUpdateFirefoxBtn.fire('click');
    await tick();
    t('AMO 有新版本：只请求了一次 AMO 接口',
      e.calls.fetchedUrls.length === 1 && e.calls.fetchedUrls[0].indexOf('addons.mozilla.org') !== -1,
      JSON.stringify(e.calls.fetchedUrls));
    t('AMO 有新版本：播报新版本', e.calls.announced.indexOf('2.18.0') !== -1, JSON.stringify(e.calls.announced));
    const m = e.calls.sent.filter((x) => x && x.type === 'SF_UPDATE_NOTIFY');
    t('AMO 有新版本：只发一条 SF_UPDATE_NOTIFY，且 channel=firefox',
      m.length === 1 && m[0].channel === 'firefox' && m[0].latest === '2.18.0', JSON.stringify(m));
    t('AMO 检查完按钮文案还原、不再禁用',
      e.els.checkUpdateFirefoxBtn.textContent === '从 Firefox Add-ons 检查更新' && e.els.checkUpdateFirefoxBtn.disabled === false);
  }

  // 5.2 AMO：已是最新
  {
    const e = makeEnv({ amoVersion: '2.17.12' });
    e.els.checkUpdateFirefoxBtn.fire('click');
    await tick();
    t('AMO 同版本：「没有更新的版本」且不发通知',
      e.els.checkUpdateFirefoxTip.textContent.includes('没有更新的版本') &&
      !e.calls.sent.some((x) => x && x.type === 'SF_UPDATE_NOTIFY'),
      e.els.checkUpdateFirefoxTip.textContent);
  }

  // 5.3 AMO：不可达
  {
    const e = makeEnv({ amoFail: true });
    e.els.checkUpdateFirefoxBtn.fire('click');
    await tick();
    t('AMO 不可达：如实说失败（不谎称已是最新）',
      e.els.checkUpdateFirefoxTip.textContent.includes('不可达'), e.els.checkUpdateFirefoxTip.textContent);
  }

  // 5.4 / 5.5 已移除：GitHub 通道与「检查环境」在 2026-12-04（FF 线）下线，
  //   按钮与开关都不再渲染，bind() 里也没有它们的监听器。函数仍保留在 updater.js，
  //   由上面的静态断言看住「保留但未绑定」这个状态。

  /* --------------------------------------------------------- 6. 后台分流 */
  group('6) 后台分流（真跑 createCheck）');
  const checkMod = await import(pathToFileURL(path.join(ROOT, 'src/app/autoupdate/check.js')).href);

  function bgEnv(o) {
    o = o || {};
    const log = { fetched: 0, amo: 0, marks: [], fires: [], writes: [], restored: 0 };
    const auto = Object.assign({ github: false, firefox: false }, o.auto || {});
    const check = checkMod.createCheck({
      flags: {
        read: function (cb) { cb({ autoVer: auto, autoCloud: true }); },
        due: async function () { return true; },
        markRun: function (k) { log.marks.push(k); }
      },
      /* githubTag 显式传空串 = 模拟「接口通了但没有版本号」；只有完全没传才用默认值。
         写成 o.githubTag || 'v9.9.9' 会让空串被顶成默认值，「全部失败」那条永远造不出来。 */
      fetchJson: async function () { log.fetched++; return { tag_name: (o.githubTag === undefined ? 'v9.9.9' : o.githubTag) }; },
      releaseApi: 'https://api.github.com/x',
      fetchAmo: async function () {
        log.amo++;
        if (o.amoFail) throw new Error('network down');
        return o.amoTag || '9.9.8';
      },
      UPDATE_KEY: 'sfAutoUpdate', LAST_VER_KEY: 'sfAutoLastRunVer',
      storage: { local: { set: function (obj) { log.writes.push(obj); } } },
      runtime: { getManifest: function () { return { version: '2.17.12' }; } },
      normTag: function (s) { return String(s || '').replace(/^v/i, '').trim(); },
      cmpVersion: function (a, b) {
        const pa = a.split('.').map(Number), pb = b.split('.').map(Number);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
          const d = (pa[i] || 0) - (pb[i] || 0);
          if (d) return d > 0 ? 1 : -1;
        }
        return 0;
      },
      badge: { apply: function () {}, restore: function () { log.restored++; } },
      notify: { fire: function (l, c, key) { log.fires.push(key); } },
      channels: ['github', 'firefox'],
      notifyKeys: { github: 'notifyGithub', firefox: 'notifyFirefox' },
      verPeriod: 360,
      log: function () {}, warn: function () {}
    });
    return { check: check, log: log };
  }

  {
    const e = bgEnv({ auto: { github: false, firefox: false } });
    const r = await e.check.once();
    t('两枚都关：skipped=off，一个接口都不打',
      r.skipped === 'off' && e.log.fetched === 0 && e.log.amo === 0 && e.log.restored === 1, JSON.stringify(r));
  }

  {
    const e = bgEnv({ auto: { github: true, firefox: false } });
    const r = await e.check.once();
    t('只开 GitHub：只走 GitHub（AMO 0 次）', e.log.fetched === 1 && e.log.amo === 0, JSON.stringify(e.log));
    t('只开 GitHub：通知用 notifyGithub', e.log.fires.length === 1 && e.log.fires[0] === 'notifyGithub', JSON.stringify(e.log.fires));
    t('只开 GitHub：记录里写的是 GitHub 的版本', JSON.stringify(e.log.writes).indexOf('"latest":"9.9.9"') !== -1, JSON.stringify(e.log.writes));
    t('只开 GitHub：结果里带通道名', r.channel === 'github', JSON.stringify(r));
  }

  {
    const e = bgEnv({ auto: { github: false, firefox: true }, amoTag: '9.9.10' });
    const r = await e.check.once();
    t('只开 AMO：只走 AMO（GitHub 0 次）', e.log.amo === 1 && e.log.fetched === 0, JSON.stringify(e.log));
    t('只开 AMO：通知用 notifyFirefox', e.log.fires.length === 1 && e.log.fires[0] === 'notifyFirefox', JSON.stringify(e.log.fires));
    t('只开 AMO：记录取 AMO 的版本', JSON.stringify(e.log.writes).indexOf('"latest":"9.9.10"') !== -1, JSON.stringify(e.log.writes));
  }

  {
    const e = bgEnv({ auto: { github: true, firefox: true }, githubTag: 'v9.9.9', amoTag: '9.9.10' });
    const r = await e.check.once();
    t('两条都开：两个接口都打', e.log.fetched === 1 && e.log.amo === 1, JSON.stringify(e.log));
    t('两条都开：取最高版本（AMO 9.9.10）', r.latest === '9.9.10' && r.channel === 'firefox', JSON.stringify(r));
    t('两条都开：只发一条通知（不叠罗汉）', e.log.fires.length === 1, JSON.stringify(e.log.fires));
  }

  {
    const e = bgEnv({ auto: { github: true, firefox: true }, amoFail: true, githubTag: 'v9.9.9' });
    const r = await e.check.once();
    t('一条失败不影响另一条（GitHub 仍报 9.9.9）', r.ok === true && r.latest === '9.9.9' && r.channel === 'github', JSON.stringify(r));
  }

  {
    const e = bgEnv({ auto: { github: true, firefox: true }, amoFail: true, githubTag: '' });
    const r = await e.check.once();
    t('全部失败：ok=false 且不写上次成功时间',
      r.ok === false && e.log.marks.length === 0 && e.log.writes.length === 0, JSON.stringify(e.log));
  }

  console.log('\n结果：' + pass + ' 通过 / ' + fail + ' 失败');
  process.exit(fail ? 1 : 0);
})();
