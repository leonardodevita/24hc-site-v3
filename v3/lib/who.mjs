// "Who needs care?" card: the first question of the Care Request flow (Figma 966:5693 in the service hero, 1122:3388 in every Final CTA).
// One component for the whole site. Tiles are links to /care-request?who=<key>, so it works without JS;
// v3/js/who.js marks the choice, then opens the Care Request dialog on Step 2 with the answer carried over.
const esc = t => String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const WHO = [
  ['myself', 'Myself', 'care-who-myself.svg'],
  ['parent', 'My parent', 'care-who-parent.svg'],
  ['grandparent', 'My grandparent', 'care-who-grandparent.svg'],
  ['spouse', 'My spouse', 'care-ico-heart.svg'],
  ['sibling', 'My sibling', 'care-who-sibling.svg'],
  ['someone', 'Someone else', 'care-who-someone.svg'],
];
// src: where the card sits ("hero" or "final-cta"), sent with the step event. tag: heading level of "Who needs care?".
export function whoCard({ src = 'final-cta', tag = 'h3', photo, alt = '', cls = '' } = {}) {
  return `<div class="who${photo ? ' who--photo' : ''}${cls ? ' ' + cls : ''}" data-who data-who-src="${src}">
        ${photo ? `<div class="who-photo"><img src="/v3/${photo}" alt="${esc(alt)}" width="576" height="132"></div>` : ''}
        <div class="who-body">
          <div class="who-step">
            <p class="who-stepno"><b>Step 1 of 8</b><span aria-hidden="true">·</span><span>Your loved one</span></p>
            <div class="who-prog" role="progressbar" aria-label="Care Request form progress" aria-valuemin="0" aria-valuemax="8" aria-valuenow="1"><i></i></div>
          </div>
          <div class="who-hd">
            <p class="who-over">Who needs care</p>
            <${tag} class="serif who-h">Who needs care?</${tag}>
            <p class="who-sub">Choose one to continue.</p>
          </div>
          <ul class="who-tiles">
            ${WHO.map(([k, t, ico]) => `<li><a class="who-tile" href="/care-request?who=${k}" data-who-opt="${k}"><span class="who-ico" aria-hidden="true"><img src="/v3/${ico}" alt="" width="28" height="28"></span><span class="who-t">${t}</span><span class="who-ck" aria-hidden="true"><img src="/v3/care-check.svg" alt="" width="14" height="14"></span></a></li>`).join('\n            ')}
          </ul>
          <p class="who-hint">Auto-advances after you choose<img src="/v3/care-hint-arrow.svg" alt="" width="16" height="16"></p>
          <p class="who-fine"><img src="/v3/svc-lock.svg" alt="" width="14" height="14"><span>Free and no obligation. We never share your information.</span></p>
        </div>
      </div>`;
}
