import { cpSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { privacy, terms } from '../src/content/policies.js'
import { tagline, intro, story, crew } from '../src/content/copy.js'
import { base, organization, socials } from '../src/content/studio.js'
import { layout, icon } from '../src/templates/layout.js'
import { home } from '../src/templates/home.js'

rmSync('dist', { recursive: true, force: true })
cpSync('public', 'dist', { recursive: true })
mkdirSync('dist/crew')
const write = (path, body) => writeFileSync('dist/' + path, body)
for (const [pkg, file, out] of [
  ['@fontsource-variable/inter', 'inter-latin-standard-normal', 'sans'],
  ['@fontsource/instrument-serif', 'instrument-serif-latin-400-italic', 'serif']
]) {
  cpSync('node_modules/' + pkg + '/files/' + file + '.woff2', 'dist/' + out + '.woff2')
  cpSync('node_modules/' + pkg + '/LICENSE', 'dist/' + out + '-license.txt')
}
cpSync('node_modules/@tabler/icons/LICENSE', 'dist/icons-license.txt')

const paths = []
function page(path, ...args) {
  if (path !== '/404') paths.push(path)
  const file = path === '/' ? 'index' : path.slice(1)
  write(file + '.html', layout(path, ...args))
}

page('/', 'ZeroKernHQ | ' + tagline, organization.description, home)
for (const [i, c] of crew.entries()) {
  const next = crew[(i + 1) % crew.length]
  const path = '/crew/' + c.id
  const description = `Meet ${c.name}, our ${c.role.toLowerCase()}. ${c.line}.`
  page(
    path,
    c.name + ' | The ZeroKernHQ crew',
    description,
    `
    <article class="profile frame">
      <img draggable="false" src="/mascots/${c.id}.avif" alt="${c.alt}" width="760" height="760" fetchpriority="high">
      <div>
        <a class="back" href="/#crew">${icon('arrow-left')} The crew</a>
        <h1>${c.name}</h1><h2>${c.role}</h2><p>${c.bio}</p>
        <a class="pill next" href="/crew/${next.id}">Meet ${next.name} ${icon('arrow-right')}</a>
      </div>
    </article>`,
    c.id,
    `${c.name}, ${c.role} at ZeroKernHQ. ${c.alt}.`
  )
  write(
    path.slice(1) + '.md',
    `# ${c.name}\n\n${c.role} at ZeroKernHQ\n\n${c.line}\n\n${c.bio}\n\n[The crew](${base}/#crew)\n`
  )
}
for (const [key, { title, sections }] of Object.entries({ privacy, terms })) {
  const date = 'Effective December 15, 2026'
  const body = sections
    .map(
      ([h, p]) => `<h2>${h}</h2><p>${p.replace(/\w+@zerokernhq\.tech/g, '<a href="mailto:$&">$&</a>')}</p>`
    )
    .join('')
  page(
    '/' + key,
    title + ' | ZeroKernHQ',
    key === 'privacy'
      ? 'How ZeroKernHQ handles site visits and email, which providers we use and how to contact us about your data.'
      : 'Read the terms for using the ZeroKernHQ website, sharing our work and requesting permission to reuse our name and artwork.',
    `<article class="document"><h1>${title}</h1><p>${date}</p>${body}</article>`,
    key,
    `ZeroKernHQ ${title} with Pip, Fizz and Mote`
  )
  write(
    key + '.md',
    '# ' +
      title +
      ' | ZeroKernHQ\n\n' +
      date +
      '\n\n' +
      sections.map(([h, p]) => '## ' + h + '\n\n' + p).join('\n\n')
  )
}
page(
  '/404',
  'Page not found | ZeroKernHQ',
  'Page not found',
  '<div class="document"><h1>Page not found</h1><p><a href="/">Back to ZeroKernHQ</a></p></div>'
)
write('organization.json', JSON.stringify(organization, null, 2))
write(
  'llms.txt',
  `# ZeroKernHQ

> ${tagline}

${intro}

${story.join('\n\n')}

## Studio mascots

${crew.map((c) => '- [' + c.name + '](' + base + '/crew/' + c.id + '.md) · ' + c.role).join('\n')}

## Contact

${organization.contactPoint.map((c) => '- ' + c.contactType + ' · ' + c.email).join('\n')}

## Official links

- [Website](${base}/)
${socials.map(([name, , url]) => '- [' + name + '](' + url + ')').join('\n')}
- [Organization data](${base}/organization.json)
- [Privacy policy](${base}/privacy.md)
- [Terms](${base}/terms.md)
`
)
write('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + base + '/sitemap.xml\n')
write(
  'sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths.map((path) => '  <url><loc>' + base + path + '</loc></url>').join('\n') +
    '\n</urlset>\n'
)
