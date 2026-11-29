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
import zipfile

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROOT = os.path.dirname(SRC)

DIRS = ['_locales', 'content', 'fonts', 'icons', 'rules', 'ui']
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
    return m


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
    os.makedirs(OUT_DIR, exist_ok=True)
    out = os.path.join(OUT_DIR, 'SilverFoxBlocker_v%s.zip' % m['version'])

    items = collect()
    with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for p, arc in items:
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

    print('firefox → %s' % os.path.relpath(out, ROOT))
    print('          %d 个文件 / %.2f MB / background=%s / version=%s / min=%s'
          % (len(items), os.path.getsize(out) / 1048576.0, ','.join(keys),
             got['version'], got['browser_specific_settings']['gecko']['strict_min_version']))


if __name__ == '__main__':
    main()
