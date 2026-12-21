# Production Tools & Workflows for a Premium Multimedia Ebook in pt-BR (images, video, voice, interactivity, authoring/export, licensing): status as of December 2026

> Research conditions (read first): the research ran on 2026-12-13. WebFetch could only reach GitHub-hosted pages. Vendor sites (remotion.dev, kdp.amazon.com, artificialanalysis.ai, MDN, etc.) were blocked by the session's network policy, and the shared web-search budget ran out before the authoring-tool queries (InDesign/Vellum/Atticus/Kotobee/Pressbooks/Canva), the Genially/Typeform queries and the Azure/Google TTS queries. So many findings below come from search-engine summaries of pages I could not open in full. Most "2026 comparison" pages are SEO, affiliate or vendor blogs with inconsistent version numbers. I flag these and prefer primary sources (GitHub repos, W3C, court dockets, Copyright Office, official license files) wherever I could reach them. Anything I could not source is in the Gaps sections.

## 1. AI image/illustration generation: quality, consistency, text in images (pt-BR diacritics), vector, licensing/indemnity, API

### Takeaway
Late-2026 leaders: **OpenAI GPT Image 2** ("ChatGPT Images 2.0", Apr 2026) and **Google Nano Banana (Gemini 3.x Image) Pro/2** lead on text in images and instruction-following. The one independent multilingual benchmark found both essentially perfect on Portuguese diacritics. **Midjourney V8.x** is still the most "art-directed" illustrator, but its text is weak and it offers no indemnity. **Recraft V4/V4.1** is the only mainstream model that outputs real SVG. **Adobe Firefly** has the strongest IP indemnity, but only on enterprise contracts. For dozens of images with one recurring character, the reliable approach is a character reference sheet plus a multi-reference model (Nano Banana up to ~14 refs, FLUX.2 up to ~10, Midjourney V8.2 Edit up to 4), or a trained LoRA. Plan for human QA of every image.

### Cited Findings
**Overall landscape (secondary roundups, treat cautiously)**
- 2026 roundups disagree on the overall leader. Several put OpenAI's GPT Image line first. One reports that GPT Image 2 ranked #1 on both the LMArena text-to-image and image-editing leaderboards "as of early July 2026". They consistently rank Midjourney first for artistic, art-directed style but weakest on text, with no free plan. Ideogram and GPT Image are the usual picks for exact text/layout. Nano Banana is the best free/value pick, and Nano Banana Pro needs Google AI Plus or higher in the consumer app. The roundups use inconsistent model names (Midjourney V7/V8/V8.1/V8.2; GPT Image 2/2.5/2.6) and some are written by image-tool vendors — [agentpedia](https://agentpedia.codes/blog/best-ai-image-generators-2026); [dupple](https://dupple.com/learn/best-ai-image-generators); [cyborb](https://cyborb.ai/blog/best-ai-image-generators-2026); [aiguide101](https://aiguide101.com/nano-banana-vs-midjourney-vs-chatgpt/)

**OpenAI GPT Image 2**
- OpenAI released gpt-image-2 (branded "ChatGPT Images 2.0") on April 21, 2026. It improves multilingual and non-Latin text rendering and adds "thinking" (reasoning) capabilities, and it is available to all ChatGPT, Codex and API users — [MacRumors, 2026-04-22](https://www.macrumors.com/2026/04/22/openai-chatgpt-images-2-0/); [VentureBeat](https://venturebeat.com/technology/openais-chatgpt-images-2-0-is-here-and-it-does-multilingual-text-full-infographics-slides-maps-even-manga-seemingly-flawlessly)
- Third parties (not OpenAI) report about 99% character-level text accuracy. One reviewer notes that Latin text "still requires deliberate prompting" — [Medium/AI Systems Lab](https://medium.com/ai-systems-lab/chatgpt-images-2-0-everything-that-actually-changed-and-what-still-doesnt-work-63cf0e100780); [eesel.ai](https://eesel.ai/blog/chatgpt-images-20-gpt-image-2-what-is-new)

**Text-in-image benchmark incl. Portuguese diacritics (best independent evidence found)**
- The Funovate "aifont-text-rendering" dataset (CC BY 4.0; 2026-11 update, v1.2.0) contains about 2,495 images from 5 models in 8 languages. A "correct" verdict requires every letter, stroke, dot and diacritic to match. Each language uses the same prompt for all models, nothing is cherry-picked, and an AI judge was spot-checked by humans who were *mostly not native speakers*. The authors say the labels are "not verified ground truth" — [GitHub: Funovate-Technology/aifont-text-rendering](https://github.com/Funovate-Technology/aifont-text-rendering)
- **Portuguese, first attempts (correct/judged):** GPT Image 377/378, Nano Banana 377/379, Grok Imagine 369/377, Seedream 349/371, Qwen-Image (qwen-image-3.0-pro) 328/377. Across all languages GPT Image scored about 2266/2295 and Nano Banana about 2281/2307. Arabic and Japanese had the most errors. **Midjourney, Ideogram, FLUX, Firefly and Recraft were not tested** — [same repo](https://github.com/Funovate-Technology/aifont-text-rendering)

**Google Nano Banana family (Gemini Image)**
- Nano Banana Pro is Gemini 3 Pro Image. Nano Banana 2 is Gemini 3.1 Flash Image and is available via the API at about $0.067 per 1K image, with batch about half price. Price figures conflict across sources, and one lists a "2.1" variant at $0.0336 — [pixmind](https://www.pixmind.io/posts/nano-banana-pro-google-gemini-3-pro-image-guide); [Runway dev docs](https://dev.runwayml.com/learn/nano-banana-2-api); [voyager.so](https://voyager.so/resources/models/nano-banana-2); [swapbiswas](https://swapbiswas.com/blog/nano-banana-2-vs-pro/)
- Reference images: sources report up to 14 references per request (up to 10 objects, 4 characters, 3 styles). Other pages cite 6 or 8, probably because limits differ by front-end — [agensi](https://www.agensi.io/learn/nano-banana-api-guide); [obsessai](https://www.obsessai.com/blog/nano-banana-2-product-photography-guide); [nanobanana.org (promo)](https://nanobanana.org/nanobananapro)
- Every output carries an invisible **SynthID** watermark that cannot be switched off. C2PA Content Credentials are reported as planned alongside — [voyager.so](https://voyager.so/resources/models/nano-banana-2); [picassoia](https://blog.picassoia.com/nano-banana-2-cost-pricing-free-credits-and-limits-explained)
- Cautious sources warn that spelling, punctuation, small labels and translated phrases can still be wrong. Their advice: keep copy short, put exact text in quotes, and proofread — [fastgptplus](https://fastgptplus.com/en/posts/nano-banana-pro-images)

**Midjourney V8.x**
- V8 launched as an alpha on March 17, 2026. V8.2 was released July 24, 2026 and is the current default. Sources disagree on when V8.1 became the default (about June 2026) — [Wikipedia: Midjourney](https://en.wikipedia.org/wiki/Midjourney); [geekycuriosity substack](https://geekycuriosity.substack.com/p/creativity-ai-79-midjourney-makes)
- The **V8.2 Edit Model replaces Omni Reference, Character Reference (--cref) and Retexture** on V8. It accepts up to 4 reference images and works with personalization, moodboards and style references (--sref). Omni Reference is still V7-only. Style references and personalization carry over from V7 to V8.1 — [alphasignal](https://alphasignal.ai/news/midjourney-s-v8-2-edit-model-merges-inpainting-references-and-instructions-into); [pixmind V8.2](https://www.pixmind.io/posts/midjourney-v8-2-release); [Midjourney updates](https://www.midjourney.com/updates)

**Black Forest Labs FLUX.2**
- Licensing depends on the weights. FLUX.2 [klein] 4B variants (including Base, recommended for LoRA training) are **Apache 2.0**. FLUX.2 [dev] and klein 9B are **non-commercial**: self-hosted commercial use needs a BFL commercial license (the Builder tier includes fine-tuning/LoRA rights). FLUX.2 [pro]/[flex] are API-only, under API terms. Whether *outputs* of the non-commercial weights can be used commercially is disputed between reviewers — [licenseware wiki](https://wiki.licenseware.io/wiki/black-forest-labs-flux-open-weights-and-commercial-licenses/); [deepwiki licensing](https://deepwiki.com/black-forest-labs/flux2/7.4-licensing-and-terms); [binaryverseai](https://binaryverseai.com/flux-2-review-black-forest-labs-price-benchmarks/)
- FLUX.2 dev/klein support up to 10 reference images — [aifilms studio](https://studio.aifilms.ai/blog/flux-2-production-image-generation). One guide says Flux Kontext handles character consistency without LoRA training — [neolemon](https://www.neolemon.com/blog/how-to-illustrate-a-childrens-book-with-ai/)

**Ideogram**
- In Ideogram 3.0, style references accept up to 10 user images, but only with Style set to Auto/General and not combined with presets — [Ideogram docs](https://docs.ideogram.ai/using-ideogram/features-and-tools/reference-features/style-reference). The Ideogram 3.0 Character app and API work from **one** saved reference. Ideogram 4.5 reportedly uses 1–5 character references — [Ideogram reference features](https://docs.ideogram.ai/using-ideogram/features-and-tools/reference-features); [fal.ai Ideogram Character](https://fal.ai/models/fal-ai/ideogram/character/llms.txt)
- Ideogram 4 open weights carry a non-commercial license. Commercial use is via paid tiers or the API — [invideo (secondary)](https://invideo.io/blog/ideogram-ai-image-generator/)

**Recraft (vector/SVG)**
- Recraft V4 launched about Feb 17–18, 2026 and V4.1 on May 14, 2026 (better gradients, typography, vector precision). Variants include V4 Vector, V4 Pro Vector (large-format print), V4.1 SVG and V4.1 Utility Pro SVG — [Replicate blog](https://replicate.com/blog/recraft-v4); [invideo](https://invideo.io/blog/recraft-ai-image-generator/); [Cloudflare Workers AI](https://developers.cloudflare.com/ai/models/recraft/recraftv4-vector/)
- The SVG has "real paths and layers rather than traced rasters" — [Replicate](https://replicate.com/blog/recraft-v4). Simple geometric compositions vectorize cleanest, and photoreal scenes are better as raster — [imagine.art docs](https://docs.imagine.art/ai-models/image/recraft-v4.md). About $0.08 per V4 Vector image via OpenRouter — [OpenRouter](https://openrouter.ai/models/recraft/recraft-v4-vector)

**Indemnity / commercial safety**
- **Adobe Firefly:** IP indemnification covers eligible **enterprise** customers only, via a specific entitlement. It is not included in individual or Teams plans. A separate "Creative Partner Model Supplemental Coverage" (effective May 8, 2026) extends narrower coverage to listed **Google and OpenAI** models used inside Firefly. Runway, Kling and BFL partner models are **not** covered, and beta/preview features are excluded — [creeta](https://news.creeta.com/en/adobe-firefly-partner-model-ip-2026/); [feisworld](https://www.feisworld.com/blog/adobe-firefly-partner-models-commercial-use); [beri.net](https://www.beri.net/article/best-ai-image-generator-indemnity-firefly-vertex-imagen-openai-getty-shutterstock). One guide claims a cap of $10,000 per output/claim (unverified) — [search summary of licensing guides](https://www.licenseorg.com/blog/ai-commercial-use-guide-2026)
- **Google:** output and training-data indemnities are in the Cloud Service Specific Terms (reported last modified October 2026) and apply to enterprise/Vertex AI customers. **OpenAI:** indemnity is reported for Enterprise/API business customers only, not Plus/Pro, and one source contradicts even that. **Midjourney and Stability:** no indemnity — [beri.net](https://www.beri.net/article/best-ai-image-generator-indemnity-firefly-vertex-imagen-openai-getty-shutterstock); [envato](https://elements.envato.com/learn/ai-image-generators-for-commercial-use); [rinzara](https://rinzara.com/articles/best-ai-image-generators-2026)

**Character consistency workflow**
- The common workflow: build a character sheet (8–12 images covering angles and expressions), use it as the reference for every scene, keep the character prompt identical, batch 20–30 generations per session and pick the most consistent, review sequences for drift, and train a LoRA for near-perfect consistency at scale. ChatGPT is reported to drift on character details from page to page. In one 7-generator, 140-image test (run by a storybook-tool vendor) dedicated storybook tools scored best — [dupple](https://dupple.com/learn/how-to-illustrate-a-childrens-book-with-ai); [neolemon](https://www.neolemon.com/blog/how-to-illustrate-a-childrens-book-with-ai/); [toonystory (vendor)](https://toonystory.com/blog/best-ai-for-character-consistency-2026)

### Inferences
- **For in-image pt-BR text** (titles on spreads, labels, "cartazes" in scenes): GPT Image 2 or Nano Banana Pro/2 are the only models with independent evidence of near-perfect Portuguese diacritics (ç, ã, é, ô). Still, I'd recommend adding long or critical text as live HTML/CSS or vector type in layout rather than baking it into pixels. Live text stays editable, accessible, searchable and translatable.
- **For a playful illustrated house style with a recurring mascot/cast:** one strong option is Midjourney V8.2 (sref code + moodboard + Edit Model refs) for hero art, with GPT Image 2 or Nano Banana for scenes that must contain text or follow precise instructions. Fewer models gives more consistency: locking one primary model plus one sref/style board is safer than mixing four generators.
- **For icon-like spot illustrations and diagrams that must scale crisply in print and web:** Recraft V4.1 SVG, cleaned in Illustrator/Figma/Inkscape.
- **If the publisher or client needs indemnity:** only Firefly on an enterprise contract (plus Google Vertex or OpenAI enterprise terms) offers it. A small independent author will realistically have no indemnity, whichever tool they choose. That argues for keeping substantial human authorship (see §8) and avoiding prompts that name artists or brands.
- A hybrid route gives the best premium result and strongest IP position: an illustrator designs the character sheet and style guide, and AI or the illustrator produces variations. It may also be the only way to get protectable copyright in the mascot (§8).

### Gaps
- I could not open official pricing or terms pages (openai.com, ai.google.dev, midjourney.com, adobe.com, ideogram.ai/legal), so exact indemnity caps, current prices and reference-image limits remain unverified.
- No independent benchmark of **character consistency across 30–60 images** by a non-vendor was found.
- No independent test of Midjourney, Ideogram, FLUX, Firefly or Recraft on **Portuguese diacritics**.
- **Leonardo.ai** (Phoenix/Lucid models, character reference, commercial terms) and **Adobe Firefly Image Model 5** quality were not researched (search budget exhausted).

## 2. Non-AI options: illustrators, open illustration libraries, icon sets, stock photos and their licenses

### Takeaway
Open Peeps (CC0) and Humaaans (reported CC0) are the cleanest free illustration licenses. unDraw now has a custom restrictive license (no redistribution, no AI training). Blush terms vary by pack. Lucide (ISC), Phosphor (MIT) and Material Symbols/Icons (Apache-2.0) are all free for commercial use, and their only real obligation is keeping license notices when you redistribute the files. Unsplash and Pexels allow commercial use but forbid selling unmodified photos. For an ebook sold commercially, photos with recognizable people carry extra risk.

### Cited Findings
- **Open Peeps** (Pablo Stanley): public domain under CC0. You can copy, modify, distribute and use the work commercially without permission or attribution — [openpeeps.com](https://www.openpeeps.com/)
- **Humaaans:** described as CC0 by secondary sources. No official license page was retrieved — [muz.li](https://muz.li/blog/best-free-illustration-libraries-for-designers-2026/); [getillustrations](https://getillustrations.com/blog/top-100-websites-for-free-high-quality-vector-illustrations-2025-ultimate-edition/)
- **unDraw:** allows commercial use without attribution, but under its own license, not MIT or CC0. The license restricts redistributing asset packs, building competing services or integrations, and **AI training**. It was tightened after years of being cited as public domain. One source still lists it as MIT, which conflicts — [pixels.market: unDraw license](https://pixels.market/blog/undraw-license); [sketchvalley](https://sketchvalley.com/blog/undraw-alternatives/)
- **Blush:** sources conflict. One says the license allows personal and commercial end products without attribution but bans resale, redistribution and merchandise. Another says commercial use needs a paid plan, and terms vary by pack — [asknpic](https://asknpic.com/en/blog/illustration-font-licenses-commercial-use/); [muz.li](https://muz.li/blog/best-free-illustration-libraries-for-designers-2026/)
- **Lucide:** ISC License (© 2026 Lucide Icons and Contributors), with Feather-derived icons under MIT (© Cole Bemis). The notice must appear in copies — [Lucide LICENSE](https://raw.githubusercontent.com/lucide-icons/lucide/main/LICENSE)
- **Phosphor Icons:** MIT (© 2023 Phosphor Icons) — [Phosphor LICENSE](https://raw.githubusercontent.com/phosphor-icons/core/main/LICENSE)
- **Google Material Design Icons / Symbols:** Apache License 2.0 — [material-design-icons LICENSE](https://raw.githubusercontent.com/google/material-design-icons/master/LICENSE)
- **Unsplash:** an irrevocable, nonexclusive, worldwide license to use images free, including commercially. You **cannot sell** a photo without adding new creative elements, and that includes prints and physical goods. Compiling a competing service is also banned — [Unsplash License](https://unsplash.com/license); [Unsplash on Medium](https://medium.com/unsplash/the-unsplash-license-f6fb7de5c95a). Unsplash+ has a separate paid license — [Unsplash+ License](https://unsplash.com/plus/license)
- **Pexels:** a non-exclusive, royalty-free right to use, copy and modify for commercial or non-commercial purposes. Identifiable people in product-selling contexts may need consent. Secondary sites say unmodified photos cannot be sold as prints, posters or downloads — [Pexels Terms](https://pexels.com/terms-of-service); [licenseorg](https://licenseorg.com/blog/free-stock-photos-licensing-traps)
- 2026 commentary on hiring illustrators versus AI for illustrated books exists, but I could not open it — [skyryedesign](https://skyryedesign.com/art/illustration/ai-vs-traditional-illustration-for-childrens-books-2026/)

### Inferences
- Libraries like Open Peeps and Humaaans have a recognizable "SaaS landing page" look that many readers will have seen. They suit diagrams and exercises, but a premium playful book probably needs a bespoke style (illustrator or controlled AI) for its hero art.
- An ebook embeds icon files, which counts as redistribution, so the credits page should carry the ISC/MIT/Apache notices for Lucide, Phosphor and Material.
- An ebook is a sold product containing the photos rather than a resale of the photos themselves, so Unsplash/Pexels photos in context are normally within terms. Model and property releases are not guaranteed.

### Gaps
- **The Noun Project** license (Creative Commons BY versus the royalty-free paid "NounPro" tier) was not verified.
- No sourced 2026 data on illustrator rates in Brazil or on platforms (e.g., Workana, 99Freelas, Behance), or on contract clauses for character IP assignment (cessão de direitos patrimoniais).
- Official Humaaans and Blush license pages were not retrieved.

## 3. Video: programmatic (Remotion), AI avatars, generative video, explainer best practices

### Takeaway
**Remotion** is free for individuals and for companies of up to 3 people, with full features. It has first-party captions tooling (TikTok-style word-highlight captions, SRT/VTT, local or in-browser Whisper transcription), which makes it the best fit for branded, consistent kinetic-typography explainers that can be re-rendered as the text changes. For generative B-roll, **Veo 3.1** is most often rated top (4K, native audio, landscape and portrait), **Runway Gen-4.5** gives the most control, and **Kling 3.0** is the budget option. **OpenAI announced Sora's discontinuation in March 2026.** HeyGen and Synthesia both support Brazilian Portuguese, but no pt-BR-specific head-to-head exists. HeyGen is more often rated better on lip-sync, Synthesia steadier over long-form video.

### Cited Findings
**Remotion**
- Free License: individuals, for-profit organizations with up to 3 employees, non-profits, and evaluators not yet using it commercially. It covers commercial or non-commercial video and image creation. Other organizations need a Company License, and you may not resell modified Remotion code. The license file notes that "Remotion 5.0 will slightly change the license terms" — [Remotion LICENSE.md (GitHub)](https://raw.githubusercontent.com/remotion-dev/remotion/HEAD/LICENSE.md)
- The free and company licenses have no functional difference. Pricing as reported from remotion.dev (I could not fetch the page directly): Creators seat $25/month; Company License from about $100/month; "Automators" $0.01 per render with a $100/month minimum; Enterprise from $500/month — [Remotion pricing docs (via search)](https://www.remotion.dev/docs/license/pricing); [Remotion company licenses blog](https://www.remotion.dev/blog/company-licenses)
- The captions docs include `create-tiktok-style-captions`, displaying, styling, editing, importing and exporting, and parse/serialize SRT and VTT — [GitHub: remotion docs/captions](https://github.com/remotion-dev/remotion/tree/main/packages/docs/docs/captions)
- Transcription options: `@remotion/whisper-webgpu` (recommended; browser, Node or Bun; offline; uses the GPU through WebGPU), `@remotion/install-whisper-cpp` (local, offline, server-side), `@remotion/openai-whisper` and `@remotion/elevenlabs` (paid cloud APIs). There is also a CLI `npx remotion whisper transcribe` and a browser GUI at remotion.dev/transcribe — [Remotion transcribing.mdx](https://raw.githubusercontent.com/remotion-dev/remotion/main/packages/docs/docs/captions/transcribing.mdx)

**Generative video**
- **Sora:** OpenAI said on March 24, 2026 that it was discontinuing "Sora in the consumer app and API", citing compute trade-offs. Usage had been declining, and the Disney deal did not proceed. TechCrunch reported that the Sora 2 model was still reachable behind the ChatGPT paywall — [NPR](https://npr.org/2026/03/25/g-s1-115055/openai-pulls-the-plug-on-sora-the-viral-ai-video-app-that-sparked-deepfake-concerns); [TechCrunch](https://techcrunch.com/2026/03/24/openais-sora-was-the-creepiest-app-on-your-phone-now-its-shutting-down/); [Engadget](https://engadget.com/ai/openai-is-shutting-down-its-sora-video-generation-app-211023358.html). Some blogs give a final shutdown of **Sep 24, 2026**, which I could not verify from primary sources — [spectrumailab](https://spectrumailab.com/blog/veo-3-vs-sora-vs-runway-best-ai-video-generator-2026); [kursvideoai](https://kursvideoai.pl/en/blog/sora-vs-veo-vs-runway-vs-kling/)
- **Veo 3.1** is rated as leading on prompt adherence, native audio and 4K output in landscape and portrait, and as having the simplest route to longer sequences via extend and transition. **Runway Gen-4.5** offers precise camera control, cross-clip character consistency, native audio since Dec 2025, keyframes, motion brush and video-to-video, with about 720p base output and clips of about 10 s. **Kling 3.0** (some cite 4.0) is the cheapest per second, with clips up to 15 s and multi-shot prompting. These come from affiliate-style blogs, and version numbers vary — [andrew.ooo, Spring 2026](https://andrew.ooo/answers/best-ai-video-generators-spring-2026/); [tech-insider](https://tech-insider.org/best-ai-video-generator-2026/); [getaiperks](https://www.getaiperks.com/en/blogs/44-best-ai-video-generators-2026); [filmora](https://filmora.wondershare.com/answers/veo-3-1-vs-sora-2-vs-runway-gen-4-5-vs-kling-2-6-best.html)
- Firefly's partner-model indemnity does not cover Runway or Kling outputs (see §1) — [creeta](https://news.creeta.com/en/adobe-firefly-partner-model-ip-2026/)

**AI avatar/presenter video (pt-BR)**
- No head-to-head test isolates Brazilian Portuguese. HeyGen (Avatar IV) is more often called the lip-sync winner and more accurate in non-English, though non-English output can "slip into odd accents". Synthesia is more often called steadier in long-form video and "holds its own in Portuguese". HeyGen lists Portuguese (Brazilian) as a regional variant, and one source says Synthesia added Brazilian Portuguese dialect support in 2026. A frame-by-frame lip-sync test on 30 s of **English** scored HeyGen 94% and Synthesia 91%. Synthesia's own comparison favors Synthesia — [ventureharbour](https://ventureharbour.com/synthesia-vs-heygen/); [designrevision](https://designrevision.com/blog/heygen-vs-synthesia); [kompozy](https://kompozy.io/ai-video-generation/avatar-video-comparison); [Synthesia (vendor)](https://www.synthesia.io/post/synthesia-vs-heygen-vs-tavus-vs-anam)

**Short instructional video best practices**
- Guo, Kim & Rubin (2014, L@S, 6.9M edX sessions): median engagement time was about 6 minutes regardless of video length, and engagement dropped after 6–9 min. Talking-head/personal formats held attention longer than slides-only formats — [UBC summary](https://flexible.learning.ubc.ca/?p=2852); [UBC: production & engagement](https://flexible.learning.ubc.ca/?p=2444); [SUNY OSCQR](https://oscqr.suny.edu/?p=3213)
- Caveats: UCSD warns against treating 6 min as a hard limit and recommends under 12 min. A multi-case MOOC study found no correlation between length and interest — [UCSD multimedia](https://multimedia.ucsd.edu/best-practices/video-length.html); [arXiv 2204.03405](https://arxiv.org/pdf/2204.03405)

### Inferences
- **Recommended video approach for this book:** (a) **Remotion** for the bulk of clips: animated tip cards, kinetic typography of model sentences, before-and-after rewrites, and "pitch timer" visuals. Text lives in code, so pt-BR typos are fixed by re-rendering, the brand stays consistent, and burned-in plus SRT/VTT captions come from the same transcript. (b) **Real human on camera** for the public-speaking demos (posture, gestures, voice), since this content is about human presence and an avatar undercuts credibility. (c) Optionally, **Veo 3.1 or Runway** for short illustrative B-roll consistent with the illustration style.
- Use AI avatars (HeyGen/Synthesia) only for neutral narration or localized variants, and disclose them. Test the same pt-BR script on both trials, listening for nasal vowels (ão, ões), "r" and "s" regional realization, and word stress on proparoxytones.
- Keep clips to 1–3 min, below the 6-min engagement median, with one skill per clip. Captions should be on by default, since many readers watch on mobile without sound. Use 16:9 for the web-book and PDF links, and optionally 9:16 or 1:1 cut-downs for promotion. Remotion can render multiple aspect ratios from one composition. These are practice-based inferences; I found no source on captions specifically.

### Gaps
- No primary 2026 source on Veo 3.1 or Kling speaking **pt-BR** natively (generated dialogue quality in Portuguese).
- **Luma (Ray)**, Pika, Google Vids/Flow and screen/explainer tools (Descript, Camtasia, ScreenStudio, Loom, Vyond, Canva video) were not researched (search budget exhausted).
- No research-backed source on caption impact or optimal aspect ratio for ebook-embedded clips.
- I could not verify HeyGen and Synthesia current model names, pt-BR voice lists, or their commercial terms and avatar consent rules.

## 4. AI voice / TTS in Brazilian Portuguese

### Takeaway
On the only blind-preference benchmark with a Portuguese track (Artificial Analysis multilingual arena), **Cartesia Sonic 3.5 led Portuguese at launch**, **Gemini 3.8 Flash TTS ranked #2**, and **ElevenLabs v3** placed top-3 in 7 of 9 languages. Practitioners describe ElevenLabs v3 as very natural in pt-BR, with emotion tags that work in Portuguese, but voice choice matters a lot. I found no ranking for OpenAI TTS, and Azure and Google Cloud classic voices were not covered. Decide with a blind A/B test on your own script.

### Cited Findings
- Artificial Analysis launched multilingual TTS arena leaderboards for 9 languages beyond English, including Portuguese (🇵🇹 flag; it is unclear whether the samples are pt-PT or pt-BR) — [Artificial Analysis on X](https://x.com/ArtificialAnlys/status/2102490340678856997)
- At launch, Cartesia Sonic 3.6 led 7–8 of 9 languages, but **Sonic 3.5 won Portuguese (1,324 Elo) ahead of Sonic 3.6 (1,291)**. The ElevenLabs v3 family ranked top-3 in 7 of 9 languages — [alphasignal](https://alphasignal.ai/news/cartesia-s-sonic-3-6-dominates-eight-of-nine-global-voice-ai-leaderboards); [Artificial Analysis on X](https://x.com/ArtificialAnlys/status/2102490340678856997)
- Google's **Gemini 3.8 Flash TTS** debuted at #1 on Artificial Analysis's Pronunciation Robustness benchmark and #2 on the Provider Voice Arena, and is reported #2 in Japanese and Portuguese — [Artificial Analysis on X](https://x.com/ArtificialAnlys/status/2102784197853380647)
- Earlier in 2026 (May), Gemini 3.1 Flash TTS briefly topped the overall Speech Arena. Snapshots disagree on the current overall #1: one shows "Qwen-Audio-3.1-TTS-Plus" at 1355 with Eleven v4 Turbo second — [MarkTechPost, 2026-05-30](https://www.marktechpost.com/2026/05/30/best-text-to-speech-tts-models-in-2026-a-benchmark-based-comparison/); [Artificial Analysis leaderboard](https://artificialanalysis.ai/text-to-speech/leaderboard)
- Hugging Face launched an Open TTS Leaderboard for multilingual TTS and voice cloning (open-weights models) — [Hugging Face blog](https://huggingface.co/blog/open-tts-leaderboard)
- **ElevenLabs v3 in pt-BR:** a Brazilian developer (Apr 2026) reports that v3 prosody beats v2 and that inline emotion tags "work in Portuguese and English without effort". The same developer says a voice trained on Portuguese still bleeds a Brazilian accent into English — [AkitaOnRails, 2026-04-09](https://akitaonrails.com/en/2026/04/09/how-elevenlabs-was-not-killed-by-qwen3-tts/). An App Store reviewer says the multilingual models drift into Brazilian pronunciation even with pt-PT voices, and ElevenLabs acknowledged it — [App Store reviews](https://apps.apple.com/pt/app/elevenlabs-ai-voice-generator/id6743162587?l=en-GB&see-all=reviews&platform=iphone). An HN commenter notes the v3 Portuguese sample is clearly Brazilian and that some voices carry a Spanish accent, so voice selection matters — [Hacker News](https://news.ycombinator.com/item?id=44194521)
- Gemini 3.1 Flash TTS and ElevenLabs v3 both support 70+ languages — [MarkTechPost](https://www.marktechpost.com/2026/05/30/best-text-to-speech-tts-models-in-2026-a-benchmark-based-comparison/)
- A 2026 guide compares 4 tools for pt-BR voice-over (not opened) — [fluxnote](https://fluxnote.io/guides/ai-voice-over-portuguese-brazil)

### Inferences
- **Shortlist for the blind test:** ElevenLabs v3 (most expressive; audio tags suit a playful tone and can model "good vs bad" delivery for public-speaking examples), Gemini 3.8 Flash TTS (strong pronunciation robustness, cheap at scale), and Cartesia Sonic 3.x (top Portuguese arena score). Azure Neural pt-BR and OpenAI TTS can serve as baselines.
- For a book *about speaking*, the author's own voice, or a hired Brazilian voice actor, is the premium choice for model examples. TTS fits better for narration of exercises and accessibility read-aloud. Voice cloning of the author (ElevenLabs Professional Voice Clone) could combine both, but needs explicit consent and disclosure.
- Check that the arena's "Portuguese" track is pt-BR before relying on it. A 🇵🇹 flag may mean pt-PT samples.

### Gaps
- No independent pt-BR evaluation of **Azure Neural** (e.g., Francisca, Antonio, Thalita), **Google Cloud Chirp 3 HD** or **OpenAI gpt-4o-mini-tts/realtime** voices was found (search budget exhausted).
- I could not verify the commercial-use terms for TTS outputs (ElevenLabs paid tiers, Google, Azure) or the rules for distributing generated audio inside a sold ebook.

## 5. Interactivity: H5P, Genially, quizzes, custom JS widgets, flashcards, in-browser audio recording, timers; embeddability and privacy

### Takeaway
For a premium, privacy-friendly book, the strongest pattern is a **self-hosted HTML web-book with custom JS widgets**: quizzes, flashcards, timers and a MediaRecorder "record yourself and listen back" tool that keeps audio local and never uploads it. **H5P via h5p-standalone (MIT)** covers ready-made activity types without a server. Avoid embedding from h5p.org, which has no data-processing agreement and uses Google Analytics in embeds. EPUB is a poor container for interactivity: scripting is optional for reading systems, and Kindle and Google Play Books do not run it.

### Cited Findings
- **MediaRecorder** is standard-track and non-experimental. It has been supported since Chrome/Edge 47, Firefox 25, Safari 14.1 and iOS Safari 14, and `isTypeSupported()` has the same support — [MDN browser-compat-data](https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/MediaRecorder.json)
- **H5P.org** is only for "test-driving". The H5P team provides no data-processing agreements for it and recommends against it for content used by Europeans, and Google Analytics runs in embedded H5P.org content — [h5p.org: only for testing](https://h5p.org/h5p-org-only-for-testing-h5p); [Embedding from H5P.org and the GDPR](https://h5p.org/node/267168); [Is H5P GDPR compliant?](https://h5p.org/node/265072)
- **H5P.com** (paid SaaS) offers a GDPR DPA and is hosted on Amazon infrastructure in the USA — [H5P.com Privacy Policy](https://help.h5p.com/hc/en-us/articles/23070853946141-Privacy-Policy); [H5P.org vs H5P.com](https://h5p.org/node/206472)
- **Self-hosting:** H5P stores user interaction data on your host, so you need a privacy-policy disclosure and a legal basis. The plugin may send anonymized usage stats to H5P — [h5p.org GDPR compliance](https://h5p.org/plugin-gdpr-compliance). The H5P PHP core library is GPL-3.0 — [GitHub h5p-php-library](https://github.com/h5p/h5p-php-library)
- **h5p-standalone** (MIT) displays H5P content "without the need for an H5P server". You extract the .h5p zip, self-host the dist files or load them from a CDN, and it emits xAPI events via `H5P.externalDispatcher`. Exports from h5p.org may be missing libraries — [GitHub tunapanda/h5p-standalone](https://github.com/tunapanda/h5p-standalone)
- **EPUB scripting:** the EPUB 3.4 Candidate Recommendation (2026-07-21) advises scripting support only in fixed-layout and scrolled-reflowable contexts and makes it optional elsewhere. Reading systems may disable scripting for security — [W3C EPUB 3.4 CR](https://www.w3.org/TR/2026/CR-epub-34-20260721/); [W3C EPUB 3 Overview](https://www.w3.org/TR/2026/NOTE-epub-overview-34-20260309/)
- Google Play Books does not support JavaScript interactivity or non-standard audio/video tags. Kindle devices support no embedded audio, video or JS — [epubinspector support matrix](https://epubinspector.online/epub-css-support); [Bookfusion blog](https://www.blog.bookfusion.com/beyond-the-page-epub-3-interactive-features-that-power-readers-actually-want/)

### Inferences
- **Speaking-practice widget design:** getUserMedia + MediaRecorder, with the recording kept in a Blob in memory or IndexedDB and played back locally, a countdown timer (e.g., a 60 s "elevator pitch"), and an optional self-assessment checklist. Because nothing is uploaded, the widget handles no personal data from a privacy-law angle (LGPD treats voice as personal data). Note that `getUserMedia` requires HTTPS (secure context); I could not fetch MDN to cite this. Safari historically produces MP4/AAC rather than WebM/Opus, so the widget should feature-detect with `isTypeSupported()`.
- **Writing practice:** custom JS works well for "rewrite this sentence" textareas with model answers revealed on click, a "show, don't tell" spot-the-difference, drag-to-order story-structure cards, and spaced-repetition flashcards stored in localStorage. All of these work offline as a PWA.
- Interactivity should degrade gracefully. In the PDF and EPUB editions, each exercise should become a printable worksheet with a QR code or short link to the live web version.

### Gaps
- **Genially** (embed behavior, cookies, DPA, data location) and **Typeform, Tally, Google Forms** embeds were not researched (search budget exhausted).
- I found no Brazil-specific (LGPD/ANPD) guidance on embedded third-party widgets in ebooks.
- I could not verify flashcard libraries or Anki-export options.

## 6. Ebook authoring/export toolchains: professional results, multimedia, single-source (web-book + PDF + EPUB), accessibility checks

### Takeaway
For write-once and publish to web-book, PDF and EPUB, the strongest documented open stacks are **Quarto** (Markdown, built on Pandoc, MIT; outputs HTML, PDF, ePub and Word books) and **Vivliostyle CLI** (HTML/Markdown to press-ready PDF with CMYK and crop marks, plus EPUB and WebPub; AGPL-3.0). For premium print PDFs from HTML/CSS, **Prince** (commercial) is the benchmark. WeasyPrint (BSD, no JS) and Paged.js (MIT, browser polyfill) are the free alternatives. Multimedia EPUB is only fully rendered by **Apple Books**, with partial support on Kobo mobile and none on Kindle, so the **web-book should be the "full experience" edition**. EPUB and PDF become degraded editions that link out to it. Validate with **EPUBCheck 5.4.0** (EPUB 3.4) and **Ace by DAISY**.

### Cited Findings
- **Quarto:** books and manuscripts in print formats (PDF, MS Word) and online formats (HTML, ePub); "author once"; built on Pandoc; v1.4+ is MIT (v1.3 and earlier GPL v2) — [Posit: Quarto](https://opensource.posit.co/software/quarto/); [quarto.org](https://quarto.org/); [quarto FAQ](https://quarto.org/docs/faq/); [GitHub quarto-cli (MIT)](https://github.com/quarto-dev/quarto-cli)
- **Pandoc** alone is strong for scripted conversion via CLI, templates and filters, but lacks an integrated authoring and publishing loop (low-authority listicle) — [gitnux](https://gitnux.org/alternatives/quarto/)
- **Vivliostyle CLI:** commands create, init, build, preview and theme. `build` makes "PDF, EPUB, and other publication files", including `-f webpub`. Options include crop marks (`-m`), `--cmyk` to convert device-cmyk() colors in the output PDF, and a choice of browser (default Chrome; Firefox possible). License AGPL-3.0 — [GitHub vivliostyle-cli](https://github.com/vivliostyle/vivliostyle-cli)
- **HTML-to-PDF engine comparison (2026 benchmarks, vendor-adjacent):**
  - **Prince** has the widest paged-media coverage (footnotes, named pages, cross-references), runs about 16× faster than Chromium in one benchmark, and supports Flexbox (since v12) and Grid (since v16, with cross-page fragmentation still maturing).
  - **WeasyPrint** is BSD-licensed Python with no JavaScript. Margin boxes, counters and break control are well regarded, but footnotes are "historically incomplete" and CMYK is unsupported in one test.
  - **Vivliostyle** passed 15/15 CSS probes in one test and runs on a browser, so it executes JavaScript.
  - **Paged.js** is an MIT polyfill on Chromium, passed 12/15 probes, and has small development activity.

  Sources — [pdf4.dev](https://pdf4.dev/blog/weasyprint-vs-prince); [docweave benchmark](https://docweave.dev/benchmarks/html-to-pdf); [toolbox-kit](https://www.toolbox-kit.com/blog/html-to-pdf-engines-compared); [parson-europe](https://www.parson-europe.com/en/knowledge-base/html-to-pdf-with-css-paged-media)
- **Reading-system multimedia support:**
  - **Apple Books** supports full-bleed images, audio, video, interactivity and read-aloud (verified 2026-09-03 in a third-party matrix).
  - **Kobo** has partial support: audio and video on iOS/Android apps, with more limited and inconsistent JS.
  - **Kindle** converts to KF8 and supports no embedded audio, video or JS on devices.
  - **Google Play Books** supports no JS or non-standard A/V.

  Sources — [epubinspector matrix](https://epubinspector.online/epub-css-support); [Bookfusion](https://www.blog.bookfusion.com/beyond-the-page-epub-3-interactive-features-that-power-readers-actually-want/); [alphaebook](https://www.alphaebook.com/enhanced-ebooks-adding-audio-video-and-interactive-features-to-epub-3/)
- **EPUB 3.4** is a W3C Candidate Recommendation dated 2026-07-21 — [W3C](https://www.w3.org/TR/2026/CR-epub-34-20260721/)
- **EPUBCheck v5.4.0** (released Sep 15; the page shows no year, presumably 2026) is the "latest production-ready" release. It checks EPUB 3.4 conformance and adds AVIF and JPEG XL images, AAC and Opus in MP4 as core media types, and support for "roll" publications. It flags outdated features (NCX, OPF2 guide, prefixed CSS) and accepts `a11y:contactEmail` and `a11y:exemption` metadata — [GitHub w3c/epubcheck releases](https://github.com/w3c/epubcheck/releases)
- **Ace by DAISY** (MIT) runs automated EPUB accessibility checks against the EPUB Accessibility spec using the axe engine. "Only a limited portion of accessibility checks can be automated", so manual review is still needed. It requires Node.js ≥ 24.9 — [GitHub daisy/ace](https://github.com/daisy/ace)
- MyST/Jupyter Book is the main alternative to Quarto for multi-document books — [hivebook](https://hivebook.wiki/wiki/quarto-scientific-and-technical-publishing-system)

### Inferences
- **Recommended single-source pipeline:**
  1. Manuscript in Markdown (Quarto `.qmd`) in Git, with images and SVGs in `/assets` and widgets as small JS/Web Components embedded via raw HTML blocks.
  2. **Web-book:** Quarto HTML book, or a custom static site (Astro/Eleventy) if a highly designed, playful layout is needed. It hosts the videos (§7), the interactive exercises (§5) and audio. Make it a PWA for offline use.
  3. **Print-quality PDF:** either Quarto to Typst/LaTeX, or HTML + CSS Paged Media through Prince (best typography: footnotes, running heads, cross-refs) or Vivliostyle (free, CMYK, crop marks). Videos become poster frames plus QR codes, and exercises become worksheets.
  4. **EPUB 3 (reflowable):** Quarto/Pandoc ePub. Embed short MP4 clips for Apple Books and provide fallback poster images with links for other readers. Avoid JS dependence. Validate with EPUBCheck 5.4 and Ace.
  5. **Kindle/KDP:** a separate text-and-image edition with links to the web-book, since Kindle drops A/V and JS.
- I'd expect InDesign (Fixed-Layout EPUB) and Kotobee to give the most "designed" interactive EPUB/app experiences, but they are not single-source. Vellum and Atticus give polished novel-style books but are generally not built for video or interactivity. These are expectations from background knowledge, not verified this session; see Gaps.
- Building the book in HTML/CSS first also fits the parent environment: Remotion (React) videos and JS widgets share the same tech stack and design tokens (colors, fonts), which maximizes visual consistency across media.

### Gaps
- **Not verified this session (search budget exhausted):** current 2026 capabilities and pricing of Adobe InDesign (Fixed-Layout EPUB export; status of "Publish Online"), Affinity Publisher (EPUB export status after Canva's acquisition and the 2025 free-Affinity relaunch), Vellum (Mac-only; multimedia support), Atticus, Kindle Create, Sigil, Calibre, Pressbooks (EPUB/PDF/web export, H5P plugin), Kotobee, Canva (ebook/PDF export) and Designrr. The writer should treat any statements about these as unverified.
- No sourced information on **Bookdown**'s 2026 status (likely superseded by Quarto, unverified).
- I did not research **accessibility law** (European Accessibility Act, in force since June 2025, applying to ebooks sold in the EU; Brazil's Lei Brasileira de Inclusão 13.146/2015) or EPUB Accessibility 1.1 conformance metadata requirements.
- Apple Books vendor documentation on video codecs and size limits was not retrieved.

## 7. Video hosting for embedding: reliability, privacy, no ads, offline

### Takeaway
For an ad-free, privacy-respecting, embeddable player in a paid book: **Bunny Stream** is the cheapest per GB with free encoding, **Mux** is developer-first (signed URLs, DRM, analytics), and **Cloudflare Stream** is the simplest option, with minute-based pricing and a less customizable player. **Vimeo** is a complete hosted product with bandwidth caps. **YouTube unlisted** is free and reliable, but "privacy-enhanced mode" (youtube-nocookie) does **not** remove ads, and its tracking is disputed. For offline use, embed short MP4s directly in the EPUB (Apple Books) or cache them in a PWA.

### Cited Findings
- **Mux** is developer-first, with Mux Data QoE analytics, signed URLs and multi-DRM (DRM about $100/month + $0.003/license) — [Mux: best video APIs (vendor)](https://www.mux.com/articles/the-best-video-apis-right-now); [forasoft](https://www.forasoft.com/blog/article/ai-streaming-platform)
- **Cloudflare Stream** has simple minute-based pricing, but no multi-DRM, no per-title encoding control, weak analytics and a player that cannot be deeply customized — [foundonai](https://foundonai.com/cloudflare-stream-alternatives/); [mintec](https://mintec.co/blog/video-hosting-platform-comparison-2026/)
- **Bunny Stream** is the cheapest: storage from $0.01/GB, delivery from $0.005/GB, free encoding. It needs custom integration — [premiumpress](https://www.premiumpress.com/blog/wordpress-video-hosting-costs/); [swarmify](https://swarmify.com/blog/best-video-cdn-providers/)
- **Vimeo** is a complete product with review tools. One guide cites a 2 TB/month bandwidth limit — [premiumpress](https://www.premiumpress.com/blog/wordpress-video-hosting-costs/); [theknowledgeengineers](https://theknowledgeengineers.com/alternatives/vimeo)
- **YouTube privacy-enhanced mode** "only relates to tracking of viewer behavior, not ads-serving behavior". No cookie is set at page load on youtube-nocookie.com, but critics argue tracking can still occur — [WordPress Core trac #44610](https://core.trac.wordpress.org/ticket/44610); [goodreads author blog](https://www.goodreads.com/author_blog_posts/20193203-embed-youtube-videos-without-cookies)
- EPUBCheck 5.4 recognizes AAC and Opus in MP4 as core media types, which allows embedded audio and video inside EPUB 3.4 — [GitHub w3c/epubcheck releases](https://github.com/w3c/epubcheck/releases)

### Inferences
- **Recommendation:**
  - **Web-book:** Bunny Stream or Mux, with HLS, a custom player, signed URLs (to keep paid content from being hot-linked) and no third-party ads or recommendations. This keeps the "premium" look consistent and is the most privacy-friendly option. Cloudflare Stream is fine if the book site is already on Cloudflare.
  - **Free promotional cut-downs:** YouTube.
  - **Offline:** a PWA service-worker cache for the web-book. For Apple Books EPUB, embed small 720p MP4s (H.264/AAC), keeping total EPUB size reasonable.
  - **Avoid YouTube embeds inside the paid product:** ads, "more videos" overlays and tracking undermine the premium feel and complicate LGPD consent.
- For LGPD, self-hosted or EU/BR-region CDNs with no tracking cookies reduce the need for consent banners. I found no source specific to this.

### Gaps
- I could not verify each vendor's player privacy behavior (cookies, telemetry), current 2026 list prices, or regional (Brazil) delivery performance.
- I found no source comparing reliability/SLA or Brazilian CDN PoP coverage.

## 8. AI-generated content: copyright and disclosure (Brazil, US Copyright Office, Amazon KDP)

### Takeaway
In both the US and Brazil, purely AI-generated images have **no copyright protection**, because protection requires a human (natural-person) author. Human selection, arrangement, modification and expressive inputs can be protected. Prompts alone are not enough (USCO 2025). The US Supreme Court declined *Thaler* in March 2026, leaving the human-authorship rule intact. Brazil's AI bill PL 2338/2023 is still stalled in the Câmara as of Oct 2026, so Lei 9.610/98 governs, and its art. 11 requires the author to be a natural person. Amazon KDP requires (private) disclosure of AI-*generated* text, images or translations, but not AI-*assisted* content.

### Cited Findings
**United States**
- In the USCO Copyright & AI Report Part 2 (Copyrightability, Jan 2025), the Office concluded that copyright requires human authorship and that purely AI-generated material is unprotected. Human contributions are assessed case by case. "Prompts alone do not provide sufficient human control" with current technology, and iterating prompts is like "re-rolling the dice". Protection can come from expressive human inputs that are perceptible in the output, and from human modification, selection or arrangement of AI output. The Office called for no new legislation or sui generis right, and AI-generated portions should be disclaimed in registrations — [USCO Part 2 PDF](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf); [Crowell](https://www.crowell.com/en/insights/client-alerts/us-copyright-office-releases-part-2-of-artificial-intelligence-report-clarifying-copyrightability-of-generative-ai-outputs); [Jones Day](https://www.jonesday.com/en/insights/2025/02/copyrightability-of-ai-outputs-us-copyright-office-analyzes-human-authorship-requirement); [Copyright Alliance](https://copyrightalliance.org/ai-report-part-2-copyrightability/)
- **Thaler v. Perlmutter:** the Supreme Court denied certiorari on March 2, 2026 (No. 25-449), without comment. This leaves the D.C. Circuit's 2025 ruling (130 F.4th 1039) affirming the human-authorship requirement — [Supreme Court docket 25-449](https://www.supremecourt.gov/docket/docketfiles/html/public/25-449.html); [Holland & Knight, Mar 2026](https://www.hklaw.com/en/insights/publications/2026/03/the-final-word-supreme-court-refuses-to-hear-case-on-ai-authorship); [National Constitution Center](https://constitutioncenter.org/blog/supreme-court-denies-artificial-intelligence-authorship-claim-for-artwork-copyright)

**Amazon KDP (third-party summaries; official page blocked)**
- KDP asks during setup whether **text, images or translations** were AI-generated. The disclosure is private to Amazon and not shown on the product page. Content still counts as AI-generated "even if you applied substantial edits afterwards". AI-assisted work (brainstorming, editing or refining your own content) needs no disclosure. Images include cover and interior art. AI content is allowed if it meets the other content guidelines — [univers.studio](https://univers.studio/blog/ai-generated-content-kdp/); [builtwritten](https://www.builtwritten.com/blog/disclose-ai-in-your-book-kdp-policy-2026); [kdpbuilder](https://kdpbuilder.com/blog/kdp-ai-disclosure-rules); [andromedagfx](https://andromedagfx.com/blog/kdp-ai-content-disclosure-policy/)
- One blog claims a limit of 2 new titles per format per week since Sep/Oct 2026. This is uncorroborated — [aibookseo](https://aibookseo.com/blog/ai-content-disclosure-kdp-what-authors-must-know-2026)

**Brazil**
- Under Lei 9.610/98, art. 11 defines the author as a natural person (pessoa física). Where the law refers to legal entities, it does so by legal fiction for economic rights, not authorship. Under art. 15 §1, someone who merely assists the production is not a co-author. The majority reading is that works with no substantial human creative input have no protected authorship, and arguably fall into the public domain. AI is treated as a tool. The law does not mention AI, and there is no STF/STJ ruling. A 2026 panel reported that INPI's view is that only natural persons can be authors — [Jus.com.br](https://jus.com.br/artigos/120091/obras-assistidas-por-inteligencia-artificial); [Legale](https://legale.com.br/blog/direito-autoral-na-ia-generativa-o-que-o-advogado-deve-saber/); [Pensar Cursos](https://blog.pensarcursos.com.br/texto-gerado-por-ia-autor-lei-9610/); [iMasters / EmTech Brasil 2026](https://imasters.com.br/especial/emtech-brasil-2026/c/jn7anpkpmxqgnw163en1pq9h498ja69q); [JusConsulta](https://www.jusconsulta.com.br/noticias/ia-criou-humano-assina-quando-o-direito-autoral-protege-obras-geradas-por-maquina)
- **PL 2338/2023 (Marco Legal da IA):** the Senate approved it on Dec 10, 2024. As of Oct 10–16, 2026 it was still awaiting the rapporteur's opinion in the Câmara special committee, with no substitute text and no vote. Rapporteur Aguinaldo Ribeiro said on Aug 24, 2026 that the vote would wait until after the October elections. The copyright chapter (training-data use, rights-holder opt-out, remuneration, transparency about protected content used) is the main impasse — [Câmara bill text](https://www.camara.leg.br/proposicoesWeb/prop_mostrarintegra?codteor=2868197&filename=PL+2338%2F2023); [alexandrecaramaschi](https://alexandrecaramaschi.com/artigos/pl-2338-nao-e-lei-conar-ja-e-mapa-regulatorio-para-quem-publica-com-ia-no-brasil-2026); [conectasc, 2026-08-12](https://conectasc.com.br/2026/08/12/marco-regulatorio-da-ia-preve-pagamento-de-direitos-autorais-por-conteudo-usado-por-inteligencia-artificial/); [mabex](https://mabex.online/marco-legal-ia-pl-2338/)

**Provenance markers**
- Google image outputs carry an always-on SynthID watermark, with C2PA reported as planned — [voyager.so](https://voyager.so/resources/models/nano-banana-2)

### Inferences
- **Practical policy for the book:**
  1. Keep the **text human-authored**, using AI only for assistance, so the core work is protected and no KDP text disclosure is needed.
  2. Make the **mascot/characters human-designed** (illustrator or author sketches) and use AI only to extend them. This gives the character protectable authorship, which matters if the brand will be reused.
  3. Keep a **production log** (prompts, reference sheets, human edits, layer files) as evidence of human contribution under both USCO and Lei 9.610 reasoning.
  4. **Disclose** AI images in the KDP form and, as good faith, in a colophon ("Ilustrações criadas com auxílio de IA e editadas por…"). The Brazilian commentary refers to CONAR as an emerging self-regulatory map for AI-assisted publishing.
  5. Avoid prompts naming living artists or brands, and do not train LoRAs on third-party art without a license.
- Since AI-only images are likely unprotected, competitors could copy them freely. Another reason to make the distinctive visual identity human-made.

### Gaps
- I could not read the official KDP Content Guidelines page (network-blocked), so the exact current wording needs verification at kdp.amazon.com (Help topic G200672390).
- No Brazilian case law (STJ/TJ) on AI-generated images was found. I did not find a specific CONAR rule text on AI disclosure in publishing.
- I did not research **Apple Books, Google Play Books or Kobo** AI-disclosure policies, nor **Hotmart/Eduzz** (common Brazilian digital-product platforms) policies on AI content.
- I did not research EU AI Act art. 50 transparency obligations for AI-generated images, relevant only if the book is sold in the EU.
