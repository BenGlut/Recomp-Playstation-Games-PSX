#!/usr/bin/env python3
"""Writes README.md: the text is here, the games come from games.toml and data/ (made by fetch.py), the most downloaded first.
python3 tools/readme.py          writes the file (after fetch.py)
python3 tools/readme.py --check  a game without its card or its animation, or a card of a removed game, is an error (used before each publication)"""
import html, json, pathlib, sys, tomllib
ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://benglut.github.io/Recomp-Playstation-Games-PSX/'
HERE = 'https://github.com/BenGlut/Recomp-Playstation-Games-PSX'
LANGS = {'en': 'English', 'fr': 'Français', 'de': 'Deutsch', 'es': 'Español', 'it': 'Italiano', 'pt': 'Português', 'ru': 'Русский', 'zh': '中文', 'ja': '日本語', 'pl': 'Polski'}
COLUMNS = 3
MAX_KB = 700   # one animation of the grid: 27 of them are loaded with the page: aim at 450

TOP = '''<h1 align="center">Recomp Playstation Games PSX</h1>

<p align="center">
  <b>PlayStation games as native programs for Windows, Mac and Linux, built from <i>your own</i> disc.</b><br>
  {count} games. No emulator to set up, no BIOS to find, sharper textures made from your disc.
</p>

<p align="center">
  <a href="{site}"><img src="docs/readme/hero.webp" width="880" alt="Game after game: the picture of the console in large squares, then a line uncovers the recompiled version with its HD textures"></a>
</p>

<p align="center"><sub>The same moment of play twice: a part of the picture at the console's own resolution with its textures, then the port with its HD textures. Played by a script.</sub></p>

<p align="center">
  <a href="{site}"><img src="docs/readme/site.svg" width="460" alt="Open the website: videos, guides and downloads"></a>
</p>

<p align="center">
  <a href="{site}get-started/"><img src="docs/readme/windows.svg" height="44" alt="Get started on Windows"></a>
  <a href="{site}get-started/"><img src="docs/readme/macos.svg" height="44" alt="Get started on macOS"></a>
  <a href="{site}get-started/"><img src="docs/readme/linux.svg" height="44" alt="Get started on Linux"></a>
  <a href="https://discord.gg/Ad9BwSzctP"><img src="docs/readme/discord.svg" height="44" alt="Join the Discord"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/games-{count}-ffbe3c" alt="{count} games">
  <img src="https://img.shields.io/endpoint?url={badge}" alt="Downloads of all the games together">
</p>

<p align="center">{langs}</p>

> [!IMPORTANT]
> **You need your own copy of each game.** There is no game, no game data and no link to one here.

## Play in three steps

| <img src="docs/readme/disc.svg" width="40" height="40" alt=""> | <img src="docs/readme/start.svg" width="40" height="40" alt=""> | <img src="docs/readme/played.svg" width="40" height="40" alt=""> |
|:---:|:---:|:---:|
| **1. Copy your disc** | **2. Download the kit** | **3. Press PLAY** |
| Once, with a CD or DVD drive and a free tool. | Choose your game below. The kit holds nothing of the game. | The game is built on your computer from your disc, once. Then it starts like any program. |

<p align="center"><b><a href="{site}get-started/">The full guide, step by step</a></b> · <a href="{site}troubleshooting/">Help</a></p>

## The games

<p align="center">Click a picture for the videos, the options and the install guide of the game.</p>
'''

END = '''
## What the ports add

- **HD textures from your own disc.** Drawings, letters and scenery are read from your disc and redrawn sharper on your computer; no texture is shared. [See the difference]({site}hd-textures/).
- **A sharper picture**, drawn at up to several times the console's resolution, at the speed of the original game.
- **Options and mods** in some of the games: wide screen, more pictures a second, new cups. [All the mods]({site}mods/).
- **Tested for real.** The page of each game says on which systems it was played, and what does not work yet.

## Take part

- **Something does not work?** Open an issue in the repository of the game, or ask on the [Discord](https://discord.gg/Ad9BwSzctP).
- **A mistake on the site, a better translation?** [Open an issue]({here}/issues) or a pull request here.
- **Programmers:** [make your own port]({site}make-your-own-port/). The ports are built with [psxrecomp](https://github.com/RetroPortingToolKit/psxrecomp).

<details>
<summary><b>How this repository works</b></summary>

This repository is the directory of the projects and the source of the website, in ten languages.

- Versions, files, sizes and download counts come from each project's GitHub releases, every six hours.
- What a game can do comes from one file in its own repository, `site/game.toml` (a copy in [`facts/`](facts) is used until it exists).
- Sentences are in [`content/`](content), [`i18n/`](i18n) and [`text/`](text). When an English page changes, the site is not published until every translation has followed.
- This page is written by `tools/readme.py`: change the text there. [`AGENTS.md`](AGENTS.md) has the rules for anyone who changes this repository.

You need Python 3.11 or newer and [Hugo](https://gohugo.io) 0.173.1.

```bash
python3 tools/fetch.py && hugo server
```

```bash
python3 tools/check_i18n.py && hugo --minify && python3 tools/check_site.py
```

</details>

## License and legal

The texts, templates and tools of this repository are under the [PolyForm Noncommercial License 1.0.0](LICENSE). The pictures show the
projects running; the games, their names and their artwork belong to their owners. These are unofficial fan projects.
'''


def card(k, g):
    name = html.escape(g['name'].removesuffix(' Recompiled')); page = f'{SITE}games/{k}/'; repo = g['repo']
    return f'''<td width="{100 // COLUMNS}%" align="center" valign="top">
<a href="{page}"><img src="docs/readme/games/{k}.webp" width="100%" alt="{name}, recorded from the port"></a><br>
<b><a href="{page}">{name}</a></b> · {g['year']}<br>
<a href="{page}"><img src="https://img.shields.io/github/v/release/{repo}?label=version&color=ffbe3c" alt="Latest version"></a> <img src="https://img.shields.io/github/downloads/{repo}/total?label=downloads&color=555" alt="Downloads"><br>
<sub>{' · '.join(x.upper() for x in g['languages'])}</sub><br>
<a href="{page}">Install and play</a> · <a href="https://github.com/{repo}">Project</a>
</td>'''


def check():
    ids = [g['id'] for g in tomllib.loads((ROOT / 'games.toml').read_text())['game']]; text = (ROOT / 'README.md').read_text(); bad = []
    for k in ids:
        p = ROOT / f'docs/readme/games/{k}.webp'
        if f'games/{k}/"' not in text: bad.append(f'{k}: no card in README.md (run tools/fetch.py, then tools/readme.py)')
        if not p.exists(): bad.append(f'{k}: no animation docs/readme/games/{k}.webp')
        elif p.stat().st_size > MAX_KB * 1024: bad.append(f'{k}: its animation is larger than {MAX_KB} KB')
    bad += [f'{p.stem}: an animation without a game' for p in (ROOT / 'docs/readme/games').glob('*.webp') if p.stem not in ids]
    if text.count('<td ') != len(ids) or f'games-{len(ids)}-' not in text: bad.append(f'README.md does not show {len(ids)} games')
    print('\n'.join(bad) or f'README.md: {len(ids)} games, each with its card and its animation'); return 1 if bad else 0


def main():
    if '--check' in sys.argv: return check()
    games = json.loads((ROOT / 'data/games.json').read_text()); order = json.loads((ROOT / 'data/site.json').read_text())['order']
    langs = ' · '.join(f'<a href="{SITE}{"" if c == "en" else c + "/"}">{n}</a>' for c, n in LANGS.items())
    at = {'site': SITE, 'here': HERE, 'count': len(order), 'langs': langs, 'badge': (SITE + 'data/downloads.json').replace(':', '%3A').replace('/', '%2F')}
    rows = [order[i:i + COLUMNS] for i in range(0, len(order), COLUMNS)]
    grid = '\n<table>\n' + '\n'.join('<tr>\n' + '\n'.join(card(k, games[k]) for k in r) + '\n</tr>' for r in rows) + '\n</table>\n'
    (ROOT / 'README.md').write_text(TOP.format(**at) + grid + END.format(**at)); print(f'README.md: {len(order)} games'); return 0


if __name__ == '__main__': sys.exit(main())
