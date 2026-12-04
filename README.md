# Shoyumaru & Wasabiko · Japanese

A phone-first Japanese learning app: kana and kanji matching, vocabulary from the story videos,
Genki-style N5 grammar, the プリンじけん story videos, songs and a picture book.

It is a static site (plain HTML, CSS, JavaScript and media files), so GitHub Pages can host it as-is.

## Put it online with GitHub Pages
1. Create a new public repository on GitHub, e.g. `shoyumaru-japanese`.
2. Upload everything in this folder (keep the `book/` folder and its `img/` subfolder).
3. In the repository: Settings → Pages → Build and deployment → Source: "Deploy from a branch",
   Branch: `main`, folder: `/ (root)` → Save.
4. After a minute or two the site is live at `https://<your-username>.github.io/shoyumaru-japanese/`.

## What is where
- `index.html` — the whole app (Learn, Watch, Songs, Read)
- `pudding1.mp4` … `pudding6.mp4` — story parts; `title1-6.jpg` their title pages
- `song_*.mp4` — song reels
- `a_kana.mp3`, `a_kanji.mp3`, `a_words.mp3`, `a_grammar.mp3` — recorded VOICEVOX audio
- `book/` — the プリンじけん picture book (its own page, opened from the Read shelf)

## Credits
Voices: VOICEVOX:満別花丸, VOICEVOX:WhiteCUL, VOICEVOX:春日部つむぎ, VOICEVOX:白上虎太郎, VOICEVOX:九州そら.
Song: マクドナルド (Makudonarudo) by Namewee — check the rights before making the site public.
