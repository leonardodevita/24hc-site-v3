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

## Update 2026-12-10 (Figma sync, branch `figma-sync-2026-12-10`)
Everything changed in Figma on 12/10 is in the build. Handoff notes read from the frame `952:3794` and applied as written, except where noted below.

New routes (same URLs as the Figma sitemap):
| Route | Figma | Files |
|---|---|---|
| `/los-angeles/jobs` | `1099:2911` Jobs page template | `v3/pages/jobs-la/page.mjs`, `v3/css/zzzz-jobs.css` |
| `/caregiver-application` | `1100:2970` multistep, 7 steps | `v3/pages/apply/page.mjs` on the Care Request shell (`shell` and `kit` exported by `v3/pages/care/page.mjs`), logic in `v3/js/care-form.js` (`data-care-app`) |
| `/alhambra` | `1129:3735` City page template | `v3/pages/alhambra/page.mjs`, composed from the Pasadena partials |
| `/testimonials` | `1136:3730` | `v3/pages/testimonials/page.mjs`, `v3/css/zzzz-tst.css`, filter and "Read more" in `v3/js/d10.js` |
Testimonials is in the menu as "Reviews" (top bar after Our Caregivers, and in the Company group of the drawer); to fit it, the phone in the bar is an icon-only button at every width. The other three are not in the menu. Alhambra is linked from the Pasadena directory, the application from the Jobs page. Jobs has no inbound link yet.

Site-wide:
- **"Who needs care?" card** (`966:5693`, `1122:3388`): one component, `v3/lib/who.mjs` + `v3/js/who.js` + `v3/css/zzzz-who.css`. In partials it is the tag `<who-card></who-card>`, replaced at build time. It is the service hero card (with photo) and the right card of every Final CTA (Home, Hub, 6 services, Why Us, Location, City, Blog, Article, Resources, FAQs, LTC, Service Areas, About, Our Caregivers, Testimonials). Tap a tile: selected for 250ms, then the Care Request dialog opens on Step 2 of 8 with the answer as a chip; cards share the answer and keep it for the session; closing the dialog keeps the answers and the step. Without JS the tiles are links to `/care-request?who=<key>`. `dataLayer` gets `step_complete` (step 1, `source` = page slug, plus `:final-cta`).
  Removed: the service "Request a call back" form (`svc-form.js`), the Why Us 4-step mini form (`why-mini-form.js`), the Location name/phone/ZIP form. Resources keeps its two-card block from `v3/pages/_parts/two-paths.html`.
- **Care Request dialog**: 1152x720 on desktop, overlay `#14153A` at 60%, fade + 12px rise 250ms, full screen under 1024px, page behind is `inert`.
- **Home Final CTA** (`945:4533`): one full-width photo with the Figma crop, call block bottom left, card right. The call block is centred vertically on the card (Leo, after review); to keep it off the client's face the photo is re-framed (116%, shifted left) so she sits between the two blocks, the call copy is capped at 340px with the assurances stacked, and a left scrim keeps the copy readable. Above 1440px the blocks keep the menu bar width (1280px centred) and the photo keeps its 1440 size and position, fading into navy at the sides instead of scaling up. Under 1024px the photo sits on top and the call block goes BELOW it on navy (the note says over the photo; over it, the copy covered the client's face at tablet and mobile widths).
- **Navigation states** (`v3/css/zzzz-nav-states.css`): top bar hover, open and current are one state, the label in brand orange with no pill and no underline (Leo's call after review; orange on white is 2.2:1, below AA); panel links hover soft peach with icon and label in orange, current lavender with orange bar. `aria-current` and `.is-section` are set at build time (`markNav` in `v3/build-home.mjs`). Link icons are CSS masks (`.s02-ic`) so they can take the orange. The service-row arrow stays hidden (removed earlier at Leo's request), although the Figma hover state draws it.
- **Breadcrumbs** on every page; shared `.np-crumb` for the dark heroes (Services Hub, Resources, FAQs, LTC, Service Areas).
- **Maps level with their lists** (Home, Hub, Service Areas, Resources, About): the row stretches and the map artboard is scaled to the card height with `zoom: tan(atan2(100cqh, 848px))` (container query units). The legend scales with the artwork instead of staying at 20px.
- **Insurer grids**: soft hover on Home, Hub, LTC and the service pages. **Decor circles**: `.deco-dot` / `.deco-ring` drift, running only while their `[data-deco]` parent is on screen.
- **Location template**: section 14 is now the A to Z cities directory (`14-cities.html`), 15b "Join Our Team" (`14z-join.html`), Final CTA with the uniform card. "Our Pasadena Positions" is a stub (`data-tbd`): only the Los Angeles jobs page exists.
- Fixed on the way: Esc on the mega menu closed and reopened it (focus returned to the trigger).

Not done, on purpose:
- Careers keeps "Start Application" scrolling to its own form (`#apply`); only the Jobs page links to `/caregiver-application`.
- Service Areas Hub cards do not show the "Cities served: [short list]" placeholder line of the frame.
- Home Service Areas keeps its white cards on navy; the Figma frame uses the translucent cards of the Hub.
- Placeholder copy in `[brackets]` is as in Figma. City page copy is inherited from Pasadena with the name swapped (check "Kaiser Permanente Alhambra"). Testimonials photos and the video card are placeholders.

Checks run on this branch: 24 routes at 320, 390, 768, 1024, 1440 and 1920 with no horizontal scroll, no broken image and no JS error; no broken internal link or asset; interaction tests for the card + dialog, the application flow (1440, 820, 390), testimonials filter and expand, directory and nav states. Compared by eye against the Figma frames at 1440; not run through `v3/compare.mjs`.

## Update 2026-12-16 · Nav per Globals (copy doc)

- Top bar is now: Services, About, Service Areas, Resources, phone (icon only, Leo's call), Request Care. Why Choose Us, Our Caregivers, Reviews and Careers are no longer top items.
- New About view (`data-mega="about"`, `.s02-view[data-view="about"]`, `.s02-about`): Why Choose Us, Testimonials, Our Caregivers, About Us. "Reviews" is labelled "Testimonials" again, as in the doc.
- Resources (desktop view and drawer): Senior Care Resources, Blog & Guides, Home Care FAQs, Long-term Care Insurance, Careers.
- Drawer: the Company group is now About with the same four links; Meet Your Caregiver left the drawer list (the feature card still links to it).
- `SECTION` in `v3/build-home.mjs`: About covers /about-us, /why-us, /our-caregivers, /testimonials; Careers, the application and jobs pages now light up Resources.
- Not done in the prototype yet: the Figma redesigns of Dec 16 (Long-Term Care Insurance, call card with photo, About Us sections, Our Caregivers sections).

## Update 2026-12-16 · Pasadena location template per McKenzie's doc

- Source: Google Doc "FINAL_24HC Location Pages", Pasadena tab (her email "Content update", Dec 14). `v3/pages/pasadena/page.mjs` now has a `body` that composes the partials in the doc's order with the doc's copy; the partial files are unchanged because `/alhambra` composes from them.
- Order: hero, Home Care for Older Adults (17.4% stat), stats + video, services (6, doc order), Local Resources (new partial `08z-local-resources.html`, CSS `zzzz-loc-res.css`), reviews (3 real ones), FAQs (9 with answers), Become an In-Home Caregiver (Apply Now -> /caregiver-application), satellite cities (12), final CTA.
- (Superseded the same day: those six sections are back, see the copy sync note below.)
- Deviations: stats + video band is light on this page (two dark sections in a row otherwise); the three benefit cards stay next to "Become an In-Home Caregiver" though the doc has no copy for them; only Alhambra has its own page, the other 11 satellite links are stubs.
- Not in Figma: the Local Resources section and the new order.

## Update 2026-12-16 · Copy sync with the copy doc of 12/14 (McKenzie's "small copy changes")

- `reference/core-website-copy.md` is now the 12/14/2026 export of the Google Doc. The FAQ answers come from "24HC FAQ List (core)" (update 12/03/2026).
- New data modules, generated from the docs: `v3/lib/reviews.mjs` (testimonials per page), `v3/lib/faqs.mjs` (questions and answers by number), `v3/lib/areas.mjs` (Service Area addresses and communities).
- Testimonials: every page now shows the three reviews the doc lists for it (Home, Services, the six service pages, Why Us, LTC, About, Our Caregivers, Service Areas).
- FAQs: Home, Services, the six service pages, Careers and the new pages use the numbered sets of the doc with real answers. The FAQ page has all sections.
- LTC, About Us, Our Caregivers, Service Areas and Resources: placeholder copy replaced with the doc copy (titles, meta, body, lists). Resources drops the two cards the doc no longer has (healthcarerights.org, Adult Protective Services).
- Microcopy: "a service agreement" on LTC, About, Our Caregivers, Service Areas and Resources; "the service agreement" on Home, Services and the service pages (as the doc has it). `finalCta({ agreement: 'a' })`.
- Service Areas: cards carry address and communities served; the map keeps its size and is sticky on desktop.
- Pasadena: the six sections of the Figma frame that the location doc does not have are back in the page (credibility, Why, steps, spotlight, office, blog), in the Figma order. Stats + video band is dark again.
- Still placeholder because the docs have no copy: caregiver spotlight (name, year, specialty, language), fifth team member in the Home caption, Alhambra intro, two lines of the Testimonials page.
- (Superseded: the Dec 16 redesigns are implemented, see the next note.)

## Update 2026-12-16 (late) · Figma redesigns of Dec 16 implemented

- New: `v3/lib/d16.mjs` (section builders) and `v3/css/zzzz-d16.css`. Icons `assets/v3/bi-*.svg` are the brand icon set exported from Figma (962:3767); photos `assets/v3/d16-*.webp` are exported from the frames (Magnific placeholders, 1x to 1.5x).
- Long-Term Care Insurance (1015:2977): hero with photo and chips, ADL panel, four-step timeline with the paperwork card, detail photo behind the insurers card. The photo band between sections is gone, as in Figma.
- About Us (1016:2708): Our story with the title above the video, dark stats bar, values list with brand icons, team with one card per member, three credential cards. Team bios are placeholders in Figma and are left out here.
- Our Caregivers (1017:2829): Reliable 2x2 grid with photo, Training with the stats panel and topic cards.
- Call card with the Care Manager photo on every Final CTA except Home (class `d16-call`): hub/11, service template, Why Us, blog, article, Pasadena, Alhambra.
- Pasadena (965:4149): Why section is four cards with brand icons; Local Resources uses photo cards.
- Nav: About opens four image tiles; Services descriptions stay on one line on desktop.
