#!/usr/bin/env python3
"""shorten.py <built site>: the site's own links written from the site's root become links from the page itself (/Recomp-Playstation-Games-PSX/img/x -> ../img/x).
Same pages, 1 to 4 kB less in each: the Russian front page had passed its 60 kB with the nineteenth game (2026-12-28).
Attributes that a script reads (data-*) stay as they are, and so does 404.html, which is shown at any address."""
import pathlib, re, sys
pub = pathlib.Path(sys.argv[1]); BASE = '/Recomp-Playstation-Games-PSX/'; n = 0
for p in pub.rglob('*.html'):
    if p.name == '404.html': continue
    here = p.parent.relative_to(pub).parts; s = p.read_text(encoding='utf8')
    def one(m):
        to = m[3].split('/'); k = 0
        while k < len(here) and k < len(to) - 1 and here[k] == to[k]: k += 1
        return m[1] + m[2] + ('../' * (len(here) - k) + '/'.join(to[k:]) or './') + m[4]
    t = re.sub(r'((?<=[\s"])(?:href|src|poster)=)("?)' + re.escape(BASE) + r'([^\s">]*)("?)', one, s)
    if t != s: n += len(s) - len(t); p.write_text(t, encoding='utf8')
print(f'links shortened: {n / 1000:.0f} kB less in all')
