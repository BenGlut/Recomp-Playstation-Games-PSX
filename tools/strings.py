#!/usr/bin/env python3
"""strings.py: print every short English text of the games' facts and pictures (what text/<lang>.toml must translate)."""
import json, pathlib, tomllib
ROOT = pathlib.Path(__file__).resolve().parent.parent


def strings():
    games = ROOT / 'data/games.json'
    if games.exists():
        G = list(json.loads(games.read_text()).values())
    else:
        pics = tomllib.loads((ROOT / 'static/img/pictures.toml').read_text())
        G = [{**tomllib.loads(p.read_text()), **pics[p.stem]} for p in sorted((ROOT / 'facts').glob('*.toml'))]
    out = []
    for g in G:
        out += [g['summary'], g['region'], g['image']['note'], g['image'].get('warning'), g['build']['time'], g['build']['memory'], g['hd']['time'], g['hd']['size'], g['hd'].get('warning'), *g['hd']['needs'], *g['tools']['linux'], g['pic']['alt']]
        out += [p['alt'] for p in g['pics']] + [x['text'] for k in ('adds', 'mods', 'known_issues') for x in g.get(k, [])]
        out += [x[k] for x in g.get('controls', []) for k in ('pad', 'action')] + [x[k] for x in g['status'] for k in ('area', 'state')]
    return list(dict.fromkeys(s for s in out if s))


if __name__ == '__main__':
    for s in strings():
        print(json.dumps(s, ensure_ascii=False))
