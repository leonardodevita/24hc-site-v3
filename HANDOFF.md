# Handoff: 24HC V3 prototype (from Claude chat to Claude Code)

## Goal
Build the 24 Hour Caregivers prototype on Vercel so it matches the Figma frames on the page
"High Fidelity Wireframes - FINAL" 1:1, with the final copy from the copy document.
Responsive for tablet and mobile (on mobile: titles, subtitles and buttons mostly centered),
with subtle interactions and motion, and every link wired.

## What is wrong with the current code
The current build is NOT a faithful implementation. It was written as generic templates
"in the style of" the Home V3 frame, from downscaled screenshots, and the copy was poured into them.
Layouts, sizes, spacing and the mega menu are approximations. Leo rejected it.
Treat the code here as a starting point for copy parsing, assets and deployment only.
The section renderers and CSS should be rebuilt frame by frame from Figma.

What IS reliable in this repo:
- `copy/*.md`: the document copy for Home, Services Hub, 6 service pages and Care Request,
  verified line by line against `reference/core-website-copy.md` (0 missing units).
- `assets/img/`: photos, brand icons and logos exported from the Figma file.
- Link wiring and the Care Request multistep logic in `site.js`.

## Figma source of truth
File key: `9M8OGSfr4HB2N19KgzHPYz` · page "High Fidelity Wireframes - FINAL" (id `868:3326`)

| Frame | Node id |
|---|---|
| Homepage · V3 · Revisions | `945:3645` |
| Navigation · Mega Menu (Open State) | `951:3776` |
| Handoff Notes · V3 Motion & Interaction | `952:3794` |
| Brand Icons · Magnific Set | `962:3767` |
| Services Hub · V3 | `966:4649` |
| Service Template · Iteration 5 (Home Care & Companion Care) | `966:5598` |
| Care Request · Multistep Form (Typeform style) · V3 | `967:5593` |
| Why Us · V3 | `965:5283` |
| Careers · V3 | `965:6335` |
| Location · Pasadena · V3 | `965:4149` |
| Blog · Index · V3 | `966:6655` |
| Blog · Post Template · V3 | `967:5090` |

Use the Figma MCP (`get_design_context`, `get_screenshot`, `get_variable_defs`) per section.
The service template frame is the layout for all 6 service pages; each page takes its own copy.

## Design tokens (24HC · Brand Tokens)
- Colors: primary `#35377b`, primary-strong `#26285e`, navy `#1b1d45`, primary-soft `#e7e7f3`,
  accent `#ff9607`, accent-soft `#ffe9cc`, peach `#ffd29a`, body `#4a4c68`, muted `#6b6d86`,
  page `#fbf7f1`, cream `#fffcf8`, subtle `#f3ece1`, border `#ede7de`, success `#1f7a4d` / `#e8f5ee`.
- Type: Fraunces SemiBold for headings (hero 72, H1 52, H2 40, H3 30); Figtree for body
  (20/18/16), caption 14 Medium, overline 13 Bold uppercase, button 16 Bold.
- Radii: cards 24, large 32, pills 999. Section padding 80px top and bottom after the hero.
- Button V2 (component set `944:140`): 52px pill; primary = orange gradient
  `#ffab2e → #ff9607 → #f58b00`, navy label, navy circular arrow chip, glow shadow;
  secondary = 1.5px indigo outline; phone = lavender fill with white phone chip; ghost = text + arrow chip.
- Motion spec is in the Handoff Notes frame: buttons 200ms ease-out, cards translateY(-4px) 250ms,
  mega menu fade + 8px slide 180ms, play pulse rings 2s loop, hero two-track vertical marquee ~40s.

## Copy
- `reference/core-website-copy.md` is the export of the Google Doc
  https://docs.google.com/document/d/1XnJ5gd8C_eoVvAQmKgJDE5a9-rjBT2227ErtzCQ5Dpk
- Covers: Header, Home, Services Hub, 6 service pages, Why Us (not final, do not apply), Care Request.
- Pages not in the document (Why Us, Careers, Location, Blog index, Blog post) use the text in their Figma frames.
  `copy/whyus.md`, `careers.md`, `pasadena.md`, `blog.md`, `article.md` are transcriptions of those frames.
- Open content gaps to flag to Leo, not to invent: FAQ answers (the doc only has questions),
  Caregiver Profile Card placeholders, fifth team member, video files.

## Routes
`/`, `/services`, `/services/24-hour-home-care`, `/services/home-care-and-companionship`,
`/services/dementia-and-alzheimers-care`, `/services/post-hospital-care`, `/services/respite-care`,
`/services/hospice-care`, `/care-request`, `/why-us`, `/careers`, `/locations/pasadena`, `/blog`,
`/blog/sundowning-in-dementia`. Every "Request Care" button goes to `/care-request`.

## Deployment
- Vercel team "Thinknova" (`team_4pn8osbuF9cbcFm6iS7wFD0P`), project `24hc-site-v3`,
  URL https://24hc-site-v3.vercel.app. Do not touch the older `24hc-site` project.
- Recommended: push this folder to a GitHub repo and connect it to the `24hc-site-v3` project,
  or run `vercel link` + `vercel --prod` from this folder.
- The project has ~20 leftover preview deployments used as file uploads. Safe to delete.

## Suggested order
1. Home + mega menu, compared against `945:3645` and `951:3776`. Show Leo before continuing.
2. Service template (6 pages), Services Hub, Care Request.
3. Why Us, Careers, Location, Blog index, Blog post.
4. Tablet and mobile pass, motion pass, link check.

## Update 2026-12-09 (Figma sync)
- New pages composed from existing section partials with `v3/lib/compose.mjs` (page.mjs exports `body`): `/resources`, `/faq`, `/long-term-care-insurance`, `/service-areas`, `/about-us`, `/our-caregivers`. Their Figma frames: `1014:2322`, `1015:2418`, `1015:2977`, `1015:3492`, `1016:2708`, `1017:2829`. Copy with `[brackets]` is placeholder from the copy doc.
- `v3/css/zzz-np.css`: styles of the new pages, the `.dk` dark-break modifier (indigo background, cards keep their colours) and the Home services section as horizontal tabs on desktop. `v3/js/np-pages.js`: accordions and FAQ chips of the new pages.
- Copy of 12/08 applied to Why Us, Careers and the Care Request form. Why Us: 3 stats, locations section removed.
- Nav and footer now link to the new pages. Only city and article stand-ins are still marked `data-tbd`.
- Not pixel-compared against Figma: the new pages were checked by eye at 1440 and 390, not with `v3/compare.mjs`.
- Second pass 2026-12-09: Why Us mini form now has its four steps and confirmation (`v3/js/why-mini-form.js`, prototype only, nothing is sent), "Our mission" is a dark break, Care Request last button reads "Continue". Side by side against Figma done by eye for Home, Why Us and Resources; the differences left are the code-side redesigns already in the repo (Why Us mission bubbles, bento "Apart", licence certificate).
- Photo bands: `.np-photo` is a full-width image section with no copy, one per long page, to break up content. Partial pages use an `NNz-photo.html` file; composed pages call `photo()` from `v3/lib/compose.mjs`; the service template has it after "signs". Not in Figma yet.
