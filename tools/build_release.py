#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
SilverFoxBlocker · Firefox 线（独立仓库）发布打包脚本

本仓库与 Chromium 线（../SilverFoxBlocker）已硬隔离，只产出 Firefox 包：
  Release/SilverFoxBlocker_for_FireFox/SilverFoxBlocker_v<版本>.zip

与 Chromium 线的差异（仅 manifest 层）：
  · `background` 只写 `scripts` —— Firefox 的 MV3 后台是 event page，不认 service_worker；
    留着 service_worker 会被 addons-linter 报「Unsupported background/service_worker」。
  · 保留 `browser_specific_settings.gecko` —— AMO 签名必需：固定 ID + 最低版本 + 数据声明。

业务代码（background.js / content / rules / ui）自本仓库独立演进，不再与 Chromium 线共用。

用法：
  python tools/build_release.py
"""

import io
import json
import os
import re
from urllib.parse import unquote
import zipfile

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(SRC)

# 2026-12-04（FF 线）：bg/ 必须随包 —— manifest.background.scripts 里列了 bg/background-main.js
#   （esbuild 产物，后台主体）。Chromium 线把它并进单文件 background.js，本线不并。
DIRS = ['_locales', 'bg', 'content', 'fonts', 'icons', 'rules', 'ui']
# ★ 2026-11-30（v1.17.12）：background-i18n.js 必须随包 —— 它是本线双语的后台语言层，
#   manifest.background.scripts 在 background.js 之前加载它。上一版清单漏了这一项，
#   而旧的「依赖自检」只查「文件在源码树里是否存在」，不查「是否真进了 zip」，
#   于是打出过一次缺文件的包（装上会 ReferenceError: SFBG is not defined）。见下方
#   「包内完整性」自检 —— 那里改成拿 zip 里的 manifest 反查包内文件，同类遗漏不会再溜过去。
# 2026-12-04（FF 线）：background-i18n.js 只在 Chromium 线存在（那边的后台语言层）。
#   本线的后台文案走 src/app 里自带的 t(zh, en) 两条字面量，没有独立的后台词典文件；
#   原清单照抄 Chromium 线导致 build_release 直接「缺少必需文件」而中止。
# FILES = ['background-i18n.js', 'background.js', 'crypto-helper.js', 'LICENSE', 'manifest.json',
#          'PRIVACY.md', 'README.md', 'sponsors.json']
FILES = ['background.js', 'crypto-helper.js', 'LICENSE', 'manifest.json',
         'PRIVACY.md', 'README.md', 'sponsors.json']
OUT_DIR = os.path.join(ROOT, 'Release', 'SilverFoxBlocker_for_FireFox')


def load_manifest():
    with io.open(os.path.join(SRC, 'manifest.json'), 'r', encoding='utf-8') as f:
        return json.load(f)


def firefox_manifest(base):
    """强制 Firefox 形态：background 只留 scripts，且必须有 gecko 段。"""
    m = json.loads(json.dumps(base))
    bg = m.get('background') or {}
    scripts = bg.get('scripts') or []
    if not scripts:
        raise SystemExit('manifest 缺少 background.scripts —— Firefox 后台无法启动')
    m['background'] = {'scripts': list(scripts)}
    gecko = (m.get('browser_specific_settings') or {}).get('gecko') or {}
    if not gecko.get('id'):
        raise SystemExit('manifest 缺少 browser_specific_settings.gecko.id —— AMO 会拒收')
    if not gecko.get('strict_min_version'):
        raise SystemExit('manifest 缺少 gecko.strict_min_version')
    # ★ 2026-11-29 新增：Android 通道门槛自检。
    #   起因：AMO 静态检查报「Manifest key not supported by the specified minimum Firefox
    #   for Android version」—— gecko.strict_min_version 同时约束桌面与 Android，而
    #   data_collection_permissions 在 Firefox for Android 上要 142 才识别。桌面端保留 140，
    #   Android 用 gecko_android.strict_min_version=142 单独抬高，否则这条警告会回来。
    ga = (m.get('browser_specific_settings') or {}).get('gecko_android') or {}
    if ver_key(gecko['strict_min_version']) < ver_key('142.0'):
        if ver_key(ga.get('strict_min_version') or '0') < ver_key('142.0'):
            raise SystemExit('manifest 缺少 gecko_android.strict_min_version>=142.0'
                             ' —— 桌面 140 会让 AMO 报 Android 版本不支持该键')
    return m


def ver_key(s):
    """'142.0' -> (142, 0)；用于比较最低版本，不处理 '*'。"""
    parts = []
    for p in str(s).split('.'):
        parts.append(int(re.sub(r'\D', '', p) or 0))
    while len(parts) < 3:
        parts.append(0)
    return tuple(parts[:3])


JS_SCAN = ['background.js', 'content/content.js', 'ui/options.js',
           'ui/popup.js', 'ui/no-correct-site.js']


def check_deps(manifest):
    """★ 2026-11-29 新增：压包前核对 manifest / HTML / getURL 引用的本地文件是否齐备。

    起因：包内文件数从 76 降到 30（少了 Cloud/ tools/ worker/ wrangler.toml 与目录条目），
    需要把「运行时文件一个没少」变成可验证的检查，而不是口头保证。
    """
    missing = []

    def chk(rel, why):
        if not rel or rel.startswith(('http', '//', 'data:', 'mailto', '#')):
            return
        if not os.path.exists(os.path.join(SRC, rel)):
            missing.append((rel, why))

    for f in ((manifest.get('background') or {}).get('scripts') or []):
        chk(f, 'background.scripts')
    for cs in manifest.get('content_scripts', []):
        for f in cs.get('js', []) + cs.get('css', []):
            chk(f, 'content_scripts')
    for k, v in (manifest.get('icons') or {}).items():
        chk(v, 'icons.' + k)
    action = manifest.get('action') or {}
    di = action.get('default_icon')
    if isinstance(di, dict):
        for k, v in di.items():
            chk(v, 'action.default_icon.' + k)
    elif di:
        chk(di, 'action.default_icon')
    chk(action.get('default_popup'), 'action.default_popup')
    for war in (manifest.get('web_accessible_resources') or []):
        for f in war.get('resources', []):
            if '*' not in f:
                chk(f, 'web_accessible_resources')
    loc = manifest.get('default_locale')
    if loc:
        chk('_locales/%s/messages.json' % loc, 'default_locale')

    for root, _, fs in os.walk(os.path.join(SRC, 'ui')):
        for f in fs:
            if not f.endswith('.html'):
                continue
            html = io.open(os.path.join(root, f), encoding='utf-8').read()
            for mth in re.finditer(r'(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"', html):
                u = mth.group(1)
                if u.startswith(('http', '//', 'data:', 'mailto', '#')):
                    continue
                # 2026-12-05：href 里允许百分号编码（方案页文件名是中文，写 HTML 时按 URL 规范编码），
                # 先解码再对文件系统 —— 否则会把 %E4%… 当成真实文件名判「缺失」。
                u = unquote(u)
                rel = os.path.relpath(os.path.normpath(os.path.join(root, u)), SRC)
                chk(rel.replace('\\', '/'), 'html:%s' % f)

    for js in JS_SCAN:
        path = os.path.join(SRC, js)
        if not os.path.exists(path):
            continue
        txt = io.open(path, encoding='utf-8').read()
        for mth in re.finditer(r"getURL\('([^']+)'\)", txt):
            u = mth.group(1).split('#')[0]
            if u and not u.endswith('/'):
                chk(u, 'getURL in ' + js)

    return missing


def collect():
    items = []
    for d in DIRS:
        for root, _, fs in os.walk(os.path.join(SRC, d)):
            for f in sorted(fs):
                p = os.path.join(root, f)
                items.append((p, os.path.relpath(p, SRC).replace('\\', '/')))
    for f in FILES:
        p = os.path.join(SRC, f)
        if not os.path.exists(p):
            raise SystemExit('缺少必需文件：' + f)
        items.append((p, f))
    items.sort(key=lambda x: x[1])
    return items


def main():
    m = firefox_manifest(load_manifest())

    # ★ 2026-11-29：依赖自检，缺一个就拒绝打包
    missing = check_deps(m)
    if missing:
        for rel, why in missing:
            print('  ✗ 缺失 %-46s (%s)' % (rel, why))
        raise SystemExit('依赖自检失败：以上文件被引用但不存在，拒绝打包')

    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, 'SilverFoxBlocker_v%s.zip' % m['version'])

    items = collect()
    written_dirs = set()
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for p, arc in items:
            # 补写目录条目（旧包由 zip -r 生成、自带目录项，这里保持同样结构）
            parts = arc.split('/')[:-1]
            for i in range(len(parts)):
                darc = '/'.join(parts[:i + 1]) + '/'
                if darc not in written_dirs:
                    zi = zipfile.ZipInfo(darc)
                    zi.external_attr = (0o40755 << 16) | 0x10
                    z.writestr(zi, b'')
                    written_dirs.add(darc)
            if arc == 'manifest.json':
                z.writestr(arc, json.dumps(m, ensure_ascii=False, indent=2) + '\n')
            else:
                z.write(p, arc)

    # 自检：目标形态不对就不产出「看起来成功」的包
    with zipfile.ZipFile(out) as z:
        got = json.loads(z.read('manifest.json').decode('utf-8'))
        names = z.namelist()
        bad = [x for x in names if x.startswith(('tools/', 'Cloud/', 'worker/', '.git', '.bak'))
               or x.startswith('wrangler')]
        keys = sorted((got.get('background') or {}).keys())
        if bad:
            raise SystemExit('包内混入不该分发的文件：%s' % bad)
        if keys != ['scripts']:
            raise SystemExit('Firefox 包 background 键不对：%s（应只有 scripts）' % keys)
        if 'browser_specific_settings' not in got:
            raise SystemExit('Firefox 包缺少 browser_specific_settings')
        if 'manifest.json' not in names:
            raise SystemExit('manifest.json 不在包根目录')
        ga_min = ((got['browser_specific_settings'].get('gecko_android') or {})
                  .get('strict_min_version'))
        if not ga_min:
            raise SystemExit('Firefox 包缺少 gecko_android.strict_min_version（AMO 会报 Android 版本警告）')

        # ★ 2026-11-30（v1.17.12）：包内完整性 —— 拿**包里的** manifest 反查 zip 成员。
        #   与上面 check_deps() 的区别：后者只证明文件在源码树里，证明不了「被打进包」。
        packed = set(n for n in names if not n.endswith('/'))
        refs = []
        refs += list((got.get('background') or {}).get('scripts') or [])
        for cs in got.get('content_scripts', []):
            refs += list(cs.get('js') or []) + list(cs.get('css') or [])
        refs += [v for v in (got.get('icons') or {}).values()]
        act = got.get('action') or {}
        if isinstance(act.get('default_icon'), dict):
            refs += list(act['default_icon'].values())
        if act.get('default_popup'):
            refs.append(act['default_popup'])
        for war in got.get('web_accessible_resources', []):
            refs += [r for r in war.get('resources', []) if '*' not in r]
        loc = got.get('default_locale')
        if loc:
            refs.append('_locales/%s/messages.json' % loc)
        lost = sorted(set(r for r in refs if r and r not in packed))
        if lost:
            raise SystemExit('包内缺文件（manifest 引用了但没打进去）：%s' % lost)

    print('firefox → %s' % os.path.relpath(out, ROOT))
    print('          %d 个文件 / %.2f MB / background=%s / version=%s / min=%s（Android %s）'
          % (len(items), os.path.getsize(out) / 1048576.0, ','.join(keys),
             got['version'], got['browser_specific_settings']['gecko']['strict_min_version'],
             ga_min))
    print('          依赖自检：manifest / HTML / getURL 引用全部存在；包内完整性：manifest 引用的文件全部在 zip 里')


if __name__ == '__main__':
    main()
