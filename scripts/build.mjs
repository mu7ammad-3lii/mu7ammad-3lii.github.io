#!/usr/bin/env node
/**
 * Zero-dependency static site generator for Muhammad Ali's portfolio.
 * Content: src/data/resume.mjs  ·  Templates: this file  ·  Output: dist/
 *
 * Env overrides:
 *   SITE_URL       canonical origin, e.g. https://example.com
 *   BASE_PATH      sub-path for project pages, e.g. /portfolio
 *   CUSTOM_DOMAIN  writes dist/CNAME and defaults SITE_URL to https://<domain>
 *   OUT_DIR        output folder (default: dist)
 */

import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  site,
  profile,
  resumeSummary,
  hero,
  ticker,
  metrics,
  architecture,
  projects,
  projectFilters,
  experience,
  education,
  training,
  skillGroups,
  principles,
  contact,
  toJsonResume,
} from "../src/data/resume.mjs";
import { ICONS, icon } from "../src/icons.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const SRC_DIR = path.join(ROOT, "src");
const OUT_DIR = path.resolve(ROOT, process.env.OUT_DIR || "dist");

// Inline the tiny theme bootstrap to avoid a render-blocking request; the CSP
// allows exactly this script by hash.
const THEME_SOURCE = await readFile(path.join(SRC_DIR, "assets", "theme.js"), "utf8");
const THEME_HASH = createHash("sha256").update(THEME_SOURCE).digest("base64");

/* ---------- Environment & paths ---------- */

const customDomain = (process.env.CUSTOM_DOMAIN || "")
  .trim()
  .replace(/^https?:\/\//i, "")
  .replace(/\/+$/, "");

const SITE_URL = (
  (process.env.SITE_URL || "").trim().replace(/\/+$/, "") ||
  (customDomain ? `https://${customDomain}` : site.url)
).replace(/\/+$/, "");

const BASE = ((process.env.BASE_PATH ?? site.basePath) || "")
  .trim()
  .replace(/^\/+|\/+$/g, "");
const BASE_PATH = BASE ? `/${BASE}` : "";
const TODAY = new Date().toISOString().slice(0, 10);

// Keep the exported data in sync for resume.json output.
site.url = SITE_URL;
site.basePath = BASE_PATH;

const href = (value) => `${BASE_PATH}${value.startsWith("/") ? value : `/${value}`}`;
const abs = (value) => `${SITE_URL}${href(value)}`;

const esc = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-src 'none'",
  "form-action 'self'",
  "script-src 'self' 'sha256-" + THEME_HASH + "'",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://api.github.com",
  "manifest-src 'self'",
  "worker-src 'self'",
].join("; ");

/* ---------- Small utilities ---------- */

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === ".DS_Store") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await listFiles(full)));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

async function computeVersion() {
  const hash = createHash("sha256");
  const sources = [
    "src/assets/styles.css",
    "src/assets/app.js",
    "src/assets/theme.js",
    "src/assets/sw.js",
    "src/data/resume.mjs",
    "src/icons.mjs",
  ].map((relative) => path.join(ROOT, relative));
  const pub = await listFiles(PUBLIC_DIR);
  const all = [...sources, ...pub].sort();
  for (const file of all) {
    hash.update(path.relative(ROOT, file));
    hash.update(await readFile(file));
  }
  return hash.digest("hex").slice(0, 12);
}

async function writeOut(relative, content) {
  const file = path.join(OUT_DIR, relative);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, content);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function formatMonth(value) {
  const [year, month] = value.split("-");
  const index = Number(month) - 1;
  return `${MONTHS[index] || value} ${year}`;
}

function periodText(job) {
  return `${formatMonth(job.start)} — ${job.end ? formatMonth(job.end) : "Present"}`;
}

function periodHtml(job) {
  const start = esc(formatMonth(job.start));
  if (!job.end) return `${start} — <span class="now">Present</span>`;
  return `${start} — ${esc(formatMonth(job.end))}`;
}

function externalLink(url, label, extra = "") {
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"${extra}>${label}</a>`;
}

function prefixedSrcset(srcset) {
  return srcset
    .split(",")
    .map((part) => {
      const bits = part.trim().split(/\s+/);
      return [href(bits[0]), ...bits.slice(1)].join(" ");
    })
    .join(", ");
}

const EXPERIENCE_COUNT = experience.length;
const FEATURED = projects.filter((project) => project.featured);

/* ---------- Structured data ---------- */

const rootUrl = abs("/");
const personId = `${rootUrl}#person`;
const websiteId = `${rootUrl}#website`;

function personLd() {
  return {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: rootUrl,
    image: abs("/assets/portrait-800.webp"),
    jobTitle: profile.role,
    description: site.description,
    email: profile.email,
    telephone: profile.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location.city,
      addressCountry: "EG",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: education[0].school,
    },
    sameAs: profile.socials.map((social) => social.url),
    knowsAbout: [...new Set(skillGroups.flatMap((group) => group.items))],
  };
}

function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: rootUrl,
    name: `${profile.name} — ${profile.role}`,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };
}

function breadcrumbLd(pathValue, name) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: rootUrl },
      { "@type": "ListItem", position: 2, name, item: abs(pathValue) },
    ],
  };
}

function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personLd(),
      websiteLd(),
      {
        "@type": "ProfilePage",
        "@id": `${rootUrl}#profile`,
        url: rootUrl,
        name: site.title,
        description: site.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
    ],
  };
}

function innerJsonLd({ pathValue, type, name, description, breadcrumbName, mainEntity = null, aboutPerson = true }) {
  const page = {
    "@type": type,
    "@id": `${abs(pathValue)}#webpage`,
    url: abs(pathValue),
    name,
    description,
    isPartOf: { "@id": websiteId },
    inLanguage: "en",
  };
  if (aboutPerson) page.about = { "@id": personId };
  if (mainEntity) page.mainEntity = mainEntity;
  return {
    "@context": "https://schema.org",
    "@graph": [page, breadcrumbLd(pathValue, breadcrumbName)],
  };
}

/* ---------- Shared chrome ---------- */

const SPRITE = `<svg class="icon-sprite" aria-hidden="true" focusable="false" width="0" height="0"><defs>${Object.entries(
  ICONS
)
  .map(([name, paths]) => `<symbol id="i-${name}" viewBox="0 0 24 24">${paths}</symbol>`)
  .join("")}</defs></svg>`;

const NAV = [
  { key: "home", label: "Home", path: "/" },
  { key: "projects", label: "Projects", path: "/projects/" },
  { key: "stack", label: "Stack", path: "/stack/" },
  { key: "resume", label: "Résumé", path: "/resume/" },
];

function brand() {
  return `<a class="brand" href="${href("/")}" aria-label="${esc(profile.name)} — home">
        <span class="brand-mark" aria-hidden="true">${esc(profile.initials)}</span>
        <span class="brand-name">${esc(profile.name)}</span>
      </a>`;
}

function renderHeader(current) {
  const navLinks = NAV.map(
    (item) =>
      `<a class="nav-link" href="${href(item.path)}"${item.key === current ? ' aria-current="page"' : ""}>${esc(
        item.label
      )}</a>`
  ).join("\n        ");
  const mobileLinks = NAV.map(
    (item) =>
      `<a href="${href(item.path)}"${item.key === current ? ' aria-current="page"' : ""}>${esc(
        item.label
      )}${item.key === current ? icon("arrow-right") : ""}</a>`
  ).join("\n          ");

  return `<header class="site-header">
  <div class="container header-inner">
      ${brand()}
      <nav class="primary-nav" aria-label="Primary">
        ${navLinks}
      </nav>
      <div class="header-actions">
        <button class="icon-btn palette-trigger" type="button" data-cmd-open aria-haspopup="dialog" aria-controls="command-palette" title="Quick navigation">
          ${icon("search")}
          <span class="palette-label">Quick nav</span>
          <kbd class="palette-kbd" data-kbd>Ctrl K</kbd>
        </button>
        <button class="icon-btn theme-toggle" type="button" data-theme-toggle aria-label="Toggle color theme" title="Toggle color theme">
          ${icon("sun", "theme-sun")}
          ${icon("moon", "theme-moon")}
        </button>
        <a class="btn btn-primary btn-sm header-cta" href="${href("/#contact")}">Let's talk ${icon("arrow-up-right")}</a>
        <details class="mobile-menu">
          <summary aria-label="Open navigation menu">${icon("menu")}</summary>
          <nav class="mobile-nav" aria-label="Mobile">
            ${mobileLinks}
            <a class="mobile-nav-cta" href="${href("/#contact")}">Let's talk ${icon("arrow-right")}</a>
          </nav>
        </details>
      </div>
  </div>
</header>`;
}

function socialLinks() {
  return profile.socials
    .map(
      (social) =>
        `<a href="${esc(social.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(
          social.name
        )} — ${esc(social.handle)} (opens in a new tab)">${icon(social.icon)} ${esc(social.handle)}</a>`
    )
    .join("\n          ");
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        ${brand()}
        <p>AI Systems &amp; Backend Engineer building agents that reason and systems that hold. Cairo, Egypt · UTC+2.</p>
        <div class="hero-socials footer-socials">
          ${socialLinks()}
        </div>
      </div>
      <nav class="footer-links" aria-label="Footer">
        <p class="footer-title">Explore</p>
        ${NAV.map((item) => `<a href="${href(item.path)}">${esc(item.label)}</a>`).join("\n        ")}
        <a href="${href("/resume.json")}">resume.json</a>
      </nav>
      <div class="footer-meta">
        <p class="footer-title">Contact</p>
        <span><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></span>
        <span><a href="tel:${esc(profile.phone)}">${esc(profile.phoneDisplay)}</a></span>
        <span>${esc(profile.location.display)}</span>
        <span>${externalLink(site.sourceRepo, "Source on GitHub")}</span>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} ${esc(profile.name)}</span>
      <span>Zero dependencies · Static on GitHub Pages</span>
      <span>Cairo · UTC+2</span>
    </div>
  </div>
</footer>`;
}

function renderDialog() {
  let itemIndex = 0;
  const groups = [
    {
      label: "Navigate",
      items: NAV.map((item) => ({
        icon: item.key === "home" ? "spark" : item.key === "projects" ? "layers" : item.key === "stack" ? "cpu" : "file-text",
        label: item.label,
        hint: item.path === "/" ? "Home" : `Portfolio / ${item.label}`,
        group: "Page",
        keywords: `${item.label} ${item.key} page`,
        href: href(item.path),
      })),
    },
    {
      label: "Actions",
      items: [
        {
          icon: "sun",
          label: "Toggle color theme",
          hint: "Switch light / dark",
          group: "Action",
          keywords: "theme dark light color appearance toggle",
          action: 'data-action="theme"',
        },
        {
          icon: "copy",
          label: "Copy email address",
          hint: profile.email,
          group: "Action",
          keywords: `copy email mail contact ${profile.email}`,
          action: `data-action="copy-email" data-email="${esc(profile.email)}"`,
        },
        {
          icon: "download",
          label: "Download résumé PDF",
          hint: "Resume.pdf",
          group: "Action",
          keywords: "resume cv pdf download file",
          href: href("/Resume.pdf"),
          download: true,
        },
      ],
    },
    {
      label: "Systems",
      items: projects.map((project) => ({
        icon: "layers",
        label: project.title,
        hint: `${project.category} · ${project.repo}`,
        group: "GitHub",
        keywords: `${project.title} ${project.category} ${project.kicker} ${project.description} ${project.stack.join(" ")}`,
        href: project.link.href,
        external: true,
      })),
    },
    {
      label: "Connect",
      items: [
        ...profile.socials.map((social) => ({
          icon: social.icon,
          label: social.name,
          hint: social.handle,
          group: "External",
          keywords: `${social.name} ${social.handle} social github linkedin x twitter`,
          href: social.url,
          external: true,
        })),
        {
          icon: "mail",
          label: "Send an email",
          hint: profile.email,
          group: "External",
          keywords: "email mail contact send message",
          href: `mailto:${profile.email}?subject=${encodeURIComponent(contact.emailSubject)}`,
        },
      ],
    },
  ];

  const markup = groups
    .map(
      (group) => `<div class="cmd-group-label" aria-hidden="true">${esc(group.label)}</div>
        ${group.items
          .map((item) => {
            itemIndex += 1;
            const attrs = [
              `id="cmd-item-${itemIndex}"`,
              'role="option"',
              'aria-selected="false"',
              `data-keywords="${esc(item.keywords)}"`,
            ];
            if (item.href) attrs.push(`data-href="${esc(item.href)}"`);
            if (item.external) attrs.push('data-external="true"');
            if (item.download) attrs.push('data-download="true"');
            if (item.action) attrs.push(item.action);
            return `<div class="cmd-item" ${attrs.join(" ")}>
          <span class="cmd-item-icon">${icon(item.icon)}</span>
          <span class="cmd-item-text"><span class="cmd-item-label">${esc(item.label)}</span><span class="cmd-item-hint">${esc(
            item.hint
          )}</span></span>
          <span class="cmd-item-group">${esc(item.group)}</span>
        </div>`;
          })
          .join("\n        ")}`
    )
    .join("\n        ");

  return `<dialog class="cmd-dialog" id="command-palette" aria-labelledby="cmd-title">
  <h2 class="sr-only" id="cmd-title">Quick navigation</h2>
  <div class="cmd-input-wrap">
    ${icon("search")}
    <input class="cmd-input" id="cmd-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-autocomplete="list" aria-activedescendant="cmd-item-1" autocomplete="off" spellcheck="false" placeholder="Jump to a page, project, or action…" aria-label="Search pages, projects, and actions">
    <button class="cmd-esc" type="button" data-cmd-close aria-label="Close quick navigation">Esc</button>
  </div>
  <div class="cmd-list" id="cmd-list" role="listbox" aria-label="Quick destinations">
        ${markup}
        <div class="cmd-empty" id="cmd-empty" hidden>No matches. Try “projects”, “Go”, or “email”.</div>
  </div>
  <div class="cmd-footer">
    <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
    <span><kbd>↵</kbd> open</span>
    <span><kbd>Esc</kbd> close</span>
    <span class="cmd-footer-brand">${esc(profile.initials)} / Quick nav</span>
  </div>
</dialog>`;
}

function head({
  title,
  description,
  pathValue = "/",
  canonical = true,
  noindex = false,
  keywords = null,
  jsonLd = null,
  imageAlt = "Muhammad Ali — Agents that reason. Systems that hold.",
}) {
  const canonicalUrl = abs(pathValue);
  const image = abs("/assets/og.png");
  const ld = jsonLd ? JSON.stringify(jsonLd).replace(/</g, "\\u003c") : "";
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<script>${THEME_SOURCE}</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${esc(profile.name)}">
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
<meta name="color-scheme" content="light dark">
${keywords ? `<meta name="keywords" content="${esc(keywords.join(", "))}">\n` : ""}${
    canonical ? `<link rel="canonical" href="${esc(canonicalUrl)}">\n` : ""
  }<meta property="og:site_name" content="${esc(profile.name)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${canonical ? `<meta property="og:url" content="${esc(canonicalUrl)}">\n` : ""}<meta property="og:image" content="${esc(image)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(imageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${esc(image)}">
<meta name="twitter:image:alt" content="${esc(imageAlt)}">
<link rel="icon" href="${href("/favicon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${href("/assets/icons/apple-touch-icon.png")}">
<link rel="manifest" href="${href("/manifest.webmanifest")}">
<meta name="theme-color" content="#f2eee6" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0c0d0f" media="(prefers-color-scheme: dark)">
<link rel="preload" href="${href("/assets/fonts/bricolage-grotesque-latin.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${href("/assets/fonts/geist-latin.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${href("/assets/styles.css")}?v=${VERSION}">
${ld ? `<script type="application/ld+json">${ld}</script>\n` : ""}`;
}

function pageShell({ headMarkup, current, body, bodyClass = "" }) {
  return `<!doctype html>
<html lang="en" data-base="${esc(BASE_PATH)}">
<head>
${headMarkup}</head>
<body${bodyClass ? ` class="${esc(bodyClass)}"` : ""}>
<a class="skip-link" href="#main">Skip to main content</a>
${SPRITE}
${renderHeader(current)}
<main id="main">
${body}
</main>
${renderFooter()}
${renderDialog()}
<div id="toast" class="toast" role="status" aria-live="polite" aria-atomic="true"></div>
<script src="${href("/assets/app.js")}?v=${VERSION}" defer></script>
</body>
</html>
`;
}

/* ---------- Shared content components ---------- */

function projectCard(project) {
  const search = [
    project.title,
    project.category,
    project.kicker,
    project.description,
    ...project.inside,
    ...project.stack,
    project.repo,
  ].join(" ");
  const inside = project.inside.map((line) => `<li>${esc(line)}</li>`).join("\n            ");
  const stack = project.stack.map((item) => `<li class="tag">${esc(item)}</li>`).join("");
  return `<article class="project-card" data-category="${esc(project.categoryKey)}" data-search="${esc(search)}">
          <div class="project-top">
            <span class="project-index">${esc(project.index)}</span>
            <span class="project-cat">${esc(project.category)}</span>
          </div>
          <h3 class="project-title"><a href="${esc(project.link.href)}" target="_blank" rel="noopener noreferrer">${esc(
            project.title
          )}</a></h3>
          <p class="project-kicker">${esc(project.kicker)}</p>
          <p class="project-desc">${esc(project.description)}</p>
          <ul class="project-inside" aria-label="What is inside">
            ${inside}
          </ul>
          <ul class="tag-list" aria-label="Stack">
            ${stack}
          </ul>
          <div class="project-foot">
            <a class="project-link" href="${esc(project.link.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(
              project.link.label
            )}">Open on GitHub ${icon("arrow-up-right")}</a>
            <span class="project-foot-note">${esc(project.repo)}</span>
          </div>
        </article>`;
}

function archNode(node, modifier = "") {
  return `<div class="arch-node${modifier ? ` ${modifier}` : ""}">
            <span class="arch-node-tag">${esc(node.tag)}</span>
            <strong>${esc(node.title)}</strong>
            <small>${esc(node.detail)}</small>
          </div>`;
}

function timelineItem(job) {
  const company = job.link
    ? externalLink(job.link, esc(job.company))
    : esc(job.company);
  const tags = job.stack.slice(0, 6).map((item) => `<li class="tag">${esc(item)}</li>`).join("");
  const more =
    job.stack.length > 6 ? `<li class="tag tag--outline">+${job.stack.length - 6} more</li>` : "";
  return `<article class="timeline-item">
          <div class="timeline-period">${periodHtml(job)}</div>
          <div>
            <div class="timeline-head">
              <h3>${esc(job.role)}</h3>
              <span class="timeline-company">${company}</span>
            </div>
            <p class="timeline-meta">${esc(job.location)}</p>
            <p class="timeline-summary">${esc(job.summary)}</p>
            <ul class="tag-list" aria-label="Stack">
              ${tags}${more}
            </ul>
          </div>
        </article>`;
}

function layerCard(group) {
  const preview = group.preview || group.items.slice(0, 4);
  return `<article class="layer-card">
          <span class="layer-icon">${icon(group.icon)}</span>
          <h3>${esc(group.title)}</h3>
          <p>${esc(group.blurb)}</p>
          <ul class="tag-list" aria-label="${esc(group.title)} highlights">
            ${preview.map((item) => `<li class="tag">${esc(item)}</li>`).join("")}
          </ul>
          <p class="layer-more">${group.items.length} tools &amp; practices</p>
        </article>`;
}

function stackGroup(group) {
  const wide = group.id === "ai" || group.id === "data" ? " stack-group--wide" : "";
  const items = group.items
    .map((item, index) => `<li class="stack-item${index < 4 ? " stack-item--core" : ""}">${esc(item)}</li>`)
    .join("");
  return `<article class="stack-group${wide}">
          <div class="stack-group-head">
            <span class="layer-icon">${icon(group.icon)}</span>
            <div>
              <h3>${esc(group.title)}</h3>
              <p>${esc(group.blurb)}</p>
            </div>
          </div>
          <ul class="stack-items" aria-label="${esc(group.title)}">
            ${items}
          </ul>
        </article>`;
}

/* ---------- Home page ---------- */

function buildHome() {
  const tickerGroup = ticker
    .map((item) => `<span class="ticker-item">${esc(item)}</span>`)
    .join("");

  const metricCards = metrics
    .map(
      (metric) => `<div class="metric">
            <p class="metric-value">${esc(metric.value)}${metric.unit ? `<small>${esc(metric.unit)}</small>` : ""}</p>
            <p class="metric-label">${esc(metric.label)}</p>
            <p class="metric-detail">${esc(metric.detail)}</p>
          </div>`
    )
    .join("\n          ");

  const body = `<section class="hero" aria-labelledby="hero-title">
    <div class="container hero-grid">
      <div class="hero-copy">
        <p class="hero-kicker">${esc(hero.kicker)}</p>
        <h1 id="hero-title">${esc(hero.heading)}<br><span class="accent">${esc(hero.headingAccent)}</span></h1>
        <p class="hero-lede">${esc(hero.lede)}</p>
        <p class="hero-note">${esc(hero.note)}</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="#systems">Explore selected systems ${icon("arrow-right", "icon--arrow")}</a>
          <a class="btn btn-ghost btn-lg" href="${href("/resume/")}">${icon("file-text")} Read résumé</a>
          <a class="btn btn-quiet" href="${href("/Resume.pdf")}" download="Muhammad-Ali-Resume.pdf" type="application/pdf">${icon(
            "download"
          )} Download PDF</a>
        </div>
        <div class="hero-socials" aria-label="Profiles">
          ${socialLinks()}
        </div>
      </div>
      <div class="hero-visual">
        <div class="portrait-wrap">
          <div class="portrait">
            <picture>
              <source type="image/webp" srcset="${prefixedSrcset(
                profile.avatarSrcset
              )}" sizes="(max-width: 900px) 86vw, 400px">
              <img src="${href("/assets/portrait-800.webp")}" width="800" height="800" alt="Portrait of Muhammad Ali" fetchpriority="high" decoding="async">
            </picture>
            <div class="portrait-caption">
              <span class="status-dot" aria-hidden="true"></span>
              <div><strong>Currently</strong>${esc(profile.status.label)}</div>
            </div>
          </div>
          <div class="portrait-meta" aria-hidden="true">
            <span class="meta-chip meta-chip--accent">AI × Backend</span>
            <span class="meta-chip">${esc(profile.location.display)}</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <div class="ticker" aria-hidden="true">
    <div class="ticker-track">
      <div class="ticker-group">${tickerGroup}</div>
    </div>
  </div>

  <section class="section metrics-section" aria-labelledby="metrics-title">
    <div class="container">
      <h2 class="sr-only" id="metrics-title">Selected outcomes</h2>
      <div class="metrics-grid">
          ${metricCards}
      </div>
    </div>
  </section>

  <section class="section" id="architecture" aria-labelledby="architecture-title">
    <div class="container spotlight-grid">
      <div class="spotlight-copy">
        <p class="kicker">${esc(architecture.eyebrow)}</p>
        <h2 id="architecture-title">${esc(architecture.title)}</h2>
        <p>${esc(architecture.lede)}</p>
        <div class="guardrail">
          ${icon("shield")}
          <div>
            <h3>${esc(architecture.guardrail.title)}</h3>
            <p>${esc(architecture.guardrail.body)}</p>
          </div>
        </div>
        <ul class="spotlight-bullets">
          ${architecture.bullets
            .map((bullet) => `<li>${icon("check")}<span>${esc(bullet)}</span></li>`)
            .join("\n          ")}
        </ul>
        <a class="text-link" href="${href("/stack/")}">See the full stack &amp; principles ${icon("arrow-right")}</a>
      </div>
      <div class="arch-panel" role="group" aria-label="Meridien Engine architecture diagram">
        <div class="arch-head">
          <span class="arch-head-label">Meridien Engine · topology</span>
          <span class="arch-badge">Go 1.22 · gRPC</span>
        </div>
        <div class="arch-map">
          <div class="arch-row">
            ${archNode(architecture.nodes.agent, "arch-node--accent")}
            <div class="arch-connector" aria-hidden="true"><span>gRPC</span></div>
            ${archNode(architecture.nodes.erp)}
          </div>
          <div class="arch-row">
            ${archNode(architecture.nodes.rag)}
            <div class="arch-connector" aria-hidden="true"><span>SQL</span></div>
            ${archNode(architecture.nodes.db, "arch-node--db")}
          </div>
        </div>
        <div class="arch-support" aria-label="Also in the system">
          ${architecture.supporting.map((item) => `<span>${esc(item)}</span>`).join("")}
        </div>
        <div class="arch-footer">
          <div class="arch-trace">
            <p class="arch-trace-title">${esc(architecture.trace.title)}</p>
            <ul>
              ${architecture.trace.lines.map((line) => `<li>${esc(line)}</li>`).join("")}
            </ul>
          </div>
          <div class="arch-result">
            <span>API latency</span>
            <strong>${esc(architecture.trace.result)}</strong>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="systems" aria-labelledby="systems-title">
    <div class="container">
      <div class="section-heading section-heading--split">
        <div>
          <p class="kicker">02 / Selected systems</p>
          <h2 id="systems-title">Proof, not a prompt deck.</h2>
        </div>
        <p>From agent evaluation and GraphRAG to multi-tenant SaaS and double-entry ledgers — every system links to source.</p>
      </div>
      <div class="project-grid">
        ${FEATURED.map(projectCard).join("\n        ")}
      </div>
      <div class="section-cta">
        <a class="btn btn-primary" href="${href("/projects/")}">Explore all ${projects.length} systems ${icon("arrow-right", "icon--arrow")}</a>
        <a class="btn btn-ghost" href="${href("/projects/#lab")}">Live from GitHub</a>
      </div>
    </div>
  </section>

  <section class="section" id="experience" aria-labelledby="experience-title">
    <div class="container experience-layout">
      <div class="experience-intro">
        <p class="kicker">03 / Experience</p>
        <h2 id="experience-title">Shipping across the stack.</h2>
        <p>${EXPERIENCE_COUNT} roles across logistics automation, open-source agent infrastructure, media tooling, and a founder-led ERP/CRM platform — ~3 years of production ownership.</p>
        <a class="btn btn-ghost" href="${href("/resume/")}">${icon("file-text")} Read the full résumé</a>
      </div>
      <div class="timeline">
        ${experience.map(timelineItem).join("\n        ")}
      </div>
    </div>
  </section>

  <section class="section" id="stack" aria-labelledby="stack-title">
    <div class="container">
      <div class="section-heading section-heading--split">
        <div>
          <p class="kicker">04 / Toolkit</p>
          <h2 id="stack-title">Depth where systems break.</h2>
        </div>
        <p>Retrieval quality and agent evaluation at the top; Postgres isolation, queues, and traces underneath.</p>
      </div>
      <div class="stack-layers">
        ${skillGroups
          .filter((group) => ["ai", "backend", "data"].includes(group.id))
          .map(layerCard)
          .join("\n        ")}
      </div>
      <div class="section-cta">
        <a class="btn btn-primary" href="${href("/stack/")}">See the full stack ${icon("arrow-right", "icon--arrow")}</a>
        <a class="btn btn-ghost" href="${href("/stack/#principles")}">Engineering principles</a>
      </div>
    </div>
  </section>

  <section class="contact-section" id="contact" aria-labelledby="contact-title">
    <div class="container contact-inner">
      <p class="kicker kicker--plain">${esc(contact.eyebrow)}</p>
      <h2 id="contact-title">${esc(contact.title)}</h2>
      <p class="contact-body">${esc(contact.body)}</p>
      <div class="contact-actions">
        <a class="btn btn-primary btn-lg" href="mailto:${esc(profile.email)}?subject=${encodeURIComponent(
    contact.emailSubject
  )}">${icon("mail")} Email me</a>
        <button class="btn btn-outline-light btn-lg" type="button" data-copy-email data-email="${esc(profile.email)}">${icon(
          "copy"
        )} <span class="copy-label contact-email">${esc(profile.email)}</span></button>
        <a class="btn btn-outline-light btn-lg" href="${href("/Resume.pdf")}" download="Muhammad-Ali-Resume.pdf" type="application/pdf">${icon(
          "download"
        )} Download résumé</a>
      </div>
      <div class="contact-socials">
        ${profile.socials
          .map(
            (social) =>
              `<a href="${esc(social.url)}" target="_blank" rel="noopener noreferrer">${icon(social.icon)} ${esc(
                social.name
              )} <span aria-hidden="true">↗</span></a>`
          )
          .join("\n        ")}
        <a href="tel:${esc(profile.phone)}">${icon("phone")} ${esc(profile.phoneDisplay)}</a>
      </div>
    </div>
  </section>`;

  const headMarkup = head({
    title: site.title,
    description: site.description,
    pathValue: "/",
    keywords: site.keywords,
    jsonLd: homeJsonLd(),
  });
  return pageShell({ headMarkup, current: "home", body });
}

/* ---------- Projects page ---------- */

function buildProjects() {
  const description =
    "Nine production-minded AI, backend, and systems projects by Muhammad Ali: GraphEval-MCP, papertrail, Meridien Engine, Rifqah, Assist+, ledger-go, CV-lize, Redis clone, and SwiftCart — with source on GitHub.";

  const counts = Object.fromEntries(
    projectFilters.map((filter) => [
      filter.key,
      filter.key === "all"
        ? projects.length
        : projects.filter((project) => project.categoryKey === filter.key).length,
    ])
  );
  const filterButtons = projectFilters
    .map(
      (filter) =>
        `<button class="filter-btn" type="button" data-filter="${esc(filter.key)}" aria-pressed="${
          filter.key === "all" ? "true" : "false"
        }">${esc(filter.label)} <span class="filter-count">${counts[filter.key]}</span></button>`
    )
    .join("\n          ");

  const accounts = profile.githubAccounts.join(",");
  const jsonLd = innerJsonLd({
    pathValue: "/projects/",
    type: "CollectionPage",
    name: `Systems & Projects — ${profile.name}`,
    description,
    breadcrumbName: "Projects",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: project.link.href,
        description: project.description,
      })),
    },
  });

  const body = `<section class="page-hero">
    <div class="container">
      <p class="kicker">Systems index</p>
      <h1>Nine systems.<br><span class="accent">Zero hand-waving.</span></h1>
      <p class="page-lede">Agent evaluation harnesses, GraphRAG retrieval, multi-tenant SaaS, an ACID ledger, and systems-level clients. Filter by discipline, search by stack, then read the source.</p>
      <div class="page-hero-meta">
        <span class="meta-chip">${projects.length} repositories</span>
        <span class="meta-chip">AI · Backend · Systems</span>
        <span class="meta-chip">Open source</span>
      </div>
    </div>
  </section>

  <section class="section projects-page-section" aria-labelledby="projects-list-title">
    <div class="container">
      <h2 class="sr-only" id="projects-list-title">All systems</h2>
      <div class="filter-bar" data-project-controls hidden>
        <div class="filter-pills" role="group" aria-label="Filter projects by category">
          ${filterButtons}
        </div>
        <div class="filter-search" role="search">
          <label class="sr-only" for="project-search">Search systems</label>
          ${icon("search")}
          <input id="project-search" type="search" placeholder="Search stack, problem, or name…" autocomplete="off" spellcheck="false">
        </div>
      </div>
      <p id="project-count" class="result-count" aria-live="polite">${projects.length} systems</p>
      <div class="project-grid project-grid--full" id="project-grid">
        ${projects.map(projectCard).join("\n        ")}
      </div>
      <div class="empty-state" id="project-empty" hidden>
        <h3>No matches in this slice.</h3>
        <p>Try another keyword or reset the filters.</p>
        <button class="btn btn-ghost" type="button" data-reset-filters>Reset filters</button>
      </div>
    </div>
  </section>

  <section class="section lab-section" id="lab" aria-labelledby="lab-title">
    <div class="container">
      <div class="section-heading section-heading--split">
        <div>
          <p class="kicker">Live from GitHub</p>
          <h2 id="lab-title">Recent public work.</h2>
        </div>
        <p>Fetched in your browser from the GitHub API and cached for ten minutes. No token, no build step, no tracking.</p>
      </div>
      <div id="lab-section" data-accounts="${esc(accounts)}" data-exclude="mu7ammad-3lii.github.io,mu7ammad-3li.github.io,Resume">
        <div class="lab-grid" id="lab-grid"></div>
        <p class="lab-status" id="lab-status">Live repository data loads from GitHub when JavaScript is available.</p>
        <div class="lab-actions">
          ${externalLink(`https://github.com/${profile.githubAccounts[0]}`, `${esc(profile.githubAccounts[0])} on GitHub ${icon("arrow-up-right")}`)}
          &nbsp;
          ${externalLink(`https://github.com/${profile.githubAccounts[1]}`, `${esc(profile.githubAccounts[1])} (archive) ${icon("arrow-up-right")}`)}
        </div>
      </div>
    </div>
  </section>`;

  const headMarkup = head({
    title: `Systems & Projects — ${profile.name}`,
    description,
    pathValue: "/projects/",
    jsonLd,
  });
  return pageShell({ headMarkup, current: "projects", body });
}

/* ---------- Stack page ---------- */

function buildStack() {
  const description =
    "Muhammad Ali's engineering stack and principles: AI agents with Google ADK v2 and MCP, Hybrid GraphRAG, Go and Python backends, PostgreSQL 16 RLS, OpenTelemetry, and cost-aware cloud infrastructure.";

  const jsonLd = innerJsonLd({
    pathValue: "/stack/",
    type: "WebPage",
    name: `Stack & Engineering Principles — ${profile.name}`,
    description,
    breadcrumbName: "Stack",
  });

  const body = `<section class="page-hero">
    <div class="container">
      <p class="kicker">Stack &amp; principles</p>
      <h1>Boring foundations.<br><span class="accent">Ambitious edges.</span></h1>
      <p class="page-lede">The tools are only half the answer. This is how I choose them, where determinism belongs, and how agents stay accountable in production.</p>
      <div class="page-hero-meta">
        <span class="meta-chip">${skillGroups.length} practice areas</span>
        <span class="meta-chip">${principles.length} operating principles</span>
        <span class="meta-chip">Production-first</span>
      </div>
    </div>
  </section>

  <section class="section stack-page-section" id="principles" aria-labelledby="principles-title">
    <div class="container">
      <div class="section-heading">
        <p class="kicker">Operating principles</p>
        <h2 id="principles-title">How I make AI systems dependable.</h2>
        <p>Six rules that shape architecture decisions long before a model is called.</p>
      </div>
      <div class="principles-grid">
        ${principles
          .map(
            (principle) => `<article class="principle-card">
          <span class="principle-number">${esc(principle.number)}</span>
          <h3>${esc(principle.title)}</h3>
          <p>${esc(principle.body)}</p>
        </article>`
          )
          .join("\n        ")}
      </div>
      <div class="loop-card">
        <div class="loop-head">
          <h3>How I work with coding agents</h3>
          <p>Delegation with automated review loops — never blind generation.</p>
        </div>
        <div class="loop-steps">
          <div class="loop-step">
            <span>01</span>
            <strong>Frame</strong>
            <small>Define invariants, interfaces, and acceptance checks before generation.</small>
          </div>
          <div class="loop-step">
            <span>02</span>
            <strong>Delegate</strong>
            <small>Split work into scoped tasks with explicit context and file boundaries.</small>
          </div>
          <div class="loop-step">
            <span>03</span>
            <strong>Review</strong>
            <small>Run automated review loops and inspect diffs against the design.</small>
          </div>
          <div class="loop-step">
            <span>04</span>
            <strong>Verify</strong>
            <small>Reproduce with tests, evals, and traces before anything ships.</small>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="toolkit" aria-labelledby="toolkit-title">
    <div class="container">
      <div class="section-heading">
        <p class="kicker">Toolkit</p>
        <h2 id="toolkit-title">The working stack.</h2>
        <p>Grouped by where each tool earns its keep. Core résumé disciplines, plus adjacent tools I use in production.</p>
      </div>
      <div class="stack-detail-grid">
        ${skillGroups.map(stackGroup).join("\n        ")}
      </div>
      <div class="section-cta">
        <a class="btn btn-primary" href="${href("/projects/")}">See it in the systems ${icon("arrow-right", "icon--arrow")}</a>
        <a class="btn btn-ghost" href="${href("/resume/")}">Read the résumé</a>
      </div>
    </div>
  </section>`;

  const headMarkup = head({
    title: `Stack & Engineering Principles — ${profile.name}`,
    description,
    pathValue: "/stack/",
    jsonLd,
  });
  return pageShell({ headMarkup, current: "stack", body });
}

/* ---------- Résumé page ---------- */

function resumeJob(job) {
  const companyName = esc(job.company);
  const company = job.link
    ? externalLink(job.link, companyName)
    : companyName;
  return `<div class="resume-job">
        <div class="resume-job-head">
          <p class="resume-job-title">${esc(job.role)} <span class="at">at</span> <span class="resume-job-company">${company}</span></p>
          <span class="resume-job-period">${esc(periodText(job))}</span>
        </div>
        <p class="resume-job-meta">${esc(job.location)}</p>
        <ul class="resume-bullets">
          ${job.highlights.map((item) => `<li>${esc(item)}</li>`).join("\n          ")}
        </ul>
      </div>`;
}

function resumeProject(project) {
  return `<div class="resume-project">
        <div class="resume-project-head">
          <h3>${externalLink(project.link.href, esc(project.title))}</h3>
          <span class="resume-project-stack">${esc(project.stack.join(" · "))}</span>
        </div>
        <p>${esc(project.description)}</p>
      </div>`;
}

function buildResume() {
  const description =
    "Interactive résumé of Muhammad Ali — AI Systems & Backend Engineer in Cairo, Egypt. Experience at Maplora Tech, Meridien Engine, Cubeish (MediaSee), and Bella Egypt.";

  const jsonLd = innerJsonLd({
    pathValue: "/resume/",
    type: "WebPage",
    name: `Résumé — ${profile.name}`,
    description,
    breadcrumbName: "Résumé",
    mainEntity: personLd(),
  });

  const contactItems = [
    `<li>${icon("mail")}<a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></li>`,
    `<li>${icon("phone")}<a href="tel:${esc(profile.phone)}">${esc(profile.phoneDisplay)}</a></li>`,
    `<li>${icon("map-pin")}${esc(profile.location.display)}</li>`,
    ...profile.socials.map(
      (social) =>
        `<li>${icon(social.icon)}${externalLink(social.url, esc(social.url.replace(/^https?:\/\//, "").replace(/\/$/, "")))}</li>`
    ),
  ].join("\n          ");

  const skillRows = skillGroups
    .map(
      (group) =>
        `<div class="resume-skill-row"><dt>${esc(group.title)}</dt><dd>${esc(group.items.join(" · "))}</dd></div>`
    )
    .join("\n          ");

  const eduItems = education
    .map(
      (item) => `<div class="resume-edu-item">
        <div class="resume-edu-head">
          <h3>${esc(item.school)}</h3>
          <span class="resume-job-period">${esc(item.start)} — ${esc(item.end)}</span>
        </div>
        <p class="resume-edu-degree">${esc(item.degree)} · ${esc(item.location)}</p>
        <ul class="resume-bullets">
          ${item.details.map((detail) => `<li>${esc(detail)}</li>`).join("\n          ")}
        </ul>
      </div>`
    )
    .join("\n      ");

  const trainingItems = training
    .map(
      (item) =>
        `<li>${esc(item.name)} — ${esc(item.detail)}${item.year ? ` (${esc(item.year)})` : ""}</li>`
    )
    .join("\n          ");

  const body = `<div class="container resume-toolbar no-print">
    <a class="text-link" href="${href("/")}">${icon("arrow-left")} Back to portfolio</a>
    <div class="resume-actions">
      <button class="btn btn-ghost btn-sm" type="button" data-print>${icon("printer")} Print</button>
      ${externalLink(href("/Resume.pdf"), `${icon("external")} Open PDF`)}
      <a class="btn btn-primary btn-sm" href="${href("/Resume.pdf")}" download="Muhammad-Ali-Resume.pdf" type="application/pdf">${icon(
        "download"
      )} Download PDF</a>
      ${externalLink(href("/resume.json"), `${icon("file-text")} JSON Resume`)}
    </div>
  </div>

  <article class="container">
    <div class="resume-sheet">
      <header class="resume-head">
        <div>
          <p class="resume-overline">Résumé · Updated Dec 2026</p>
          <h1>${esc(profile.name)}</h1>
          <p class="resume-role">${esc(profile.role)} · ${esc(profile.location.city)}, ${esc(profile.location.country)}</p>
        </div>
        <img class="resume-photo" src="${href("/assets/portrait-480.webp")}" width="480" height="480" alt="Portrait of Muhammad Ali" loading="lazy" decoding="async">
      </header>
      <ul class="resume-contact">
          ${contactItems}
      </ul>

      <section class="resume-section" aria-labelledby="resume-summary">
        <h2 id="resume-summary">Summary</h2>
        <p>${esc(resumeSummary)}</p>
      </section>

      <section class="resume-section" aria-labelledby="resume-skills">
        <h2 id="resume-skills">Technical Skills</h2>
        <dl class="resume-skills">
          ${skillRows}
        </dl>
      </section>

      <section class="resume-section" aria-labelledby="resume-experience">
        <h2 id="resume-experience">Experience</h2>
        ${experience.map(resumeJob).join("\n      ")}
      </section>

      <section class="resume-section" aria-labelledby="resume-projects">
        <h2 id="resume-projects">Selected Projects</h2>
        ${projects.map(resumeProject).join("\n      ")}
      </section>

      <section class="resume-section" aria-labelledby="resume-education">
        <h2 id="resume-education">Education</h2>
        ${eduItems}
      </section>

      <section class="resume-section" aria-labelledby="resume-training">
        <h2 id="resume-training">Training &amp; Certifications</h2>
        <ul class="resume-bullets">
          ${trainingItems}
        </ul>
      </section>

      <p class="resume-footnote">Last updated Dec 2026 · PDF source: <a href="${href(
        "/Resume.pdf"
      )}" target="_blank" rel="noopener noreferrer">Resume.pdf</a> · Structured export: <a href="${href(
    "/resume.json"
  )}" target="_blank" rel="noopener noreferrer">resume.json</a> · Print this page for a clean one-to-two page copy.</p>
    </div>
  </article>`;

  const headMarkup = head({
    title: `Résumé — ${profile.name}`,
    description,
    pathValue: "/resume/",
    jsonLd,
  });
  return pageShell({ headMarkup, current: "resume", body });
}

/* ---------- 404 & offline ---------- */

function buildNotFound() {
  const description = "The page you requested could not be found on Muhammad Ali's portfolio.";
  const body = `<section class="utility-page">
    <div class="container">
      <p class="utility-code">404 · route not found</p>
      <h1>This route fell<br><span class="accent">out of the graph.</span></h1>
      <p>The page you're looking for doesn't exist — or it moved when a dependency was swapped for something deterministic.</p>
      <div class="utility-actions">
        <a class="btn btn-primary btn-lg" href="${href("/")}">${icon("arrow-left")} Back to home</a>
        <a class="btn btn-ghost btn-lg" href="${href("/projects/")}">Browse systems ${icon("arrow-right", "icon--arrow")}</a>
      </div>
      <div class="utility-art" aria-hidden="true">
        <div><span class="accent">$</span> curl -I ${esc(abs("/this-route"))}</div>
        <div><span class="accent">→</span> HTTP/2 404 <span class="accent">Not Found</span></div>
        <div><span class="ok">✓</span> try /projects/ or /resume/ instead</div>
      </div>
    </div>
  </section>`;

  const headMarkup = head({
    title: `Page not found — ${profile.name}`,
    description,
    canonical: false,
    noindex: true,
  });
  return pageShell({ headMarkup, current: null, body });
}

function buildOffline() {
  const description = "You are offline. Cached pages and assets from Muhammad Ali's portfolio remain available.";
  const body = `<section class="utility-page">
    <div class="container">
      <p class="utility-code">Offline · cached shell</p>
      <h1>Signal lost.<br><span class="accent">Context cached.</span></h1>
      <p>No network connection right now. Pages you've already visited and the core assets are stored locally, so you can keep reading. Reconnect and try again when you're back online.</p>
      <div class="utility-actions">
        <a class="btn btn-primary btn-lg" href="${href("/offline.html")}">${icon("refresh")} Try again</a>
        <a class="btn btn-ghost btn-lg" href="${href("/")}">${icon("arrow-left")} Home</a>
      </div>
      <div class="utility-art" aria-hidden="true">
        <div><span class="accent">$</span> navigator.onLine</div>
        <div><span class="accent">→</span> false</div>
        <div><span class="ok">✓</span> service worker cache is serving the routes you've visited</div>
      </div>
    </div>
  </section>`;

  const headMarkup = head({
    title: `Offline — ${profile.name}`,
    description,
    canonical: false,
    noindex: true,
  });
  return pageShell({ headMarkup, current: null, body });
}

/* ---------- Main build ---------- */

const VERSION = await computeVersion();
const PRECACHE = [
  href("/"),
  href("/offline.html"),
  `${href("/assets/styles.css")}?v=${VERSION}`,
  `${href("/assets/app.js")}?v=${VERSION}`,
  href("/favicon.svg"),
];

async function main() {
  await rm(OUT_DIR, { recursive: true, force: true });
  await mkdir(OUT_DIR, { recursive: true });

  // Copy static files from public/ into dist/.
  for (const entry of await readdir(PUBLIC_DIR)) {
    await cp(path.join(PUBLIC_DIR, entry), path.join(OUT_DIR, entry), { recursive: true, force: true });
  }
  await writeFile(path.join(OUT_DIR, ".nojekyll"), "");

  // Copy source assets into dist/assets. theme.js is inlined into each page.
  await mkdir(path.join(OUT_DIR, "assets"), { recursive: true });
  for (const asset of ["styles.css", "app.js"]) {
    await cp(path.join(SRC_DIR, "assets", asset), path.join(OUT_DIR, "assets", asset));
  }

  // Generate HTML pages.
  const pages = [
    ["index.html", buildHome()],
    ["projects/index.html", buildProjects()],
    ["stack/index.html", buildStack()],
    ["resume/index.html", buildResume()],
    ["404.html", buildNotFound()],
    ["offline.html", buildOffline()],
  ];
  for (const [relative, content] of pages) {
    await writeOut(relative, content);
  }

  // Service worker from template.
  const swTemplate = await readFile(path.join(SRC_DIR, "assets", "sw.js"), "utf8");
  const sw = swTemplate
    .replace("__VERSION__", JSON.stringify(VERSION))
    .replace("__BASE__", JSON.stringify(BASE_PATH))
    .replace("__OFFLINE_URL__", JSON.stringify(href("/offline.html")))
    .replace("__PRECACHE__", JSON.stringify(PRECACHE, null, 2));
  await writeOut("sw.js", sw);

  // Web app manifest.
  const manifest = {
    name: `${profile.name} — ${profile.role}`,
    short_name: profile.firstName,
    description: site.description,
    id: href("/"),
    start_url: href("/"),
    scope: href("/"),
    display: "standalone",
    background_color: "#0c0d0f",
    theme_color: "#0c0d0f",
    lang: "en",
    dir: "ltr",
    categories: ["portfolio", "developer", "technology"],
    icons: [
      { src: href("/assets/icons/icon-192.png"), sizes: "192x192", type: "image/png", purpose: "any" },
      { src: href("/assets/icons/icon-512.png"), sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: href("/assets/icons/icon-maskable-512.png"),
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Projects", short_name: "Projects", url: href("/projects/"), description: "Selected AI and backend systems" },
      { name: "Résumé", short_name: "Résumé", url: href("/resume/"), description: "Interactive résumé" },
      { name: "Stack", short_name: "Stack", url: href("/stack/"), description: "Toolkit and engineering principles" },
    ],
  };
  await writeOut("manifest.webmanifest", `${JSON.stringify(manifest, null, 2)}\n`);

  // JSON Resume export.
  const jsonResume = toJsonResume();
  if (jsonResume.meta) jsonResume.meta.lastModified = TODAY;
  await writeOut("resume.json", `${JSON.stringify(jsonResume, null, 2)}\n`);

  // Sitemap & robots.
  const sitemapPaths = ["/", "/projects/", "/stack/", "/resume/"];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPaths
  .map((p) => `  <url>\n    <loc>${esc(abs(p))}</loc>\n    <lastmod>${TODAY}</lastmod>\n  </url>`)
  .join("\n")}
</urlset>
`;
  await writeOut("sitemap.xml", sitemap);
  await writeOut("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${abs("/sitemap.xml")}\n`);

  // Optional custom domain file for GitHub Pages.
  if (customDomain) {
    await writeOut("CNAME", `${customDomain}\n`);
  }

  const files = await listFiles(OUT_DIR);
  const infos = await Promise.all(files.map((file) => stat(file)));
  const totalBytes = infos.reduce((sum, info) => sum + info.size, 0);

  console.log(
    `Built ${pages.length} pages · ${files.length} files · ${(totalBytes / 1024).toFixed(0)} KB · v${VERSION} → ${path.relative(
      ROOT,
      OUT_DIR
    ) || "."}/`
  );
  console.log(`  Site URL: ${SITE_URL}${BASE_PATH || "/"}${customDomain ? ` (CNAME ${customDomain})` : ""}`);
}

await main();
