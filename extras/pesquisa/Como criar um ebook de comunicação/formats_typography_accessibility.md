# Ebook formats, multimedia/interactivity, typography, layout and accessibility for a premium multimedia pt-BR communication ebook

Research date: 13 Dec 2026. Method note: in this session, direct page fetches to `kdp.amazon.com` and `help.apple.com` were blocked by the session's network policy, so findings about KDP and the Apple Books Asset Guide come from search-engine excerpts of those official pages (URLs given). The search excerpts were consistent across localized copies, but the pages' "last updated" dates could not be confirmed. Items tagged **[background, not retrieved]** come from well-established prior knowledge. They give canonical URLs but were not re-checked in this session. Verify them before publishing.

---

## 1. Formats compared: multimedia, interactivity, reach, offline, longevity, effort (2025-2026 realities of video and JS by reading app)

### Takeaway
There is no store ebook format that reliably delivers video + JavaScript-driven exercises across all major reading apps in 2026. Apple Books is the only big retail channel that officially runs JavaScript in EPUB. Google Play Books plays embedded HTML5 video but ignores JavaScript. Kobo apps run some JS. Kindle no longer accepts audio/video Kindle Editions (except Print Replica/KPF via Kindle Create, on tablets and apps only) and does not support scripting. The only format that delivers everything (video, quizzes, saved answers, microphone recording, offline, any device) is a web-book/PWA, alongside an accessible reflowable EPUB3 (text + images + linked or embedded video, no essential JS) and a printable PDF workbook.

### Cited Findings

**EPUB 3.3 (spec baseline)**
- EPUB Reading Systems 3.3 does not require reading systems to support scripting, HTML forms or the HTML DOM, so scripting is optional for any reader — [EPUB Reading Systems 3.3 (W3C)](https://www.w3.org/TR/2022/CRD-epub-rs-33-20220809) (via search summary)
- EPUB 3.3 became a W3C Recommendation on 25 May 2023 (same day as EPUB Accessibility 1.1). It defines reflowable and fixed-layout (FXL) renditions, HTML5 `<audio>`/`<video>`, scripting (optional), and Media Overlays (SMIL-synchronized text + narration) — [EPUB 3.3](https://www.w3.org/TR/epub-33/) **[background, not retrieved]**; the date of the EPUB Accessibility 1.1 Recommendation (25 May 2023) is confirmed at [EPUB Accessibility 1.1](https://www.w3.org/TR/epub-a11y-11/)
- Secondary sources agree that "scripting is optional and inconsistently implemented" and that authors should not rely on JS for core reading functions — [E-Reader CSS & EPUB Support Matrix (unofficial)](https://epubinspector.online/epub-css-support); [toolkit.bot EPUB3 vs EPUB2](https://toolkit.bot/blog/epub3-vs-epub2)

**Apple Books**
- Interactive (JS) EPUBs need Apple Books 1.5 at minimum. Both flowing and fixed-layout books are covered. Apple advises designing for touch and mouse (iOS + macOS), making hit areas big enough for a finger, keeping interactive objects away from page edges ("Objects too close to the edge of the page may cause the reader to unintentionally turn the page"), and being "mindful of file size and the amount of interactivity on each page" — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/) (search excerpts; also [Samples for Books with Interactive Content](https://help.apple.com/itc/booksassetguide/en.lproj/itc59bf02062.html))
- Video must be HEVC or H.264 in an MPEG-4 container. Fallback video is not supported. Video is embedded with standard HTML5 tags, and the `<video>` element must include a poster image — [Apple Books Asset Guide: Audio and Video Overview](https://help.apple.com/itc/booksassetguide/en.lproj/itcd08fcb646.html)
- Apple recommends supplying a custom sample for interactive books — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/itc59bf02062.html)
- Asset Guide 5.3 (Sept 2023) was updated for EPUB 3.3, and "5.3 and later cover EPUB 3 files only". The guide index currently shows version 5.3.1 — [Apple Books Asset Guide 5.3.1](https://help.apple.com/itc/booksassetguide/en.lproj/); [Previous Guide Revisions](https://help.apple.com/itc/booksassetguide/en.lproj/itc17c05674b.html)
- A secondary matrix quotes Apple as supporting JavaScript "similarly to Safari". A blog calls Apple Books "the only major reader that executes JS in EPUBs" (an unverified generalization, since Kobo apps also run some JS; see below) — [epubinspector matrix](https://epubinspector.online/epub-css-support); [toolkit.bot](https://toolkit.bot/blog/epub3-vs-epub2)
- **OUTDATED**: iBooks Author (with its HTML5 widgets, the old route to interactive Apple books) was discontinued in 2020. Apple stopped updating it and pointed authors to Pages, which exports EPUB. Its widget documentation is archived and marked as no longer updated — archived widget docs per search excerpt from [Apple support](https://support.apple.com/en-al/HT5068); discontinuation date **[background, not retrieved]**

**Google Play Books**
- Supports audio and video embedded in EPUB 2 and EPUB 3 via HTML5 `<audio>`/`<video>`. "Only the src, width, height, and poster attributes are parsed. Additional attributes will be ignored." Listed formats include MPEG-4, 3GPP, MOV, WebM, MP3, WAV, M4A. Embedded audio is limited to EPUB and can't be used to submit standalone audiobooks — [Google Play Books Partner Help: EPUB files](https://support.google.com/books/partner/answer/3316879)
- "Google Play Books doesn't support … interactive functionality such as that enabled by JavaScript code." The Spanish page marks JS unsupported. The English feature list is ambiguous, so treat JS as unsupported — [Google Play Books Partner Help: EPUB files](https://support.google.com/books/partner/answer/3316879); [ES version](https://support.google.com/books/partner/answer/3316879?hl=es-ES)
- Accepts EPUB 3.3, EPUB 3 and EPUB 2 ("3.3 is preferred"). "Individual features of EPUB 3 may not be supported across all the platforms where Google Play Books can be read" — [Google Play Books Partner Help](https://support.google.com/books/partner/answer/3316879)
- Literata was created as the reading/brand typeface for Google Play Books — [Google Fonts: Literata](https://fonts.google.com/specimen/Literata/about)

**Kobo**
- Kobo's guidelines (as quoted by a secondary matrix) say its Android and iOS apps support JavaScript for fixed-layout and reflowable books, but advise against JS in reflowable content that alters layout. `navigator.epubReadingSystem` is only supported on Kobo Desktop and eInk — [epubinspector matrix quoting Kobo](https://epubinspector.online/epub-css-support)

**Kindle (KDP / KF8 / KPF / Kindle Create)**
- KDP's Audio/Video guidelines state that KDP "doesn't currently accept Kindle Edition with Audio/Video content" and does not support closed captions. The same site still hosts detailed build guidance for such books, labeled informational — [KDP Help: Audio/Video](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4); [KDP Help GMUKXSTBCN6F2TGM](https://kdp.amazon.com/help/topic/GMUKXSTBCN6F2TGM)
- Where audio/video exists, it is offered only on Fire tablets and Kindle for iOS (iPad/iPhone), only for reflowable books. On Kindle e-readers, media is replaced by a "not supported on this device" message. FXL can't display audio/video, KF8 features aren't supported in A/V editions, streaming audio isn't supported (must be embedded), there is a cap of 1,000 A/V files per title, and media can't be previewed in Kindle Previewer — [KDP Help: Audio/Video](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4)
- The current route for A/V on Kindle is Kindle Create's Print Replica workflow. KPF output "maintains the formatting and layout of the print edition with the option to add video and audio files" (.mp4 video, .mp3 audio) — [KDP Help (Kindle Create)](https://kdp.amazon.com/help/topic/GHU4YEWXQGNLU94T); [MobileRead wiki: Kindle Create](https://wiki.mobileread.com/wiki/Kindle%20Create)
- "Effective March 18, 2025, we no longer accept MOBI files." KDP points to EPUB or KPF for reflowable and FXL — [KDP Help](https://kdp.amazon.com/en_US/help/topic/GMUKXSTBCN6F2TGM)
- Kindle does not support JavaScript (publishing guidelines ban scripting) — [epubinspector matrix](https://epubinspector.online/epub-css-support)
- KDP accessibility guidance still asks for captions on videos with sound and audio description for silent videos, while also saying Kindle doesn't support closed captions. This is an internal contradiction in KDP's docs — [KDP Help](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4)

**Thorium / Readium**
- JS support in Thorium is "not documented" in the secondary matrix, and no primary source was found — [epubinspector matrix](https://epubinspector.online/epub-css-support)

**Interactive PDF**
- Adobe: Flash EOL means "playback of existing Flash media in PDFs is not supported" (.flv/.swf), but "playback of non-Flash media (excluding *.flv and *.swf) content in PDFs will continue to be supported". Adobe recommends moving away from Flash in PDF multimedia workflows — [Adobe: Flash Player end-of-life, impact in Reader and Acrobat](https://helpx.adobe.com/acrobat/kb/flash-format-support-in-pdf.html)
- H.264 MP4 is the recommended embed format. Playback now goes through system codecs, and a Media preference may need enabling. Community reports describe MP4 playing in Acrobat Pro but not Reader, or audio only. The Rich Media tool doesn't support streaming URLs, so the fallback is a hyperlink — [Adobe Community thread](https://community.adobe.com/t5/acrobat-discussions/embedded-video-in-a-pdf-file-won-t-play-in-adobe-reader/m-p/14127990); [Adobe Community: inserting audio/video](https://community.adobe.com/t5/acrobat-discussions/inserting-audio-video-into-pdf/td-p/13303101)

**Flipbooks**
- Flipsnack's player is WCAG 2.1 AA (with a VPAT), but "Flipsnack does not make flipbook content accessible on its own". The publisher must add page titles and descriptions, and tags and alt text from an accessible PDF are not carried over — [Flipsnack Help: Is Flipsnack accessible?](https://help.flipsnack.com/en/articles/4168222-is-flipsnack-accessible); [Flipsnack blog: accessible flipbooks](https://blog.flipsnack.com/how-to-make-accessible-flipbooks/)
- FlippingBook's accessibility workaround is to attach an accessible PDF that readers download for their screen reader — [FlippingBook Help](https://flippingbook.com/help/online/other-features-and-options/make-flipbooks-accessible)
- iPaper surfaces page text as readable text — [iPaper Help](https://help.ipaper.io/en/articles/4765902-is-ipaper-accessible). Paperturn self-claims WCAG 2.2 AA — [Paperturn statement](https://www.paperturn.com/paperturns-accessibility-statement)

**Authoring platforms**
- Kotobee Author exports EPUB, SCORM, web and app formats, with interactive quizzes and multimedia. Some features and exports need a paid license (vendor source) — [Kotobee blog: iBooks Author vs Kotobee Author](https://blog.kotobee.com/ibooks-author-vs-kotobee-author/); [Capterra listing](https://www.capterra.com/p/160177/Kotobee-Author/)
- Pressbooks targets academic and open publishing, with EPUB/PDF (and legacy MOBI) export. A comparison table marks it as lacking native quizzes (table alignment uncertain) — [Guideflow: interactive ebook software](https://www.guideflow.com/blog/interactive-ebook-software)
- Book Creator is positioned for classrooms, with student publishing using audio, video and drawing — [Guideflow](https://www.guideflow.com/blog/interactive-ebook-software)

**Web-book / PWA**
- MediaRecorder is supported in Safari 14.1+ (macOS) and Safari on iOS 14.5+. caniuse lists support through iOS Safari 26.x — [WebKit blog: MediaRecorder API](https://webkit.org/blog/11353/mediarecorder-api/); [caniuse: MediaRecorder](https://caniuse.com/mediarecorder)

### Inferences

**Capability matrix (synthesized from the findings above; "?" = unverified)**

| Capability | Web-book/PWA | EPUB3 reflowable (Apple Books) | EPUB3 (Google Play Books) | EPUB3 (Kobo apps / eInk) | Kindle (KDP) | Interactive PDF | Flipbook (hosted) |
|---|---|---|---|---|---|---|---|
| Embedded video | Yes (any codec the browser supports; streaming OK) | Yes (H.264/HEVC MP4, poster required) | Yes (only src/width/height/poster parsed) | Apps ? / eInk no | Not accepted for new A/V editions. Print Replica KPF on Fire/apps only | Acrobat desktop only, unreliable elsewhere | Usually yes (embed/streamed, online) |
| JavaScript exercises | Full | Yes | No | Apps partly; eInk limited | No | Acrobat JS only (forms) | Platform widgets only |
| Save answers | localStorage/IndexedDB | ? (not documented) | No | ? | No | Yes (save filled form) | Rarely |
| Mic recording (speaking practice) | Yes (MediaRecorder, HTTPS) | Not documented (assume no) | No | No | No | No | No |
| Offline | Yes via service worker (installable) | Yes | Yes | Yes | Yes | Yes | Typically online-only |
| Reach | Any device with a browser; no store discovery | Apple devices | Android/iOS/web | Kobo devices + apps | Largest ebook retail reach | Universal (static) | Universal browser |
| Accessibility potential | Highest (full WCAG control) | High (EPUB A11y 1.1) | High for text | High for text | Medium | Medium (tagged PDF effort) | Low to medium |
| Longevity | Depends on hosting/maintenance | Open standard, durable | Durable | Durable | Proprietary (KPF) | Durable for static; multimedia fragile | Vendor-dependent (subscription) |

- Recommended format strategy for this project: (1) a **web-book/PWA in pt-BR** as the premium "complete" edition with video, quizzes, saved answers, timers, a speaking-practice recorder and offline mode; (2) a **reflowable EPUB3** that is accessible (EPUB A11y 1.1 / WCAG 2.2 AA), with images and with video either embedded (Apple/Google) or linked/QR'd to the web-book. Exercises should be "print-and-write" or link out, so nothing essential depends on JS; (3) a **printable PDF workbook** (tagged, with fillable AcroForm fields as a bonus) for exercises. Kindle can take the EPUB (KDP converts it), but video should be linked rather than embedded, since KDP doesn't accept new A/V Kindle Editions in reflowable form.
- Avoid fixed-layout for the main text. It blocks text resizing and reflow (see Section 4), it can't show A/V on Kindle, and it is harder to make accessible.
- Avoid flipbooks as the primary format. They are page-image based, poor on phones, mostly online-only and vendor-locked, and accessible only with extra per-page work.
- Kotobee is the most "all-in-one" tool if you want one source exporting EPUB + web + app with quizzes. A hand-built static site (e.g., an Eleventy/Astro/Quarto-style web-book plus a service worker) gives the most control over typography and accessibility. That second option is an inference, not sourced.

### Gaps
- Per-store maximum file sizes (Apple, Google, Kobo, KDP) weren't retrieved. The official pages were not fetchable this session, so verify before encoding video.
- Apple Books' support for `localStorage` persistence, `getUserMedia`/microphone access, and `<track>` captions within EPUB was not confirmed by a primary source.
- Kobo app video playback, and Thorium/Readium JS behavior, have no primary documentation found.
- Whether Google Play Books honors `<track>` (WebVTT) caption child elements is unclear. The docs say only four attributes are parsed, so treat captions as unsupported unless tested.
- No source was found on Kobo Writing Life's current upload requirements for A/V or JS.
- Issuu, Heyzine and FlipHTML5 accessibility docs weren't found.
- Pressbooks' H5P support (interactive activities in the web book, which become links in EPUB/PDF exports) is **[background, not retrieved]**. Verify at docs.pressbooks.org.

---

## 2. How publishers handle video in ebooks today (embedded vs streamed vs QR; hosting; file-size limits)

### Takeaway
Store constraints push toward a hybrid. Use short embedded clips only where the store plays them (Apple Books, Google Play Books). Everywhere else, link from the EPUB/PDF (and QR codes in print) to streamed video on a companion site, using dynamic QR codes so destinations can be updated without reissuing files. I found no authoritative, independent industry study comparing the approaches. Most QR material is vendor marketing.

### Cited Findings
- Common Craft uses both QR codes in print that lead to videos on its website and an "enhanced" ebook with videos embedded. It notes that analytics show a phone visit but not what the reader did, and that both approaches "are fairly new to publishers and there are some wrinkles" — [Common Craft](https://commoncraft.com/node/5833)
- Dynamic QR codes are recommended so the destination can change. With a static code, "if the linked page moves or the content changes, the code becomes useless – and you cannot update it without reprinting" — [pageloot: QR codes for publishers](https://pageloot.com/de/qr-codes-for/publishers/); [Bitly: QR codes in books](https://bitly.com/blog/qr-codes-in-books/)
- Publishers have used QR codes in print to connect to extra content since at least 2011 — [Publishers Weekly (2011)](https://www.publishersweekly.com/pw/print/20111031/49317-publishers-find-more-uses-for-qr-codes.html)
- KDP: embedded audio required (no streaming), ≤1,000 A/V files per title, no closed captions, no e-ink playback, and new A/V Kindle Editions not accepted — [KDP Help](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4)
- Apple Books: HEVC or H.264 in MP4, poster image required, no fallback video — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/itcd08fcb646.html)
- Google Play Books: HTML5 video with only src/width/height/poster parsed; MP4, WebM, MOV, 3GPP accepted — [Google Play Books Partner Help](https://support.google.com/books/partner/answer/3316879)
- PDF: Rich Media can't stream URLs, so a hyperlink is the fallback for online video — [Adobe Community](https://community.adobe.com/t5/acrobat-discussions/inserting-audio-video-into-pdf/m-p/13303185/highlight/true)
- Streaming vendors for publishing exist (e.g., RedgeMedia, offering transactional/subscription/ad models), but these are commercial pitches — [RedgeMedia for Books](https://redge.media/solutions/books)

### Inferences
- **Practical recipe:** Host all videos on a single streaming service with adaptive bitrate and captions, and embed them in the web-book. In the EPUB, use a poster image + caption + short link ("Assista: livro.exemplo.com.br/v/3-2") rather than embedding 100+ MB of video, except possibly 1-2 short signature clips in the Apple/Google editions. In print/PDF, use a QR code plus the same short URL as text (for readers who can't scan, and for accessibility).
- **Hosting trade-offs (unsourced, general knowledge):** YouTube unlisted is free with excellent reach, but shows ads/recommendations and branding, and isn't premium-feeling. Vimeo offers privacy/domain-locking and a clean player. Bunny Stream/Cloudflare Stream/Mux-type services offer cheap HLS delivery and full control. Choose one that supports WebVTT captions, pt-BR audio description tracks or transcripts, and domain restriction.
- Because Kindle and Google Play Books may drop captions, **burned-in (open) captions** are the safest choice for any video embedded in store EPUBs. Also provide a text transcript next to every video, which meets WCAG 1.2.x needs regardless of player.
- For a "premium" feel, keep a durable short-link domain you control (redirects) so links in sold EPUBs and printed QR codes never break if the video host changes.

### Gaps
- Exact current file-size caps per store (e.g., KDP, Apple, Google, Kobo) weren't retrieved.
- There is no reliable 2025-2026 industry data (Publishers Weekly, The Bookseller, BISG) on how many publishers embed vs stream. None was found.
- Bunny Stream, Vimeo and YouTube features weren't researched in this session (pricing was out of scope anyway).

---

## 3. Typography and layout best practices (screen + printable workbook; pt-BR)

### Takeaway
Use well-established parameters: body text 10–12 pt in print and about 16–20 px (Butterick: 15–25 px) on screen, line spacing 120–145%, and a measure of about 45–75 characters (Butterick allows 45–90; mobile naturally lands nearer 35–50). Choose open-licensed fonts with full Latin coverage (Literata was designed specifically for ebook reading), default to dark-on-light with an optional dark mode, set `lang="pt-BR"` with `hyphens: auto`, and respect users' text-size settings (Dynamic Type, Material type scale).

### Cited Findings
- Butterick: print body text 10–12 pt; web 15–25 px; line spacing 120–145% of point size; line length 45–90 characters (including spaces), measured in characters, not inches. When reducing point size, also reduce line spacing and line length. Font, point size, line spacing and line length "largely determine how the body text will look" — [Practical Typography: summary of key rules](https://practicaltypography.com/summary-of-key-rules.html); [point size](https://practicaltypography.com/point-size.html); [line spacing](https://practicaltypography.com/line-spacing.html); [line length](https://practicaltypography.com/line-length.html); [body text](https://practicaltypography.com/body-text.html)
- Butterick's point-size page is subtitled "Smaller on paper; bigger on screen" — [Practical Typography: point size](https://practicaltypography.com/public/point-size.html)
- Bringhurst: 45–75 characters is the satisfactory range for single-column text, and 66 characters is widely regarded as ideal — Robert Bringhurst, *The Elements of Typographic Style*, §2.1.2 **[background, not retrieved]**
- On handhelds, don't shrink type to preserve the "ideal" measure. Keep type comfortably sized and accept a shorter line — [Smashing Magazine: Size Matters](https://www.smashingmagazine.com/2014/09/balancing-line-length-font-size-responsive-web-design/)
- Larger text means fewer characters per line and fewer lines per screen, which can hurt reading performance. This is a particular challenge for older and low-vision readers — [PMC peer-reviewed study](https://pmc.ncbi.nlm.nih.gov/articles/PMC7720185)
- Commonly cited (non-authoritative) web guidance is about 30–50 characters per line on mobile and 45–75 on desktop, with a 14–16 px minimum on phones. Sources disagree — [UX Planet experiment](https://uxplanet.org/typographical-dilemmas-the-experiment-on-positive-online-reading-experience-78e2f1897109); [learnui.design font size guidelines](https://learnui.design/blog/mobile-desktop-website-font-size-guidelines.html)
- Apple HIG: iOS/iPadOS default text size 17 pt (minimum 11 pt); macOS 13 pt. Text styles scale with Dynamic Type — [Apple HIG: Typography](https://developer.apple.com/design/human-interface-guidelines/typography.md); Dynamic Type accessibility sizes (secondary) — [learnui.design iOS font sizes](https://www.learnui.design/blog/ios-font-size-guidelines.html)
- Material Design 3: Body Large 16/24 sp; "All Body type styles scale with user-configurable font size preferences" — [learnui.design Material guidelines](https://learnui.design/blog/android-material-design-font-size-guidelines.html); [Android Developers: type scale tokens](https://developer.android.com/design/ui/wear/guides/styles/typography/type-scale-tokens)
- NN/g (Raluca Budiu) reviewed the academic literature rather than running its own study. Light mode (dark text on light) gives better legibility for normal-vision users, and the advantage grows as font size shrinks. Some low-vision users (e.g., with cataracts) may do better in dark mode. NN/g recommends letting users switch — [NN/g: Dark Mode vs. Light Mode](https://www.nngroup.com/articles/dark-mode/); secondary coverage [Fast Company](https://www.fastcompany.com/90421232)
- People with astigmatism may see halation (glow) with light text on dark backgrounds — [accessibilitychecker.org](https://www.accessibilitychecker.org/blog/dark-mode-accessibility/)
- Literata: commissioned by Google from TypeTogether for Google Play Books, and designed for comfortable reading across devices and sizes. v3 is a variable font (weight + optical size axes, roman + italic files, weights 200–900), licensed SIL OFL 1.1 (free for commercial use and embedding) — [Google Fonts: Literata](https://fonts.google.com/specimen/Literata/about); [GitHub googlefonts/literata](https://github.com/googlefonts/literata); [TypeTogether: Literata 2019 update](https://type-together.com/literata-2019-update); [Fontsource](https://fontsource.org/fonts/literata/about)
- Hyphenation: set `lang` (use `pt-BR`, since Brazilian and European Portuguese hyphenation rules differ) and use `hyphens: auto`. MDN lists `hyphens` as Widely available (across browsers since Sept 2023) — [MDN: hyphens](https://developer.mozilla.org/en/docs/Web/CSS/hyphens); [clagnut: hyphenation in CSS](https://gwern.net/doc/www/clagnut.com/c62f57e42fe341a699bb99c5f473cbad5a38f37e.html); [Chrome for Developers (pt-BR): Gerenciar hífens com CSS](https://developer.chrome.com/blog/css-hyphens?hl=pt-br); [caniuse: hyphens](https://caniuse.com/hyphens)
- WCAG contrast: 1.4.3 Contrast (Minimum, AA) and 1.4.4 Resize Text (AA) are among the criteria mapped to EAA ebook requirements — [W3C EPUB Accessibility – EAA Mapping](https://www.w3.org/TR/2025/NOTE-epub-a11y-eaa-mapping-20250819/). Thresholds: 4.5:1 for normal text and 3:1 for large text — [WCAG 2.2](https://www.w3.org/TR/WCAG22/) **[threshold values background, not retrieved]**

### Inferences
- **Screen spec (web-book):** body ~18 px on phones (1.125rem) rising to ~20 px on desktop via `clamp()`, line-height 1.5–1.6 (the upper end of Butterick's range is fine on screens and matches WCAG 1.4.12's tolerance), `max-width: 65ch` for prose, and wider containers only for figures/exercises. Use `rem` units so browser and OS text settings propagate.
- **Font pairing (open-licensed, Latin coverage incl. ã õ ç and capitals Ã Õ Ç, ª º, curly quotes, en/em dashes):** Option A is Literata (body serif, optical sizes) with a humanist or neo-grotesque sans for UI/headings (e.g., Source Sans 3, Inter, or Atkinson Hyperlegible for exercise UI and labels). Option B is an all-sans design (Inter/Source Sans 3 body), which suits a practical "manual" tone. Verify each family's glyph set on its Google Fonts specimen page and test all pt-BR diacritics in bold, italic and small sizes. Glyph coverage per family was not verified in this session.
- **Hierarchy:** Use 3–4 heading levels at most, a modular scale (~1.2–1.25 ratio on mobile, ~1.25–1.333 on desktop), generous space above headings (more than below), and consistent callout components ("Exercício", "Dica", "Na prática", "Resumo"), using both color and icon/label so meaning isn't conveyed by color alone.
- **Dark mode:** Support `prefers-color-scheme` plus a manual toggle. Use off-white text on a dark grey (not pure #FFF on #000) to reduce halation. Re-check contrast for both themes. Default to light.
- **EPUB:** Don't hard-code body font size, line-height in px, or colors on `body`. Reading systems and users override these, and over-styling breaks user settings. Embed fonts (OFL permits it), but expect readers to replace them. Set `xml:lang="pt-BR"` and `lang="pt-BR"` on `<html>`.
- **Print workbook (A4 or 210×280 mm, since Brazilian home printers use A4):** 10.5–12 pt body, 13–15 pt leading, 12-column grid with ample margins (≥15–20 mm, wider gutter for binding if printed as a booklet), and write-in lines spaced ≥8–9 mm for handwriting. Avoid large solid-color backgrounds (printer ink), use ≥0.5 pt rule weights, and make it grayscale-safe.
- **Responsive breakpoints:** phone single column; tablet single column with wider margins and side notes collapsing inline; desktop single prose column (~65ch) with optional sticky TOC sidebar.

### Gaps
- No NN/g primary article on line length or mobile body size was retrieved. NN/g citations here are limited to dark mode.
- Current pt-BR hyphenation dictionary availability per browser engine (Chrome desktop vs Android, Firefox, Safari) and per EPUB reading system was not confirmed. Test in each target.
- The Literata Latin Extended / Portuguese glyph set was inferred (it supports Vietnamese, which requires extended Latin) and not confirmed on the specimen page.

---

## 4. Accessibility: EPUB Accessibility 1.1, WCAG 2.2, Ace, alt text, captions, EAA, LBI, accessible widgets

### Takeaway
Target **EPUB Accessibility 1.1 + WCAG 2.2 Level AA** for the EPUB, and WCAG 2.2 AA for the web-book. Check with Ace by DAISY (EPUB) and axe/manual screen-reader testing (web). The EAA (applying since 28 June 2025) binds anyone selling ebooks to EU consumers, including a Portuguese-language book sold into Portugal, with a microenterprise exemption whose applicability to ebook publishing isn't settled. In Brazil, the LBI (Lei 13.146/2015) defines accessible digital formats, forbids refusing accessible versions, links public book procurement to accessible formats (art. 68), and (art. 63) mandates accessible websites for companies with headquarters or commercial representation in Brazil, which is directly relevant to a web-book edition.

### Cited Findings

**Standards**
- EPUB Accessibility 1.1 has been a W3C Recommendation since 25 May 2023. The current version of record is the 17 Oct 2024 snapshot. It sets conformance and discoverability (metadata) requirements and "leverages" WCAG rather than replacing it — [EPUB Accessibility 1.1](https://www.w3.org/TR/epub-a11y-11/); [2024 snapshot](https://www.w3.org/TR/2024/REC-epub-a11y-11-20241017/)
- EPUB Accessibility 1.1.1 was a W3C Working Draft (28 Jun / Aug 2025), so it is not final — [EPUB Accessibility 1.1.1 WD](https://www.w3.org/TR/2025/WD-epub-a11y-111-20250819/)
- The required discoverability metadata includes `schema:accessMode`, `schema:accessModeSufficient`, `schema:accessibilityFeature`, `schema:accessibilityHazard` and `schema:accessibilitySummary`. The conformance claim uses `dcterms:conformsTo` (e.g., "EPUB Accessibility 1.1 - WCAG 2.2 Level AA") — [EPUB Accessibility 1.1](https://www.w3.org/TR/epub-a11y-11/) **[property list background, not retrieved]**
- WCAG 2.2 became a W3C Recommendation on 5 Oct 2023, adding 9 success criteria: 2.4.11 Focus Not Obscured (Minimum, AA), 2.4.12 (Enhanced, AAA), 2.4.13 Focus Appearance (AAA), 2.5.7 Dragging Movements (AA), 2.5.8 Target Size (Minimum, AA; 24×24 CSS px with exceptions), 3.2.6 Consistent Help (A), 3.3.7 Redundant Entry (A), 3.3.8 Accessible Authentication (Minimum, AA), 3.3.9 (Enhanced, AAA). 4.1.1 Parsing is obsolete/removed — [What's New in WCAG 2.2 (W3C WAI)](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/); [WCAG 2.2 REC](https://www.w3.org/TR/2023/REC-WCAG22-20231005/); [Deque: WCAG 2.2](https://dequeuniversity.com/resources/wcag-2.2)
- W3C's EPUB-EAA mapping note says EPUB can meet the EAA's technical requirements for ebooks, and maps EAA requirements to WCAG SCs (e.g., 1.1.1 Non-text Content; 1.4.3 Contrast; 1.4.4 Resize Text). Note: W3C Group Notes aren't W3C-endorsed standards — [EPUB Accessibility – EU Accessibility Act Mapping (W3C Note, Aug 2025)](https://www.w3.org/TR/2025/NOTE-epub-a11y-eaa-mapping-20250819/)
- W3C also publishes an "EPUB Accessibility exemption property" note, a metadata property for declaring an EAA-type exemption — [W3C: EPUB Accessibility exemption property](https://www.w3.org/TR/epub-a11y-exemption)
- Relevant to FXL: WCAG 1.4.10 Reflow (AA) requires content to be usable at 320 CSS px width without two-dimensional scrolling, which fixed-layout pages generally can't satisfy — [WCAG 2.2](https://www.w3.org/TR/WCAG22/) **[SC detail background, not retrieved]**

**Tools**
- Ace by DAISY is a free, open-source EPUB accessibility checker built on axe, with EPUB-specific checks. It reports against WCAG 2 A/AA and EPUB Accessibility requirements, and is available as CLI, Node module, HTTP API, and a desktop app (Windows/macOS/Linux). It was updated to support EPUB Accessibility 1.1. The Ace App isn't aimed at batch checking — [DAISY KB: Ace](https://kb.daisy.org/publishing/docs/epub/validation/ace.html); [GitHub daisy/ace](https://www.github.com/daisy/ace); [DAISY: Updates to Ace and SMART for EPUB A11y 1.1](https://daisy.org/?p=5326); [Ace GUI](https://github.com/daisy/ace-gui)
- Automated checks (Ace) cover only part of conformance. Manual review (e.g., DAISY SMART) is needed — [BookNet Canada: ACT in 3 acts](https://booknetcanada.ca/blog/2019/3/15/act-in-3-acts-an-overview-of-epub-accessibility-conformance-testing); [DAISY: EPUB conformance and validation](https://daisy.org/?p=3129)

**European Accessibility Act (Directive (EU) 2019/882)**
- Adopted in 2019 and applying from 28 June 2025. E-books and dedicated reading software are in scope — [W3C EAA mapping](https://www.w3.org/TR/2025/NOTE-epub-a11y-eaa-mapping-20250627/)
- It applies to publishers inside the EU "but also to any publishing house that offers titles in the EU market or sells directly to EU customers" — [International Publishers Association: EAA for non-EU members](https://internationalpublishers.org/the-european-accessibility-act-for-non-eu-members/); [CMS law firm](https://cms.law/en/chn/legal-updates/european-accessibility-act-what-does-this-mean-for-your-organisation)
- Microenterprise is defined as "fewer than 10 persons" and an annual turnover or balance sheet total ≤ €2 million. The EAA's requirements "do not apply to microenterprises providing services" (Irish regulator CCPC). Whether ebook publishing counts as a "service" here is unresolved. Commentary warns that the exemption "must be justified and is not automatically granted" and advises growing businesses to build EAA compliance in from the start — [CCPC: EAA guidelines for microenterprises](https://www.ccpc.ie/business/enforcement/accessibility/european-accessibility-act-guidelines-for-microenterprises/); [Taylor Wessing: key EAA exemptions](https://www.taylorwessing.com/en/interface/2025/accessibility/key-eu-accessibility-act-exemptions-and-the-challenges-they-pose); [Atticus help](https://intercom.help/atticus-5877e36564df/en/articles/12676931-are-small-publishers-or-indie-authors-be-exempt-from-accessibility-requirements)

**Brazil: Lei Brasileira de Inclusão (Lei 13.146/2015, Estatuto da Pessoa com Deficiência)**
- Art. 68: the public authority must adopt mechanisms to encourage the production, editing, dissemination, distribution and sale of books in accessible formats. In public book-procurement calls (including library collections), publishers that don't offer accessible formats may be excluded. Accessible formats include digital files recognized and accessed by screen-reader software or other assistive technologies — [PublishNews (2016)](https://www.publishnews.com.br/materias/2016/01/13/estatuto-da-pessoa-com-deficincia-adota-mecanismo-de-incentivo-ao-livro-acessvel); [LBI text (Câmara, ampliado)](https://bd.camara.leg.br/bd/bitstream/handle/bdcamara/26919/lei_brasileira_inclusao_%20pessoa_%20deficiencia.ampliado.pdf?sequence=1); [Modelo Inicial: LBI](https://modeloinicial.com.br/lei/L-13146-2015/acesso-a-informacao-a-comunicacao-@__I_III_II)
- Art. 42 forbids refusing to offer an intellectual work in an accessible format to a person with disabilities "sob qualquer argumento", including intellectual property protection — [LBI (ALESC edition)](https://www.alesc.sc.gov.br/sites/default/files/Livro%20Lei%20Brasileira%20de%20Inclus%C3%A3o.pdf)
- A 2018 public consultation on a decree regulating art. 68 showed divergent views (some argued art. 68 is already self-executing). Whether a decree was issued wasn't confirmed — [MDH: tabulação da consulta pública art. 68](https://www.gov.br/mdh/pt-br/assuntos/noticias/2018/dezembro/consulta-publica-mostra-divergencias-sobre-regulamentacao-do-artigo-68-da-lbi/Tabulaodascontribuiesregulamart.68.pdf)
- EPUB3 is the format used in MEC accessible-book projects — [W3C Brazil Publishing CG presentation (2018)](https://www.w3.org/community/brazilpub/files/2018/09/W3C_20180831.pdf) (via search summary)
- Art. 63: accessibility is mandatory on websites maintained by companies with headquarters or commercial representation in Brazil, "conforme as melhores práticas e diretrizes de acessibilidade adotadas internacionalmente" (i.e., WCAG) — [Planalto: Lei 13.146/2015](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm) **[background, not retrieved]**; see also [gov.br: legislação de acessibilidade](https://www.gov.br/governodigital/pt-br/legislacao/acessibilidade)
- The Marrakesh Treaty (in force in Brazil) permits accessible-format copies for print-disabled people — [gov.br/cultura: cartilha Tratado de Marraqueche](https://www.gov.br/cultura/pt-br/assuntos/direitos-autorais/publicacoes/pdfs/cartilha_tratado_marraqueche_250322_2_edicao.pdf)
- ENAP has published guidance on audio description in books and short publications (in Portuguese) — [ENAP: Audiodescrição em livros](https://repositorio.enap.gov.br:443/bitstream/1/5299/4/Mod_4_Audiodescri%c3%a7%c3%a3o%20em%20livros%20e%20publica%c3%a7%c3%b5es%20curtas.pdf)

**Platform accessibility notes**
- Kindle doesn't support closed captions in A/V, yet its guidance asks for captions/audio description — [KDP Help](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4)
- Flipbooks need manual per-page text/descriptions, and PDF tags and alt text don't carry over (Flipsnack) — [Flipsnack Help](https://help.flipsnack.com/en/articles/4168222-is-flipsnack-accessible)

### Inferences
- **Checklist for this project:**
  - Semantic HTML (real headings h1–h3, lists, `<figure>`/`<figcaption>`, `<aside>` for callouts) with `lang="pt-BR"`.
  - Alt text in pt-BR for every informative image (empty `alt=""` for decorative ones), with long descriptions for diagrams.
  - Captions (WebVTT, pt-BR, and burned-in for store EPUBs) plus a transcript for every video. Use audio description or "descrição em texto" where visuals carry meaning (WCAG 1.2.3/1.2.5).
  - 4.5:1 text contrast in both light and dark themes, no meaning by color alone, 24×24 px minimum targets (better 44×44 per Apple HIG), visible focus not hidden by sticky headers (2.4.11), and no drag-only interactions (2.5.7).
  - Exercises keyboard-operable, with labeled fields (`<label>`), live-region feedback (`aria-live="polite"`) for quiz results, and timers that can be paused or extended (WCAG 2.2.1 Timing Adjustable).
  - The recorder uses a clear permission prompt and text alternatives for speaking exercises (e.g., "write your answer" path).
  - EPUB: include accessibility metadata + `accessibilitySummary` in pt-BR, validate with EPUBCheck + Ace, test in Thorium and Apple Books with VoiceOver, and on Android TalkBack.
  - Web-book: axe/Lighthouse plus manual NVDA, VoiceOver iOS and TalkBack tests.
- **Legal posture:** Even if the publisher qualifies as a microenterprise, compliance is cheap at design time and protects EU (Portugal) sales. In Brazil, art. 63 LBI makes the web edition's accessibility a legal obligation for a Brazilian company, and art. 68 makes an accessible EPUB a prerequisite for government purchasing (school/library programs). Consider positioning "acessível" as a quality claim.
- Accessible interactive widgets should follow the WAI-ARIA Authoring Practices patterns (radio group, disclosure, tabs, dialog). Prefer native HTML controls over custom ARIA. This is general practice and not sourced in this session.

### Gaps
- Brazil's ABNT NBR 17225 (web content accessibility requirements, reportedly published in 2025 and aligned with WCAG) wasn't retrieved. Verify its status and whether it's referenced by LBI enforcement.
- Whether a decree regulating LBI art. 68 was ever issued wasn't confirmed.
- How EAA's microenterprise exemption applies to a non-EU (Brazilian) ebook seller has no authoritative answer found.
- The exact WCAG contrast thresholds and the 1.4.10 Reflow text were not retrieved verbatim this session (well-established, but verify at w3.org/TR/WCAG22).

---

## 5. Interactive exercise implementation: fillable fields, saved answers, printable worksheets, quizzes, timers, audio recording — which formats support what

### Takeaway
Only the web-book/PWA supports the full set, especially in-browser speaking practice via MediaRecorder and robust saved answers. Apple Books EPUB can run JS quizzes, but persistence and microphone access are undocumented. Google Play Books and Kindle can't run exercises at all. PDF supports fillable/savable forms (best in Acrobat) and printing, but no recording. Design exercises so that every activity has a non-JS "print/write" fallback.

### Cited Findings
- EPUB scripting, forms and DOM support are optional for reading systems — [EPUB Reading Systems 3.3](https://www.w3.org/TR/2022/CRD-epub-rs-33-20220809)
- Apple Books runs JS (interactive EPUB, Apple Books 1.5+). Google Play Books doesn't. Kobo apps do for FXL/reflowable (with layout caveats). Kindle doesn't — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/); [Google Play Books Partner Help](https://support.google.com/books/partner/answer/3316879); [epubinspector matrix](https://epubinspector.online/epub-css-support)
- Kotobee Author supports interactive quizzes with real-time feedback, plus EPUB/web/app/SCORM export — [Capterra: Kotobee Author reviews](https://www.capterra.com/p/160177/Kotobee-Author/reviews/)
- MediaRecorder: Safari 14.1+/iOS 14.5+. WebM recording arrived in Safari 18.4 (iOS/iPadOS/macOS, March 2025); before that, Safari recorded MP4 only. Feature-detect with `MediaRecorder.isTypeSupported()` and fall back to MP4 — [WebKit blog: MediaRecorder API](https://webkit.org/blog/11353/mediarecorder-api/); [caniuse](https://caniuse.com/mediarecorder)
- Known bugs: MediaRecorder produces corrupted or truncated files on iOS 26 (only the first 20–30 s present on iOS 26.1, per one report), also on macOS Safari 26 with MP4 output — [WebKit Bugzilla 299164](https://bugs.webkit.org/show_bug.cgi?id=299164)
- Recording that works in Safari can fail when the site is launched as a home-screen PWA on iOS. There are older reports of `getUserMedia` being unreliable in iOS PWAs, with no confirmed fix in the thread — [Apple Developer Forums: MediaRecorder as PWA on iOS](https://developer.apple.com/forums/thread/797987); [Apple Developer Forums thread 664876](https://developer.apple.com/forums/thread/664876)
- Safari's Intelligent Tracking Prevention (since 2020) caps script-writable storage (localStorage, IndexedDB, etc.) at 7 days of Safari use without user interaction for sites not added to the Home Screen. Home-screen web apps are exempt — [WebKit: Full Third-Party Cookie Blocking and More](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) **[background, not retrieved]**
- Browser storage quotas and eviction rules (localStorage ~5 MiB per origin; IndexedDB larger, quota-based; `navigator.storage.persist()` to request persistence) — [MDN: Storage quotas and eviction criteria](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) **[background, not retrieved]**
- `getUserMedia`/MediaRecorder require a secure context (HTTPS) — [MDN: MediaDevices.getUserMedia()](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) **[background, not retrieved]**
- PDF: Adobe continues to support non-Flash media in PDF. Interactive PDFs use AcroForm fields — [Adobe Flash EOL KB](https://helpx.adobe.com/acrobat/kb/flash-format-support-in-pdf.html)

### Inferences

**Exercise feature × format**

| Feature | Web-book/PWA | Apple Books EPUB (JS) | Kobo apps EPUB | Google Play / Kindle | PDF (Acrobat) | PDF (browser/Preview/mobile) | Print |
|---|---|---|---|---|---|---|---|
| Fillable text fields | Yes | Yes (HTML inputs, if scripted/forms supported) | Partial/? | No (static) | Yes | Usually fill + save (pdf.js, Chrome, Preview); varies on mobile | Write-in lines |
| Save answers across sessions | Yes (IndexedDB/localStorage; export as file) | ? | ? | No | Save file | Save/download | Paper |
| Multiple-choice quiz with feedback | Yes | Yes | Partial | Use answer key at chapter end | Acrobat JS only | Limited | Answer key |
| Timers (e.g., 60-second pitch drill) | Yes | Yes | Partial | No | Acrobat JS only | No | Use phone timer |
| Audio recording + playback (speaking practice) | Yes (MediaRecorder; test iOS 26 bugs and PWA mode) | Not documented | No | No | No | No | No |
| Printable worksheet | Yes (print CSS / "download PDF") | Link out | Link out | Link out | Yes | Yes | Yes |

- **Architecture suggestion:** Build exercises as small, accessible, progressive-enhancement web components. The HTML works as static text (question + blank lines + answer key) when JS is absent, so the same source can feed the web-book (enhanced), the EPUB (static or lightly scripted for Apple), and the PDF workbook (print CSS). Store answers in IndexedDB keyed by exercise ID, offer "Exportar minhas respostas" (JSON/PDF) so data survives Safari storage eviction, and call `navigator.storage.persist()`.
- **Recorder:** Keep recordings local (no upload, which avoids LGPD exposure). Show waveform/timer, cap at about 2–3 minutes per take, offer playback and delete, and always provide a fallback ("use o gravador do seu celular"). Given iOS 26 truncation bugs and PWA-mode `getUserMedia` issues, test on real iPhones and provide guidance to open in Safari if recording fails.
- **PDF workbook:** Make AcroForm fields as a bonus, but design for print first. Mobile PDF viewers vary in form support (unverified).

### Gaps
- Whether Apple Books allows `localStorage` persistence across sessions in EPUBs, or grants microphone access, wasn't found in primary docs.
- Current Kobo app support for HTML form inputs was not verified.
- Mobile PDF viewer support (iOS Files/Books, Android Google Drive viewer) for AcroForm fill-and-save was not verified this session.
- Offline caching of video in a PWA (Cache API with large files, Safari quota) wasn't researched in depth.

---

## 6. Structural best practices: TOC, navigation, chapter length, progress, search, glossary, bookmarks, metadata

### Takeaway
Navigation and metadata are partly mandated by the specs (EPUB 3.3 navigation document; EPUB A11y 1.1 discoverability metadata; WCAG multiple ways and consistent navigation). The rest (chapter length, progress indicators, glossary, bookmarks) is design practice to build explicitly into the web-book, because reading apps provide their own versions for EPUB.

### Cited Findings
- EPUB 3.3 requires a navigation document (`nav epub:type="toc"`) and supports `page-list` (print page correspondence) and `landmarks` — [EPUB 3.3](https://www.w3.org/TR/epub-33/) **[background, not retrieved]**
- EPUB Accessibility 1.1 specifies discoverability metadata, so stores and readers can show accessibility features before purchase — [EPUB Accessibility 1.1](https://www.w3.org/TR/epub-a11y-11/)
- WCAG 2.2 adds 3.2.6 Consistent Help (help mechanisms in the same relative order across pages) and 2.4.11 Focus Not Obscured (relevant to sticky headers/TOC bars) — [What's New in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- Apple recommends a custom sample for interactive books — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/itc59bf02062.html)
- Google Play Books warns that EPUB 3 features may vary across its platforms, so test navigation on Android, iOS and web — [Google Play Books Partner Help](https://support.google.com/books/partner/answer/3316879)
- One QR/video guide suggests placing videos at chapter breaks in nonfiction — [Bitly: QR codes for publishers](https://bitly.com/blog/qr-codes-for-publishers)

### Inferences
- **Web-book structure:** a persistent but collapsible TOC (sidebar on desktop, drawer on mobile); one chapter per page/URL with stable anchors for each section (deep-linkable from QR codes); a "Continue where you left off" resume function (store last position locally); a chapter progress bar plus "x min de leitura" estimates; full-text client-side search (e.g., a prebuilt index such as Pagefind or Lunr, unverified); a glossary with inline `<dfn>`/tooltip-free popover links plus a glossary page; user bookmarks/highlights stored locally; and next/previous links at chapter end.
- **Chapter length for screen:** Aim for short, modular units (e.g., 1,500–3,000 words per chapter, split into sections of ~300–600 words, each ending with a concrete "Na prática" action). This suits a practical, skimmable communication manual. These figures are a design judgment, not sourced.
- **EPUB:** a nested TOC no more than 2–3 levels deep, landmarks (cover, toc, bodymatter, glossary, index), `page-list` only if a print edition exists, glossary marked with `epub:type="glossary"`, and complete OPF metadata (title, author, language `pt-BR`, publisher, ISBN for each edition, `dcterms:modified`, subjects, accessibility metadata + `accessibilitySummary` in pt-BR).
- **Metadata for the web-book:** `<html lang="pt-BR">`, per-page `<title>`, Open Graph, schema.org `Book`/`Chapter` JSON-LD with accessibility properties, and a web app manifest (name, icons, `display: standalone`, `lang: pt-BR`) for installability.

### Gaps
- No NN/g or academic source was retrieved on optimal chapter/section length for screen reading or on progress-indicator effects in long-form reading.
- Client-side search libraries and their pt-BR stemming/diacritic folding (searching "comunicacao" should find "comunicação") were not researched. Verify that the chosen tool supports accent-insensitive search.
- Apple's 2024 move on EU home-screen web apps under the DMA (initially announced removal, then reversal in March 2024) is **[background, not retrieved]**. Verify current iOS PWA behavior in the EU (relevant for Portugal readers).
