# ZeroKernHQ

[zerokernhq.tech](https://zerokernhq.tech) uses separate Cloudflare Workers for the website and inbound mail.

## Development

Use Node 24 and run `npm ci`. Run `npm test` to build the site and test the generated pages, Worker responses and mail forwarding. Start the local Worker with `npm run dev`.

Run `npm run test:browser -- http://localhost:8787` against the local Worker. Omit the URL to check production. Use `npx playwright install chromium` or point `CHROME_PATH` at an existing Chromium binary.

Deploy the site with `npm run deploy` using Wrangler authenticated to the account that owns the zone. The www hostname redirects to the apex. Cloudflare enforces HTTPS.

## Project layout

| Directory | Contents |
| --- | --- |
| `src/content` | Site copy, profiles, contacts and policies |
| `src/templates` | Shared layout, navigation and home page |
| `src/workers` | Site and mail handlers |
| `public` | Styles, navigation script, icons, share cards and responsive images |
| `art` | Original artwork and social assets kept outside the site |
| `scripts` | Site build, artwork exports and mail routing setup |
| `test` | Node and browser checks |
| `taste/zerokernhq` | Editable brand guide |
| `dist` | Generated site, rebuilt on every build |

The build creates the sitemap, organization JSON and Markdown pages. All six pages support `Accept: text/markdown`. The home page also has a static copy at `/llms.txt`.

## Mail

Public contacts and forwarding aliases live in `src/content/contacts.js`. Catch-all routing is off. The mail Worker reads the verified destinations from a JSON array stored in the `RECIPIENTS` secret. Use `npx wrangler secret put RECIPIENTS --config mail.jsonc` to update it.

Deploy a handler change with `npx wrangler deploy --config mail.jsonc`. Run `node scripts/routes.js` to add missing rules through the Cloudflare CLI. Review obsolete rules in Cloudflare before removing them. Use a company sender identity for replies to keep personal addresses private.

## Brand

The short bio is **Odd ideas welcome**

Run `npm run art` to export the site images and profile marks, then `npm run brand` to refresh share cards and the banner. Open `taste/zerokernhq/index.html` after building. The square icon lives in `public/brand`. The circular icon and banner live in `art/brand`.
