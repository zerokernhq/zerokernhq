import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {crew} from './copy.js'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try {
 const p=await browser.newPage({reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 p.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
 const base=process.argv[2] || 'https://zerokernhq.tech'
 const checkWidth=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),p.url())
 await p.goto(base)
 await p.evaluate(()=>document.fonts.ready)
 await p.locator('nav summary').click()
 assert.equal(await p.locator('nav details a:visible').count(),3)
 await p.keyboard.press('Escape')
 assert.equal(await p.locator('nav details a:visible').count(),0)
 for(const [width,height] of [[1920,1080],[1280,720],[1024,768],[768,1024],[430,932],[390,844],[375,667],[320,640]]){
   await p.setViewportSize({width,height})
   await checkWidth()
   await p.locator('.cast img').evaluate(img=>img.decode())
   assert.match(await p.locator('.cast img').evaluate(img=>img.currentSrc),width<=700?/pocket\.avif$/:/crew(-small)?\.avif$/)
 }
 await p.locator('.intro a').click()
 assert.equal(new URL(p.url()).hash,'#crew')
 await p.locator('.portraits a').first().click()
 for(const [i,c] of crew.entries()){
   await p.waitForURL('**/crew/'+c.id)
   await checkWidth()
   assert.equal(await p.locator('h1').innerText(),c.name)
   const download=p.waitForEvent('download')
   await p.locator('a[download]').click()
   assert.equal(await (await download).failure(),null)
   if(i<crew.length-1)await p.locator('.links a').last().click()
 }
 await p.locator('.mobile summary').click()
 await p.locator('.mobile a[href="/#contact"]').click()
 await p.waitForURL('**/#contact')
 await p.locator('.inboxes summary').click()
 assert.equal(await p.locator('a[href^="mailto:"]:visible').count(),9)
 await checkWidth()
 for(const path of ['/terms','/privacy']){
   await p.goto(base+path)
   await checkWidth()
   assert(await p.locator('main a[href^="mailto:"]').count())
 }
 assert.deepEqual(errors,[])
 console.log("Menus, portraits, downloads, contacts, policies and eight viewport sizes passed")
} finally {await browser.close()}
