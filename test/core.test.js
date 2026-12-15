import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import mail from '../src/workers/email.js'
import web from '../src/workers/site.js'
import { aliases, domain } from '../src/content/contacts.js'

const recipients = ['a@example.com', 'b@example.com', 'c@example.com']
const env = { RECIPIENTS: JSON.stringify(recipients) }
test('each configured address forwards to all three destinations', async () => {
  for (const name of aliases) {
    const sent = []
    await mail.email({ to: name.toUpperCase() + '@' + domain, forward: (to) => sent.push(to) }, env)
    assert.deepEqual(sent, recipients)
  }
})
test('other aliases and domains are rejected', async () => {
  for (const to of ['other@' + domain, 'hello@example.com']) {
    assert.equal(await mail.email({ to, setReject: () => true }, env), true)
  }
})
test('a failure does not prevent the following deliveries', async (t) => {
  t.mock.method(console, 'error', () => {})
  const sent = []
  await mail.email(
    {
      to: 'hello@' + domain,
      async forward(to) {
        if (to === recipients[1]) throw Error()
        sent.push(to)
      }
    },
    env
  )
  assert.deepEqual(sent, [recipients[0], recipients[2]])
  await assert.rejects(
    mail.email(
      {
        to: 'hello@' + domain,
        async forward() {
          throw Error()
        }
      },
      env
    )
  )
})
test('public files contain no personal destinations', () => {
  for (const filename of readdirSync('dist', { recursive: true })) {
    if (/\.(js|css|txt|md|html|svg|xml|json)$/.test(filename)) {
      assert.doesNotMatch(readFileSync('dist/' + filename, 'utf8'), /gmail\.com/i)
    }
  }
})
test('www redirect retains path and query', async () => {
  const res = await web.fetch(new Request('https://www.' + domain + '/terms?src=link'))
  assert.equal(res.headers.get('location'), 'https://' + domain + '/terms?src=link')
})
test('Markdown page selection', async () => {
  for (const [path, accept, expected] of [
    ['/', 'text/markdown', '/llms.txt'],
    ['/terms', 'text/markdown', '/terms.md'],
    ['/privacy', 'text/html, text/markdown;q=0', '/privacy'],
    ['/', 'text/html', '/']
  ]) {
    const res = await web.fetch(new Request('https://' + domain + path, { headers: { accept } }), {
      ASSETS: { fetch: (req) => new Response(new URL(req.url).pathname) }
    })
    assert.equal(await res.text(), expected)
  }
})

test('every sitemap page has a title, canonical, Markdown, and share image', () => {
  const paths = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1])
  )
  assert.equal(paths.length, 6)
  const titles = new Set()
  for (const url of paths) {
    const page = readFileSync('dist' + (url.pathname === '/' ? '/index' : url.pathname) + '.html', 'utf8')
    assert.ok(page.includes('rel="canonical" href="' + url.href + '"'))
    titles.add(page.match(/<title>(.+?)<\/title>/)[1])
    const preview = new URL(page.match(/property="og:image" content="(.*?)"/)[1])
    assert.ok(readFileSync('dist' + preview.pathname).length)
    const md = readFileSync(
      'dist' + page.match(/rel="alternate" type="text\/markdown" href="(.*?)"/)[1],
      'utf8'
    )
    assert.doesNotMatch(page + md, /AudioContext|Sound off|gaming|technology &|\bgames?\b|\bsoftware\b/i)
  }
  assert.equal(titles.size, paths.length)
})

test('display copy is unpunctuated and profiles have no portrait downloads', () => {
  const home = readFileSync('dist/index.html', 'utf8')
  const headings = [...home.matchAll(/<h[12][^>]*>(.*?)<\/h[12]>/g)]
  assert.equal(headings.length, 5)
  for (const [, text] of headings) assert.doesNotMatch(text.replace(/<[^>]*>/g, ''), /\.$/)
  for (const file of readdirSync('dist/crew')) {
    const content = readFileSync('dist/crew/' + file, 'utf8')
    assert.doesNotMatch(content, /download|save portrait|\[portrait\]/i)
  }
})
