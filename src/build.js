import {cpSync,readFileSync,writeFileSync,rmSync,mkdirSync} from 'node:fs'
import {domain,roles} from './contacts.js'
import {privacy,terms} from './policies.js'
import {tagline,intro,story,crew} from './copy.js'

const base='https://'+domain
const socials=[
 ['X','x','https://x.com/zerokernhq'],
 ['Instagram','instagram','https://www.instagram.com/zerokernhq/'],
 ['GitHub','github','https://github.com/zerokernhq']
]
const desc='ZeroKernHQ is an independent studio. Meet Pip, Fizz and Mote, read how we work, or send us the idea you keep coming back to.'
const data={
 '@context':'https://schema.org','@type':'Organization','@id':base+'/#organization',name:'ZeroKernHQ',url:base+'/',
 alternateName:'ZeroKern HQ',slogan:tagline,description:desc,logo:base+'/brand/square.png',sameAs:socials.map(s=>s[2]),
 email:'hello@'+domain,contactPoint:Object.entries(roles).slice(0,9).map(([name,contactType])=>({'@type':'ContactPoint',contactType,email:name+'@'+domain}))
}
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
mkdirSync('dist/crew')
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
const brand='<a class="brand" href="/" aria-label="ZeroKernHQ home"><img src="/brand/mark.svg" width="43" height="43" alt="">ZeroKern<sup>HQ</sup></a>'
const socialLinks=(full=false)=>socials.map(([label,id,href])=>`<a aria-label="${label}" href="${href}" target="_blank" rel="noopener noreferrer">${icon('brand-'+id)}${full?label+icon('arrow-up-right'):''}</a>`).join('')
const sections='<a href="/#studio">Our studio</a><a href="/#crew">The crew</a>'
const header=`<header class="frame flex items-center justify-between">${brand}
<nav aria-label="Main">${sections}<details><summary>Socials ${icon('chevron-down')}</summary><div>${socialLinks(true)}</div></details></nav>
<a href="/#contact" class="pill">Get in touch ${icon('arrow-up-right')}</a>
<details class="mobile"><summary aria-label="Menu">${icon('menu-2')}${icon('x')}</summary><div>${sections}<a href="/#contact">Get in touch</a>${socialLinks(true)}</div></details>
</header>`
const footer=`<footer class="frame flex flex-wrap items-center justify-between gap-6">${brand}
<div class="flex gap-6"><a href="/privacy">Privacy policy</a><a href="/terms">Terms &amp; conditions</a></div><span>© 2026 ZeroKernHQ</span></footer>`
const paths=[]
function page(path,title,description,content,image='social',alt='The ZeroKernHQ crew, Pip, Fizz and Mote'){
 const missing=path==='/404'
 if(!missing) paths.push(path)
 const meta=missing?'<meta name="robots" content="noindex">':`
<link rel="canonical" href="${base+path}"><link rel="alternate" type="text/markdown" href="${path==='/'?'/llms.txt':path+'.md'}">
<meta property="og:site_name" content="ZeroKernHQ"><meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:url" content="${base+path}">
<meta property="og:description" content="${description}"><meta property="og:image" content="${base}/brand/${image}.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@zerokernhq">
<script type="application/ld+json">${JSON.stringify([data,{'@context':'https://schema.org','@type':path==='/'?'WebSite':'WebPage',name:path==='/'?'ZeroKernHQ':title,url:base+path,description,publisher:{'@id':data['@id']}}])}</script>`
 write(path==='/'?'index.html':path.slice(1)+'.html',`<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><meta name="theme-color" content="#f9f6f2">
<link rel="icon" href="/favicon.svg"><link rel="apple-touch-icon" href="/brand/square.png">
<link rel="preload" as="font" type="font/woff2" href="/sans.woff2" crossorigin>
${path==='/'?'<link rel="preload" as="font" type="font/woff2" href="/serif.woff2" crossorigin>':''}
<link rel="stylesheet" href="/site.css">${meta}<script type="module" src="/site.js"></script></head>
<body>${header}<main>${content}</main>${footer}</body></html>`)
}
const underline=`<svg class="stroke" viewBox="0 0 365 28" fill="none" aria-hidden="true"><path d="M3 23Q127 -5 351 7C361 8 363 12 359 13Q270 11 164 24Q150 25 161 21Q204 12 283 9Q145 7 6 26Z" fill="currentColor"/></svg>`
const eyes='<span class="eyes" aria-hidden="true"><i></i><i></i></span>'
const home=`<section class="hero" aria-labelledby="title">
<div class="intro">
<h1 id="title">Odd ideas <em>welcome.${underline}</em></h1>
<p>${intro}</p>
<a href="#crew" class="pill">${eyes} Meet the crew</a>
</div>
<div class="cast">
<picture><source media="(max-width: 700px)" srcset="/pocket.avif" width="824" height="824">
<img src="/crew.avif" srcset="/crew-small.avif 1440w, /crew.avif 2042w" sizes="100vw" width="2042" height="770" alt="Pip and three-eyed Mote crowd around a spiky orange Fizz" fetchpriority="high"></picture>
${crew.map(c=>`<a class="peek ${c.id}" href="/crew/${c.id}" aria-label="Meet ${c.name}"><span>${c.name} ${icon('arrow-up-right')}</span></a>`).join('')}
</div>
</section>
<section id="studio" class="chapter">
<h2>Our studio</h2>
<p class="lead">${story[0]}</p><p>${story[1]}</p>
</section>
<section id="crew" class="chapter frame">
<h2>Meet the <em>crew.</em></h2>
<div class="portraits">${crew.map(c=>`<a href="/crew/${c.id}"><figure><div><img src="/${c.id}.avif" srcset="/${c.id}-small.avif 460w, /${c.id}.avif 760w" sizes="(max-width:700px) min(89vw,420px), 29vw" width="760" height="760" loading="lazy" alt="${c.alt}"></div><figcaption><h3>${c.name} ${icon('arrow-up-right')}</h3><p>${c.line}</p></figcaption></figure></a>`).join('')}</div>
</section>
<section id="contact" class="chapter frame">
<h2>Get in <em>touch.</em></h2>
<a class="email" href="mailto:hello@${domain}">hello@${domain}${icon('arrow-up-right')}</a>
<details class="inboxes"><summary>More contacts ${icon('chevron-down')}</summary>
${Object.entries(roles).slice(1,9).map(([key,label])=>`<div><span>${label}</span><a href="mailto:${key}@${domain}">${key}@${domain}${icon('arrow-up-right')}</a></div>`).join('')}</details>
<div class="socials">${socialLinks()}</div>
</section>`
page('/','ZeroKernHQ | '+tagline,desc,home)
for(const [i,c] of crew.entries()){
 const next=crew[(i+1)%crew.length]
 page('/crew/'+c.id,c.name+' | The ZeroKernHQ crew',`Meet ${c.name}, our ${c.role.toLowerCase()}. ${c.line} Download a portrait or meet the rest of the ZeroKernHQ crew.`,
 `<article class="profile frame"><img src="/${c.id}.avif" alt="${c.alt}" width="760" height="760" fetchpriority="high">
 <div><a class="back" href="/#crew">${icon('arrow-left')} The crew</a>
 <h1>${c.name}</h1><h2>${c.role}</h2><p>${c.bio}</p>
 <div class="links"><a class="pill" href="/brand/${c.id}.png" download="ZeroKernHQ-${c.name}.png">Save portrait ${icon('download')}</a>
 <a href="/crew/${next.id}">Meet ${next.name} ${icon('arrow-right')}</a></div></div></article>`,c.id,c.alt)
 write('crew/'+c.id+'.md',`# ${c.name}\n\n${c.role} at ZeroKernHQ\n\n${c.line}\n\n${c.bio}\n\n[Portrait](${base}/brand/${c.id}.png)\n\n[The crew](${base}/#crew)\n`)
}
for(const [key,{title,sections}] of Object.entries({privacy,terms})){
 const date='Effective December 15, 2026'
 const body=sections.map(([h,p])=>`<h2>${h}</h2><p>${p.replace(/\w+@zerokernhq\.tech/g,'<a href="mailto:$&">$&</a>')}</p>`).join('')
 page('/'+key,title+' | ZeroKernHQ',key==='privacy'?'How ZeroKernHQ handles site visits and email, which providers we use and how to contact us about your data.':'Read the terms for using the ZeroKernHQ website, sharing our work and requesting permission to reuse our name and artwork.',`<article class="document"><h1>${title}</h1><p>${date}</p>${body}</article>`)
 write(key+'.md','# '+title+' | ZeroKernHQ\n\n'+date+'\n\n'+sections.map(([h,p])=>'## '+h+'\n\n'+p).join('\n\n'))
}
page('/404','Page not found | ZeroKernHQ','Page not found','<div class="document"><h1>Page not found</h1><p><a href="/">Back to ZeroKernHQ</a></p></div>')
write('organization.json',JSON.stringify(data,null,2))
write('llms.txt',`# ZeroKernHQ

> ${tagline} ${intro}

${story.join('\n\n')}

## Studio mascots

${crew.map(c=>'- ['+c.name+']('+base+'/crew/'+c.id+'.md) · '+c.role).join('\n')}

## Contact

${data.contactPoint.map(c=>'- '+c.contactType+' · '+c.email).join('\n')}

## Official links

- [Website](${base}/)
${socials.map(([name,,url])=>'- ['+name+']('+url+')').join('\n')}
- [Organization data](${base}/organization.json)
- [Privacy policy](${base}/privacy.md)
- [Terms](${base}/terms.md)
`)
write('robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n')
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>'  <url><loc>'+base+path+'</loc></url>').join('\n')+'\n</urlset>\n')
