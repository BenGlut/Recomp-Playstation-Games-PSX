# Rules for this repository

The public site of four game projects: https://benglut.github.io/Recomp-Playstation-Games-PSX/ . Players read it; many have never used a terminal. The four game
repositories are in English only; this site is their front door, in several languages.

## What goes where

| To change | Edit |
|---|---|
| Versions, files, sizes, dates, downloads | Nothing: `tools/fetch.py` reads the releases every six hours |
| What a game can do, its disc, tools, build time, saves, mods, status | `site/game.toml` in that game's repository (`facts/<id>.toml` here until it exists) |
| Translations of those short texts | `text/<lang>.toml` (`python3 tools/strings.py` prints the list) |
| Buttons, install steps, labels | `i18n/en.toml`, then every other `i18n/<lang>.toml` |
| Pages | `content/en/`, then every other `content/<lang>/` |
| Pictures and clips | `static/img/<id>/`, `static/video/`, and a line in `static/img/pictures.toml` |
| The list of games | `games.toml` (its first lines say what a new game needs) |
| A new language | a block in `hugo.toml`, then `i18n/`, `text/` and `content/` |

Pages for each game and each system are made by `tools/fetch.py`; do not write them by hand.

## Rules

1. English first, then **every** language in the same commit. Read each translation again against the English, then run
   `python3 tools/check_i18n.py --stamp`. The stamp says "I have read it", so never stamp a page you did not read.
2. Write what was measured. "played" means the game was played on that system; a kit that was only built and checked is "built".
3. No version number in a sentence. No promise about something that is not released.
4. Short sentences, everyday words, one action per step, and what the player should see after it. Labels of the launcher stay as the
   launcher shows them (`tools/glossary.toml`), with a translation in brackets the first time.
5. Never: game data, a place to download games, a private address, a publisher's logo or box art, or the name of a tool used to write
   this project. Pictures are captures of the running projects.
6. No outside script, font, picture or statistics. A new outside link needs its host in `tools/allowed_hosts.txt`: a decision, not a formality.
7. CSS uses logical properties (`margin-inline-start`, not `margin-left`), so that right-to-left languages work.
8. Commits by BenGlut with the GitHub noreply address, no co-author line.

## Before a push

```bash
python3 tools/fetch.py && python3 tools/check_i18n.py && hugo --minify --panicOnWarning && python3 tools/check_site.py
```

The same checks run on GitHub; the site is published only when they pass. Then open the changed page, in English and in one other language.

## The rule for the game repositories

Copy this into the `AGENTS.md` of each game repository:

```markdown
## The public site

Players read https://benglut.github.io/Recomp-Playstation-Games-PSX/ , not this repository. The site takes this game's facts from `site/game.toml` here, and the latest
version, file names, sizes and dates from this repository's releases by itself.

When your change alters anything a player sees or does, update `site/game.toml` in the same commit: the disc and its tracks, the program's
name, the build tools, the build time, where the saves are, a mod (new, changed, removed, tested differently), the HD textures method,
the status table, known issues, which systems were played. Write what was measured and on which system. "played" means the game was played
there; a kit that was only built and checked is "built".

New or changed sentences need a translation: add them to `text/<lang>.toml` in `BenGlut/Recomp-Playstation-Games-PSX`, for every language there. If the
steps a player follows change, or a new kind of thing appears that `site/game.toml` cannot say, change the pages there too, by its `AGENTS.md`.

After a release is published, run `gh workflow run deploy.yml -R BenGlut/Recomp-Playstation-Games-PSX`, open the game's page and check the version, the
download buttons and the status.

Never put game data, a place to download games, a private address, or the name of a tool used to write this project in the site or in
`site/game.toml`. Do not wait to be asked: this rule is part of finishing any change.
```
