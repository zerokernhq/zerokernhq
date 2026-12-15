import {cpSync, readFileSync, writeFileSync,rmSync} from 'node:fs'
import {domain, roles} from './contacts.js'
import {privacy,terms} from './policies.js'

const base='https://'+domain
const socials=[
 ['X','x','https://x.com/zerokernhq'],
 ['Instagram','instagram','https://www.instagram.com/zerokernhq/'],
 ['GitHub','github','https://github.com/zerokernhq']
]
const fields=[
 ['code','Technology & AI','We build software and experiment with AI. Sometimes the whole idea is a tool that saves a few clicks on a task we do every day.'],
 ['school','Education','We take things apart to see how they work, then put them back together in tutorials and short explainers.'],
 ['device-gamepad-2','Games','A strange rule, a two-minute puzzle, a world worth getting lost in. We explore ideas by turning them into things you can play.'],
 ['movie','Clips & comedy','We make short videos about life on the internet, including the parts of building things that usually get edited out.']
]
const tagline='From zero to anything.'
const desc='An independent studio making software, games, and videos for curious people.'
const about='Zero is where we start. Kern comes from kernel, the core of an idea. HQ is the place we bring it all together.'
const data={
 '@context':'https://schema.org','@type':'Organization',name:'ZeroKernHQ',url:base+'/',
 slogan:tagline,description:desc,logo:base+'/brand/square.png',sameAs:socials.map(s=>s[2]),
 email:'hello@'+domain,contactPoint:Object.entries(roles).slice(0,9).map(([name,contactType])=>({'@type':'ContactPoint',contactType,email:name+'@'+domain}))
}
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
const write=(path,body)=>writeFileSync('dist/'+path,body)
for(const [pkg,file,out] of [
 ['@fontsource-variable/inter','inter-latin-standard-normal','sans'],
 ['@fontsource/instrument-serif','instrument-serif-latin-400-italic','serif']
]){
 cpSync('node_modules/'+pkg+'/files/'+file+'.woff2','dist/'+out+'.woff2')
 cpSync('node_modules/'+pkg+'/LICENSE','dist/'+out+'-license.txt')
}
cpSync('node_modules/@tabler/icons/LICENSE','dist/icons-license.txt')
const icon=(name)=>readFileSync('node_modules/@tabler/icons/icons/'+(name==='brand-x'?'filled/':'outline/')+name+'.svg','utf8')
 .replace('<svg','<svg aria-hidden="true"').replace('stroke-width="2"','stroke-width="1.8"')
const brand='<a class="brand" href="/" aria-label="ZeroKernHQ home"><img src="/brand/mark.svg" width="36" height="36" alt="">ZeroKern<sup>HQ</sup></a>'
const socialLinks=(full=false)=>socials.map(([label,id,href])=>`<a aria-label="${label}" href="${href}" target="_blank" rel="noopener noreferrer">${icon('brand-'+id)}${full?label+icon('arrow-up-right'):''}</a>`).join('')
const pill=(href,label,arrow="arrow-up-right")=>`<a class="pill" href="${href}">${label}${icon(arrow)}</a>`
const footer=`<footer class="frame flex flex-wrap items-center justify-between gap-6">${brand}
<div class="flex gap-6"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a></div><span>© 2026 ZeroKernHQ</span></footer>`
function page(title,path,content,description=desc){
 return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}">
<link rel="icon" href="/favicon.svg"><link rel="apple-touch-icon" href="/brand/square.png">
<link rel="canonical" href="${base+path}"><link rel="alternate" type="text/markdown" href="${path==='/'?'/llms.txt':path+'.md'}">
<link rel="preload" as="font" type="font/woff2" href="/sans.woff2" crossorigin>
<meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:url" content="${base+path}">
<meta property="og:description" content="${description}"><meta property="og:image" content="${base}/brand/social.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@zerokernhq">
<script type="application/ld+json">${JSON.stringify(data)}</script>
<link rel="stylesheet" href="/site.css"><script type="module" src="/site.js"></script></head>
<body>${content}${footer}</body></html>`
}
const scenes=['origin','drift','echo']
const sections='<a href="#about">About</a><a href="#explore">What we do</a>'
const home=`<main>
<section class="hero" aria-labelledby="title">
<div class="landscapes" aria-hidden="true">${scenes.map((s,i)=>`<div class="scene ${s}${i?'':' active'}"><img src="/${s}.webp" fetchpriority="${i?'low':'high'}" alt=""></div>`).join('')}</div>
<header class="frame flex items-center justify-between">${brand}
<nav aria-label="Main">${sections}<details class="social-menu"><summary>Socials ${icon('chevron-down')}</summary><div>${socialLinks(true)}</div></details></nav>
${pill('#contact','Get in touch')}
<details class="mobile"><summary aria-label="Menu">${icon('menu-2')}${icon('x')}</summary><div>${sections}<a href="#contact">Contact</a>${socialLinks(true)}</div></details>
</header>
<div class="intro">
<h1 id="title">From zero<br>to <em>anything.</em></h1>
<p>${desc}</p>
${pill('#explore','Explore HQ','arrow-down')}
</div>
<div class="frame controls flex items-center justify-between">
<div role="group" aria-label="Landscape" class="gallery flex items-center">
<button class="round" aria-label="Previous landscape" data-step="-1">${icon('arrow-left')}</button>
<button class="round" aria-label="Next landscape" data-step="1">${icon('arrow-right')}</button>
<span aria-live="polite" class="count tabular-nums"><span id="current">01</span><span class="sr-only" id="scene-name">Origin</span><span class="track"></span>03</span>
</div>
<div class="sound-social flex items-center"><button id="audio" aria-pressed="false" aria-label="Ambient sound"><span class="waves" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span id="sound-label">Sound off</span></button>
<div class="socials">${socialLinks()}</div></div>
</div>
</section>
<section id="about" class="frame block-section">
<h2>About ZeroKernHQ</h2>
<div><p class="statement">Every idea starts somewhere. Ours start with <em>“What if?”</em></p>
<p>${about} A question can turn into an app, a lesson, or a joke that only works as a fifteen-second clip. We follow it wherever it goes.</p></div>
</section>
<section id="explore" class="frame block-section">
<h2>What we do</h2>
<div class="fields">${fields.map(([ic,title,description],i)=>`<details name="field" ${i?'':'open'}><summary>${icon(ic)}${title}${icon('plus')}</summary><p>${description}</p></details>`).join('')}</div>
</section>
<section id="contact" class="frame block-section">
<h2>Get in touch</h2>
<div><p class="statement">What’s on <em>your mind?</em></p>
<div class="inboxes">${Object.entries(roles).slice(0,7).map(([key,label])=>`<div><span>${label}</span><a href="mailto:${key}@${domain}">${key}@${domain}${icon('arrow-up-right')}</a></div>`).join('')}</div>
<div class="socials">${socialLinks()}</div></div>
</section></main>`
write('index.html',page('ZeroKernHQ — '+tagline,'/',home))
const top=`<header class="frame flex items-center justify-between">${brand}${pill('/','Home','arrow-left')}</header>`
for (const [key,{title,sections}] of Object.entries({privacy,terms})){
 const date='Effective December 15, 2026'
 const body=sections.map(([h,p])=>`<h2>${h}</h2><p>${p.replace(/\w+@zerokernhq\.tech/g,'<a href="mailto:$&">$&</a>')}</p>`).join('')
 write(key+'.html',page(title+' — ZeroKernHQ','/'+key,`${top}<main class="document"><h1>${title}</h1><p>${date}</p>${body}</main>`,title+' for the ZeroKernHQ website.'))
 write(key+'.md','# '+title+' — ZeroKernHQ\n\n'+date+'\n\n'+sections.map(([h,p])=>'## '+h+'\n\n'+p).join('\n\n'))
}
write('404.html',page('Page not found — ZeroKernHQ','/404',top+'<main class="document"><h1>Page not found</h1><p><a href="/">Back to ZeroKernHQ</a></p></main>'))
write('organization.json',JSON.stringify(data,null,2))
write('llms.txt',`# ZeroKernHQ

> ${tagline} ${desc}

${about}

## Work

${fields.map(([,title,text])=>'- **'+title+'** — '+text).join('\n')}

## Contact

${data.contactPoint.map(c=>'- '+c.contactType+' — '+c.email).join('\n')}

## Official links

- [Website](${base}/)
${socials.map(([name,,url])=>'- ['+name+']('+url+')').join('\n')}
- [Organization data](${base}/organization.json)
- [Privacy policy](${base}/privacy.md)
- [Terms](${base}/terms.md)
`)
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
write('sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/','/privacy','/terms'].map(path=>'<url><loc>'+base+path+'</loc></url>').join('')+'</urlset>')
