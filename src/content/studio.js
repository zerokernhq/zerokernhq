import { domain, contacts } from './contacts.js'
import { tagline } from './copy.js'

export const base = 'https://' + domain
export const products = [
  {
    name: 'Tessory',
    url: 'https://tessory.design/',
    mark: '/brand/tessory.webp',
    description: 'Find and save websites, logos and app layouts in our design library'
  }
]
export const socials = [
  ['X', 'x', 'https://x.com/zerokernhq'],
  ['Instagram', 'instagram', 'https://www.instagram.com/zerokernhq/'],
  ['GitHub', 'github', 'https://github.com/zerokernhq']
]
export const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': base + '/#organization',
  name: 'ZeroKernHQ',
  alternateName: 'ZeroKern HQ',
  url: base + '/',
  slogan: tagline,
  description:
    'ZeroKernHQ is an independent studio. Meet Pip, Fizz and Mote, read how we work, or send us the idea you keep coming back to.',
  logo: base + '/brand/square.webp',
  sameAs: socials.map(([, , url]) => url),
  email: 'hello@' + domain,
  contactPoint: Object.entries(contacts).map(([name, contactType]) => ({
    '@type': 'ContactPoint',
    contactType,
    email: name + '@' + domain
  }))
}
