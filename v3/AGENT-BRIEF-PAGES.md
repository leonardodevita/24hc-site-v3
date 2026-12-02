# Brief: implement a full page 1:1 from Figma (V3 site)

Read `v3/AGENT-BRIEF.md` first: everything there about Figma calls, assets, image crops, glows, fonts, copy rules, links, motion, verification and the report applies here too. This file adds what is different when you own a whole page instead of a home section. The Home is finished and matches Figma to the pixel; use it as the reference for quality and conventions.

## Structure
- Build: `node v3/build-home.mjs <outDir>` builds every page in `v3/pages/*`. Read that file (40 lines).
- Your page lives in `v3/pages/<key>/`: a `page.mjs` (`export default { route, title, desc }`) plus section partials `NN-<slug>.html`, concatenated in filename order inside `<main id="main">`. If the page is generated from data, `page.mjs` may instead export `body` (string or function returning the HTML).
- The utility bar, navigation (with mega menu) and footer are shared (`v3/shared/`), already built and verified, and are added automatically. Do NOT rebuild or edit them. In your Figma frame skip the "Utility Bar", "Navigation" and "Footer" child frames, unless they are genuinely a different design from the Home ones (then set `header: false` and/or `footer: false` in page.mjs, build your own, and say so in the report).
- CSS: `v3/css/<key>-NN-<slug>.css`, every selector prefixed `.<key>NN-` (example `.hub03-card`). All CSS files of the site are concatenated into one `/v3.css` loaded on every page, so never use an unprefixed or generic class name.
- JS: `v3/js/<key>-<slug>.js`, an IIFE that exits immediately when its root element is not on the page (the bundle `/v3.js` loads on every page).
- Assets: `assets/v3/<key>-*`. Before downloading a photo or icon, check whether the same file already exists in `assets/v3` (for example the brand icons `06-i-*.svg`/`mm-i-*.svg`, `icon-star.svg`, `stars-5.svg`, `sheet-logos.png`, insurer logos `13-insurer-*.png`, hero photos). Reuse existing files when they are the same asset.
- Do not edit files that are not yours: `v3/pages/home/*`, `v3/shared/*`, CSS/JS files without your key prefix, `v3/*.mjs`, build.mjs, lib.mjs, copy/, reference/.

## Reuse the Home sections
Many sections of the other pages are the same design as a Home section with different copy (FAQ accordion, testimonials wall, long-term care insurance, blog cards, service areas map, final CTA with two paths, no long-term contract card, how it works steps, caregiver compatibility, video block).
- First read the matching Home partial in `v3/pages/home/` and its CSS in `v3/css/NN-*.css`, and compare with the Figma code of your section.
- If the structure and styles are the same, write your partial using the SAME Home class names (`.s15-*` etc.) with your page's copy, and add only the differences in your own prefixed CSS. That keeps one implementation per design. The Home JS is selector based (`v3/js/06-services.js`, `09-caregivers.js` shared YouTube lightbox for any `[data-yt]`, `15-faq.js`), so reused markup works without new JS; read the JS to keep the hooks it needs. Ids must stay unique per page, not per site.
- If your section differs structurally, build it new under your prefix. Do not force a reuse that breaks 1:1.
- Still verify reused sections against YOUR frame; never assume they match.

## Things already solved (do not rediscover)
- The reset in `00-base.css` has zero specificity, so single class selectors win.
- Fonts loaded on every page: Figtree 400/500/600/700 and 400 italic; Fraunces 600 upright. Fraunces 600 italic is self hosted: `grep -rn "font-face" v3/css` shows the family names to use.
- Text renders up to 1px higher than in the Figma render and bold button labels 1 to 2px narrower. That is font rasterisation; do not chase it or add hacks.
- Figma's code often wraps CTA rows in `overflow-clip`, which cuts the orange glow of the primary button. Do not reproduce that clip.
- Section roots: if the full frame render shows glows cut at the section boundary, use `overflow: hidden` on the section.
- The poster PNG of a video can carry a colour profile that Figma renders darker; compare tones against the render.
- Arrow or star glyphs typed as text in Figma: use the matching icon asset sized to the glyph, not a font fallback.

## Verify
- Screenshot one section: `node v3/shot.mjs <your out dir> ".<selector>" <scratch>/x.png --path=<route>` (the sticky nav is disabled for element shots). Whole page: selector `full`.
- Figma render per section with `get_screenshot` (maxDimension = max(1440, height)), then `node v3/compare.mjs figma.png build.png cmp.png` and Read the result. Every section must have the Figma height and the same y position: the page total (shared header 130px + your sections + footer 718px) must equal the frame height.
- Before finishing, take one `full` screenshot of your page and look at it top to bottom for overlaps or leaks between sections.

## Report
As in the first brief, per section, plus: the page total height vs the Figma frame height, which Home sections you reused, and every link target you had to guess.
