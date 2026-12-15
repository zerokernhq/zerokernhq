import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { crew } from '../src/content/copy.js'
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
try {
  const p = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
  await p.route('https://brand.invalid/**', (route) => {
    let file = new URL(route.request().url()).pathname.slice(1) || 'index.html'
    if (!file.includes('.')) file += '.html'
    return route.fulfill({ path: resolve('dist', file) })
  })
  await p.goto('https://brand.invalid/')
  await p.addStyleTag({
    content: `
 header{position:absolute;width:100%;height:90px;justify-content:center!important}
 header>:not(.brand), .pill, .intro p, .peek{display:none!important}
 .hero{height:630px;min-height:0}
 .intro{padding:83px 0 0}
 .intro h1{font-size:95px}
 .cast{margin-top:0}.cast img{height:385px}
 .brand{font-size:28px}`
  })
  await p.evaluate(() => document.fonts.ready)
  await p.screenshot({ path: 'public/brand/social.jpg', quality: 94 })
  await p.setViewportSize({ width: 1500, height: 500 })
  await p.addStyleTag({
    content: `
 .hero{height:500px;display:block}
 header{height:105px}
 .brand{font-size:40px}
 .intro{display:none}
 .cast{margin:58px 0 0}
 .cast img{height:464px;object-fit:fill}
 `
  })
  await p.screenshot({ path: 'art/brand/banner.png' })
  await p.setViewportSize({ width: 1200, height: 630 })
  for (const { id } of crew) {
    await p.goto('https://brand.invalid/crew/' + id)
    await p.addStyleTag({
      content: `
     header,footer,.profile p,.next,.back{display:none}
     .profile{display:flex;flex-direction:row-reverse;justify-content:space-between;padding:0 0 0 52px;gap:0}
     .profile img{width:630px;height:630px;border-radius:0}
     .profile h1{font-size:140px}
     .profile h2{font-size:34px}
     .profile div:before{content:"ZeroKernHQ";font-size:30px;letter-spacing:-.04em;font-weight:700}
   `
    })
    await p.evaluate(() => document.fonts.ready)
    await p.screenshot({ path: 'public/brand/' + id + '.jpg', quality: 92 })
  }
} finally {
  await browser.close()
}
