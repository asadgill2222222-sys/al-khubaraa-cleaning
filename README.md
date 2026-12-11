# Al Khubaraa Cleaning Services

A static website for home and apartment cleaning, deep cleaning and office cleaning in Ajman.

## Pages

- `about.html`
- `clean-spaces.html`
- `contact.html`
- `faq.html`
- `how-we-clean.html`
- `index.html`
- `room-by-room.html`
- `services/deep-cleaning.html`
- `services/home-apartment-cleaning.html`
- `services/office-cleaning.html`
- `services.html`

## Deployment

Import the repository root into Vercel using the Other preset. Leave install and build commands empty and use `.` as the output directory. Vercel serves `404.html` for missing pages.

The site origin is `https://al-khubaraa-cleaning.vercel.app`. To change it, run the command below from the root and redeploy. It updates canonical and social URLs, crawler files and this document.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile loading and verification

Photographs use responsive WebP files with srcset, sizes, width and height. Each photo hero and its matching responsive preload have high fetch priority. Images below the hero load lazily with asynchronous decoding. The single stylesheet uses self-hosted WOFF2 fonts with font-display swap. Pages preload the fonts used above the fold. The site script is deferred.

With Chrome and the shared QA dependencies available, run `node qa/check.mjs`, `node qa/sloplint.mjs` and `node qa/lh.mjs` from the repository root. Lighthouse records mobile performance and layout shift for each content page.

## Contact and photography

The owner still needs to confirm the WhatsApp number **050 240 8068**. The Google rating could not be read live, so the closing section shows no star rating and links to “Read our reviews on Google”. Images labelled “Style inspiration” illustrate rooms and do not depict the client's work.
