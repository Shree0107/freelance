# shreeops.com

One-page portfolio. Plain HTML, CSS and JavaScript: no framework, no build step.

```
index.html          the page
css/styles.css      all styles
js/main.js          menu, terminal typing, pipeline animation, reveals, copy-email
assets/             fonts, favicon, touch icon, share image (og.png)
robots.txt, sitemap.xml, vercel.json
tests/check.mjs     content / SEO / accessibility checks
```

## Preview

Double-click `index.html`, or serve the folder (`npx serve .`) and open http://localhost:3000.

## Before launch: fill in the placeholders

Everything still to write is marked with `data-placeholder` and shows a red dashed outline on the page.
Search `index.html` for `data-placeholder`:

| Where | What to add |
|---|---|
| Services → ERP card | Which ERP and what you do with it |
| Work → both projects | 2–3 line description, stack tags, repository link |
| Certification | Badge image at `assets/aws-saa-badge.png` (replace the TODO `<span>` with `<img src="assets/aws-saa-badge.png" alt="AWS Certified Solutions Architect – Associate badge" width="180" height="180">`) and your Credly verify URL |
| About | Confirm or rewrite the text, then delete the "draft" line |
| Contact | LinkedIn and GitHub URLs |

Remove each `data-placeholder` attribute once its content is real, then run:

```
node tests/check.mjs --release
```

It must print `PASS` with no placeholders left.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com: **Add New → Project**, import the repository.
   Framework preset: **Other**. Leave build command and output directory empty.
3. Deploy. You get a `*.vercel.app` URL to check.

Or from the terminal: `npx vercel` (preview), then `npx vercel --prod`.

## Connect shreeops.com

1. Vercel → your project → **Settings → Domains** → add `shreeops.com` and `www.shreeops.com`.
2. At your domain registrar, add the DNS records Vercel shows. Usually:
   - `A` record, host `@`, value `76.76.21.21`
   - `CNAME` record, host `www`, value `cname.vercel-dns.com`
3. Set `www` to redirect to `shreeops.com` in the Vercel domain settings.
   HTTPS is issued automatically once DNS resolves (minutes to a few hours).

## After launch

- Paste `https://shreeops.com` into https://www.opengraph.xyz to check the link preview.
- Add the site to Google Search Console and submit `https://shreeops.com/sitemap.xml`.
- Run Lighthouse (Chrome DevTools → Lighthouse) on the live URL.
