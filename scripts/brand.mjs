import { chromium } from 'playwright'
import sharp from 'sharp'
import { resolve } from 'node:path'
import { crew, tagline } from '../src/content/copy.js'
import { privacy, terms } from '../src/content/policies.js'
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
try {
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
  await p.route('https://brand.invalid/**', (route) => {
    let file = new URL(route.request().url()).pathname.slice(1) || 'index.html'
    if (!file.includes('.')) file += '.html'
    return route.fulfill({ path: resolve('dist', file) })
  })
  async function capture(name) {
    await p.evaluate(async () => {
      await Promise.all([...document.images].filter((img) => img.offsetWidth).map((img) => img.decode()))
      await document.fonts.ready
    })
    if (name === 'banner') {
      return sharp(await p.screenshot())
        .webp({ quality: 88, smartSubsample: true, effort: 6 })
        .toFile('art/brand/banner.webp')
    }
    await p.screenshot({ path: `public/brand/${name}.jpg`, quality: 92 })
  }

  await p.goto('https://brand.invalid/')
  await p.addStyleTag({
    content: `
      header{position:absolute;width:100%;height:108px;justify-content:center}
      header>:not(.brand),.intro>*:not(h1),.peek{display:none}
      .brand{font-size:34px}
      .hero{display:block;min-height:0}
      .intro{padding:98px 0 0}
      .intro h1{font-size:98px}
      .cast{position:absolute;inset:205px 0 auto;margin:0;clip-path:none}
    `
  })
  for (const [name, title] of Object.entries({ social: tagline, privacy: privacy.title, terms: terms.title })) {
    await p.evaluate((title) => {
      const heading = document.querySelector('.intro h1')
      const last = title.lastIndexOf(' ')
      heading.firstChild.textContent = title.slice(0, last + 1)
      heading.querySelector('em').firstChild.textContent = title.slice(last + 1)
    }, title)
    await capture(name)
  }

  await p.setViewportSize({ width: 1500, height: 500 })
  await p.addStyleTag({ content: `
    .brand{font-size:40px}
    .intro{display:none}
    .cast{top:58px}
    .cast img{height:464px;object-fit:fill}
  ` })
  await capture('banner')

  await p.setViewportSize({ width: 1200, height: 630 })
  for (const { id } of crew) {
    await p.goto('https://brand.invalid/crew/' + id)
    await p.addStyleTag({
      content: `
        header{position:absolute;top:90px;width:600px;justify-content:center}
        header>:not(.brand),footer,.profile p,.next,.back{display:none}
        .brand{font-size:32px}
        .profile{display:flex;flex-direction:row-reverse;padding:0;gap:0}
        .profile img{width:600px;height:630px;object-fit:cover;border-radius:0;clip-path:ellipse(97% 115% at 97% 50%)}
        .profile div{flex:1;text-align:center;padding-top:56px}
        .profile h1{font-size:148px;margin:0 0 37px}
        .profile h2{font:italic 50px/1 var(--taste-serif);letter-spacing:-.025em}
      `
    })
    await capture(id)
  }
} finally {
  await browser.close()
}
