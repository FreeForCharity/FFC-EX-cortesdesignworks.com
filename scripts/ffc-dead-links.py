#!/usr/bin/env python3
"""Point the copy's dead "#" buttons at the site's own pages.

The live WordPress site left almost every button and footer link at href="#"
(Divi demo content). On the copy that is a dead click, so this maps each
button by its text to the page that matches it, and hides the social icons,
which go nowhere because the business has no profiles on file yet (repo
issue 15 asks the owner where they should go; change the map below then).

Links with no matching page (Careers, FAQs) become plain text. Idempotent:
only href="#" links are touched, so a second run changes nothing.

Usage: python3 scripts/ffc-dead-links.py public
"""

import os
import re
import sys

TARGETS = {
    "services/": [
        "Explore Our Services",
        "Explore Custom Options",
        "Learn More",
        "Custom Floor Plans",
        "Office Space Optimization",
        "3D Visualization",
        "Consultation Services",
    ],
    "contact/": [
        "Get a Quote",
        "Get Started",
        "Get Started Today",
        "Get Started Now",
        "Get in Touch Now",
        "Schedule a Consultation",
        "Get Your Custom Plan",
        "Request a Quote",
        "Contact Us",
        "Select Standard",
        "Select Premium",
        "Select Enterprise",
        "Support Center",
    ],
    "portfolio/": ["See Our Work", "Discover Our Designs"],
    "testimonials/": ["Client Testimonials"],
    "author/admin/": ["Learn More About Us", "Our Story", "Meet the Team"],
}
UNLINK = {"Careers", "FAQs"}
TEXT_TO_TARGET = {t: target for target, texts in TARGETS.items() for t in texts}

LINK_RE = re.compile(r"<a\b([^>]*?)\shref=([\"'])#\2([^>]*)>(.*?)</a>", re.S | re.I)
HIDE_CSS = "/*ffc-social*/.et_pb_social_media_follow{display:none!important}"


def text_of(inner: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", inner)).strip()


def fix(html: str, up: str) -> str:
    def repl(m: re.Match) -> str:
        before, _, after, inner = m.groups()
        attrs = before + after
        if "ub-cn-set-cookie" in attrs or "et_pb_newsletter_button" in attrs:
            return m.group(0)  # hidden old cookie notice / hidden newsletter
        text = text_of(inner)
        if text in UNLINK:
            return f"<span{before}{after}>{inner}</span>"
        target = TEXT_TO_TARGET.get(text)
        if not target:
            return m.group(0)
        return f'<a{before} href="{up}{target}"{after}>{inner}</a>'

    html = LINK_RE.sub(repl, html)
    # The live contact text shows a cortesdesignworks.com address but links to
    # Divi's demo mailbox (hello@divi.com). Keep the text, drop that link.
    html = re.sub(r'<a href="mailto:hello@divi\.com">(.*?)</a>', r"<span>\1</span>", html)
    if "/*ffc-social*/" not in html and '<style id="ffc-static-site">' in html:
        html = html.replace('<style id="ffc-static-site">', '<style id="ffc-static-site">' + HIDE_CSS, 1)
    # The live site's own Branda cookie bar is unhidden by its script on
    # phones, which put a second cookie banner under the FFC one.
    if "/*ffc-branda*/" not in html and '<style id="ffc-static-site">' in html:
        html = html.replace(
            '<style id="ffc-static-site">',
            '<style id="ffc-static-site">/*ffc-branda*/#branda-cookie-notice-wrap,#branda-cookie-notice{display:none!important}',
            1,
        )
    return html


def main(root: str) -> int:
    changed = 0
    for dirpath, _, files in os.walk(root):
        for name in files:
            if not name.endswith(".html"):
                continue
            path = os.path.join(dirpath, name)
            rel = os.path.relpath(dirpath, root)
            depth = 0 if rel == "." else rel.count(os.sep) + 1
            up = "../" * depth or "./"
            with open(path, encoding="utf-8", errors="surrogateescape") as fh:
                html = fh.read()
            new = fix(html, up)
            if new != html:
                with open(path, "w", encoding="utf-8", errors="surrogateescape", newline="") as fh:
                    fh.write(new)
                changed += 1
    print(f"ffc-dead-links: updated {changed} file(s)")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "public"))
