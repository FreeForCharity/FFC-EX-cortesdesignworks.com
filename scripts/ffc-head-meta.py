#!/usr/bin/env python3
"""Add the FFC head tags the post-deploy smoke check needs to every copied page.

The static copy keeps the live site's own <head>, so it lacks the tags the
template layout normally adds: a Content-Security-Policy meta, a strict
referrer policy, theme-color and the manifest link. This inserts them right
after <head>, once (idempotent: a page that already carries the marker is
left alone).

The CSP is written for this copy: everything is served from the site itself
apart from Gravatar images on the blog/author pages, and Divi needs inline
scripts and styles.

Usage: python3 scripts/ffc-head-meta.py public
"""

import os
import re
import sys

MARKER = "<!--ffc-head-meta-->"
CSP = "; ".join(
    [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob: https:",
        "font-src 'self' data:",
        "connect-src 'self'",
        "frame-src 'self' https:",
        "media-src 'self' blob: https:",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
    ]
)
THEME = "#22577a"
HEAD_RE = re.compile(r"<head(\s[^>]*)?>", re.I)


def tags(depth: int) -> str:
    up = "../" * depth or "./"
    return (
        MARKER
        + f'<meta http-equiv="Content-Security-Policy" content="{CSP}">'
        + '<meta name="referrer" content="strict-origin-when-cross-origin">'
        + f'<meta name="theme-color" content="{THEME}">'
        + f'<link rel="manifest" href="{up}manifest.webmanifest">'
    )


def main(root: str) -> int:
    changed = 0
    for dirpath, _, files in os.walk(root):
        for name in files:
            if not name.endswith(".html"):
                continue
            path = os.path.join(dirpath, name)
            with open(path, encoding="utf-8", errors="surrogateescape") as fh:
                html = fh.read()
            if MARKER in html:
                continue
            m = HEAD_RE.search(html)
            if not m:
                continue
            rel = os.path.relpath(dirpath, root)
            depth = 0 if rel == "." else rel.count(os.sep) + 1
            html = html[: m.end()] + tags(depth) + html[m.end() :]
            with open(path, "w", encoding="utf-8", errors="surrogateescape", newline="") as fh:
                fh.write(html)
            changed += 1
    print(f"ffc-head-meta: updated {changed} file(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "public"))
