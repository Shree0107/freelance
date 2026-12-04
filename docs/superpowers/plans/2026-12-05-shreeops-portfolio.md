# shreeops.com Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a static, one-page, dark DevOps freelance portfolio deployable on Vercel at shreeops.com.

**Architecture:** One `index.html` with anchor sections, one `css/styles.css`, one `js/main.js` (ES module, no deps). Self-hosted woff2 fonts in `assets/fonts`. A zero-dependency Node check script (`tests/check.mjs`) asserts content/SEO/a11y rules; Lighthouse (via `npx lighthouse` + local Chrome) checks performance/accessibility at the end.

**Tech Stack:** HTML5, CSS (custom properties, grid, `@media (prefers-reduced-motion)`), vanilla JS (IntersectionObserver), Node 24 for checks only, Vercel static hosting.

**Spec:** `docs/superpowers/specs/2026-12-05-shreeops-portfolio-design.md`

## Global Constraints
- Colours: `--base:#2A2A2A`, `--silver:#C0C0C0`, `--red:#E10600`. Red only on fills/borders/large text; white text on red buttons.
- Fonts: Space Grotesk (headings), Inter (body), JetBrains Mono (technical), self-hosted woff2, `font-display: swap`, preload the two above-the-fold files.
- No pricing/rates, no `<form>`, no invented metrics/clients, no photos of Shree, no recreated AWS logo.
- Contact: `mailto:shreevarshan0107@gmail.com`, `tel:+33602536031`, `tel:+916379966027`, LinkedIn, GitHub.
- Every animation disabled or reduced under `prefers-reduced-motion: reduce`; content visible without JS.
- Missing content marked with `data-placeholder` attribute and visible "TODO" text so it can't ship unnoticed.

## Review Focus
- No-JS visitor: all sections visible (reveal classes only applied when JS runs) — check.mjs asserts `.reveal` hidden state is scoped under `.js`.
- Keyboard-only visitor: skip link, visible focus ring on every link/button, mobile menu operable with Esc — manual check in Task 5.
- Narrow phone (320px): no horizontal scroll, pipeline diagram stacks vertically — manual check in Task 5.
- Reduced-motion user: terminal shows final text instantly, pipeline static — check.mjs asserts reduced-motion media query exists; manual toggle in Task 5.
- Placeholders shipped by mistake: check.mjs `--release` mode fails if any `data-placeholder` remains.

---

### Task 1: Scaffold, check script, SEO files

**Files:**
- Create: `index.html`, `css/styles.css`, `js/main.js`, `tests/check.mjs`, `vercel.json`, `robots.txt`, `sitemap.xml`, `assets/favicon.svg`, `assets/og.png`, `assets/fonts/*.woff2`, `.gitignore`

**Interfaces:**
- Produces: section ids `#hero #services #process #work #cert #about #contact`; CSS tokens `--base --silver --red --font-head --font-body --font-mono`; `node tests/check.mjs [--release]` exits 0/1.

- [ ] **Step 1: `git init`, write `tests/check.mjs`** asserting on `index.html`: all 7 section ids present; `<title>`, meta description, `og:title`, `og:image`, canonical `https://shreeops.com/`; `link[rel=icon]`; mailto and both tel hrefs exact; no `<form`; no `/€|\$\s?\d|per hour|rate/i` in visible text; `lang="en"`; one `<h1>`; every `<img>` has `alt`; `robots.txt` and `sitemap.xml` exist and reference shreeops.com; `styles.css` contains `prefers-reduced-motion`; `.reveal` hidden rule prefixed by `.js`; `--release` additionally fails on `data-placeholder`.
- [ ] **Step 2: Run** `node tests/check.mjs` → FAIL (no index.html).
- [ ] **Step 3: Download fonts** (Google Fonts woff2, latin subset) into `assets/fonts`; write skeleton HTML with all sections, head SEO, `vercel.json` (cleanUrls, cache headers for /assets), robots, sitemap, favicon.
- [ ] **Step 4: Run** `node tests/check.mjs` → PASS.
- [ ] **Step 5: Commit** `chore: scaffold site, SEO files and checks`.

### Task 2: Visual system + Hero
- Blueprint grid background (CSS gradients), thin silver rules, nav with mobile menu, hero headline/copy/CTAs, terminal window with typing script in `main.js` (`initTerminal(el)`), pointer spotlight (`initSpotlight()`, fine pointers only).
- Verify: check.mjs PASS; open in browser at 1440px and 375px.
- Commit `feat: visual system and hero`.

### Task 3: Services, Process pipeline, Projects, Certification
- 3 service cards; pipeline SVG/HTML stages commit→build→test→scan→deploy with sequential highlight (`initPipeline(el)`), plus process steps Requirements→Design→Build→Deploy→Maintain; 2 project case cards; certification card with `assets/aws-saa-badge.png` (placeholder frame until provided).
- Verify: check.mjs PASS. Commit `feat: content sections`.

### Task 4: About, Contact, Footer, reveals
- About copy (drafted, marked placeholder until approved), contact buttons, footer; `initReveal()` with IntersectionObserver.
- Verify: check.mjs PASS. Commit `feat: about, contact, footer`.

### Task 5: Polish + audit
- Run Impeccable audit if installed (with user approval), otherwise manual audit against its principles; keyboard, 320px, reduced-motion, no-JS checks; `npx lighthouse http://localhost:8080 --preset=desktop` and mobile; target ≥90 all categories.
- Commit `chore: polish and audit fixes`. Write deploy + domain steps in README.md.
