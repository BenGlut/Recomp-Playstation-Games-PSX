# Rules for this repository

The public site of the game projects: https://benglut.github.io/Recomp-Playstation-Games-PSX/ . Players read it; many have never used a terminal. The four game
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
| Titles and descriptions for search engines | `home_meta`, `home_desc`, `g_title`, `g_desc` in `i18n/`, the first lines of each page in `content/` |
| Questions on the home page | `faq_1` to `faq_6` in `i18n/`; the page, the structured data and `llms.txt` all read them |
| The look | `assets/css/site.css`, `assets/js/site.js`; the colour of each game is in `games.toml` |
| The list of games | `games.toml` (its first lines say what a new game needs) |
| `README.md` | the text in `tools/readme.py`, then `python3 tools/fetch.py && python3 tools/readme.py`; never by hand. Each game has its animation, `docs/readme/games/<id>.webp` (368x207, 2 to 3 seconds) |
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

## The design

- **Dark is the default, for everyone.** Light appears only when the visitor chooses it with the button.
- The idea of the site is "the resolution goes up": titles and pictures start in large dots and become sharp. Nothing else moves without a reason.
- Every moving thing obeys the pause button in the header, and starts paused for a visitor who asked for reduced motion or data saving.
- Clips have no sound and no publisher's logo. For each game: `static/video/<id>.mp4` (1280x720, 25 per second), `<id>-s.mp4` (640x360, phones),
  `static/img/<id>/poster.jpg` and `poster-s.jpg`. `video/hd-<id>.mp4` holds the same moment of play twice: original textures above, HD below, with its still picture
  `img/site/hd-<id>.jpg` (left half original, right half HD). `compare = true` in `pictures.toml` shows that comparison on a game's page.
- The HD textures page has its own layout (`layouts/hd.html`), style and script (`assets/css/hd.css`, `assets/js/hd.js`), loaded only there.
  Its pictures of textures are in `static/img/hd/`: a few strips kept without loss, never a whole set and never a pack.
- Share pictures: `static/img/<id>/card-<lang>.jpg`, 1200x630, one per language (`site` for the other pages).
- `tools/budgets.toml` holds the largest size of each kind of file. Make the file smaller before you raise a number.

## Before a push

```bash
python3 tools/fetch.py && python3 tools/check_i18n.py && hugo --minify --panicOnWarning && python3 tools/check_site.py
```

Without Hugo on your computer: push a branch and run `gh workflow run deploy.yml --ref <branch>`. It builds and checks, publishes nothing,
and keeps the pages in the `github-pages` artifact.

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
