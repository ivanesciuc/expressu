# Comunicar é servir

An interactive ebook from the Express U **Communications Workshop** (Speak, Share, Connect), in
Brazilian Portuguese: six chapters in the order of the workshop, with exercises, small games, timers
and fields to write in.

Live: https://ivanesciuc.github.io/expressu/

It is a plain web page. There is no server, no account and no cost to the reader: anyone with the
link can open it on a phone or a computer. What a reader writes stays in their own browser
(`localStorage`); nothing is sent anywhere. On a phone it can be added to the home screen and opens
like an app.

Working material from before (a first version, the sample chapter, the research behind the book) is in
[`extras/`](extras/).

## The chapters

| | |
|---|---|
| Comece aqui | Ajuste o veículo: the message is the cargo, you are the vehicle |
| 1 | O que é Comunicação? |
| 2 | O Poder de uma História |
| 3 | Os 3 As da Comunicação (atenção, atitude confiante, acreditar) |
| 4 | O Desafio dos 2 Minutos |
| 5 | Os 4 Cs da Comunicação (clareza, concisão, curiosidade, candura) |
| 6 | Foco e Conexão em Movimento, with the feedback wheel |

## How it works

| part | does |
|---|---|
| `src/*.html` | the page in pieces: styles (`00-head`), shell and table of contents (`01-shell`), cover, chapters, closing and credits, script (`99-script`) |
| `build.py` | joins `src/` into `index.html` and puts the Express U logo (`marca/expressu-logo.svg`) in place |
| `index.html` | the page GitHub Pages serves (generated: edit `src/`, then build) |
| `img/` | the photos, as WebP |
| `assets/`, `manifest.webmanifest` | app icon, home-screen install and the link preview (`og.jpg`) |

The moving green background of the cover and the chapter openers is a small WebGL shader that loops
every 30 seconds and pauses when it is off screen. Scrolling, and the stretch at the top and bottom
of every page, are the browser's own.

## Working on it

No dependencies. Edit `src/`, then:

```bash
python3 build.py              # writes index.html
python3 -m http.server 8000   # then http://localhost:8000/
```

`python3 build.py --avulso` also writes `Comunicar e servir - ebook.html`, a single file with the
photos inside, to send on WhatsApp or open without internet (not committed).

## Credits

- Content: the Express U Communications Workshop led by Paulo Leal, from a participant's notes.
  Founders: Paulo Leal and Grazie Schmitt. [@expressu.me](https://www.instagram.com/expressu.me/)
- Bible quotes: Nova Versão Internacional (NVI).
- Photos: real photos in the public domain (CC0) and one under the Unsplash licence; sources in
  [CREDITOS.md](CREDITOS.md). Photos of Paulo Leal and Grazie Schmitt: Express U.
- Fonts: Inter Tight and Literata (SIL Open Font License), from Google Fonts.
