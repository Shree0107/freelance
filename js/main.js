// shreeops.com — progressive enhancement only. Every section works without this file.
"use strict";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Mobile navigation ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav")) setOpen(false);
  });
  window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

/* ---------- Highlight the nav link of the section in view ---------- */
function initScrollSpy() {
  const links = new Map();
  document.querySelectorAll('.nav-menu a[href^="#"]:not(.btn)').forEach((a) => {
    const section = document.querySelector(a.getAttribute("href"));
    if (section) links.set(section, a);
  });
  if (!links.size || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const link = links.get(entry.target);
      if (entry.isIntersecting) {
        links.forEach((l) => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((_, section) => io.observe(section));
}

/* ---------- Hero terminal: types commands, prints results ---------- */
async function initTerminal(el) {
  if (!el || reduceMotion.matches) return; // static, complete text is already in the HTML
  const lines = [...el.querySelectorAll(".t-line")];
  // Command lines: the text after the "$" prompt gets typed character by character.
  const typed = lines.map((line) => {
    const prompt = line.querySelector(".t-prompt");
    const node = prompt && prompt.nextSibling;
    if (node && node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
      const text = node.textContent;
      node.textContent = " ";
      return { node, text: text.replace(/^ /, "") };
    }
    return null;
  });

  el.classList.add("is-typing");
  await sleep(500);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    line.classList.add("is-shown");
    const t = typed[i];
    if (t) {
      for (const ch of t.text) {
        t.node.textContent += ch;
        await sleep(38 + Math.random() * 45);
      }
      await sleep(320);
    } else {
      await sleep(line.classList.contains("t-dim") ? 380 : 260);
    }
  }
  el.classList.remove("is-typing");
}

/* ---------- Pipeline: lights up each stage in sequence, loops while visible ---------- */
function initPipeline(el) {
  if (!el) return;
  const stages = [...el.querySelectorAll(".stage")];
  const status = document.querySelector("[data-pipeline-status]");
  const messages = [
    "commit a1f3c9e pushed to main",
    "building container image…",
    "running unit and integration tests…",
    "scanning code, dependencies and image…",
    "deploying to production…",
  ];
  const finished = "deployed · healthy · ready for the next push";
  const setStatus = (msg) => { if (status) status.textContent = msg; };

  if (reduceMotion.matches) {
    stages.forEach((s) => s.classList.add("is-done"));
    setStatus(finished);
    return;
  }

  let visible = false;
  let running = false;

  const reset = () => stages.forEach((s) => s.classList.remove("is-active", "is-done"));
  const run = async () => {
    if (running) return;
    running = true;
    while (visible && !reduceMotion.matches) {
      reset();
      setStatus("waiting for push…");
      await sleep(900);
      for (let i = 0; i < stages.length && visible; i++) {
        stages[i].classList.add("is-active");
        setStatus(messages[i]);
        await sleep(1100);
        stages[i].classList.remove("is-active");
        stages[i].classList.add("is-done");
      }
      if (!visible) break;
      setStatus(finished);
      await sleep(3200);
    }
    running = false;
  };

  if (!("IntersectionObserver" in window)) {
    stages.forEach((s) => s.classList.add("is-done"));
    setStatus(finished);
    return;
  }
  let inView = false;
  const update = () => {
    visible = inView && !document.hidden;
    if (visible) run();
  };
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    update();
  }, { threshold: 0.35 }).observe(el);
  // Pause in background tabs, resume on return.
  document.addEventListener("visibilitychange", update);
}

/* ---------- Fade sections in as they scroll into view ---------- */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      // stagger siblings in the same grid slightly
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 5) * 70}ms`;
      el.classList.add("is-visible");
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach((el) => io.observe(el));
}

/* ---------- Soft glow following the pointer (mouse/trackpad only) ---------- */
function initSpotlight() {
  const el = document.querySelector(".spotlight");
  if (!el || reduceMotion.matches || !window.matchMedia("(pointer: fine)").matches) return;
  let frame = 0;
  let x = 0;
  let y = 0;
  window.addEventListener("pointermove", (e) => {
    x = e.clientX;
    y = e.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      el.classList.add("is-on");
      frame = 0;
    });
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => el.classList.remove("is-on"));
}

/* ---------- Copy email to clipboard ---------- */
function initCopy() {
  const btn = document.querySelector("[data-copy]");
  const status = document.querySelector("[data-copy-status]");
  const hint = btn && btn.querySelector(".copy-hint");
  if (!btn) return;
  btn.addEventListener("click", async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      btn.classList.add("is-copied");
      if (hint) hint.textContent = "copied";
      if (status) status.textContent = "Email address copied to clipboard.";
      setTimeout(() => {
        btn.classList.remove("is-copied");
        if (hint) hint.textContent = "copy";
        if (status) status.textContent = "";
      }, 2000);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  });
}

function initYear() {
  const el = document.querySelector("[data-year]");
  if (el) el.textContent = String(new Date().getFullYear());
}

initNav();
initScrollSpy();
initReveal();
initTerminal(document.querySelector("[data-terminal]"));
initPipeline(document.querySelector("[data-pipeline]"));
initSpotlight();
initCopy();
initYear();
