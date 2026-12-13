# Lagoon Flowers

Lagoon Flowers is a florist in Mohamed Bin Zayed City, Abu Dhabi. Visitors can browse bouquets, arrangements and gift ideas, read about flower care and contact the shop to place an order.

## Pages

| Page | File |
| --- | --- |
| Home | [index.html](index.html) |
| The flowers | [flowers.html](flowers.html) |
| Bouquets | [services/bouquets.html](services/bouquets.html) |
| Arrangements | [services/arrangements.html](services/arrangements.html) |
| Flowers & gifts | [services/flowers-and-gifts.html](services/flowers-and-gifts.html) |
| Occasion flowers | [services/occasion-flowers.html](services/occasion-flowers.html) |
| How to order | [how-to-order.html](how-to-order.html) |
| Flower-care guide | [flower-care-guide.html](flower-care-guide.html) |
| Style inspiration | [style-inspiration.html](style-inspiration.html) |
| About | [about.html](about.html) |
| FAQ & ordering | [faq.html](faq.html) |
| Contact | [contact.html](contact.html) |

## Before sharing

- Have the owner confirm **[055 267 2267](tel:+971552672267)** for calls and WhatsApp. Test each page’s prefilled message on a phone.
- Confirm the shop pin in Google Maps, the **4.7** rating and the [Instagram profile](https://www.instagram.com/lagoonflowers/). Visitors ask the shop directly about opening times.
- Review the photographs with the owner. They illustrate flower styles and ordering steps. Avoid presenting them as records of specific orders, staff or customers.
- Check the [link preview](images/whatsapp-preview.jpg) in WhatsApp and repeat the mobile audits on the deployed site.

## Deploy on Vercel

Import the repository with the root as the project directory. Select **Other** for the framework, leave the install and build commands empty, and set the output directory to `.`. The site serves static files. The deployment excludes documentation, scripts, QA dependencies and reports.

The configured origin is `https://lagoon-flowers.vercel.app`. Home uses `/` and the other pages keep their `.html` paths. [404.html](404.html) uses root-relative assets at any URL depth. It carries `noindex` and stays out of [sitemap.xml](sitemap.xml).

### Change the site origin

From the repository root, pass the new HTTP or HTTPS origin without a path, credentials, query or fragment.

```sh
node scripts/set-site-url.mjs https://example.com
```

The script reads the canonical link in `index.html`. It updates the published HTML files including the service pages and 404, plus `robots.txt`, `sitemap.xml` and this README. Relative links stay intact. Repeating the command with the same origin leaves all files untouched. Redeploy after a change.

## Mobile loading

- Every photograph uses responsive WebP files with width, height, alt text, `srcset` and `sizes`. The browser preloads the matching hero with high priority. Home switches to the wide worktable photo at 768px.
- Images below the hero load lazily and decode asynchronously.
- The site preloads three local WOFF2 subsets with `font-display: swap`. The Arabic subset preserves the joined shop name on Contact and in the footer.
- Pages share a single stylesheet, [site.css](site.css), and defer [site.js](site.js).

## Local verification

Use Node.js, Chrome, Hallmark and Python 3 with Pillow and NumPy. The QA scripts can use the shared packages in `qa/node_modules`. For a standalone checkout, install the packages locally with `npm install --no-save --no-package-lock playwright-core puppeteer-core lighthouse chrome-launcher`.

Run from the project root.

```sh
node qa/sloplint.mjs
node qa/check.mjs
node qa/hero-contrast.mjs
node qa/hero-brightness.mjs
python3 qa/contrast.py
node qa/shots.mjs
node qa/lh.mjs
```

The scripts start their own local servers. The layout checks cover each page and the 404 at 360, 390 and 430 pixels. The screenshots in `qa/reports/shots/` show the top of each page at 390 × 844. Add `--full` to the screenshot command for more widths and full-page views.

Lighthouse runs one page at a time and writes reports to `lighthouse/` and `lighthouse-summary.md`. After deployment, use `node qa/lh.mjs --live` to test the configured origin and save the results separately in `lighthouse/live/`.
