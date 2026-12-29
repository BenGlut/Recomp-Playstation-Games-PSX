#!/usr/bin/env python3
"""fetch.py [--offline]: collect the facts of every game and write what the site is built from.

Reads games.toml, each game's site/game.toml (from its repository, else facts/<id>.toml here), the public
GitHub release API and text/<lang>.toml. Writes data/ (for the templates), static/data/games.json (for
everybody) and one page file per game and system in content/<lang>/games/. Standard library only."""
import concurrent.futures, datetime, http.client, json, os, pathlib, re, sys, time, tomllib, urllib.error, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = tomllib.loads((ROOT / 'hugo.toml').read_text())['baseURL'].rstrip('/')
SYSTEMS = ('macos', 'windows', 'linux')
RANK = ('not tested', 'untested', 'built', 'starts', 'played')
KEYS = {'schema', 'id', 'name', 'original', 'year', 'serial', 'region', 'languages', 'summary', 'saves', 'after_build', 'image',
        'exe', 'tools', 'build', 'systems', 'hd', 'adds', 'mods', 'controls', 'status', 'known_issues'}
OPTIONAL = {'mods', 'controls', 'known_issues'}


AHEAD = {}


def ahead(conf):
    """every question about every game asked eight at a time: one after the other they took 80 seconds, and two minutes and a half on a slow line (2026-12-28)"""
    asks = [(u % c['repo'] + (('?ref=' + c['branch']) if raw else ''), raw) for c in conf for u, raw in (
        ('https://api.github.com/repos/%s/contents/site/game.toml', True), ('https://api.github.com/repos/%s/contents/docs/hd-coverage.json', True),
        ('https://api.github.com/repos/%s/releases?per_page=100', False), ('https://api.github.com/repos/%s', False))]
    with concurrent.futures.ThreadPoolExecutor(8) as pool:
        AHEAD.update({a: pool.submit(ask, *a) for a in asks})


def get(url, raw=False):
    return AHEAD.pop((url, raw)).result() if (url, raw) in AHEAD else ask(url, raw)     # raises here what the question raised


def ask(url, raw=False):
    # a file is asked from the API and not from raw.githubusercontent.com, which serves a copy up to five minutes old: a page built right after a release missed it
    head = {'User-Agent': 'site-build', 'Accept': 'application/vnd.github.raw+json' if raw else 'application/vnd.github+json'}
    if os.environ.get('GITHUB_TOKEN') and url.startswith('https://api.github.com/'):
        head['Authorization'] = 'Bearer ' + os.environ['GITHUB_TOKEN']
    for wait in (2, 5, 10, 0):                                     # a busy server answers 5xx for a moment: ask again
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=head), timeout=30) as r:
                body = r.read()
            break
        except (OSError, http.client.HTTPException) as e:          # OSError holds URLError, a time-out and a connection cut in the middle (2026-12-29)
            if not wait or 400 <= getattr(e, 'code', 500) < 500: raise
            time.sleep(wait)
    return body.decode() if raw else json.loads(body)


def facts(game):
    """the game's own file when its repository has one, else the copy kept here"""
    try:
        text = get('https://api.github.com/repos/%s/contents/site/game.toml?ref=%s' % (game['repo'], game['branch']), raw=True)
        where = game['repo']
    except (urllib.error.URLError, TimeoutError):
        text, where = (ROOT / 'facts' / (game['id'] + '.toml')).read_text(), 'facts/'
    f = tomllib.loads(text)
    bad = (set(f) - KEYS) | (KEYS - OPTIONAL - set(f))
    if bad:
        sys.exit('%s: site/game.toml: missing or unknown keys: %s' % (game['id'], ', '.join(sorted(bad))))
    if f['id'] != game['id'] or f['schema'] != 1:
        sys.exit('%s: site/game.toml has another id or schema' % game['id'])
    # 2026-12-28: a card of Cool Boarders 4 had no icon, its id being no name of icons.svg; layouts/game.html holds the other names
    known = set(re.findall(r'id="([^"]+)"', (ROOT / 'assets/icons.svg').read_text())) | set(re.findall(r'"([^"]+)" "[^"]+"', re.search(r'index \(dict ([^)]*)\) \.id', (ROOT / 'layouts/game.html').read_text())[1]))
    for a in f['adds']:
        if a['id'] not in known:
            print('%s: no icon named %s: the card gets the plain one; add it to the names in layouts/game.html' % (game['id'], a['id']))
            a['id'] = 'spark'
    # the newest mod first, on every page and in every language; 0.11.0 is newer than 0.9.0, a mod without a version comes last
    f.get('mods', []).sort(key=lambda m: [int(n) for n in re.findall(r'\d+', m.get('since') or '')], reverse=True)
    print('%-20s facts from %s' % (game['id'], where))
    return f


def live(game):
    """versions, files and downloads, from the release API"""
    rels = [r for r in get('https://api.github.com/repos/%s/releases?per_page=100' % game['repo']) if not r['draft'] and not r['prerelease']]
    out = {'version': '', 'date': '', 'url': '', 'assets': {}, 'downloads': sum(a['download_count'] for r in rels for a in r['assets']),
           'issues': get('https://api.github.com/repos/' + game['repo'])['has_issues'], 'releases': []}
    for r in rels:
        out['releases'].append({'version': r['tag_name'].lstrip('v'), 'date': r['published_at'], 'url': r['html_url']})
    if rels:
        r = rels[0]
        out.update(version=r['tag_name'].lstrip('v'), date=r['published_at'], url=r['html_url'])
        for a in r['assets']:
            for s in SYSTEMS:
                if a['name'].endswith('.zip') and '-%s-' % s in a['name']:
                    out['assets'][s] = {'name': a['name'], 'url': a['browser_download_url'], 'size': round(a['size'] / 1e6)}
        sizes = [a['size'] for a in out['assets'].values()]
        out['size'] = '%d' % max(sizes) if sizes else ''
    return out


def cover(game):
    """docs/hd-coverage.json of the game's repository: of the textured shapes drawn, how many found their HD picture. Rounded down, so 100 means all."""
    try:
        c = json.loads(get('https://api.github.com/repos/%s/contents/docs/hd-coverage.json?ref=%s' % (game['repo'], game['branch']), raw=True))
    except (urllib.error.URLError, TimeoutError):
        return {}
    part = lambda hit, all_: hit * 1000 // all_ / 10
    s = [v for v in c['scenes'].values() if v[1]]
    return {'percent': part(sum(v[0] for v in s), sum(v[1] for v in s)), 'lowest': min(part(*v) for v in s), 'scenes': len(s), 'version': c['version'], 'rooms': game.get('rooms', False)}   # rooms = true in games.toml: only whole backdrops are in HD, each one shape among many


def upstream():
    """the changes of BenGlut that are part of the tools now"""
    q = 'https://api.github.com/search/issues?q=type:pr+is:merged+author:BenGlut+org:RetroPortingToolKit&sort=created&order=desc&per_page=100'
    r = get(q)
    last = [{'title': i['title'], 'url': i['html_url'], 'date': i['closed_at'][:10]} for i in r['items'] if not re.match(r'(README|Tests?|deps)\b', i['title'])]
    return {'count': r['total_count'], 'last': last[:6]}


def write(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=1, sort_keys=True) + '\n')


def main():
    conf = tomllib.loads((ROOT / 'games.toml').read_text())['game']
    pics = tomllib.loads((ROOT / 'static/img/pictures.toml').read_text())
    previous = {}
    games = {}
    ahead(conf)
    for c in conf:
        g = facts(c)
        try:
            g['live'] = live(c)
        except (OSError, http.client.HTTPException) as e:          # OSError holds URLError, a time-out and a connection cut in the middle (2026-12-29)
            print('::warning::%s: release API failed (%s), using the facts of the live site' % (c['id'], e))
            previous = previous or get(SITE + '/data/games.json')
            g['live'] = previous['games'][c['id']]['live']
        g.update(repo=c['repo'], fr=c.get('fr', ''), cover=cover(c), off_home=c.get('off_home', False), **pics[c['id']])   # off_home is said in games.toml only: the same key in pictures.toml stops the build
        for s in SYSTEMS:                                          # games.toml says what Master Recomp saw itself on a machine; the higher of the two states is shown
            g['systems'][s] = max(g['systems'][s], c.get(s, 'untested'), key=RANK.index)
        for k in OPTIONAL:
            g.setdefault(k, [])
        games[c['id']] = g
    now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    rel = sorted(({'game': g['original'], 'id': g['id'], **r} for g in games.values() for r in g['live']['releases']), key=lambda r: r['date'], reverse=True)
    try:
        up = upstream()
    except (urllib.error.URLError, TimeoutError, KeyError) as e:
        print('::warning::search API failed (%s), using the count of the live site' % e)
        previous = previous or get(SITE + '/data/games.json')
        up = previous.get('upstream', {})
    order = sorted(games, key=lambda i: -(games[i]['live'].get('downloads') or 0))   # the most downloaded first, counted again at each build (every 6 hours)
    write(ROOT / 'data/games.json', games)
    write(ROOT / 'data/site.json', {'order': order, 'checked': now, 'releases': rel, 'upstream': up})
    write(ROOT / 'static/data/games.json', {'schema': 1, 'checked': now, 'site': SITE + '/', 'upstream': up, 'games': games})
    write(ROOT / 'static/data/downloads.json', {'schemaVersion': 1, 'label': 'downloads', 'color': '555', 'message': f"{sum(g['live'].get('downloads') or 0 for g in games.values()):,}"})   # read by the badge of README.md
    langs = list(tomllib.loads((ROOT / 'hugo.toml').read_text())['languages'])
    offers, text = {}, {}
    for l in langs:
        t = tomllib.loads((ROOT / 'i18n' / (l + '.toml')).read_text())
        offers[l] = {'text': t['lang_offer'], 'go': t['lang_go'], 'stay': t['lang_dismiss']}
        if l != 'en':
            text[l] = tomllib.loads((ROOT / 'text' / (l + '.toml')).read_text())
        for i, c in enumerate(conf):
            base = ROOT / 'content' / l / 'games' / c['id']
            (base / 'install').mkdir(parents=True, exist_ok=True)
            g = games[c['id']]; name = l == 'fr' and g['fr'] or g['original']
            (base / 'index.md').unlink(missing_ok=True)
            (base / '_index.md').write_text('---\ntitle: "%s"\ngame: %s\nlayout: game\nweight: %d\n%s---\n' % (name, c['id'], i + 1, 'aliases: ["%s"]\n' % c['was'] if 'was' in c else ''))
            (base / 'install' / '_index.md').write_text('---\ntitle: "%s"\nbuild:\n  render: never\n  list: never\n---\n' % name)
            for n, s in enumerate(SYSTEMS):
                (base / 'install' / (s + '.md')).write_text('---\ntitle: "%s, %s"\ngame: %s\nos: %s\nlayout: install\nweight: %d\n%s---\n' % (name, s, c['id'], s, i * 10 + n + 20, 'aliases: ["../../%s/install/%s"]\n' % (c['was'], s) if 'was' in c else ''))
        (ROOT / 'content' / l / 'games' / '_index.md').write_text('---\ntitle: "%s"\nbuild:\n  render: never\n  list: never\n---\n' % t['nav_games'])
    write(ROOT / 'data/offers.json', offers)
    write(ROOT / 'data/text.json', text)
    # dark is the default of the site; the light accents only count when the visitor chose light
    g = lambda s: ','.join('%s[class%s"%sg-"]' % (s, a, b) for a, b in (('^=', ''), ('*=', ' ')))
    light = ':root[data-theme=light] '
    css = ''.join('.g-%s{--d:%s;--l:%s}' % (c['id'], c['accent_dark'], c['accent']) for c in conf)
    css += '%s{--acc:var(--d);--on:#0b0a0f}%s{--acc:var(--l);--on:#fff}%s,%s{--acc:var(--d);--on:#0b0a0f}' % (g(''), g(light), g(light + '.hero'), g(light + '.reel '))
    (ROOT / 'assets/css').mkdir(parents=True, exist_ok=True)
    (ROOT / 'assets/css/accents.css').write_text(css + '\n')


if __name__ == '__main__':
    main()
