#!/usr/bin/env python3
"""Make the remaining root-absolute paths in the static copy document-relative.

702's relativizeStaticLinks (hub clone-cleanup-lib.mjs) skips public/_ffc-assets/
does not know Hummingbird's data-wphbdelayedstyle attribute, and leaves
JSON-escaped paths ("\\/wp-content\\/...") inside inline scripts alone. Root-absolute
paths there 404 on the github.io preview (/FFC-EX-<domain>/) and work only on
the custom domain. Idempotent. Usage: python3 scripts/fix-root-paths.py public
"""
import os, re, sys

root = sys.argv[1] if len(sys.argv) > 1 else 'public'
changed = 0
for dp, dn, fn in os.walk(root):
    depth = os.path.relpath(dp, root).count(os.sep) + (0 if dp == root else 1)
    prefix = '../' * depth if depth else './'
    for f in fn:
        p = os.path.join(dp, f)
        if f.endswith('.css'):
            s = open(p, encoding='utf-8', errors='surrogateescape').read()
            t = re.sub(r'url\((["\']?)/(?!/)', lambda m: f'url({m.group(1)}{prefix}', s)
        elif f.endswith('.html'):
            s = open(p, encoding='utf-8', errors='surrogateescape').read()
            t = re.sub(r'(data-wphbdelayedstyle=["\'])/(?!/)', lambda m: m.group(1) + prefix, s)
            # JSON-escaped root paths inside inline JS (Divi's late dynamic CSS loader).
            esc = prefix.replace('/', '\\/')
            t = re.sub(r'(["\'])\\/(wp-content|wp-includes|_ffc-assets)\\/',
                       lambda m: m.group(1) + esc + m.group(2) + '\\/', t)
        else:
            continue
        if t != s:
            open(p, 'w', encoding='utf-8', errors='surrogateescape', newline='').write(t)
            changed += 1
print(f'fix-root-paths: {changed} files changed')
