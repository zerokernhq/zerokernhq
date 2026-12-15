import {chromium} from 'playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
 const p=await browser.newPage({reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
 const base=process.argv[2] || 'https://zerokernhq.tech'
 await p.goto(base)
 await p.evaluate(()=>document.fonts.ready)
 await p.getByRole('button',{name:'Previous landscape'}).click()
 assert.equal(await p.locator('#current').innerText(),'03')
 await p.getByRole('button',{name:'Next landscape'}).click()
 assert.equal(await p.locator('#current').innerText(),'01')
 await p.locator('#audio').click()
 await p.waitForSelector('[aria-pressed=true]')
 await p.locator('#audio').click()
 await p.waitForSelector('[aria-pressed=false]')
 await p.locator('nav summary').click()
 assert.equal(await p.locator('nav details a:visible').count(),3)
 await p.keyboard.press("Escape")
 assert.equal(await p.locator('nav details a:visible').count(),0)
 await p.getByText("Explore HQ").click()
 await p.locator(".fields summary").nth(2).click()
 assert.equal(await p.locator(".fields [open] summary").innerText(),'Games')
 assert.equal(await p.locator('a[href^="mailto:"]').count(),7)
 for(const [width,height] of [[1920,1080],[1280,720],[1024,768],[768,1024],[430,932],[390,844],[375,667],[320,640]]){
   await p.setViewportSize({width,height})
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),String(width))
 }
 await p.locator(".mobile summary").click()
 await p.locator('.mobile a[href="#contact"]').click()
 assert.equal(new URL(p.url()).hash,'#contact')
 for(const path of ['/terms','/privacy']){
   await p.goto(base+path)
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),path)
   assert(await p.locator('main a[href^="mailto:"]').count())
 }
 assert.deepEqual(errors,[])
 console.log("Live navigation, layouts, contacts, audio, menus and gallery passed")
} finally {await browser.close()}
