# ZeroKernHQ

[zerokernhq.tech](https://zerokernhq.tech) runs on a Cloudflare Worker with static assets. A separate Worker delivers incoming email. The public site has no personal inbox addresses or access to those secrets.

## Site

Use Node 24 and run `npm ci`, `npm run build`, and `npm test`. Run `npm run dev` for local development. Run `npm run deploy` with Wrangler authenticated to the account that owns the zone. This updates the site and its two custom domains. The www hostname redirects to the apex. Always Use HTTPS is enabled at zone level.

Run `node src/check.mjs` to check production, or supply a local origin as the first argument. It uses Playwright Chromium. Set CHROME_PATH to use an installed Chrome binary.

The build writes HTML, a sitemap, an organization profile in JSON-LD, and a Markdown guide at /llms.txt. Requests with Accept set to text/markdown also work on the homepage and legal pages. The agent interface is read-only.

## Mail

The exact addresses are listed in src/contacts.js. Catch-all routing is off. The zerokernhq-mail Worker uses a RECIPIENTS secret containing a JSON array of verified destination addresses. Update it through `npx wrangler secret put RECIPIENTS --config mail.jsonc`. Keep the array out of source control. To deploy a handler change, run `npx wrangler deploy --config mail.jsonc`. Use `node src/routes.js` to add new rules via the authenticated Cloudflare CLI. Review removed aliases in Cloudflare manually.

Forwarding is inbound only. Before sending replies, use a company sender identity to avoid exposing a personal From address. Delivery failures are isolated by recipient. Check the Cloudflare Email Routing activity log for delivery results.

## Identity

Use **From zero to anything.** for the short bio. The source mark and 1024 px profile images are in public/brand. The square suits platforms that apply their own circular crop. The circle has transparent corners. The banner is 1500 × 500. The 1200 × 630 image is for link previews.

After building, open taste/zerokernhq/index.html for the editable brand guide. Run `node src/art.js` to export the profile images, favicon and WebP files from the source art. Run `node src/brand.mjs` after a build to capture the banner and social card. Build again to include the updated files in the next deployment.

Check the policy text in src/policies.js against the company’s jurisdiction, data handling and retention practices when they change.
