# V3 shared markup (defined in v3/css/00-base.css). Copy these snippets exactly.

Primary button:
<a class="btn btn--primary" href="/care-request"><span>Request Care</span><i class="chip"><span class="ico"><img class="d" src="/v3/btn-arrow-up-right.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></i></a>

Secondary button (indigo outline):
<a class="btn btn--secondary" href="/services"><span>Explore Services</span><span class="ico"><img class="d" src="/v3/btn-arrow-right-b.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"></span></a>

Secondary Inverse button (on dark backgrounds):
<a class="btn btn--inverse" href="/services"><span>Label</span><span class="ico"><img class="d" src="/v3/btn-arrow-right-a.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-arrow-right-inv-hover.svg" alt="" width="18" height="18"></span></a>

Phone button:
<a class="btn btn--phone" href="tel:+18666817778"><i class="chip"><span class="ico"><img class="d" src="/v3/btn-phone.svg" alt="" width="18" height="18"><img class="h" src="/v3/btn-phone-hover.svg" alt="" width="18" height="18"></span></i><span>Call (866) 681-7778</span></a>

Ghost button (40px, text + small chip):
<a class="btn btn--ghost" href="/blog"><span>Label</span><i class="chip"><span class="ico"><img class="d" src="/v3/btn-arrow-right-ghost.svg" alt="" width="14" height="14"><img class="h" src="/v3/btn-arrow-right-ghost-hover.svg" alt="" width="14" height="14"></span></i></a>

Eyebrow (orange 28x2 rule + overline): <p class="eyebrow">In-home care for California seniors</p>
  If a frame shows an overline WITHOUT the rule, or centered, or another color, style it locally in your section CSS.

Headings: add class "serif" for Fraunces SemiBold navy with the SOFT 0 / WONK 1 axes; set size, line-height and letter-spacing per section from Figma.

Shared assets already in assets/v3 (served at /v3/...): icon-star.svg (20px orange star), stars-5.svg (88x16 row of 5), sheet-logos.png (1540x122 sprite with Yelp, Google and BBB logos; crop it with the exact percentages Figma gives), logo.png (color logo), btn-*.svg.

Tokens: see :root in 00-base.css (--primary, --navy, --accent, --body, --muted, --page, --cream, --subtle, --border, --e100, --e200 ...).
