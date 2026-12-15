import { domain, aliases } from '../src/content/contacts.js'
import { execFileSync } from 'node:child_process'

function routing(...args) {
  return JSON.parse(
    execFileSync('npx', ['--yes', 'cf', 'email-routing', 'rules', ...args, '--zone', domain], {
      encoding: 'utf8'
    })
  )
}
const rules = routing('list-account', '--per-page', '100')
for (const name of aliases) {
  const value = name + '@' + domain
  const rule = rules.find((r) => r.matchers.some((m) => m.value === value))
  if (rule) {
    if (!rule.enabled || rule.actions[0]?.value?.[0] !== 'zerokernhq-mail')
      throw Error('Check existing rule for ' + name)
    continue
  }
  const result = routing(
    'create',
    '--body',
    JSON.stringify({
      name: 'ZeroKernHQ ' + name,
      actions: [{ type: 'worker', value: ['zerokernhq-mail'] }],
      matchers: [{ type: 'literal', field: 'to', value }],
      enabled: true
    })
  )
  console.log(name, result.enabled)
}
