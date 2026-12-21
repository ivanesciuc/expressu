# Playful, visual and interactive learning books, ebooks and explorables: benchmarks and the design patterns behind them

*Research note, December 2026. Scope: benchmark works plus transferable patterns for a premium interactive ebook on communication (public speaking + writing/storytelling) in Brazilian Portuguese. Method caveat: direct page fetches were blocked by the session's network allowlist for several key domains (blog.ncase.me, distill.pub, link.springer.com, blog.duolingo.com), and the shared web-search budget ran out before a few planned queries (listed under each Gaps section). Most findings below come from search-result extracts of the cited pages, not full-text reads. Where a search extract did not make clear which of several URLs a claim came from, I say so.*

---

## 1. Interactive ebook benchmarks and awards: features, what worked, what failed, what is still alive

### Takeaway
The celebrated 2010–2014 wave of "enhanced" iPad books (Al Gore's *Our Choice*, Theodore Gray's *The Elements*, *E.O. Wilson's Life on Earth*) showed that objects you can touch and manipulate, short embedded videos and data you can play with can delight readers. Almost all of it was built on proprietary stacks (Push Pop Press, standalone iOS apps, iBooks Author) that were later acquired and shut down, put up for sale or discontinued. By December 2026 the formats that have lasted are open web technologies: EPUB 3.3/3.4 in Apple Books, and the open web. Kindle e-readers still do not play audio or video, KDP does not accept audio/video editions, and the "enhanced ebook" award categories have mostly faded or moved toward AI, audio and crossmedia.

### Cited Findings

#### Catalog: *Our Choice* (Al Gore; Push Pop Press + Melcher Media, 2011)
- Mike Matas demoed it at TED2011 as "the first full-length interactive book for the iPad", with swipeable video, graphics and data visualizations to play with. — [TED: A next-generation digital book](https://www.ted.com/talks/mike_matas?c=240955)
- Signature interactions: you pinch into a page to open it up, the same gesture works on iPhone, and a photo can be explored on an interactive map that zooms to where it was taken, with Gore walking readers through the photos. — [TED transcript excerpt (english-video.net)](https://www.english-video.net/v/en/1134); [TED](https://www.ted.com/talks/mike_matas?c=240955)
- Coverage singled out the interactive infographics and a windmill that responds to the reader's breath (blowing on the device). — [MPR News: The interactive book](https://www.mprnews.org/story/2011/05/03/the-interactive-book); [TED](https://www.ted.com/talks/mike_matas?c=240955) *(search extract did not say which of these two the windmill detail came from)*
- The book combined interactive graphics with text, audio and video, and won an Apple Design Award. — [eWeek](https://www.eweek.com/enterprise-apps/facebook-buys-push-pop-led-by-former-apple-designer/); [MacStories: "Facebook Acquires Award-winning iOS Publishing Platform Push Pop Press"](https://www.macstories.net/news/facebook-acquires-award-winning-ios-app-push-pop-press/); [Phys.org](https://phys.org/news/2011-08-facebook-e-book.html)
- Push Pop Press planned to license its authoring tool to publishers. — [TED](https://www.ted.com/talks/mike_matas?c=240955)
- Some viewers were sceptical. One TED commenter wrote: "It's an interesting way to present information, but I don't think it's a book." — [TED](https://www.ted.com/talks/mike_matas?c=240955)
- **What failed (platform):** Facebook bought Push Pop Press in August 2011 and said it would not enter the digital book business. The company stopped publishing new titles and stopped building out its platform, which was still in private beta. Future profits from *Our Choice* went to The Climate Reality Project. — [AppleInsider](https://appleinsider.com/articles/11/08/02/push_pop_press_drops_ipad_ebooks_after_being_acquired_by_facebook); [eWeek](https://www.eweek.com/enterprise-apps/facebook-buys-push-pop-led-by-former-apple-designer/); [Phys.org](https://phys.org/news/2011-08-facebook-e-book.html)
- Gizmodo's headline on the acquisition: "This Is Why We'll Never Have Innovative E-Books". — [Gizmodo](https://gizmodo.com/this-is-why-we-ll-never-have-innovative-e-books-5827083)

#### Catalog: *The Elements* (Theodore Gray / Touch Press, 2010)
- Touch Press was founded in 2010 and *The Elements* was its first app. — [Wikipedia: Touchpress](https://en.wikipedia.org/wiki/Touchpress)
- Gray rushed an app version of his print book after the iPad was announced, so it was ready for the iPad launch. — [Publishers Weekly 2011](https://www2.publishersweekly.com/pw/print/20110801/48187-touchpress-theodore-gray-tests-his-mettle-in-the-app-world.html); [Theodore Gray: How The Elements came to be](https://home.theodoregray.com/blog/2014/7/31/how-the-elements-came-to-be)
- Traction: well over 100,000 purchases by 2011 ([Publishers Weekly](https://www2.publishersweekly.com/pw/print/20110801/48187-touchpress-theodore-gray-tests-his-mettle-in-the-app-world.html)). More than 1 million downloads at $13.99 by 2015 ([EdSurge](https://edsurge.com/news/2015-11-06-touchpress-seeks-buyers-for-educational-ipad-apps)). Purchases and downloads are different measures.
- The app sold print copies: Gray said print-in-circulation went from 100,000 to 300,000 after the iPad app. — [TeleRead](https://teleread.com/the-elements-ipad-app-helps-sell-printed-books/index.html)
- **What failed (business):** by November 2015 Touch Press was "seek[ing] buyers for educational iPad apps." — [EdSurge](https://edsurge.com/news/2015-11-06-touchpress-seeks-buyers-for-educational-ipad-apps)
- **Still alive:** the App Store still lists *The Elements by Theodore Gray* (Designed for iPad, $9.99). — [App Store](https://apps.apple.com/app/elements-visual-exploration/id364147847)

#### Catalog: *E.O. Wilson's Life on Earth* (E.O. Wilson Biodiversity Foundation, 2012–2014)
- A free iBooks Textbook "consisting of 41 chapters in 7 separate units". — [E.O. Wilson Foundation](https://eowilsonfoundation.org/?p=1449); [Open Culture](https://www.openculture.com/2014/07/e-o-wilsons-wondrous-life-on-earth-released-as-a-free-ebook-and-course.html)
- At launch it could be read only in iBooks on iPad. It was paired with an iTunes U course. — [EdSurge 2014](https://edsurge.com/news/2014-06-30-apple-updates-itunes-u-offers-free-digital-bio-textbook); [E.O. Wilson Foundation](https://eowilsonfoundation.org/?p=1449)
- Features: 3D images you can manipulate with multi-touch gestures, photos, and videos reviewers described as typically short (1–2 minutes). — [National Geographic](https://www.nationalgeographic.com/science/article/a-free-digital-biology-textbook-is-now-fully-hatched); [NSTA blog](https://www.nsta.org/blog/digital-textbooks-have-landed) *(the search extract did not say which review gave the 1–2 minute figure)*
- Animations came from a 3D animation team led by Drew Berry at the Walter and Eliza Hall Institute, Melbourne. — [WEHI](https://www.wehi.edu.au/news/global-launch-innovative-ibooks-textbook-eo-wilsons-life-earth/)
- The iBooks 2 textbook format supplied "Study Cards" (built from highlights and notes) and self-quizzes. — [PhoneArena: iBooks 2 hands-on](https://www.phonearena.com/news/Apple-iBooks-2-hands-on-and-demonstration_id26084)
- **Availability now:** the units are still listed on Apple Books, but at least one user reported trouble downloading them. — [Apple Books: Unit 1](https://books.apple.com/us/book/id888107968)

#### Platform obsolescence (the main failure mode)
- Apple discontinued iBooks Author on July 1, 2020, removed it from the Mac App Store, stopped updating it and pointed authors to Pages. Books already published stayed on Apple Books. — [MacRumors](https://www.macrumors.com/2020/06/10/apple-discontinuing-ibooks-author/); [TidBITS](https://tidbits.com/2020/06/11/apple-to-end-support-for-ibooks-author/)
- iTunes U was scheduled for discontinuation in 2021. — [AppleInsider](https://appleinsider.com/articles/20/06/10/apple-to-discontinue-ibooks-author-in-july-plans-the-same-for-itunes-u-in-2021)
- Commentators said Apple's textbook initiative "never quite took off" as hoped, and that Pages had become the rich-media authoring app iBooks Author aspired to be. — [Six Colors](https://sixcolors.com/post/2020/06/apple-closes-the-book-on-ibooks-author/); [MacSparky](https://www.macsparky.com/blog/2020/06/the-demise-of-ibooks-author/)

#### The industry verdict on "enhanced ebooks"
- Stephen Kobrin, publisher at Wharton Digital Press: "While I do not have hard numbers, it appears that very few enhanced e-books have been successful to date". He compared them to a dancing dog (impressive at first, then people ask how well it dances) and said "Producing a good enhanced e-book is anything but easy." — [Knowledge at Wharton](https://knowledge.wharton.upenn.edu/article/digital-books-enhanced-but-for-whom/)
- Research on children's e-books found more engagement than with print, but researchers advised designers to be selective about features, "especially when those features do not directly relate to the story". Enhancements such as games and activities were reported to reduce comprehension. — [KQED MindShift](https://ww2.kqed.org/mindshift/21666/for-young-readers-print-or-digital-books)

#### Platform capabilities in 2026 (alive)
- Apple Books supports EPUB 3.3 and is backward compatible with earlier EPUB 3. Flowing books can contain images, audio, video and interactivity. JavaScript interactivity works in both flowing and fixed-layout books, and scripts can respond to touch and mouse events to drive audio or animation. — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/); [Apple: interactive content](https://help.apple.com/itc/booksassetguide/en.lproj/itc8f38db680.html)
- Apple's constraints: books must not rely on external resources, must not include databases, should avoid JavaScript alerts, and should keep file size and per-page interactivity in check. — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/itc8f38db680.html)
- The W3C's current EPUB 3 is the 3.4 specification (overview updated 2026). It uses HTML, SVG, CSS and JavaScript for interactive reading. — [W3C EPUB 3 Overview](https://www.w3.org/TR/epub-overview-34/)
- **Kindle (no rich media):** Amazon's KDP help says audio and video are not supported on Kindle e-readers, where readers see a message in place of the media. It also says KDP does not currently accept "Kindle Edition with Audio/Video" content. — [KDP Help](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4)
- Kindle multimedia launched in 2010 only on the iOS Kindle apps. Owners of Kindle hardware could not use it. — [MacRumors 2010](https://www.macrumors.com/2010/06/28/amazon-adds-embedded-audio-and-video-to-ios-kindle-apps/); [The Register 2010](https://www.theregister.com/2010/06/28/amazon_kindle_multimedia/)
- Amazon ended support for Kindle e-readers made before 2012, effective May 20, 2026. — [The Register 2026](https://www.theregister.com/2026/04/08/amazon_kindle_support_discontinued/)

#### Awards landscape (enhanced/interactive), 2014–2026
- The Publishing Innovation Award / Digital Book Awards were sponsored by Digital Book World "for innovation in electronic books". Interactive winners included *Cracking the GRE: Interactive Prep & Review* (2014 cycle). — [Wikipedia: Publishing Innovation Award](https://en.wikipedia.org/wiki/Publishing_Innovation_Award)
- The 2015 Digital Book Awards still had a "Fixed Format/Enhanced" category. — [WhatTheyThink press release](https://whattheythink.com/news/71945-digital-book-award-winners-revealed-digital-book-world-conference-expo/)
- At the 2018 DBW Awards, *Galdo's Gift: The Boovie*, a hybrid book-movie for children, won four awards including Best Book (Overall) and Best Book (Interactive Fiction). — [Newswire: 2018 DBW Awards](https://www.newswire.ca/news-releases/digital-book-world-announces-the-winners-of-the-2018-dbw-awards-695017391.html)
- The DBW awards page lists 2023 winners in categories such as Best Mobile Application. I found no 2024–2025 DBW lists. — [Digital Book World Awards](https://digitalbookworld.com/dbw-awards)
- BolognaRagazzi CrossMedia Award 2025: 120 projects from 34 countries. The Digital Reading Experience winner was Yoto (an audio device). The CrossMedia Projects winner was *Star Papa*, a Korean project that turns a picture book into an immersive interactive video experience. — [Bologna Children's Book Fair](https://bolognachildrensbookfair.com/en/awards/bolognaragazzi-crossmedia-award-the-2025-winners/14460.html)
- The UKLA Children's Digital Book Award was not given in 2025 because too few high-quality submissions reached teachers. — [UKLA](https://ukla.org/awards/ukla-digital-book-award/)
- The Frankfurt Digital Publishing Awards 2025 focused on AI, inclusion and the digital market. — [PublishNews](https://www.publishnews.com.br/materias/2025/10/22/digital-publishing-awards-premia-iniciativas-inovadoras-dos-eua-quenia-e-europa)
- The International Digital Publishing Award 2026 announced 12 finalists under the headline "Innovation with AI Abounds". — [Publishing Perspectives, Oct 2026](https://publishingperspectives.com/2026/10/innovation-with-ai-abounds-the-international-digital-publishing-award-announces-12-finalists/)
- Berlin's Gamebook Studio won the 2024 ContentShift accelerator, which suggests game-book hybrids are still seen as innovation. — [Publishing Perspectives 2024](https://publishingperspectives.com/2024/10/frankfurt-berlins-gamebook-studio-wins-e10000-contentshift/)
- Information is Beautiful Awards 2019: gold in Science & Technology went to "Explore the Ocean – Interactive Scientific Poster" (Science Communication Lab), which uses interactive 3D animations and data visualizations on a multi-touch display. Interactive gold went to "Live BMX Data Visualization" (CLEVER°FRANKE). — [IIB Awards 2019 winners](https://www.informationisbeautifulawards.com/news/485-information-is-beautiful-awards-2019-the-winners)

#### Alive vs. dead (as of Dec 2026)
| Platform / work | Status | Source |
|---|---|---|
| Push Pop Press authoring platform | Dead (2011, acquired by Facebook; never left private beta) | [AppleInsider](https://appleinsider.com/articles/11/08/02/push_pop_press_drops_ipad_ebooks_after_being_acquired_by_facebook) |
| Touch Press / *The Elements* app | Company sought buyers in 2015; app still listed on App Store | [EdSurge](https://edsurge.com/news/2015-11-06-touchpress-seeks-buyers-for-educational-ipad-apps); [App Store](https://apps.apple.com/app/elements-visual-exploration/id364147847) |
| iBooks Author | Dead (July 1, 2020); published books remain | [MacRumors](https://www.macrumors.com/2020/06/10/apple-discontinuing-ibooks-author/) |
| iTunes U | Dead (2021) | [AppleInsider](https://appleinsider.com/articles/20/06/10/apple-to-discontinue-ibooks-author-in-july-plans-the-same-for-itunes-u-in-2021) |
| *Life on Earth* (iBooks Textbook) | Listed; some download complaints | [Apple Books](https://books.apple.com/us/book/id888107968) |
| EPUB 3 (W3C) | Alive (3.4) | [W3C](https://www.w3.org/TR/epub-overview-34/) |
| Apple Books interactive EPUB 3.3 (JS, audio, video) | Alive | [Apple Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/) |
| Kindle audio/video editions | Not accepted by KDP; unsupported on e-readers | [KDP Help](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4) |
| Distill.pub (interactive ML journal) | Indefinite hiatus since 2021 (archive online) | [Distill Hiatus](https://distill.pub/2021/distill-hiatus/) |

### Inferences
- **Lesson 1, platform risk dominates:** every flagship of the enhanced-ebook era was either killed or orphaned by a platform decision, not by readers rejecting it. For the communication ebook this argues for open web technologies (HTML/CSS/JS) as the source of truth: a web book or PWA as the premium "full" experience, an EPUB 3 export for Apple Books with all assets embedded, and a print-friendly PDF workbook. Kindle gets a graceful fallback (poster frames plus QR/URL in place of video) rather than being a target.
- **Lesson 2, interactivity must serve the idea:** the features people remember (pinching photos open, unfolding infographics, rotatable 3D objects, a windmill you blow on) are direct manipulation of the subject itself, not bolted-on games. This fits the KQED warning that unrelated features hurt comprehension and Kobrin's "dancing dog" critique. Transfer: let readers manipulate their own speech and text (pace, pauses, sentence length, structure) instead of adding generic games.
- **Lesson 3, a premium digital edition can sell print:** *The Elements* tripled print circulation. A playful digital edition can be marketing for a printed workbook edition, and the reverse may also hold.
- **Awards signal:** "enhanced ebook" categories have mostly disappeared or turned into AI, audio and crossmedia awards. The live sources of acclaim for interactive explanation are now web and dataviz awards (Information is Beautiful, journalism prizes) and creator reputations (see Section 2), not book-industry prizes.

### Gaps
- I found no full 2020–2026 list of winners for an interactive EPUB 3 ebook or web book. The DBW 2024–2025 lists and the Futurebook winners page ([Futurebook 2024](https://thebookseller.com/events-assets-dummy-event/futurebook-2024-tabs/winners-fb24)) were found but not read.
- No sources found on Apple Books editorial picks for interactive titles, or on the current availability of *Our Choice*. I believe it was later delisted, but did not verify this.
- Kindle Fire tablets' current handling of EPUB 3 audio, video and JS was not confirmed.
- No reader-reception data (reviews, completion rates) for *Our Choice* or *Life on Earth* was found.

---

## 2. Web-native "explorable explanations" and interactive lesson products: the patterns that make them engaging

### Takeaway
The best web-native explainers follow a small set of patterns: a narrative hook question; letting readers play before giving the theory; asking them to predict ("place your bets") before revealing the answer; holding back explanations until the reader has tried; manipulable simulations of the real system; a free sandbox at the end; and scroll-driven pacing where any extra click must "pay off spectacularly". Products that teach at scale (Brilliant, Josh Comeau's courses) add immediate feedback, bespoke widgets embedded in the prose, varied formats (text, video, exercises, mini-games), and section-ending "boss" challenges. The best-known caveats: most readers only scroll; explorables teach intuition better than practice; and high-craft interactives burn out their makers (Distill).

### Cited Findings

#### Bret Victor, "Explorable Explanations" (2011)
- The essay is dated March 10, 2011, with a February 2024 postscript. Victor calls it his umbrella project for ideas that "enable and encourage truly active reading". An active reader questions the author's assumptions and even their trustworthiness. — [worrydream.com](https://worrydream.com/ExplorableExplanations/)
- **Reactive documents:** spreadsheet-like models built into authored text. Readers can skim, read it as written, adjust the author's scenarios or build their own. Victor's prototype was *Ten Brighter Ideas*. **Explorable examples** make abstract ideas concrete and build intuition about how a system behaves. — [worrydream.com](https://worrydream.com/ExplorableExplanations/)
- The term came into common use after this essay. Alan Kay had earlier used "active essays". — [Wikipedia: Explorable explanation](https://en.wikipedia.org/wiki/Explorable_explanation)

#### Nicky Case (*The Evolution of Trust*, 2017; *Adventures with Anxiety*, 2019)
- Case's definition: an explorable explanation teaches an idea and is more interactive than a quiz with one right answer. — [Red Blob Games course notes quoting Case's FAQ](https://redblobgames.com/x/2306-educ432); [ncase.me FAQ](https://ncase.me/faq/)
- *The Evolution of Trust* opens with a narrative question about how WWI soldiers made peace in the trenches (the Christmas truce). Readers then play against a set of opponents before any theory. — [Nicky Case: How I make an explorable explanation](https://blog.ncase.me/how-i-make-an-explorable-explanation/); [Wikipedia: Nicky Case](https://en.wikipedia.org/wiki/Nicky_Case)
- Named patterns: **"place your bets"** (predict an outcome before seeing it) is used in *Evolution of Trust* ([Case: 4 more design patterns](https://blog.ncase.me/explorable-explanations-4-more-design-patterns/)). A **sandbox** ending lets learners experiment freely. A **"cognitive gate"** withholds the explanation so learners are motivated to work it out themselves. — [stefy.substack analysis](https://stefy.substack.com/i/140164241/why-is-it-effective-for-learning)
- Case's self-critique: the interactives introduce ideas well but do not let people practise applying them, so *Evolution of Trust* "doesn't really teach you how to 'do' game theory". — [Nicky Case Patreon: "How Do We Learn? A Zine!"](https://www.patreon.com/posts/17277489) *(attribution via search extract)*
- *Adventures with Anxiety* is a free browser-based interactive story based on Case's own anxiety. **You play as the anxiety**, a big red wolf trying to protect its human from ever feeling bad or embarrassed, and in doing so you may drive them toward a breakdown. It includes content warnings and links to mental-health resources. — [ncase.me/anxiety](https://ncase.me/anxiety); [itch.io](https://ncase.itch.io/anxiety)
- Players report that their therapists recommended it. — [Safe In Our World](https://safeinourworld.org/?p=5673)

#### NYT "Snow Fall" (2012) and the scrollytelling lineage
- John Branch's avalanche feature ran on nytimes.com in December 2012. It won the 2013 Pulitzer for Feature Writing and a Peabody. — [Pulitzer.org](https://www.pulitzer.org/winners/john-branch); [Wikipedia: Snow Fall](https://en.wikipedia.org/wiki/Snow_Fall)
- It is widely credited with popularizing scrolling narratives, where the reader moves through the story and its multimedia rather than clicking between them. — [MIT Docubase](https://docubase.mit.edu/project/snow-fall/)
- Graphics director Steve Duenes described the goal: readers should move into and out of multimedia without feeling they had left the narrative. — [Wikipedia: Snow Fall (citing Poynter)](https://en.wikipedia.org/wiki/Snow_Fall)
- Reach: more than 3 million readers, averaging about 12 minutes, with 40% on mobile or tablet. — [Lehigh University](https://news.lehigh.edu/news/new-york-times-editor-shares-how-%E2%80%9Csnow-fall%E2%80%9D-snowballed)
- Jay Rosen called it "a break point in online journalism". Critics called it gimmicky and too expensive to repeat often. — [Wikipedia: Snow Fall](https://en.wikipedia.org/wiki/Snow_Fall); [LSE Polis](https://blogs.lse.ac.uk/polis/2013/07/14/new-narratives-for-the-digital-age-polis-summer-school-guest-blog-polisss)

#### The counter-lesson: "Readers just want to scroll" (NYT, 2016)
- Archie Tse, then NYT deputy graphics editor, gave the talk "Why We Are Doing Fewer Interactives" at Malofiej 2016. The Times had used more steppers, tabs and sliders, but readers were not reaching all the content. His rules: "if you make the reader click or do anything other than scroll, something spectacular has to happen". If you make a tooltip or rollover, "assume no one will ever see it". Getting interactives working on all platforms is expensive. — [The Mario Blog (García Media)](https://garciamedia.com/?p=2509); [Fast Company](https://www.fastcompany.com/3069008/the-problem-with-interactive-graphics)
- Fast Company reported that readers interact with only about 10–15% of NYT graphics. A later "85% ignore" figure is disputed: Gregor Aisch said it measured clicks on one prominent button, not whether readers looked at the graphic. — [Fast Company](https://www.fastcompany.com/3069008/the-problem-with-interactive-graphics); [vis4.net: In Defense of Interactive Graphics](https://vis4.net/blog/in-defense-of-interactive-graphics)

#### Distill.pub (2016–2021) and research on interactive articles
- Hohman, Conlen, Heer and Chau ("Communicating with Interactive Articles", Distill 2020) argue that access to computation gives readers experiences traditional media cannot. They say interactive articles are "extremely powerful when the studied systems can be modeled or simulated in real-time with interactive parameters without setup, e.g., in-browser sandboxes." — [Distill](https://distill.pub/2020/communicating-with-interactive-articles/); [UW Interactive Data Lab](https://idl.uw.edu/papers/comm-interactive-articles)
- "Research Debt" (Olah and Carter, 2017) frames explanation as "interpretive labor" that the field under-produces. — [Distill: Research Debt](https://distill.pub/2017/research-debt/)
- **Failure mode:** Distill went on hiatus on July 2, 2021, later made indefinite. It was volunteer-run and "these frictions have caused our team to struggle with burnout". The editing and mentoring cost of high-quality interactive articles was part of the problem. — [Distill Hiatus](https://distill.pub/2021/distill-hiatus/); [Topos Institute blog](https://topos.institute/blog/2025-04-04-scalable-distillations-for-research/)

#### Bartosz Ciechanowski (ciechanow.ski)
- Long essays made of many small interactive visualizations (engines, gears, color spaces, Earth and Sun, mesh transforms). A CSS-Tricks writer said that after the engine post they "pretty much get how engines work now". — [CSS-Tricks](https://css-tricks.com/?p=367370)
- Developer Eric Holscher's 2025 post: "Everything Bartosz Ciechanowski makes is gold". — [ericholscher.com](https://ericholscher.com/blog/2025/jan/7/everything-bartosz-ciechanowski-makes/)

#### The Pudding (visual essays)
- Russell Goldenberg: "We try to examine complex topics the same way [journalists] do, but with visuals instead of prose." — [Storybench: How The Pudding structures stories as visual essays](https://www.storybench.org/?p=8613); [Brandwatch interview](https://www.brandwatch.com/blog/interview-the-pudding-data-visualization/)
- The Pudding publishes its own tools (Scrollama for scrollytelling). It recommends CSS `position: sticky` over JavaScript scroll listeners, which can hurt performance. — [Pudding: scrollytelling sticky](https://pudding.cool/process/scrollytelling-sticky/); [Pudding resources](https://pudding.cool/resources)

#### Josh W. Comeau (*The Joy of React*, *CSS for JavaScript Developers*)
- The courses are sold only through his own platform, built on the same tech stack as his blog, so he can embed custom widgets and teaching tools inside lessons. Lessons mix interactive articles, videos, exercises, real-world-style projects and "a couple of mini-games". — [Joy of React](https://courses.joshwcomeau.com/joy-of-react); [YesPress profile](https://yespress.io/josh-w-comeau)
- A third-party description: "text, videos, coding challenges, mini-games, well timed jokes and a boss at the end of each section." — [YesPress profile](https://yespress.io/josh-w-comeau) *(third-party; unverified)*
- The course has been updated for React 19, showing that a self-hosted web course can be revised continuously. — [Joy of React](https://courses.joshwcomeau.com/joy-of-react)
- He also writes about "whimsical animations" as a design value. — [joshwcomeau.com/blog/whimsical-animations](https://www.joshwcomeau.com/blog/whimsical-animations)

#### Brilliant.org
- "On Brilliant, you learn by doing – there are no videos, everything is interactive." — [Brilliant: Why Brilliant](https://brilliant.org/help/why-brilliant/); [brilliant.org/llms.txt](https://brilliant.org/llms.txt)
- Lessons arrange "questions, examples, feedback, and direct instruction… to keep the learner moving without doing the thinking for them". Problems "respond while the learner's reasoning is still fresh". The tutor "Koji" gives in-context hints "without taking over". — [Brilliant: How Brilliant teaches math](https://brilliant.org/resources/choosing-brilliant/how-brilliant-teaches-math/)
- Since 2025, AI handles the "heavy lifting of implementation" under human creative direction, and every generated problem gets multiple rounds of human review. — [Brilliant blog: Hand-crafted, machine-made (Jan 2025)](https://blog.brilliant.org/hand-crafted-machine-made/)

### Inferences
Pattern catalog, with a translation for a PT-BR communication ebook:
1. **Narrative hook question** (Case's WWI truce). Example: "Por que um discurso de 2 minutos mudou a carreira dela?", opening each chapter with a real or composite story.
2. **Play before theory.** Example: the reader hears or reads the same sentence at three paces, or with and without a pause, before learning the rule about pausing.
3. **Place your bets.** Example: "Qual destas três aberturas prende mais?" The reader votes, then sees the explanation (or aggregate votes, if online).
4. **Cognitive gate.** Hold back the principle until the reader has tried to fix a weak paragraph or a slide title.
5. **Reactive document** (Victor). An editable text box that recalculates speaking time at ~N words per minute, sentence-length rhythm, passive-voice count and a readability score live. This manipulates the real "system" (the reader's own text), the case Distill calls most powerful.
6. **Sandbox finale.** A "monte seu pitch de 60 segundos" or "storyboard em 6 quadros" builder at the end of each part.
7. **Scroll-first pacing** (Tse). Linear scroll as the backbone. Every tap or click must reveal something worth it. Nothing essential hidden in tooltips.
8. **Immediate, non-judgmental feedback** (Brilliant). Short micro-exercises with an instant explanation of *why*, not just right or wrong.
9. **Bespoke widgets in the prose** (Comeau). Requires owning the stack (web), which matches the platform lesson in Section 1.
10. **Practice bridge** (Case's self-critique). Explorables build intuition, so each concept also needs a real-world "missão" (record yourself, rewrite an email, tell a story to a friend) to turn understanding into skill.
11. **Scope the craft budget** (Distill burnout). A small number of high-craft "hero" interactives per chapter, with many cheap reusable components (quiz, slider, before/after toggle, reveal card).

### Gaps
- Nicky Case's full pattern list (blog posts) and Bret Victor's third device could not be read because fetches were blocked. My recollection, unverified, is that Victor's third device is "contextual information" and that Case's blog includes more named patterns.
- Amelia Wattenberger's interactive articles were not researched (search budget exhausted).
- No source found for Webby or other awards won by Case, Ciechanowski or The Pudding.
- No independent learning-outcome studies of Brilliant or of explorable explanations were found.
- No Brazilian benchmarks (for example Nexo Jornal interactives) were researched.

---

## 3. Playful print and visual workbooks and illustrated non-fiction: recurring devices

### Takeaway
Across *Wreck This Journal*, *The Back of the Napkin*, *The Sketchnote Handbook*, *Wait But Why*, *Thing Explainer*, *No Hard Feelings* and Head First, the recurring devices are:
- prompts that make the reader do something physical or creative on the page, and so co-author the book;
- a deliberately simple, consistent, low-fidelity drawing style (stick figures, two-color cartoons, blueprints) that is funny, hyperbolic and cheap to produce at scale;
- a small, memorable framework drawn as a visual system (Roam's six questions and six pictures);
- a self-imposed constraint that becomes the hook (Munroe's 1,000 words);
- conversational, self-aware text with varied layouts;
- end-of-chapter takeaways.

Learning-science evidence supports conversational tone and relevant visuals, but warns that decorative or off-topic jokes and images ("seductive details") reduce learning.

### Cited Findings

#### *Wreck This Journal* (Keri Smith)
- More than 10 million copies sold per a retailer listing, up from "more than 7 million" in a 2017 Penguin edition. — [Tattered Cover](https://www.tatteredcover.com/products/9780399162701); [Penguin UK](https://www.penguin.co.uk/books/213890/wreck-this-journal-by-smith-keri/9780141976143)
- Prompt-based "destructive" acts: poking holes through pages, adding and defacing photos, painting pages with coffee. Expanded and colour editions followed, including a hardcover with hidden messages. Spin-offs include *Wreck This App* and *This Is Not an App*. — [Penguin Random House](https://www.penguinrandomhouse.com/books/300303/wreck-this-journal-by-keri-smith/9780399161940); [Penguin UK](https://www.penguin.co.uk/books/213890/wreck-this-journal/)
- The publisher calls it "the anarchist's Artist's Way". — [Penguin UK](https://www.penguin.co.uk/books/213890/wreck-this-journal/)

#### *The Back of the Napkin* (Dan Roam, 2008)
- Six questions map to six picture types: Who/What → portrait; How much/many → chart; Where → map; When → timeline; How → flowchart; Why → multivariable plot. There is a four-step process: look, see, imagine, show. — [Steev's Book Notes](https://steevsbooknotes.blogspot.com/2008/12/book-notes-back-of-napkin.html); [Core77 review](https://www.core77.com/posts/9256/book-review-the-back-of-the-napkin-by-dan-roam-9256)
- SQVID is a five-dimension "mind's eye" warm-up. Secondary sources disagree on its exact wording. One gives: Simple vs. Elaborate, Quality vs. Quantity, Vision vs. Execution, Individual vs. Comparison, Delta (change) vs. Status quo. — [ITANA Book Club report](https://spaces.internet2.edu/download/attachments/25200679/ITANA%20Book%20Club%20-%20Report%20Out%20-%20Back%20of%20the%20Napkin.pdf?api=v2); [Core77](https://www.core77.com/posts/9256/book-review-the-back-of-the-napkin-by-dan-roam-9256)

#### *The Sketchnote Handbook* and *The Sketchnote Workbook* (Mike Rohde)
- A "Video Edition" bundled about 70 minutes of video of the author drawing the book's techniques (people, faces, type, simple objects). — [Peachpit](https://www.peachpit.com/store/sketchnote-handbook-video-edition-the-illustrated-guide-9780321885111); [O'Reilly](https://www.oreilly.com/library/view/the-sketchnote-handbook/9780133136159/)
- *The Sketchnote Workbook* came with a companion video of 2+ hours. — [O'Reilly](https://www.oreilly.com/library/view/the-sketchnote-workbook/9780133832310/)
- Peachpit's page says the original print book is no longer in print. — [Peachpit](https://www.peachpit.com/store/sketchnote-handbook-the-illustrated-guide-to-visual-9780321885111)

#### *Wait But Why* / Tim Urban (stick figures)
- The stick figures began as a procrastination side-project. Urban: "you can be really hyperbolic with stick drawings." — [Next Big Idea Club](https://nextbigideaclub.com/magazine/tim-urban)
- The posts are "so long they're almost books", full of hand-drawn illustrations and stick figures. The blog grew to over 30 million readers. — [Substack podcast #001](https://podcast.substack.com/p/001-how-tim-urban-grew-wait-but-why-to-over-30-million-readers)
- Coverage credits the cartoons with making big ideas accessible. — [Singularity Hub](https://singularityhub.com/2016/01/20/wait-but-why-elon-musks-favorite-blog-makes-good-ideas-available-to-everyone-with-cartoons); [First Round Review interview](https://review.firstround.com/wait-but-whys-tim-urban-on-parsing-and-transmitting-complex-ideas/)

#### *Thing Explainer* (Randall Munroe, 2015)
- Uses only the ~1,000 most common English words. "Thousand" is not among them, so it becomes "ten hundred". Pages are blueprint-style drawings with labels in simple words. The idea grew from a 2012 xkcd Saturn V schematic. — [Wikipedia: Thing Explainer](https://en.wikipedia.org/wiki/Thing_Explainer)
- Munroe built tooling: his computer flagged any word outside the top ten hundred, and he released a simple writer that accepts only the listed words. — [xkcd blog](https://blog.xkcd.com/2015/05/13/new-book-thing-explainer/comment-page-1/); [Wikipedia](https://en.wikipedia.org/wiki/Thing_Explainer)
- Dissent: a Scientific American blogger found the constraint excessive ("Everyone but me loves Thing Explainer"). — [Scientific American](https://www.scientificamerican.com/blog/observations/everyone-but-me-loves-thing-explainer/)

#### *No Hard Feelings* (Liz Fosslien and Mollie West Duffy, 2019)
- Publishers Weekly called Fosslien's two-color illustrations "sharply funny" and described seven areas of work affected by emotion. — [Publishers Weekly](https://www.publishersweekly.com/978-0-5255-3383-2)
- It was on NPR's "Favorite Books of 2019". — [Penguin Random House](https://www.penguinrandomhouse.com/books/564051/no-hard-feelings-by-liz-fosslien-and-mollie-west-duffy/)
- Readers note chapter-end takeaways that are easy to collect. — [DEV Community review](https://dev.to/desi/book-review-no-hard-feelings-51p6)
- A critique: it covers too much ground and reads like a literature review. — [Goodreads](https://www.goodreads.com/book/show/40062678)

#### Head First series (O'Reilly)
- Described as "an unorthodox, visually intensive, reader-involving combination of puzzles, jokes, nonstandard design and layout, and an engaging, conversational style". — [Wikipedia: Head First](https://en.wikipedia.org/wiki/Head_First_(book_series))
- The front matter says: "no two pages are the same", each page mixes text and images, and graphics are "often surprising, oversized, humorous, sarcastic, or edgy". It includes a metacognition section ("pay attention to how you pay attention") and claims a basis in "cognitive science, neurobiology, and educational psychology". — [O'Reilly: Head First Programming intro](https://www.oreilly.com/library/view/head-first-programming/9780596806682/pr07.html); [O'Reilly: Head First HTML intro](https://www.oreilly.com/library/view/head-first-html/059610197X/pr07.html)
- The principle-level detail comes from O'Reilly's own front matter, and Wikipedia notes its article relies on a single source. — [Wikipedia](https://en.wikipedia.org/wiki/Head_First_(book_series))

#### Learning-science guardrails for "playful" visuals
- **Seductive details hurt:** Rey's 2012 meta-analysis (39 effects) found negative effects on recall and transfer, stronger when the seductive details were visual and when study time was limited. About one third of the experiments found no harm, or even a benefit. — [Wikipedia: Seductive details](https://en.wikipedia.org/wiki/Seductive_details); [ACU Inspire](https://inspire.acu.edu.au/articles/seductive-details)
- Sundararajan and Adesope (2020): 58 studies, more than 7,500 students, lower performance with seductive details. — [Wikipedia: Seductive details](https://en.wikipedia.org/wiki/Seductive_details)
- Humor, non-sequitur images and memes are listed as possible seductive details. — [Instructional Science 2023 (Springer)](https://link.springer.com/article/10.1007/s11251-023-09632-w)
- **Conversational tone helps:** in Mayer's tests, conversational wording beat formal wording in 11 of 11 tests (median d = 1.11). Boundary conditions: it works best when not overdone and for beginners. — [Cambridge: Mayer, Personalization, Voice and Image Principles](https://www.cambridge.org/core/books/multimedia-learning/personalization-voice-and-image-principles/97F9B31362E6491806A4718FECCADE3D)
- Mayer's 2025 slides report 13 of 15 tests with a median d of 1.00, which may not apply to higher-achieving learners. — [Mayer, Media & Learning 2025 slides](https://media-and-learning.eu/files/2025/07/18June_Auditorium_Mayer.pdf)
- An independent meta-analysis (Ginns et al. 2013) found a medium effect on transfer and a small effect on retention. — [Frontiers in Psychology 2024](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1428732/full)
- A 2024 study is titled "More personal but not better: The personalization effect in learning neutral…" — [Univ. Mannheim repository](https://madoc.bib.uni-mannheim.de/67483/1/Computer%20Assisted%20Learning%20-%202024%20-%20Almeida%20-%20More%20personal%20but%20not%20better%20The%20personalization%20effect%20in%20learning%20neutral.pdf)

### Inferences
Recurring devices worth reusing, with a PT-BR communication translation:

| Device | Benchmark | Communication-ebook version |
|---|---|---|
| Physical/creative prompts that "break" the book | *Wreck This Journal* | "Leia esta página em voz alta para o espelho"; "rasgue/recorte este cartão de abertura e cole no notebook"; "escreva a pior primeira frase possível" |
| Small visual framework | Roam's six questions and six pictures | One house diagram for "Quem / O quê / Por quê / Como" of a talk; a fixed icon set for story structures |
| Simple, consistent illustration style | Urban's stick figures, Fosslien's two-color cartoons | One recurring cast of simple characters (a speaker, an audience, an inner critic) in a 2-color palette; cheap to produce and hyperbolic |
| Constraint as hook | Munroe's 1,000 words plus his word-checker tool | "Explique seu projeto só com palavras simples" challenge, with a PT-BR plain-language checker widget |
| Author-demo video beside the page | Rohde's video edition | Short clips of the author delivering the same opening badly, then well |
| Chapter-end takeaways and checklists | *No Hard Feelings*, Head First | "Cartão-resumo" per chapter, printable and shareable |
| Varied, surprising layouts plus metacognition | Head First | Vary page rhythm (full-bleed illustration, comic strip, checklist, exercise) and add short "como você aprende a falar" metacognitive asides |

- **Guardrail:** every joke, illustration and character beat should carry the lesson (the joke *is* the example) rather than decorate it. Rey's finding that visual seductive details are the most harmful matters for a heavily illustrated book. Conversational second-person PT-BR ("você") is strongly supported, but should not be overdone.
- Head First's claim to serve "multiple learning styles" should not be repeated as a selling point. The learning-styles hypothesis is widely regarded as unsupported, though this was not sourced in this research (see Gaps).

### Gaps
- Not researched (search budget exhausted): Austin Kleon's *Steal Like an Artist Journal* and *Show Your Work* devices, and Brené Brown's workbooks (*The Gifts of Imperfection* workbook, *Dare to Lead* resources).
- Banas et al. (2011) on humor in education was not retrieved. Evidence on when humor helps versus distracts is therefore only indirect (seductive details).
- No source was retrieved debunking learning styles (for example Pashler et al. 2008). Verify before citing.
- The exact SQVID wording should be checked against Roam's book.

---

## 4. Characters, mascots and narrative devices: do they improve engagement?

### Takeaway
Yes, modestly, and mostly through motivation rather than raw recall.
- **Narrative:** text is reliably easier to understand and remember than exposition (Mar et al. 2021: 75+ samples, 33,000+ participants). Effects are smaller in science-education settings and largest for low-prior-knowledge readers, which describes a general-public audience.
- **Pedagogical agents (on-screen characters):** a small overall learning benefit (g ≈ 0.20) and a clearer motivation benefit.
- **Comics:** roughly match text for knowledge and beat it for engagement.

The strongest single-character examples use the character as a metaphor for the concept: Case's anxiety-wolf, and Urban's stick-figure cast. Evidence that Duolingo's mascot itself drives retention was not found.

### Cited Findings
- **Narrative advantage:** across more than 75 samples and over 33,000 participants, narrative texts were easier to understand and better remembered than expository texts. Readers make more knowledge-based inferences with narratives. — [Mar et al. 2021, Psychonomic Bulletin & Review (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8219577); [PubMed](https://pubmed.ncbi.nlm.nih.gov/33410100/)
- A science-education meta-analysis found only a small effect favoring narrative instruction (g = 0.16), with high variability. Students with less prior knowledge may benefit more from narratives. — [Instructional Science 2025 (Springer)](https://link.springer.com/article/10.1007/s11251-025-09723-w)
- **Pedagogical agents:** Castro-Alonso et al. (2021), 32 effect sizes (N = 2,104), small overall learning benefit, g+ = 0.20. — [Univ. of Birmingham research portal](https://research.birmingham.ac.uk/en/publications/effectiveness-of-multimedia-pedagogical-agents-predicted-by-diver/)
- Affective pedagogical agents (characters that express emotion and personality) improve intrinsic motivation (Wang et al. 2023, 26 effect sizes for intrinsic motivation). — *search extract; exact paper URL not confirmed among* [Springer EPR 2024](https://link.springer.com/10.1007/s10648-024-09855-4) / [TechTrends 2023](https://link.springer.com/10.1007/s11528-023-00869-3)
- A 2024 meta-analysis of AI-powered virtual agents in simulations reported g = 0.43 (49 effect sizes, 22 studies). A 2025 meta-analysis (24 studies) found agent appearance and role moderate cognitive load. — [TechTrends 2023 (Springer)](https://link.springer.com/10.1007/s11528-023-00869-3); [Frontiers in Psychology 2025](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2025.1635465/pdf) *(attribution approximate)*
- **Comics vs. text:** a JCOM study found comics and text equivalent for knowledge, but comics "consistently more effective at improving students engagement and motivation". — [JCOM 2018](https://jcom.sissa.it/archive/17/01/JCOM_1701_2018_Y01)
- A biopsychology study with 90 participants found comic-format material remembered better than both plain text and a comic with random images. — [Taylor & Francis eprint](https://www.tandfonline.com/eprint/BP3b6MSebt4ucSzwbvDZ/full)
- Other studies found null or no-difference results: a UNLV dissertation, and a Taiwanese eye-tracking study with fourth graders. — [UNLV](https://oasis.library.unlv.edu/thesesdissertations/4755); [NTNU thesis](https://etds.lib.ntnu.edu.tw/thesis/detail/c81c97ef14af729b58841c7c57add357)
- A registered-report meta-analysis hypothesises that comics beat text only when text and images together add communicative value beyond the text alone. — [PCI Registered Reports](https://rr.peercommunityin.org/download/t_recommendations.track_change.a482a45d87efc1c5.4d616e757363726970745f76322e706466.pdf)
- Comic books have also been studied for engaging non-science majors. — [CBE—Life Sciences Education](https://www.doi.org/10.1187/CBE.10-07-0090); [The Conversation](https://theconversation.com/how-the-humble-comic-book-could-become-the-next-classroom-superhero-73486)
- **Character as concept metaphor:** in *Adventures with Anxiety* the player *is* the anxiety (a wolf), which turns an internal process into a character with a goal. Therapists reportedly recommend it. — [ncase.me/anxiety](https://ncase.me/anxiety); [Safe In Our World](https://safeinourworld.org/?p=5673)
- Urban's illustrations reduce intimidation and help readers follow narrative threads. He uses analogies such as the brain as a team of characters. — [Next Big Idea Club](https://nextbigideaclub.com/magazine/tim-urban); [Singularity Hub](https://singularityhub.com/2016/01/20/wait-but-why-elon-musks-favorite-blog-makes-good-ideas-available-to-everyone-with-cartoons) *(the "team of characters" point came partly from a low-quality aggregator in the search results)*
- **Mascot evidence (Duolingo):** sources barely cover Duo's role in retention. Duolingo's own posts use the owl in calls to action ("Duo is waiting for you to practice today!"). — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- **Narrative device in lessons:** Comeau's courses use "well timed jokes and a boss at the end of each section". — [YesPress](https://yespress.io/josh-w-comeau) *(third-party)*

### Inferences
- Use a **small recurring cast that embodies concepts** rather than a decorative mascot. For example: "a Plateia" (the audience, with visible attention meter), "o Crítico Interno" (inner critic, in the spirit of Case's anxiety-wolf), and a guide/narrator who speaks in a warm, conversational "você" voice. Each appearance should demonstrate a principle: the audience character yawns when the sentence gets too long.
- Run a **light story arc** across the book (a protagonist preparing a real talk or text from first draft to delivery). Narrative helps most for low-prior-knowledge readers, and story is also the subject matter here, so the book can demonstrate storytelling while teaching it.
- **Comics strips for "before/after" scenes** (a bad meeting pitch, then a good one) are evidence-backed for engagement. They should add information beyond the text (dialogue, body language, audience reaction) to avoid the seductive-detail trap.
- Expect characters to boost **motivation and completion** more than test scores. Measure completion and exercise uptake, not just quiz scores.

### Gaps
- No controlled evidence was found that a branded mascot (Duo) causally improves retention. The available Duolingo data concerns streak mechanics, not the owl.
- The exact citations for Wang et al. 2023 and the 2024/2025 agent meta-analyses need verification (Springer fetches were blocked).
- Not researched: Larry Gonick's Cartoon Guides or the No Starch "Manga Guide to…" series, which are long-running character-led non-fiction formats.

---

## 5. Gamification patterns in learning products: what works and the pitfalls

### Takeaway
Meta-analyses find small-to-moderate positive effects of gamification on learning, with wide variance. Game fiction (story framing) and social interaction (collaboration combined with competition) are the moderators that matter most. Reward-heavy designs (badges, leaderboards, coins) can erode intrinsic motivation and even lower exam scores (Hanus and Fox 2015). Duolingo's internal data show streaks work best when they are flexible (freezes, user-chosen goals, separate from rigid daily targets). Its penalty and monetization mechanics (hearts, then energy) and its forced linear path triggered strong backlash. For an adult self-improvement ebook, the evidence favors challenge, mission and progress-map framing with built-in slack over points, leaderboards and penalties.

### Cited Findings
- **Sailer and Homner (2020) meta-analysis** (*Educational Psychology Review*): synthesised effects on cognitive, motivational and behavioral learning outcomes. Cognitive effects held up in methodologically rigorous studies. Motivational effects benefited from competition combined with collaboration. Game fiction and social interaction significantly moderated behavioral outcomes. — [Springer](https://link.springer.com/article/10.1007/s10648-019-09498-w)
- Other meta-analyses report pooled effects from small (g = 0.257 across 35 interventions) to large (g = 0.822 across 41 studies), plus a 2026 higher-education meta-analysis with d = 1.12 but a wide confidence interval (0.42–1.83). The spread reflects differences in inclusion criteria and study quality. — [SAGE Open 2026](https://journals.sagepub.com/doi/10.1177/21582440261421375); [PMC10591086](https://pmc.ncbi.nlm.nih.gov/articles/PMC10591086/); [ETR&D 2023](https://link.springer.com/article/10.1007/s11423-023-10337-7) *(search extract did not say which paper gave which figure)*
- An earlier review (Garland 2015, 14 studies, r = .31) was criticised for possible overestimation and for not checking publication bias. — [Springer: Sailer & Homner](https://link.springer.com/article/10.1007/s10648-019-09498-w)
- **Pitfall evidence, Hanus and Fox (2015)** (*Computers & Education* 80:152–161): 71 students, 16-week semester, four time points. Students in the gamified course (badges, leaderboard and coins, per secondary descriptions) showed less motivation, satisfaction and empowerment over time and lower final exam scores, mediated by intrinsic motivation. The authors urge care with reward-heavy mechanics. — [dblp](https://dblp.org/rec/journals/ce/HanusF15); [UCLA SMHP summary](https://www.smhp.psych.ucla.edu/pdfdocs/gamil.pdf)
- **Duolingo streak data (company-reported correlations):** learners who reach a 7-day streak are 2.4× more likely to come back the next day, and 3.6× more likely to complete their course. — [Duolingo blog: How the streak builds habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit); [Duolingo blog: Improving the streak](https://blog.duolingo.com/improving-the-streak)
- Separating the streak from the daily XP goal (a goal was a barrier to habit) raised Day-14 retention by 3.3%. A "Streak Wager" test raised D1, D7 and D14 retention, with D7 up 14%. Changing button wording from "continue" to "commit to my goal" and letting users choose their streak duration increased investment and retention. — [Lenny's Newsletter: Duolingo streaks](https://www.lennysnewsletter.com/p/duolingo-streaks)
- Streak Freeze is grounded in UPenn/UCLA research that a little "slack" can be more motivating than rigid rules. — [Duolingo blog](https://blog.duolingo.com/how-duolingo-streak-builds-habit); [Duolingo Making](https://making.duolingo.com/how-streaks-keep-duolingo-learners-committed-to-their-language-goals)
- **Failed mechanics:** a former Duolingo product leader describes a months-long counter-mechanic effort that produced no gains in retention or daily active users. He also says the team "had no idea" which incremental gamification mechanics would work. — [Lenny's Newsletter: How Duolingo reignited user growth](https://www.lennysnewsletter.com/i/104096876/the-streak-vector)
- **Critiques:** streaks work through loss aversion, and engagement metrics can diverge from learning outcomes. Users also game them, for example by switching to a lighter activity to keep a streak alive while sick. — [DEV Community](https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4); [ATD blog](https://www.td.org/content/atd-blog/what-1-000-days-of-duolingo-taught-me-about-microlearning-and-gamification)
- **Forced linear path backlash (2022):** Duolingo replaced free lesson choice with a single path, and the fan response was "unusually intense". The company did not back down. — [NBC News](https://www.nbcnews.com/tech/tech-news/duolingos-update-redesign-luis-von-ahn-interview-rcna44655); [Duoplanet](https://newsletter.duoplanet.com/posts/duolingo-unlimited-hearts)
- **Hearts → Energy (2025):** Duolingo said hearts, which cost one per mistake for free users, were "not the most effective way to support learning". Under energy, reviewing mistakes is free and energy recharges in about a day. — [Duolingo blog: Energy](https://blog.duolingo.com/duolingo-energy/)
- Critics said even perfect lessons deplete energy, and that the constraint seems built to drive paid conversions. Petitions asked for hearts to return. — [PCWorld](https://www.pcworld.com/article/2924235/why-i-fell-out-of-love-with-duolingo.html); [Android Authority](https://www.androidauthority.com/quitting-duolingo-energy-system-3599842/); [Change.org](https://www.change.org/p/duolingo-hearts-not-energy)
- **Game-fiction structure in courses:** "a boss at the end of each section" (Comeau). — [YesPress](https://yespress.io/josh-w-comeau) *(third-party)*

### Inferences
**Adopt:**
- (a) A **progress map** across the book (for example "a jornada do orador" with stations per chapter). This is game fiction, the moderator Sailer and Homner flag.
- (b) **Missions and challenges** that make the reader practise in the real world ("grave 60 s sobre seu trabalho", "reescreva um e-mail com a regra X"), closing Case's practice gap.
- (c) **Chapter "boss" challenges** that bring skills together (for example a full 3-minute talk).
- (d) An optional **streak or habit tracker with built-in slack** (freezes, user-chosen cadence such as "3×/semana"), using "commit" wording.
- (e) **Social and collaborative challenges** (practise with a friend, a peer-feedback checklist), since collaboration plus competition helps motivation.

**Avoid:**
- Leaderboards and coin economies (Hanus and Fox).
- Penalties for mistakes (the hearts backlash). Mistakes in speaking and writing practice should be safe.
- Locking content behind a rigid path (the 2022 backlash). Allow free navigation and show recommended order.
- Badges as the main motivator. If used, make them about competence ("Primeira história contada em voz alta") and private.

Treat any engagement metric as a proxy. Pair it with actual skill evidence, such as before/after recordings.

### Gaps
- Sailer and Homner's numerical effect sizes were not retrieved (Springer blocked). My recollection, **unverified**, is that the paper reports g ≈ 0.49 (cognitive), 0.36 (motivational) and 0.25 (behavioral). Verify before citing.
- Research on progress indicators was not retrieved (search budget exhausted): the endowed-progress effect (Nunes and Drèze 2006) and the goal-gradient effect (Kivetz et al. 2006) are commonly cited.
- No gamification evidence specific to adult self-help or communication training was found.
- Brilliant's streaks and leagues were not researched.

---

## 6. Combining video with text without breaking reading flow

### Takeaway
The working pattern across benchmarks has five parts:
- **short clips** (1–2 minutes in *Life on Earth*; engagement drops sharply past ~6 minutes per edX data);
- **embedded inline at the point of the claim** so readers "move into and out of multimedia without feeling they left the narrative" (Snow Fall);
- **demonstration-type video** (the author drawing in Rohde's video edition, a narrator walking through photos in *Our Choice*), not lecture;
- **scroll-first layout** that needs no extra clicks (Tse);
- in print, **QR codes placed beside the specific reference**, with dynamic redirects.

Platforms constrain this. Kindle e-readers cannot play video, so every clip needs a text or still-image fallback. Brilliant shows that a highly engaging lesson can use no video at all when interaction carries the teaching.

### Cited Findings
- **Clip length:** Guo, Kim and Rubin (2014), 6.9 million video sessions across four edX courses. Engagement time drops as videos get longer. The preliminary analysis put the optimal length at about 6 minutes, and students watched only about 3 minutes of videos longer than 12 minutes on average. For tutorials, supporting re-watching and skimming matters more than length. — [Guo et al., L@S 2014 (MIT CSAIL PDF)](https://up.csail.mit.edu/other-pubs/las2014-pguo-engagement.pdf); [UBC: Optimal video length](https://flexible.learning.ubc.ca/?p=2852); [ACM DOI](https://www.doi.org/10.1145/2556325.2566239)
- *Life on Earth* used short videos (about 1–2 minutes) alongside rotatable 3D objects and photos. — [National Geographic](https://www.nationalgeographic.com/science/article/a-free-digital-biology-textbook-is-now-fully-hatched) *(attribution approximate; see Section 1)*
- *Our Choice* mixed swipeable video, audio and interactive graphics inside the page flow. — [TED](https://www.ted.com/talks/mike_matas?c=240955); [eWeek](https://www.eweek.com/enterprise-apps/facebook-buys-push-pop-led-by-former-apple-designer/)
- Snow Fall's design goal: readers move into and out of multimedia without feeling they left the narrative. — [Wikipedia: Snow Fall](https://en.wikipedia.org/wiki/Snow_Fall)
- Anything that requires a click must deliver "something spectacular", and hidden rollovers go unseen. — [García Media](https://garciamedia.com/?p=2509)
- **Author-demo video as companion:** *The Sketchnote Handbook Video Edition* had ~70 minutes of the author demonstrating the book's drawing techniques. *The Sketchnote Workbook* had 2+ hours of companion video. — [Peachpit](https://www.peachpit.com/store/sketchnote-handbook-video-edition-the-illustrated-guide-9780321885111); [O'Reilly](https://www.oreilly.com/library/view/the-sketchnote-workbook/9780133832310/)
- **QR codes in print (practitioner evidence):** Common Craft's founder put QR codes beside in-text references to specific explainer videos, and readers used them. His data covered visits, not actual plays. He noted many e-readers "can't handle multimedia – yet". — [Common Craft](https://commoncraft.com/node/5833)
- Dynamic QR codes let publishers change the destination without reprinting, which is useful for corrections and updates. This comes from vendor guidance, not independent evidence. — [Bitly: QR codes in books](https://bitly.com/blog/qr-codes-in-books/)
- Patent filings note that earlier approaches "fail to fuse both printed text and video content to present a continuous story", the same continuity problem Snow Fall addressed on the web. — [USPTO filing](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/11934914)
- **Platform constraints:** Apple Books flowing EPUBs support embedded audio and video but must not rely on external resources, so media must be inside the file and file size managed. — [Apple Books Asset Guide](https://help.apple.com/itc/booksassetguide/en.lproj/itc8f38db680.html)
- Kindle e-readers show a placeholder message instead of audio or video, and KDP does not accept audio/video editions. — [KDP Help](https://kdp.amazon.com/en_US/help/topic/GCRRGQL2SPQXYXD4)
- **No-video alternative:** Brilliant: "there are no videos, everything is interactive." — [Brilliant](https://brilliant.org/help/why-brilliant/)
- **Mixed-media course:** Comeau's lessons interleave interactive articles, videos, exercises and mini-games on one custom platform. — [Joy of React](https://courses.joshwcomeau.com/joy-of-react)

### Inferences
Video rules for the communication ebook:
1. Video is for things text cannot show: voice, pace, pauses, gesture, eye contact and before/after deliveries. Use text or interactives for concepts.
2. Keep clips to roughly 30–120 seconds. Each clip makes one point, sits right under the sentence it proves, and has a one-line caption saying what to notice ("Repare na pausa de 2 segundos antes da frase-chave").
3. Burn in PT-BR subtitles, and add transcripts for accessibility, silent reading and EPUB fallbacks. Not sourced here; standard accessibility practice.
4. Never autoplay with sound. Use a poster frame that already teaches, such as a still with an annotated gesture, so the page still works for readers who don't play it. This also covers Kindle.
5. Print edition: put a QR code in the margin beside the specific reference, use a short human-readable URL as backup, route codes through a redirect you control (dynamic), and measure plays, not just visits (Common Craft's blind spot).
6. Apple Books edition: embed compressed media in the EPUB (no streaming). The web edition can stream with an inline player, chapter markers and replay or skim controls (Guo's advice for tutorials).
7. Consider "mirror" video: the reader records themselves after watching (phone camera prompt, done outside the book), which links video to the practice missions in Section 5.

### Gaps
- No controlled studies were found on whether QR-linked videos in print improve learning, or on scan rates for non-fiction books.
- Research on the segmenting and signaling principles (Mayer) and on captions and muted autoplay was not retrieved (search budget exhausted).
- No usability research (for example Nielsen Norman Group) on inline video within long-form reading was retrieved.
- Current Kindle Fire or Kindle app handling of embedded video was not confirmed.
