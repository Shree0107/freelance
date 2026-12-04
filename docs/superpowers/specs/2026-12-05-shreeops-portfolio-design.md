# shreeops.com — Freelance portfolio design

Approved 2026-12-05.

## Intent
One-page portfolio for Shreevarshan "Shree" Murali, freelance DevOps/Cloud engineer (Paris). Goal: win startup clients of any stage (greenfield or fixing existing infra). A founder should understand the offer in seconds, see proof (2 projects + AWS SA Associate), and contact by email/phone.

## Goals
- Lead message: "I take your code to production and keep it running." CI/CD + AWS, fresh setups or fixing existing ones.
- Sections: Hero, Services (CI/CD, AWS infra, ERP secondary), Process (animated pipeline), Projects (DevSecOps on AWS, OSINT dashboard), Certification, About, Contact, Footer.
- WCAG AA, mobile first, Lighthouse 90+, reduced-motion respected.

## Non-goals / anti-goals
- No pricing, no contact form, no framework/build step, no invented metrics or clients, no photos of Shree, no recreated AWS logo, no buzzword copy.

## Constraints
- Plain HTML/CSS/vanilla JS, Vercel static deploy, domain shreeops.com.
- Colours: #2A2A2A base, #C0C0C0 text/lines, #E10600 accent (sparingly). Dark theme.
- Fonts self-hosted (woff2): Space Grotesk (headings), Inter (body), JetBrains Mono (technical).
- Contact: shreevarshan0107@gmail.com, +33 602536031, +91 6379966027, LinkedIn, GitHub.

## Approaches
1. **Single scrolling page with anchor nav (chosen)** — fastest read for busy founders, short content, one HTML file.
2. Multi-page site (home + project pages) — more clicks, little gain with two projects.
3. Framework (Astro/Next) — excluded by the brief.

## Decided
- Layout per the approved sketch: hero with headline/CTAs + typing terminal, blueprint grid texture, thin silver rules, animated pipeline (commit → build → test → scan → deploy), project case cards (problem / stack / links), certification card with badge + verify link.
- Accent red only on primary CTA, active pipeline stage, small highlights. Red text on #2A2A2A fails AA for body sizes, so red is used for fills/borders/large text only; button text white on red (#E10600 vs white ≈ 4.6:1).

## Builder's calls (marked)
- Unsplash imagery: none by default — the blueprint/terminal visuals carry the infra feel better than stock photos and keep the page fast. Footer credit line only if an image is added later. *(my call)*
- Custom cursor: subtle spotlight glow following pointer on fine-pointer devices only; native cursor kept. *(my call)*
- SEO: title, meta description, OG tags + generated OG image (SVG→PNG not available without build; use a static PNG made from an HTML/SVG card), SVG favicon, sitemap.xml, robots.txt, canonical. *(my call)*

## Pending content (placeholders until provided)
- Project descriptions, stacks, links
- ERP system and scope
- LinkedIn and GitHub URLs
- About text (draft from background unless Shree writes it)
- Certification badge image → /assets/aws-saa-badge.png, plus Credly verify URL
