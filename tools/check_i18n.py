#!/usr/bin/env python3
"""check_i18n.py [--stamp] [language...]: every translation follows its English source.

- content/<lang>/x.md carries source_sha, the hash of content/en/x.md; same headings, code, links and shortcodes.
- i18n/<lang>.toml has the same keys and the same holes as i18n/en.toml.
- text/<lang>.toml translates every short text of the games (tools/strings.py).
--stamp writes the current source_sha in the pages: only after you have read them again against the English."""
import hashlib, pathlib, re, sys, tomllib
import strings
ROOT = pathlib.Path(__file__).resolve().parent.parent
LANGS = [a for a in sys.argv[1:] if not a.startswith('--')] or [l for l in tomllib.loads((ROOT / 'hugo.toml').read_text())['languages'] if l != 'en']
bad = []
sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()[:12]
holes = lambda s: sorted(re.findall(r'\{\{.*?\}\}', s))
SOFT = '--soft-text' in sys.argv      # the six-hourly run: a new text in a game's repository must not stop the site


def shape(t):
    body = t.split('---', 2)[2]
    prose = re.sub(r'```.*?```', '', body, flags=re.S)
    return {'headings': [len(h) for h in re.findall(r'^(#+) ', prose, re.M)], 'code': sorted(re.findall(r'`[^`]+`', body)),
            'links': sorted(re.findall(r'\]\(([^)]+)\)', body)), 'shortcodes': re.findall(r'\{\{<.*?>\}\}', body),
            'list items': len(re.findall(r'^\s*(?:-|\d+\.) ', prose, re.M))}


en = tomllib.loads((ROOT / 'i18n/en.toml').read_text())
for l in LANGS:
    for src in sorted((ROOT / 'content/en').glob('*.md')):
        p = ROOT / 'content' / l / src.name
        if not p.exists():
            bad.append('%s: missing' % p.relative_to(ROOT)); continue
        t = p.read_text()
        if '--stamp' in sys.argv:
            t = re.sub(r'^source_sha:.*\n', '', t, flags=re.M).replace('---\n', '---\nsource_sha: "%s"\n' % sha(src), 1); p.write_text(t)
        m = re.search(r'^source_sha: "(\w+)"', t, re.M)
        if not m or m[1] != sha(src):
            bad.append('%s: the English page changed; update the translation, then run tools/check_i18n.py --stamp' % p.relative_to(ROOT))
        a, b = shape(src.read_text()), shape(t)
        bad += ['%s: other %s than the English page: %s' % (p.relative_to(ROOT), k, ' | '.join(map(str, sorted(set(map(str, a[k] if isinstance(a[k], list) else [a[k]])) ^ set(map(str, b[k] if isinstance(b[k], list) else [b[k]])))))) for k in a if a[k] != b[k]]
    t = tomllib.loads((ROOT / 'i18n' / (l + '.toml')).read_text())
    bad += ['i18n/%s.toml: missing or unknown key %s' % (l, k) for k in set(t) ^ set(en)]
    bad += ['i18n/%s.toml: %s has other holes' % (l, k) for k in set(t) & set(en) if holes(t[k]) != holes(en[k])]
    bad += ['i18n/%s.toml: %s has other code' % (l, k) for k in set(t) & set(en) if sorted(re.findall(r'`[^`]+`', t[k])) != sorted(re.findall(r'`[^`]+`', en[k]))]
    x = tomllib.loads((ROOT / 'text' / (l + '.toml')).read_text())
    miss = ['text/%s.toml: no translation for: %s' % (l, s) for s in strings.strings() if s not in x]
    if SOFT:
        for s in miss: print('::warning::' + s)
    else:
        bad += miss
# the description search engines show, filled with every game's name: check_site.py refuses it above 175 letters, but only once the site is sent
for l in ['en'] + list(LANGS):
    t = tomllib.loads((ROOT / 'i18n' / (l + '.toml')).read_text())
    for f in sorted((ROOT / 'facts').glob('*.toml')):
        g = tomllib.loads(f.read_text())
        for k in ('g_desc', 'i_desc'):
            d = t[k]
            for h in ('original', 'year', 'serial'): d = d.replace('{{ .%s }}' % h, str(g[h]))
            d = d.replace('{{ .os }}', 'Windows')
            if len(d) > 175: bad.append('i18n/%s.toml: %s is %d letters long for %s, 175 at most' % (l, k, len(d), f.stem))
print('\n'.join(bad) or 'translations: OK (%s)' % ', '.join(LANGS))
sys.exit(bool(bad))
