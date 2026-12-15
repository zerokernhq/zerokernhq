import { readFileSync } from 'node:fs'
import { base, organization, products, socials } from '../content/studio.js'

export const icon = (name) =>
  readFileSync(`node_modules/@tabler/icons/icons/outline/${name}.svg`, 'utf8')
    .replace('<svg', '<svg aria-hidden="true"')
    .replace('stroke-width="2"', 'stroke-width="1.8"')
const xMark = '<svg aria-hidden="true" viewBox="-3 -3 30 30" fill="currentColor"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.25 6.94Zm-1.29 19.5h2.04L6.49 3.24H4.3Z"/></svg>'
const external = '<svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M3 13 13 3M4 3h9v9"/></svg>'
const brand =
  '<a class="brand" draggable="false" href="/#top" aria-label="ZeroKernHQ home"><img draggable="false" src="/brand/mark.svg" width="43" height="43" alt="">ZeroKern<sup>HQ</sup></a>'
export const socialLinks = (full = false) =>
  socials
    .map(
      ([label, id, href]) =>
        `<a aria-label="${label}" href="${href}" target="_blank" rel="noopener noreferrer">${id === 'x' ? xMark : icon('brand-' + id)}${full && id !== 'x' ? label : ''}</a>`
    )
    .join('')

const productList = `<ul class="products">${products
  .map(
    ({ name, url, mark, description }) => `<li>
      <a class="product" draggable="false" href="${url}" target="_blank" rel="noopener noreferrer">
        <img draggable="false" src="${mark}" width="34" height="34" alt="" loading="lazy">
        <span>${name}</span>
        <small>${description}</small>
        ${external}
      </a>
    </li>`
  )
  .join('')}</ul>`
const sections = '<a href="/#studio">Our studio</a><a href="/#crew">The crew</a>'
const header = `<header id="top" class="frame">
  ${brand}
  <nav class="desktop" aria-label="Main">
    ${sections}
    <details name="navigation"><summary>Products ${icon('chevron-down')}</summary><div class="dropdown">${productList}</div></details>
    <details name="navigation"><summary>Socials ${icon('chevron-down')}</summary><div class="dropdown networks">${socialLinks(true)}</div></details>
  </nav>
  <a href="/#contact" class="contact-link">${icon('mail')} Get in touch</a>
  <button class="menu-toggle" aria-label="Open menu" aria-controls="menu" aria-expanded="false"></button>
  <div id="menu" hidden>
    <nav aria-label="Mobile">
      <a href="/#top">Home</a>
      ${sections}
      <a href="/#contact"><em>Get in touch</em></a>
    </nav>
    <section aria-labelledby="menu-products">
      <h2 id="menu-products">Products</h2>
      ${productList}
    </section>
    <div class="socials">${socialLinks()}</div>
    <img draggable="false" src="/mascots/peace.avif" alt="" width="600" height="600" loading="lazy">
  </div>
</header>`
const footer = `<footer class="frame">${brand}
  <div><a href="/privacy">Privacy policy</a><a href="/terms">Terms &amp; conditions</a></div>
  <span>© 2026 ZeroKernHQ</span>
</footer>`

export function layout(
  path,
  title,
  description,
  content,
  image = 'social',
  alt = 'ZeroKernHQ — Odd ideas welcome, with Pip, Fizz and Mote'
) {
  const shareImage = `${base}/brand/${image}.jpg?v=2`
  const meta = path === '/404'
    ? '<meta name="robots" content="noindex">'
    : `
<link rel="canonical" href="${base + path}"><link rel="alternate" type="text/markdown" href="${path === '/' ? '/llms.txt' : path + '.md'}">
<meta property="og:site_name" content="ZeroKernHQ"><meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:url" content="${base + path}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${shareImage}"><meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${alt}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:site" content="@zerokernhq">
<meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${shareImage}"><meta name="twitter:image:alt" content="${alt}">
<script type="application/ld+json">${JSON.stringify([organization, { '@context': 'https://schema.org', '@type': path === '/' ? 'WebSite' : 'WebPage', name: path === '/' ? 'ZeroKernHQ' : title, url: base + path, description, image: shareImage, publisher: { '@id': organization['@id'] } }])}</script>`
  const localLinks = (html) => path === '/' ? html.replaceAll('href="/#', 'href="#') : html
  return `<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${description}"><meta name="theme-color" content="#f9f6f2">
<link rel="icon" href="/favicon.svg"><link rel="apple-touch-icon" sizes="180x180" href="/brand/square.png">
<link rel="preload" as="font" type="font/woff2" href="/sans.woff2" crossorigin>
${path === '/' ? '<link rel="preload" as="font" type="font/woff2" href="/serif.woff2" crossorigin>' : ''}
<link rel="stylesheet" href="/site.css">${meta}<script type="module" src="/site.js"></script></head>
<body>${localLinks(header)}<main>${content}</main>${localLinks(footer)}</body></html>`
}
