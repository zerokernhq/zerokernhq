import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { crew } from '../src/content/copy.js'

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH })
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  const base = process.argv[2] || 'https://zerokernhq.tech'
  const checkWidth = async () =>
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url())
  const openMenu = page.getByRole('button', { name: 'Open menu' })
  const closeMenu = page.getByRole('button', { name: 'Close menu' })
  const menu = page.locator('#menu')
  const logo = page.locator('header .brand')
  await page.goto(base)
  assert.equal(await page.locator('img, .brand, .peek, .portraits a').evaluateAll(
    (elements) => elements.some((el) => el.draggable)
  ), false)
  assert.equal(await logo.evaluate((el) => getComputedStyle(el).webkitTapHighlightColor), 'rgba(0, 0, 0, 0)')
  await page.evaluate(() => document.fonts.ready)
  assert.equal(await page.locator('#contact').evaluate((el) => getComputedStyle(el).backgroundImage), 'none')
  const checkProduct = async () => {
    const link = page.getByRole('link', { name: /Tessory/ })
    assert.equal(await link.getAttribute('href'), 'https://tessory.design/')
    assert.equal(await link.getAttribute('target'), '_blank')
    assert.match(await link.innerText(), /design library/)
    await link.locator('img').evaluate((img) => img.decode())
  }
  const products = page.locator('.desktop summary', { hasText: 'Products' })
  const socials = page.locator('.desktop summary', { hasText: 'Socials' })
  await products.hover()
  await checkProduct()
  await page.locator('.desktop .product').hover()
  await socials.hover()
  await page.locator('.networks a').last().hover()
  assert.equal(await page.locator('.desktop details a:visible').count(), 3)
  await logo.hover()
  await page.locator('.dropdown:visible').waitFor({ state: 'hidden' })
  await products.click()
  await checkProduct()
  await page.keyboard.press('Tab')
  assert(await page.locator('.desktop .product').evaluate((el) => document.activeElement === el))
  await page.keyboard.press('Escape')
  assert(await products.evaluate((el) => document.activeElement === el))
  await products.click()
  await socials.click()
  assert.equal(await page.locator('.desktop details a:visible').count(), 3)
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('.desktop details a:visible').count(), 0)

  for (const [width, height] of [
    [1920, 1080],
    [1366, 768],
    [1280, 720],
    [801, 600],
    [1024, 768],
    [768, 1024],
    [430, 932],
    [390, 844],
    [375, 667],
    [320, 640]
  ]) {
    await page.setViewportSize({ width, height })
    await checkWidth()
    const image = await page.locator('.cast img').evaluate(async (img) => {
      await img.decode()
      return img.currentSrc
    })
    assert.match(image, width <= 700 ? /pocket(-small)?\.avif$/ : /crew(-small)?\.avif$/)
    if (width > 800) {
      for (const toggle of [products, socials]) {
        await toggle.click()
        const panel = await page.locator('.dropdown:visible').boundingBox()
        assert(panel.x >= 0 && panel.x + panel.width <= width)
        assert(panel.y + panel.height <= (await page.locator('h1').boundingBox()).y)
        await page.keyboard.press('Escape')
      }
      await page.locator('.cast').evaluate((el) => el.scrollIntoView())
      const cast = await page.locator('.cast').boundingBox()
      for (const [id, x, y] of [['pip', .2, .21], ['fizz', .26, .68], ['mote', .84, .43]]) {
        await page.mouse.move(cast.x + x * cast.width, cast.y + y * cast.height)
        const label = page.locator('.peek.' + id + ' span')
        assert.equal(await label.evaluate((el) => getComputedStyle(el).opacity), '1', id)
      }
      await page.evaluate(() => scrollTo(0, 0))
      continue
    }
    assert.equal(await page.locator('header a[href$="#contact"]:visible').count(), 0)
    const position = await logo.boundingBox()
    await openMenu.click()
    assert.deepEqual(await logo.boundingBox(), position)
    const group = menu.getByRole('region', { name: 'Products' })
    assert(await group.getByRole('link', { name: /Tessory/ }).isVisible())
    assert(await menu.locator('nav a').evaluateAll((links) => links.every((link) =>
      parseFloat(getComputedStyle(link).fontSize) <= 20 && link.getBoundingClientRect().height >= 44
    )))
    await checkProduct()
    assert.equal(await menu.locator(':scope > img').getAttribute('src'), '/mascots/peace.avif')
    await menu.locator(':scope > img').evaluate((img) => img.decode())
    assert(await menu.evaluate((el) => el.scrollHeight === el.clientHeight))
    assert(await page.locator('main').evaluate((el) => el.inert))
    assert.equal(await menu.locator('nav a').count(), 4)
    assert(await closeMenu.evaluate((el) => document.activeElement === el))
    assert.equal(await menu.evaluate((el) => el.getAnimations({ subtree: true }).length), 0)
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert(await openMenu.evaluate((el) => document.activeElement === el))
  }

  const homepage = await page.locator('main').elementHandle()
  await openMenu.click()
  await logo.click()
  await menu.waitFor({ state: 'hidden' })
  assert(await homepage.evaluate((el) => el.isConnected && !el.inert))
  await page.locator('.intro a').click()
  await page.waitForURL('**/#crew')
  await page.locator('.portraits a').first().click()
  for (const [i, c] of crew.entries()) {
    await page.waitForURL('**/crew/' + c.id)
    await checkWidth()
    assert.equal(await page.locator('h1').innerText(), c.name)
    assert.equal(await page.locator('a[download]').count(), 0)
    const next = page.locator('.next')
    assert.equal(await next.getAttribute('href'), '/crew/' + crew[(i + 1) % crew.length].id)
    await next.click()
  }

  await openMenu.click()
  await menu.locator('a[href="/#contact"]').click()
  await page.waitForURL('**/#contact')
  const contacts = page.locator('.inboxes')
  const summary = contacts.locator('summary')
  await summary.click()
  assert.equal(await contacts.evaluate(el => el.getAnimations({ subtree: true }).length), 0)
  const addresses = page.locator('#contact a[href^="mailto:"]:visible')
  assert.equal(await addresses.count(), 9)
  for (const link of await addresses.all()) {
    const address = (await link.getAttribute('href')).slice('mailto:'.length)
    assert((await link.innerText()).includes(address))
  }
  await checkWidth()
  const expanded = await contacts.evaluate(el => el.offsetHeight)
  await summary.press('Enter')
  assert.equal(await addresses.count(), 1)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const collapsed = await contacts.evaluate(el => el.offsetHeight)
  for (const target of [expanded, collapsed]) {
    const initial = await contacts.evaluate(el => {
      el.querySelector('summary').click()
      return el.offsetHeight
    })
    assert.notEqual(initial, target)
    await page.waitForFunction(height => document.querySelector('.inboxes').offsetHeight === height, target)
  }
  await page.keyboard.press('Tab')
  assert(await page.locator('#contact .socials a').first().evaluate(el => el === document.activeElement))
  for (const path of ['/terms', '/privacy']) {
    await page.goto(base + path)
    await checkWidth()
    assert(await page.locator('main a[href^="mailto:"]').count())
  }
  await openMenu.click()
  assert(await menu.evaluate((el) => el.getAnimations({ subtree: true }).length > 0))
  await closeMenu.click()
  await menu.waitFor({ state: 'hidden' })
  await openMenu.click()
  await page.setViewportSize({ width: 1024, height: 768 })
  await menu.waitFor({ state: 'hidden' })
  assert.deepEqual(errors, [])
  console.log('Navigation, animations, reduced motion, profiles and ten viewport sizes passed')
} finally {
  await browser.close()
}
