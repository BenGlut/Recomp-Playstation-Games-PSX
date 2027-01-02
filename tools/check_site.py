#!/usr/bin/env python3
"""check_site.py [public]: checks on the built pages. Standard library only; every fault is listed, then the exit code is 1."""
import collections, hashlib, html.parser, json, pathlib, re, subprocess, sys, tomllib, urllib.parse
ROOT = pathlib.Path(__file__).resolve().parent.parent
PUB = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ROOT / 'public').resolve()
SITE = tomllib.loads((ROOT / 'hugo.toml').read_text())['baseURL'].rstrip('/')      # the only place that holds the address
BASE = urllib.parse.urlparse(SITE).path        # '' at the root of a host, '/name' in a project's site
HOSTS = set((ROOT / 'tools/allowed_hosts.txt').read_text().split())
BUD = tomllib.loads((ROOT / 'tools/budgets.toml').read_text())
FORBID = {l.split()[0] for l in (ROOT / 'tools/forbidden.sha256').read_text().splitlines() if l and l[0] != '#'}
KEEP = tomllib.loads((ROOT / 'tools/glossary.toml').read_text())['keep']
bad = []


class Page(html.parser.HTMLParser):
    def __init__(s, text):
        super().__init__(convert_charrefs=True)
        s.links, s.ids, s.h, s.alts, s.ld, s.text, s.meta, s.alt, s.lang, s.title, s._in = [], set(), [], [], [], [], {}, {}, '', '', []
        s.feed(text)

    def handle_starttag(s, tag, attrs):
        a = dict(attrs)
        if 'id' in a: s.ids.add(a['id'])
        if tag == 'html': s.lang = a.get('lang', '')
        if tag == 'link' and a.get('rel') == 'alternate' and 'hreflang' in a: s.alt[a['hreflang']] = a['href']
        for k in ('href', 'src', 'poster'):
            if a.get(k): s.links.append((tag, a[k]))
        for part in (a.get('srcset') or '').split(','):
            if part.strip(): s.links.append(('img', part.split()[0]))
        if tag == 'img' and not (a.get('alt') or '').strip(): s.alts.append(a.get('src'))
        if tag == 'meta' and a.get('property', '').startswith('og:'): s.meta[a['property']] = a.get('content', '')
        if tag == 'meta' and a.get('name') == 'description': s.meta['description'] = a.get('content', '')
        if re.fullmatch('h[1-6]', tag): s.h.append(int(tag[1]))
        if tag not in ('meta', 'link', 'img', 'br', 'input', 'source', 'hr'): s._in.append((tag, a.get('type')))

    def handle_endtag(s, tag):
        while s._in and s._in.pop()[0] != tag: pass

    def handle_data(s, d):
        tag, typ = s._in[-1] if s._in else ('', None)
        if tag == 'title': s.title += d
        elif typ == 'application/ld+json': s.ld.append(d)
        elif tag not in ('script', 'style'): s.text.append(d)


pages = {p: Page(p.read_text()) for p in PUB.rglob('*.html') if 'http-equiv=refresh' not in p.read_text().replace('"', '')}
url = lambda p: '/' + str(p.relative_to(PUB)).removesuffix('index.html')
titles, descs = collections.defaultdict(list), collections.defaultdict(list)
for p, g in pages.items():
    u = url(p); err = lambda m: bad.append('%s: %s' % (u, m))
    raw = p.read_text(); text = ' '.join(g.text)
    if g.h.count(1) != 1: err('%d h1' % g.h.count(1))
    if any(b > a + 1 for a, b in zip(g.h, g.h[1:])): err('a heading level is skipped: %s' % g.h)
    if not g.lang: err('no lang')
    if not g.meta.get('description'): err('no description')
    elif len(g.meta['description']) > 175: err('description of %d characters, search engines cut it' % len(g.meta['description']))
    for k in ('og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt'):
        if not g.meta.get(k): err('no ' + k)
    card = PUB / g.meta.get('og:image', '').removeprefix(SITE).strip('/')
    if not card.is_file(): err('share picture missing: %s' % g.meta.get('og:image'))
    if not u.endswith('404.html'): titles[g.lang, g.title].append(u); descs[g.lang, g.meta.get('description')].append(u)
    for a in g.alts: err('picture without alt text: %s' % a)
    for l in g.ld:
        try: json.loads(l)
        except ValueError as e: err('JSON-LD: %s' % e)
    for m in re.findall(r'@[A-Z_]+@|\bTODO\b|\bTBD\b|\bXXX\b|lorem ipsum|undefined|<no value>|\[i18n\]|ZgotmplZ|\{\{|&lt;nil|map\[', raw + text): err('left-over text: %s' % m)
    for lang, h in g.alt.items():
        if lang == 'x-default': continue
        t = PUB / urllib.parse.urlparse(h).path.removeprefix(BASE).strip('/') / 'index.html' if h.endswith('/') else None
        if t and (t not in pages or SITE + u not in pages[t].alt.values()): err('hreflang %s is not reciprocal' % lang)
    for tag, l in set(g.links):
        q = urllib.parse.urlparse(l)
        if q.scheme in ('http', 'https') and not l.startswith(SITE):
            if q.hostname not in HOSTS: err('host not in tools/allowed_hosts.txt: %s' % l)
            if tag in ('img', 'script', 'source', 'video', 'link'): err('loads something from outside: %s' % l)
            continue
        if q.scheme not in ('', 'https'): err('odd link: %s' % l); continue
        path = urllib.parse.unquote(q.path) or BASE + u
        if path.startswith('/'):
            if not path.startswith(BASE + '/'): err('link outside the site: %s' % l); continue
            path = path.removeprefix(BASE)
        t = (PUB / path.strip('/')) if path.startswith('/') else (p.parent / path)
        t = t / 'index.html' if path.endswith('/') else t
        if not t.is_file(): err('dead link: %s' % l)
        elif q.fragment and t in pages and urllib.parse.unquote(q.fragment) not in pages[t].ids: err('dead anchor: %s' % l)
    if 'data-stage' in raw and not re.search(r'<canvas width="?1280"? height="?720"? data-dots', raw): err('the console side has not the shape of the clip: the two sides would not line up')
    size = len(raw.encode())
    if size > BUD['html_kb'] * 1000: err('page of %d KB, the limit is %d' % (size / 1000, BUD['html_kb']))
    elif size > BUD['html_kb'] * 950: print('soon too large: %s: %d KB of %d' % (p.relative_to(PUB), size / 1000, BUD['html_kb']))   # it grows with each game: 2026-12-28 a release waited for it
for what, d in (('title', titles), ('description', descs)):
    bad += ['same %s: %s' % (what, ', '.join(v)) for k, v in d.items() if len(v) > 1]
for f in PUB.rglob('*'):
    if not f.is_file(): continue
    n = f.stat().st_size / 1000; r = f.relative_to(PUB)
    if f.suffix in ('.bin', '.cue', '.iso', '.chd', '.mcd', '.mcr', '.sav', '.zip'): bad.append('%s: this kind of file must never be here' % r)
    lim = {'.jpg': BUD['picture_kb'], '.webp': BUD['texture_kb'], '.mp4': BUD['clip_kb'], '.m4a': BUD['audio_kb'], '.js': BUD['script_kb'], '.css': BUD['style_kb']}.get(f.suffix)
    if f.name.startswith('hd-') and f.suffix == '.mp4' and not f.stem.endswith('-s'): lim = BUD['compare_kb']
    if lim and n > lim: bad.append('%s: %d KB, the limit is %d' % (r, n, lim))
credits = tomllib.loads((ROOT / 'static/img/pictures.toml').read_text())
for f in (PUB / 'img').rglob('*-960.jpg'):
    c = credits.get(f.parent.name, {}); names = [c.get('pic', {}).get('name')] + [x['name'] for x in c.get('pics', [])]
    if f.name.removesuffix('-960.jpg') not in names: bad.append('img/%s/%s is not listed in static/img/pictures.toml' % (f.parent.name, f.name))
css = (ROOT / 'assets/css/site.css').read_text()
if m := re.findall(r'(?:margin|padding|border)-(?:left|right)|text-align:(?:left|right)|[;{](?:left|right):', css): bad.append('site.css: use logical properties, not %s' % set(m))
# words that must never be published (kept as hashes), in the pages, in this repository and in its commit messages
def words(t): return re.findall(r'[a-z]+', t.lower())
def scan(name, t):
    if any(hashlib.sha256(w.encode()).hexdigest() in FORBID for w in set(words(t))): bad.append('%s: holds a word of tools/forbidden.sha256' % name)
for f in PUB.rglob('*'):
    if f.suffix in ('.html', '.txt', '.md', '.json', '.xml', '.js', '.css'): scan(f.relative_to(PUB), f.read_text())
for f in subprocess.run(['git', 'ls-files'], cwd=ROOT, capture_output=True, text=True).stdout.split('\n'):
    if f and pathlib.Path(f).suffix not in ('.jpg', '.mp4', '.png', '.webp', '.m4a'): scan(f, (ROOT / f).read_text())
scan('commit messages', subprocess.run(['git', 'log', '--format=%an %ae %B'], cwd=ROOT, capture_output=True, text=True).stdout)
# a game kept off the front page (off_home in games.toml) must not be in its strip (three were, 2026-12-28: the key was read from another file)
off = {g['id'] for g in tomllib.loads((ROOT / 'games.toml').read_text())['game'] if g.get('off_home')}
# the front pages only: index.html and the one of each language (two letters); the HD page shows every game with a comparison
for f in [PUB / 'index.html', *PUB.glob('[a-z][a-z]/index.html')]:
    if shown := off & set(re.findall(r'data-id="?([a-z0-9-]+)', f.read_text())): bad.append('%s: %s must stay off the front page' % (f.relative_to(PUB), ', '.join(sorted(shown))))
# a film without its sound frustrates (the owner, 2026-12-28): every game with a clip has audio/<id>.m4a, unless games.toml says no_sound = true for now
for g in tomllib.loads((ROOT / 'games.toml').read_text())['game']:
    if (PUB / 'video' / (g['id'] + '.mp4')).is_file() and not g.get('no_sound') and not (PUB / 'audio' / (g['id'] + '.m4a')).is_file(): bad.append('%s: a clip and no sound (tools/sound.sh of the workshop)' % g['id'])
for n in ('robots.txt', 'sitemap.xml', 'llms.txt', 'llms-full.txt', 'data/games.json', '404.html'):
    if not (PUB / n).is_file(): bad.append('%s is missing' % n)
print('\n'.join(sorted(set(bad))) or 'site: OK, %d pages' % len(pages))
sys.exit(bool(bad))
