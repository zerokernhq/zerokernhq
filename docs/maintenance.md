# Site maintenance

## Build and preview

Run `npm run build` to recreate `dist/` from [the templates](../src/templates/), [site content](../src/content/) and [public assets](../public/). Edit the sources because each build replaces the output directory.

The build also generates the sitemap, organization data and Markdown pages. Each public page accepts `Accept: text/markdown`. The homepage Markdown is also available at [llms.txt](https://zerokernhq.tech/llms.txt).

## Update the artwork

Keep original artwork in [art](../art/). Run `npm run art` after changing the artwork or the brand mark. Run `npm run brand` after changing a portrait, page title or tagline to refresh the share images and README banner. The brand script uses Playwright Chromium. Install it with `npx playwright install chromium` or set `CHROME_PATH` to your Chromium executable.

After building, open the [brand guide](../taste/zerokernhq/index.html) locally. The circular icon and banner live in [art/brand](../art/brand/). The square icon and share images live in [public/brand](../public/brand/).

## Deploy the website

Run `npm test` and review the generated changes. With Wrangler authenticated to the Cloudflare account that owns the domain, run `npm run deploy`. The [site Worker](../src/workers/site.js) redirects www to the apex domain. Run `npm run test:browser` without a URL to check production.

## Maintain email routing

Public aliases live in [contacts.js](../src/content/contacts.js). The [email Worker](../src/workers/email.js) reads a JSON array of verified destinations from the Cloudflare secret `RECIPIENTS`. Keep personal addresses out of source files, commits, issues and logs.

- Update destinations with `npx wrangler secret put RECIPIENTS --config mail.jsonc`.
- Deploy email handler changes with `npx wrangler deploy --config mail.jsonc`.
- Run `node scripts/routes.js` to create missing alias rules through the Cloudflare CLI. Review obsolete rules separately. Catch-all routing stays off.

Use a company address when replying to forwarded mail.
