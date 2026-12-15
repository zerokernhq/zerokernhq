import { crew } from '../content/copy.js'
import { domain } from '../content/contacts.js'

const pages = new Set(['/', '/privacy', '/terms', ...crew.map((c) => '/crew/' + c.id)])

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.hostname === 'www.' + domain) {
      url.hostname = domain
      url.protocol = 'https:'
      return Response.redirect(url.href, 308)
    }
    const negotiate = pages.has(url.pathname)
    if (
      negotiate &&
      request.headers
        .get('accept')
        ?.split(',')
        .some((type) => /^text\/markdown(?:\s*;|$)/i.test(type.trim()) && !/;\s*q=0(?:\.0*)?\s*$/.test(type))
    ) {
      url.pathname = url.pathname === '/' ? '/llms.txt' : url.pathname + '.md'
    }
    const asset = await env.ASSETS.fetch(new Request(url, request))
    const response = new Response(asset.body, asset)
    const h = response.headers
    if (negotiate) {
      h.append('Vary', 'Accept')
      h.set(
        'Link',
        '</llms.txt>; rel="describedby"; type="text/plain", </organization.json>; rel="alternate"; type="application/json"'
      )
      if (url.pathname === '/llms.txt' || url.pathname.endsWith('.md'))
        h.set('Content-Type', 'text/markdown; charset=utf-8')
    }
    h.set('X-Content-Type-Options', 'nosniff')
    h.set('Referrer-Policy', 'strict-origin-when-cross-origin')
    h.set(
      'Content-Security-Policy',
      "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'none'"
    )
    h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
    return response
  }
}
