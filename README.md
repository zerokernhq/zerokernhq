<a href="https://zerokernhq.tech"><img src="art/brand/banner.png" width="100%" alt="ZeroKernHQ with Pip, Fizz and Mote"></a>

<h1 align="center">Odd ideas <em>welcome</em></h1>

<p align="center">
  We’re ZeroKernHQ, an independent studio that takes the group chat a little too seriously
</p>

<p align="center">
  <a href="https://zerokernhq.tech"><strong>Website</strong></a> ·
  <a href="https://tessory.design">Tessory</a> ·
  <a href="https://zerokernhq.tech/#crew">Meet the crew</a> ·
  <a href="https://x.com/zerokernhq">X</a> ·
  <a href="https://www.instagram.com/zerokernhq/">Instagram</a>
</p>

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
| Studio copy and crew profiles | [copy.js](src/content/copy.js) |
| Products and social links | [studio.js](src/content/studio.js) |
| Public email addresses | [contacts.js](src/content/contacts.js) |
| Pages, navigation and link previews | [Templates](src/templates/) |
| Styling and interactions | [site.css](public/site.css) and [site.js](public/site.js) |

## Check your work

Run `npm test` to build the site and check the pages, share images, redirects and email routing. The mail tests use example addresses.

To check navigation and responsive layouts, keep the local server running and open a second terminal. Install Chromium once, then run the browser tests.

```sh
npx playwright install chromium
npm run test:browser -- http://localhost:8787
```

See the [maintenance guide](docs/maintenance.md) for artwork, deployments and email configuration.

---

© 2026 ZeroKernHQ · [Terms](https://zerokernhq.tech/terms) · [Contact](mailto:hello@zerokernhq.tech)
