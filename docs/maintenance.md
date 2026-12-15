# Site maintenance

## Run locally

This repo powers [zerokernhq.tech](https://zerokernhq.tech). Node.js builds the pages from HTML templates, CSS and JavaScript. Separate Cloudflare Workers serve the site and route incoming email.

With **Node.js 24** installed, run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:8787](http://localhost:8787). Restart the dev command after editing templates or content to rebuild the pages.

## Make a change

| What you want to change | Where to start |
| --- | --- |
| Studio copy and crew profiles | [copy.js](../src/content/copy.js) |
| Products and social links | [studio.js](../src/content/studio.js) |
| Public email addresses | [contacts.js](../src/content/contacts.js) |
| Pages, navigation and link previews | [Templates](../src/templates/) |
| Styling and interactions | [site.css](../public/site.css) and [site.js](../public/site.js) |

## Check your work

Run `npm test` to build the site and check the pages, share images, redirects and email routing. The mail tests use example addresses.

To check navigation and responsive layouts, keep the local server running and open a second terminal. Install Chromium once, then run the browser tests.

```sh
npx playwright install chromium
npm run test:browser -- http://localhost:8787
```

## Build and preview

Run `npm run build` to recreate `dist/` from [the templates](../src/templates/), [site content](../src/content/) and [public assets](../public/). Edit the sources because each build replaces the output directory.

The build also generates the sitemap, organization data and Markdown pages. Each public page accepts `Accept: text/markdown`. The homepage Markdown is also available at [llms.txt](https://zerokernhq.tech/llms.txt).

## Update the artwork

Keep original artwork in [art](../art/). Run `npm run art` after changing the artwork or the brand mark. Run `npm run brand` after changing a portrait, page title or tagline to refresh the share images and README banner. The brand script uses Playwright Chromium. Install it with `npx playwright install chromium` or set `CHROME_PATH` to your Chromium executable.

After building, open the [brand guide](../taste/zerokernhq/index.html) locally. The README banner and round profile icon use WebP in [art/brand](../art/brand/). A PNG copy of the profile icon is available for social uploads. The site uses a lossless WebP logo, a 180 px PNG Apple touch icon and JPEG link previews in [public/brand](../public/brand/).

## Deploy the website

Run `npm test` and review the generated changes. With Wrangler authenticated to the Cloudflare account that owns the domain, run `npm run deploy`. The [site Worker](../src/workers/site.js) redirects www to the apex domain. Run `npm run test:browser` without a URL to check production.

## Maintain email routing

Founder addresses use individual forwarding rules in Cloudflare Email Routing. Keep them out of the shared Worker and the public contact list.

Public aliases live in [contacts.js](../src/content/contacts.js). The [email Worker](../src/workers/email.js) reads a JSON array of verified destinations from the Cloudflare secret `RECIPIENTS`. Keep personal addresses out of source files, commits, issues and logs.

- Update destinations with `npx wrangler secret put RECIPIENTS --config mail.jsonc`.
- Deploy email handler changes with `npx wrangler deploy --config mail.jsonc`.
- Run `node scripts/routes.js` to create missing alias rules through the Cloudflare CLI. Review obsolete rules separately. Catch-all routing stays off.

Use a company address when replying to forwarded mail.
