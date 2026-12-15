import {domain, roles} from './contacts.js'

export default {
  async email(message, env) {
    const address = message.to.toLowerCase()
    if (!Object.keys(roles).some(key => address === key + '@' + domain)) {
      return message.setReject("Unknown recipient")
    }
    const destinations = new Set(JSON.parse(env.RECIPIENTS))
    let delivered = 0
    for (const destination of destinations) {
      try {
        await message.forward(destination)
        delivered++
      } catch {
        // Isolate failures, including destinations still awaiting verification.
        console.error("Forwarding failed for one destination")
      }
    }
    if (!delivered) throw new Error("No destination accepted mail")
  }
}
