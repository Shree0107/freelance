// Zero-dependency content/SEO/a11y checks for the static site.
// Usage: node tests/check.mjs [--release]
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const release = process.argv.includes("--release");
const failures = [];
const check = (ok, msg) => { if (!ok) failures.push(msg); };
const read = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : null);

const html = read("index.html");
if (!html) {
  console.error("FAIL: index.html missing");
  process.exit(1);
}
const css = read("css/styles.css") ?? "";
const js = read("js/main.js") ?? "";

// Sections
for (const id of ["hero", "services", "process", "work", "cert", "about", "contact"]) {
  check(new RegExp(`id="${id}"`).test(html), `section #${id} missing`);
}

// Document basics
check(/<html[^>]*lang="en"/.test(html), 'html lang="en" missing');
check((html.match(/<h1[\s>]/g) || []).length === 1, "exactly one <h1> required");
check(/<title>[^<]{10,}<\/title>/.test(html), "<title> missing or too short");
check(/<meta name="description" content="[^"]{50,}"/.test(html), "meta description missing/short");
check(/<meta property="og:title"/.test(html), "og:title missing");
check(/<meta property="og:description"/.test(html), "og:description missing");
check(/<meta property="og:image" content="https:\/\/shreeops\.com\/[^"]+"/.test(html), "og:image (absolute) missing");
check(/<link rel="canonical" href="https:\/\/shreeops\.com\/"/.test(html), "canonical missing");
check(/<link rel="icon"/.test(html), "favicon link missing");
check(/<meta name="viewport"/.test(html), "viewport meta missing");
check(/class="skip-link"/.test(html), "skip link missing");

// Contact
check(html.includes('href="mailto:shreevarshan0107@gmail.com"'), "mailto link missing");
check(html.includes('href="tel:+33602536031"'), "France tel link missing");
check(html.includes('href="tel:+916379966027"'), "India tel link missing");
check(!/<form[\s>]/i.test(html), "a <form> is not allowed");

// No pricing in visible text
const visible = html
  .replace(/<script[\s\S]*?<\/script>/gi, "")
  .replace(/<style[\s\S]*?<\/style>/gi, "")
  .replace(/<[^>]+>/g, " ");
check(!/€|\$\s?\d|per hour|hourly|day rate|\brates?\b|pricing/i.test(visible), "pricing/rates text found");

// Images need alt; external links safe
for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
  check(/\salt="/.test(tag), `img without alt: ${tag.slice(0, 60)}`);
  check(/\swidth="\d+"/.test(tag) && /\sheight="\d+"/.test(tag), `img without width/height: ${tag.slice(0, 60)}`);
}
for (const tag of html.match(/<a\b[^>]*target="_blank"[^>]*>/gi) || []) {
  check(/rel="[^"]*noopener/.test(tag), `target=_blank without rel=noopener: ${tag.slice(0, 60)}`);
}

// Local asset references exist
for (const m of html.matchAll(/(?:src|href)="(\/?(?:assets|css|js)\/[^"#?]+)"/g)) {
  check(existsSync(join(root, m[1].replace(/^\//, ""))), `missing file: ${m[1]}`);
}

// SEO files
const robots = read("robots.txt");
check(robots && /Sitemap: https:\/\/shreeops\.com\/sitemap\.xml/.test(robots), "robots.txt missing sitemap line");
const sitemap = read("sitemap.xml");
check(sitemap && /<loc>https:\/\/shreeops\.com\/<\/loc>/.test(sitemap), "sitemap.xml missing shreeops.com loc");
const vercel = read("vercel.json");
check(vercel && (() => { try { JSON.parse(vercel); return true; } catch { return false; } })(), "vercel.json missing/invalid");

// Motion + no-JS safety
check(/prefers-reduced-motion/.test(css), "CSS lacks prefers-reduced-motion handling");
check(/prefers-reduced-motion/.test(js), "JS lacks prefers-reduced-motion handling");
check(!/(^|[}\s,])\.reveal\s*\{[^}]*opacity:\s*0/m.test(css), ".reveal hidden state must be scoped under .js");
check(/<html[^>]*class="no-js"/.test(html) || /documentElement\.classList/.test(html), "no-js -> js class switch missing");

// Placeholders
const placeholders = (html.match(/data-placeholder/g) || []).length;
if (release) check(placeholders === 0, `${placeholders} placeholder(s) remain`);

if (failures.length) {
  console.error(`FAIL (${failures.length}):\n - ` + failures.join("\n - "));
  process.exit(1);
}
console.log(`PASS${placeholders ? ` (${placeholders} placeholder(s) remain — run --release before launch)` : ""}`);
