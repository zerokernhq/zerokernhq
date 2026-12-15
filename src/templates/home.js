import { intro, story, crew, tagline } from '../content/copy.js'
import { domain, contacts } from '../content/contacts.js'
import { icon, socialLinks } from './layout.js'

const underline = `<svg class="stroke" viewBox="0 0 365 28" fill="none" aria-hidden="true"><path d="M3 23Q127 -5 351 7C361 8 363 12 359 13Q270 11 164 24Q150 25 161 21Q204 12 283 9Q145 7 6 26Z" fill="currentColor"/></svg>`
const eyes = '<span class="eyes" aria-hidden="true"><i></i><i></i></span>'
export const home = `<section class="hero" aria-labelledby="title">
<div class="intro">
<h1 id="title">${tagline.replace(/\S+$/, `<em>$&${underline}</em>`)}</h1>
<p>${intro}</p>
<a href="#crew" class="pill">${eyes} Meet the crew</a>
</div>
<div class="cast">
<picture><source media="(max-width: 700px)" srcset="/mascots/pocket-small.avif 640w, /mascots/pocket.avif 824w" sizes="100vw" width="824" height="824">
<img draggable="false" src="/mascots/crew.avif" srcset="/mascots/crew-small.avif 1440w, /mascots/crew.avif 2042w" sizes="100vw" width="2042" height="770" alt="Pip and three-eyed Mote crowd around a spiky orange Fizz" fetchpriority="high"></picture>
${crew.map((c) => `<a draggable="false" class="peek ${c.id}" href="/crew/${c.id}" aria-label="Meet ${c.name}"><span>${c.name} ${icon('arrow-right')}</span></a>`).join('')}
</div>
</section>
<section id="studio" class="chapter">
<h2>Our studio</h2>
<p class="lead">${story[0]}</p><p>${story[1]}</p>
</section>
<section id="crew" class="chapter frame">
<h2>Meet the <em>crew</em></h2>
<div class="portraits">${crew.map((c) => `<a draggable="false" href="/crew/${c.id}"><figure><div><img draggable="false" src="/mascots/${c.id}.avif" srcset="/mascots/${c.id}-small.avif 460w, /mascots/${c.id}.avif 760w" sizes="(max-width:700px) min(89vw,420px), 29vw" width="760" height="760" loading="lazy" alt="${c.alt}"></div><figcaption><h3>${c.name} ${icon('arrow-right')}</h3><p>${c.line}</p></figcaption></figure></a>`).join('')}</div>
</section>
<section id="contact" class="chapter frame">
<h2>Get in <em>touch</em></h2>
<a class="email" href="mailto:hello@${domain}">hello@${domain}</a>
<details class="inboxes"><summary>More contacts ${icon('chevron-down')}</summary>
<div>${Object.entries(contacts)
  .filter(([key]) => key !== 'hello')
  .map(
    ([key, label]) =>
      `<a href="mailto:${key}@${domain}"><strong>${label}</strong><span>${key}@${domain}</span></a>`
  )
  .join('')}</div></details>
<div class="socials">${socialLinks()}</div>
</section>`
