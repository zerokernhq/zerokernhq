import {chromium} from 'playwright'
import {resolve} from 'node:path'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
try{
 const p=await browser.newPage({viewport:{width:1200,height:630}, reducedMotion:'reduce'})
 await p.route("https://brand.invalid/**",route=>{
   const file=new URL(route.request().url()).pathname.slice(1)||'index.html'
   return route.fulfill({path:resolve('dist',file)})
 })
 await p.goto('https://brand.invalid/')
 await p.addStyleTag({content:'.hero{min-height:630px} nav, .pill, .controls, .mobile{display:none!important}.intro{margin-left:6vw;padding-bottom:110px} .intro h1{font-size:114px}.intro p{display:none}.scene{--h:98cqh}.brand{font-size:33px}header{height:120px}.scene:after{background:none}'})
 await p.evaluate(()=>document.fonts.ready)
 await p.screenshot({path:'public/brand/social.jpg',quality:94})
 await p.setViewportSize({width:1500,height:500})
 await p.addStyleTag({content:'.hero{min-height:500px}.scene{--h:100cqh}.scene img{object-fit:cover;width:100%;height:100%;object-position:50% 55%;mask-image:none}.brand{font-size:26px}header{height:100px;padding-left:22vw}.intro{margin-left:22vw;padding-bottom:140px}.intro h1{font-size:96px}.scene{background-size:100% 100%}.scene img{width:73%;mask-image:linear-gradient(to right,transparent,#000 25%)}'})
 await p.screenshot({path:'public/brand/banner.png'})
}finally{await browser.close()}
