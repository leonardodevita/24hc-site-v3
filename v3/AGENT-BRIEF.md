# Brief: implement Home V3 sections 1:1 from Figma

Project: /home/user/24hc-handoff/24hc-site-v3 (static site, plain HTML + CSS + vanilla JS, no framework, no Tailwind).
Goal: the client rejected the previous build because it approximated the design. Each section must match its Figma frame 1:1 at 1440px wide: exact sizes, spacing, fonts, colors, radii, shadows, image crops. Do not approximate and do not restyle.

## Figma
- File key `9M8OGSfr4HB2N19KgzHPYz`. Home frame `945:3645` (1440px wide). Your section node ids are in your task.
- First call `mcp__Figma__create_session` (fileKey + short description) and pass its sessionId to every Figma call. Load tool schemas with ToolSearch `select:mcp__Figma__create_session,mcp__Figma__get_design_context,mcp__Figma__get_screenshot,mcp__Figma__get_metadata`.
- Per section call `mcp__Figma__get_design_context` (nodeId, fileKey, sessionId, skillNames "resource:figma-design-to-code", clientFrameworks "unknown", clientLanguages "html,css,javascript"). It returns React+Tailwind reference code plus a screenshot. Translate that code to plain HTML/CSS keeping every value. If the response is sparse or truncated, call get_metadata on the node and fetch the child nodes individually.
- The Figma render is the visual target. Never use the screenshot itself as an asset.
- Assets: the response lists temporary URLs. Download every one with `curl -sSL -o assets/v3/<NN>-<name>.<ext> <url>` (NN = your section number, so names never collide with other agents working in parallel). Check each with `file`. For raster photos over ~300 kB run `node v3/optimize.mjs assets/v3/<file>` which converts to .webp (max 1600px wide) and deletes the original; then reference the .webp. Reference assets as `/v3/<file>`. Keep the SVG files as downloaded (use them through <img> with the width/height Figma gives). Never draw your own icons, never substitute an asset, never leave figma.com URLs in code.
- Image crops: Figma gives crops as an absolutely positioned <img> with percentage left/top/width/height inside an overflow hidden box. Reproduce exactly that (same percentages), do not replace with object-fit guesses.
- "Decor · Glow" layers are decorative blurred ellipses: reproduce position, size, color and blur exactly (a div with border-radius 50%, background color and `filter: blur()` using the stdDeviation from the downloaded svg is the most exact; you do not need to keep the svg), `aria-hidden="true"`, `pointer-events:none`. Check in the Figma code whether the section clips its content (overflow-clip) and do the same.

## Files you write (and nothing else; other agents are editing sibling files right now)
- `v3/pages/home/<NN>-<slug>.html`: one `<section class="s<NN>" id="<slug>" data-node-id="<figma id>">` (footer uses `<footer>`). Files are concatenated in filename order into the page body.
- `v3/css/<NN>-<slug>.css`: all selectors prefixed with `.s<NN>` (for example `.s07-card`). Scope everything under `.v3`-independent class names of your own; do not edit `v3/css/00-base.css`.
- `v3/js/<NN>-<slug>.js` only if the section is interactive: an IIFE, no globals, no dependencies.
- Assets in `assets/v3/<NN>-*`.
- Do NOT touch: build.mjs, lib.mjs, sections.mjs, css/, copy/, v3/css/00-base.css, v3/build-home.mjs, files of other section numbers.

## Shared base (read these first)
- `v3/css/00-base.css`: tokens (CSS variables), reset, `.frame`, `.eyebrow`, `.serif`, and the Button V2 variants.
- `v3/COMPONENTS.md`: exact markup for buttons and the eyebrow. Every button in the design is one of those variants: use that markup, do not rebuild buttons.
- Layout convention: `<section class="sNN"> <div class="frame"> ... </div></section>`. `.frame` is `position:relative; max-width:1440px; margin:0 auto`. Section backgrounds go on the <section> (full bleed); content uses the paddings Figma gives (usually 80px). Use flex/grid with the gaps and paddings from Figma auto layout, not absolute positioning, except for layers that are absolute in Figma (decor, overlapping badges). A tablet and mobile pass comes later, so keep the markup semantic and the layout flow based; do not write responsive rules now.
- Fonts are loaded already: Figtree 400/500/600/700 and Fraunces 600 (variable, with SOFT 0 and WONK 1 through the `.serif` class). Use the exact font-size, line-height and letter-spacing from the Figma code on every text node. Where Figma gives an explicit width for a text box, set that width so lines break the same way.
- Semantics: one h2 per section for the section heading, h3 for card titles, real <a>/<button> for interactive things, alt text on meaningful photos, alt="" on decoration.

## Copy
- Layout and styling come from Figma. Text comes from the copy document `reference/core-website-copy.md`, Home part = lines 28 to 435 (it is markdown exported from a Google Doc, with backslash escapes; `copy/home.md` is a cleaned, verified transcription of the same text and is easier to read). Find your section there by its H2.
- If the Figma text and the document differ, use the document text, inside the Figma layout.
- If the frame has a text element with no counterpart in the document (for example FAQ answers, placeholder profile data), keep the Figma text and list it in your report as a content gap.
- If the document has content that has no slot in the frame, do not invent layout for it; list it in your report.
- Never use em dashes in any text you write. Do not invent copy.

## Links and interaction
- "Request Care" and equivalent CTAs -> `/care-request`. Phone -> `tel:+18666817778`, label `(866) 681-7778`.
- Services -> `/services`, and `/services/24-hour-home-care`, `/services/home-care-and-companionship`, `/services/dementia-and-alzheimers-care`, `/services/post-hospital-care`, `/services/respite-care`, `/services/hospice-care`.
- `/why-us`, `/careers`, `/locations/pasadena` (the only location page; other cities link to `/locations/pasadena` too for now), `/blog`, `/blog/sundowning-in-dementia`. Section anchors on the home use your section id (`/#faq` etc).
- Motion spec from the Figma handoff notes: buttons 200ms ease-out (already in base). Clickable cards on hover: translateY(-4px) and shadow Elevation/100 -> Elevation/200 (`var(--e100)` -> `var(--e200)`), 250ms ease-out; static cards do not move. Video play buttons: pulse rings scale 1 -> 1.15 while fading to 0, 2s loop; click opens the YouTube video in a lightbox and the iframe is created only on click (the YouTube id is in the Figma layer name). Tabs, accordions and carousels must really work (keyboard accessible, aria attributes), with the default state identical to the Figma frame.

## Verify (required, repeat until it matches)
1. `node v3/shot.mjs <your private out dir> ".s<NN>" <your scratch dir>/s<NN>-build.png` builds the home into your private out dir and screenshots your section at 1440px, scale 1. It prints the bounding box and any 404 or console error (fix those).
   Your private out dir and scratch dir are given in your task. Never build into `dist/`.
2. Get the Figma render at the same scale: `mcp__Figma__get_screenshot` with nodeId of the section and `maxDimension` = max(1440, section height), download the PNG with curl into your scratch dir.
3. Read both PNGs and compare carefully: section height must equal the Figma height (to the pixel if you can, within 2px at most), same line breaks, same positions. Also run `node v3/compare.mjs <figma.png> <build.png> <out.png>` which writes a side by side image and prints both sizes and a pixel difference percentage; Read the side by side. Fix every difference you see and repeat. Fonts can differ by a pixel in anti aliasing; layout may not.
4. Other sections may be missing or broken while other agents work. Ignore them; verify only yours.

## Report (your final message, plain text, short)
For each section: file paths, build height vs Figma height, the remaining visual differences you could not remove (be honest and specific), content gaps (Figma text kept because the document has none, document content with no slot), and anything interactive you implemented. Do not paste code.
