import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const PAGE_FILES = [
  "index.html",
  "projects/index.html",
  "stack/index.html",
  "resume/index.html",
  "404.html",
  "offline.html",
];
const CORE_PAGES = new Set(["index.html", "projects/index.html", "stack/index.html", "resume/index.html"]);

const readDist = (relative) => readFile(path.join(DIST, relative), "utf8");
const exists = async (relative) => {
  try {
    return (await stat(path.join(DIST, relative))).isFile();
  } catch {
    return false;
  }
};

const pages = Object.fromEntries(await Promise.all(PAGE_FILES.map(async (file) => [file, await readDist(file)])));
const home = pages["index.html"];
const base = home.match(/<html[^>]*\bdata-base="([^"]*)"/)?.[1] ?? "";
const canonicalHome = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1] ?? "";
const siteOrigin = new URL(canonicalHome).origin;

async function listDistFiles(dir = DIST, prefix = "") {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await listDistFiles(path.join(dir, entry.name), rel)));
    else if (entry.isFile()) out.push(rel);
  }
  return out;
}

function internalPath(raw) {
  if (!raw || raw.startsWith("#")) return null;
  if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(raw)) return null;
  const clean = raw.split("#")[0].split("?")[0];
  if (!clean) return null;
  let pathname = clean;
  if (base) {
    if (pathname === base) pathname = "/";
    else if (pathname.startsWith(base + "/")) pathname = pathname.slice(base.length);
    else return `unprefixed:${raw}`;
  }
  if (!pathname.startsWith("/")) return `relative:${raw}`;
  return pathname;
}

async function targetExists(pathname) {
  if (pathname.startsWith("unprefixed:") || pathname.startsWith("relative:")) return false;
  let clean = pathname.replace(/^\/+/, "");
  if (!clean) return exists("index.html");
  if (pathname.endsWith("/")) clean = `${clean}index.html`;
  return exists(clean);
}

test("build outputs the full static site", async () => {
  const required = [
    "index.html",
    "projects/index.html",
    "stack/index.html",
    "resume/index.html",
    "404.html",
    "offline.html",
    "sitemap.xml",
    "robots.txt",
    "manifest.webmanifest",
    "resume.json",
    "sw.js",
    ".nojekyll",
    "favicon.svg",
    "Resume.pdf",
    "assets/styles.css",
    "assets/app.js",
    "assets/og.png",
    "assets/portrait-480.webp",
    "assets/portrait-800.webp",
    "assets/portrait-1200.webp",
    "assets/fonts/bricolage-grotesque-latin.woff2",
    "assets/fonts/geist-latin.woff2",
    "assets/fonts/jetbrains-mono-latin.woff2",
    "assets/fonts/OFL-BricolageGrotesque.txt",
    "assets/fonts/OFL-Geist.txt",
    "assets/fonts/OFL-JetBrainsMono.txt",
    "assets/icons/icon-192.png",
    "assets/icons/icon-512.png",
    "assets/icons/icon-maskable-512.png",
    "assets/icons/apple-touch-icon.png",
  ];
  for (const file of required) {
    assert.ok(await exists(file), `Missing dist/${file}`);
    if (file !== ".nojekyll") {
      assert.ok((await stat(path.join(DIST, file))).size > 0, `Empty dist/${file}`);
    }
  }
  const files = await listDistFiles();
  assert.ok(!files.some((file) => file.startsWith("_next/")), "Next.js artifacts leaked into dist");
  assert.ok(!files.some((file) => file.startsWith("assets/portrait-source")), "Source portrait should not ship");
  assert.ok(!files.includes("assets/theme.js"), "theme.js should be inlined instead of shipped");
});

test("fonts are valid WOFF2 and licensed", async () => {
  for (const name of ["bricolage-grotesque-latin", "geist-latin", "jetbrains-mono-latin"]) {
    const buf = await readFile(path.join(DIST, "assets/fonts", `${name}.woff2`));
    assert.equal(buf.subarray(0, 4).toString("ascii"), "wOF2", `${name}.woff2 has an invalid signature`);
  }
  assert.match(await readDist("assets/fonts/OFL-BricolageGrotesque.txt"), /SIL OPEN FONT LICENSE/i);
  assert.match(await readDist("assets/fonts/OFL-Geist.txt"), /SIL OPEN FONT LICENSE/i);
  assert.match(await readDist("assets/fonts/OFL-JetBrainsMono.txt"), /SIL OPEN FONT LICENSE/i);

  for (const file of PAGE_FILES) {
    for (const font of ["bricolage-grotesque-latin", "geist-latin"]) {
      const href = `${base}/assets/fonts/${font}.woff2`;
      assert.ok(
        pages[file].includes(`<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin>`),
        `${file}: missing preload for ${font}`
      );
    }
  }
});

test("PDF, OG image, and icons are real assets", async () => {
  const pdf = await readFile(path.join(DIST, "Resume.pdf"));
  assert.equal(pdf.subarray(0, 5).toString("ascii"), "%PDF-");
  assert.ok(pdf.length > 50_000, "Resume.pdf looks truncated or empty");

  const og = await readFile(path.join(DIST, "assets/og.png"));
  assert.equal(og.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
  assert.equal(og.readUInt32BE(16), 1200);
  assert.equal(og.readUInt32BE(20), 630);

  for (const icon of ["icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"]) {
    const buf = await readFile(path.join(DIST, "assets/icons", icon));
    assert.equal(buf.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `${icon} is not a PNG`);
  }
});

test("every HTML page is well-formed and accessible enough to ship", () => {
  for (const file of PAGE_FILES) {
    const html = pages[file];
    assert.match(html, /^<!doctype html>\n<html lang="en" data-base="[^"]*">/i, `${file}: bad doctype/html root`);
    assert.equal((html.match(/<h1\b/gi) || []).length, 1, `${file}: expected exactly one h1`);
    assert.equal((html.match(/<main\b/gi) || []).length, 1, `${file}: expected exactly one main`);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/, `${file}: viewport`);
    assert.match(html, /<meta name="description" content="[^"]{40,}">/, `${file}: description`);
    assert.match(html, /<title>[^<]{10,}<\/title>/, `${file}: title`);
    assert.match(html, /class="skip-link"/, `${file}: skip link`);
    assert.ok(pages[file].includes("data-theme-toggle"), `${file}: theme toggle missing`);
    assert.ok(pages[file].includes('id="command-palette"'), `${file}: command palette missing`);
    assert.ok(pages[file].includes('id="toast"'), `${file}: toast missing`);

    // Content Security Policy: strict, self-hosted, API only for the live GitHub lab.
    const csp = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)"/)?.[1] || "";
    assert.match(html, /http-equiv="Content-Security-Policy" content="[^"]*default-src 'self'/, `${file}: CSP`);
    for (const directive of [
      "script-src 'self'",
      "style-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "connect-src 'self' https://api.github.com",
    ]) {
      assert.ok(html.includes(directive), `${file}: CSP missing ${directive}`);
    }
    const themeHash = csp.match(/script-src 'self' 'sha256-([^']+)'/)?.[1];
    assert.ok(themeHash, `${file}: CSP missing inline theme hash`);

    // No inline style attributes, inline event handlers, or unapproved inline scripts.
    assert.doesNotMatch(html, /\sstyle\s*=/i, `${file}: inline style attribute found`);
    assert.doesNotMatch(html, /\s+on(?:click|load|error|mouseover|focus|submit|change|keydown|keyup)\s*=/i, `${file}: inline handler found`);
    let inlineThemeScripts = 0;
    for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      const attrs = match[1];
      if (!/\bsrc=/.test(attrs)) {
        if (/type="application\/ld\+json"/.test(attrs)) {
          assert.doesNotThrow(() => JSON.parse(match[2]), `${file}: invalid JSON-LD`);
          continue;
        }
        inlineThemeScripts += 1;
        const digest = createHash("sha256").update(match[2]).digest("base64");
        assert.equal(digest, themeHash, `${file}: inline script does not match CSP hash`);
        assert.ok(match[2].includes('localStorage.getItem("theme")'), `${file}: unexpected inline script`);
        assert.ok(match[2].includes('classList.add("js")'), `${file}: theme bootstrap incomplete`);
      }
    }
    assert.equal(inlineThemeScripts, 1, `${file}: expected exactly one inline theme bootstrap`);

    // External links must not leak the opener.
    for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/gi)) {
      assert.match(match[0], /\brel="noopener noreferrer"/, `${file}: target=_blank without rel: ${match[0]}`);
    }
  }
});

test("canonical, Open Graph, and Twitter metadata are complete", () => {
  if (!process.env.SITE_URL && !process.env.CUSTOM_DOMAIN) {
    assert.equal(siteOrigin, "https://mu7ammad-3lii.github.io");
  }
  assert.ok(
    home.includes('href="https://github.com/mu7ammad-3lii/mu7ammad-3lii.github.io"'),
    "footer should link to the new source repository"
  );
  const expectedPaths = {
    "index.html": "/",
    "projects/index.html": "/projects/",
    "stack/index.html": "/stack/",
    "resume/index.html": "/resume/",
  };
  for (const [file, route] of Object.entries(expectedPaths)) {
    const html = pages[file];
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(canonical, `${siteOrigin}${base}${route}`, `${file}: canonical URL`);
    assert.match(html, /<meta property="og:title" content="[^"]+">/, `${file}: og:title`);
    assert.match(html, /<meta property="og:description" content="[^"]+">/, `${file}: og:description`);
    assert.match(html, /<meta property="og:type" content="website">/, `${file}: og:type`);
    assert.match(
      html,
      new RegExp(`<meta property="og:image" content="${siteOrigin}${base}/assets/og\\.png">`),
      `${file}: og:image`
    );
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/, `${file}: twitter card`);
    assert.match(html, /<meta name="robots" content="index, follow/, `${file}: robots`);
  }
  for (const file of ["404.html", "offline.html"]) {
    assert.match(pages[file], /<meta name="robots" content="noindex, follow">/, `${file}: noindex`);
    assert.ok(!pages[file].includes('rel="canonical"'), `${file}: should not have canonical`);
  }
});

test("structured data is valid and describes a person on the home page", () => {
  const homeLd = JSON.parse(home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const graph = homeLd["@graph"];
  assert.ok(Array.isArray(graph));
  const person = graph.find((node) => node["@type"] === "Person");
  assert.ok(person, "Person schema missing");
  assert.equal(person.name, "Muhammad Ali");
  assert.equal(person.jobTitle, "AI Systems & Backend Engineer");
  assert.equal(person.email, "mu7ammad.3lii@gmail.com");
  assert.ok(person.sameAs.some((url) => url.includes("github.com/mu7ammad-3lii")));
  assert.ok(person.sameAs.some((url) => url.includes("linkedin.com/in/muhammad-3lii")));
  assert.ok(graph.some((node) => node["@type"] === "WebSite"));
  assert.ok(graph.some((node) => node["@type"] === "ProfilePage"));

  const projectsLd = JSON.parse(
    pages["projects/index.html"].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  );
  const list = projectsLd["@graph"].find((node) => node.mainEntity?.["@type"] === "ItemList");
  assert.equal(list.mainEntity.itemListElement.length, 9);
  for (const file of ["stack/index.html", "resume/index.html"]) {
    const parsed = JSON.parse(pages[file].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.ok(parsed["@graph"].some((node) => node["@type"] === "BreadcrumbList"), `${file}: breadcrumb missing`);
  }
});

test("all internal links, images, scripts, and srcsets resolve to built files", async () => {
  for (const file of PAGE_FILES) {
    const html = pages[file];
    const refs = [];
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) refs.push(match[1]);
    for (const match of html.matchAll(/\bsrcset="([^"]+)"/gi)) {
      for (const part of match[1].split(",")) refs.push(part.trim().split(/\s+/)[0]);
    }
    for (const raw of refs) {
      const pathname = internalPath(raw);
      if (pathname === null) continue;
      assert.ok(await targetExists(pathname), `${file}: broken internal reference ${raw}`);
    }
  }
});

test("CSS fonts resolve relative to the stylesheet", async () => {
  const css = await readDist("assets/styles.css");
  const urls = [...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((match) => match[1]);
  assert.ok(urls.length >= 3, "expected @font-face URLs");
  for (const raw of urls) {
    if (/^(data:|https?:)/.test(raw)) continue;
    const resolved = path.posix.normalize(path.posix.join("assets", raw));
    assert.ok(await exists(resolved), `CSS url() does not exist: ${raw} -> ${resolved}`);
  }
  assert.ok(!css.includes("fonts.googleapis.com") && !css.includes("fonts.gstatic.com"), "external fonts found in CSS");
});

test("performance guardrails: no blur, marquee, or scroll-reveal motion", async () => {
  const css = await readDist("assets/styles.css");
  assert.doesNotMatch(css, /backdrop-filter/i, "backdrop-filter found in CSS");
  assert.doesNotMatch(css, /\bfilter:\s*blur\(/i, "blur filter found in CSS");
  assert.doesNotMatch(css, /animation:\s*ticker/i, "ticker animation found in CSS");
  assert.doesNotMatch(css, /animation-timeline:\s*view\(/i, "scroll-driven reveal found in CSS");
  const allHtml = PAGE_FILES.map((file) => pages[file]).join("\n");
  assert.ok(!/\bclass="[^"]*\breveal\b/.test(allHtml), "reveal class should not be emitted");
  assert.equal((home.match(/class="ticker-group"/g) || []).length, 1, "ticker should be a static single group");
});

test("content reflects master_resume.yaml and contains no leftovers", () => {
  const allHtml = PAGE_FILES.map((file) => pages[file]).join("\n");
  const expectedOnHome = [
    "Maplora Tech",
    "Vitesse Transport",
    "Meridien Engine",
    "Cubeish (MediaSee)",
    "Bella Egypt",
    "GraphEval-MCP",
    "papertrail",
    "Assist+",
    "ledger-go",
    "CV-lize",
    "Rifqah",
    "Redis clone (from scratch)",
    "SwiftCart",
    "~3",
    "93%",
    "71,000+",
    "800ms → 150ms",
    "800→150",
    "70%",
    "40–80%",
  ];
  for (const text of expectedOnHome) {
    assert.ok(home.includes(text), `Home page missing: ${text}`);
  }
  for (const stale of [
    "eBSEG",
    "Freelance Full-Stack Software Engineer",
    "Software Engineer (AI &amp; Backend)",
    "Co-Founder &amp; Full-Stack Software Engineer",
    "Distributed Rate Limiter",
    "Rifqah &amp; Redis Clone",
    "ledger-go &amp; Distributed Rate Limiter",
    "lorem ipsum",
    "TODO",
  ]) {
    assert.ok(!allHtml.includes(stale), `Stale content found: ${stale}`);
  }
  assert.ok(!/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(allHtml), "External Google Fonts reference found");

  const resumeHtml = pages["resume/index.html"];
  for (const text of [
    "Maplora Tech",
    "Meridien Engine",
    "Cubeish (MediaSee)",
    "Bella Egypt",
    "Google ADK v2",
    "Row-Level Security",
    "Control and Computer Engineering",
    "Embedded C",
    "Become an AI Engineer",
  ]) {
    assert.ok(resumeHtml.includes(text), `Résumé page missing: ${text}`);
  }
  for (const job of [
    "Agentic AI Engineer",
    "Backend Software Engineer",
    "Full Stack Engineer",
    "Founder &amp; Software Engineer",
  ]) {
    assert.ok(resumeHtml.includes(job), `Résumé page missing role: ${job}`);
  }
  assert.ok(resumeHtml.includes("Suez Canal University"));
  assert.ok(resumeHtml.includes("Bella Egypt"));
});

test("projects page has accessible filtering, search, and a live GitHub lab", () => {
  const html = pages["projects/index.html"];
  assert.equal((html.match(/class="project-card"/g) || []).length, 9, "expected nine project cards");
  for (const key of ["all", "ai", "backend", "saas", "systems"]) {
    assert.ok(html.includes(`data-filter="${key}"`), `missing filter ${key}`);
    assert.ok(html.includes(`data-category="${key}"`) || key === "all", `missing category ${key}`);
  }
  assert.ok(html.includes('<span class="filter-count">9</span>'), "all filter should count nine systems");
  for (const href of [
    "https://github.com/mu7ammad-3lii/GraphEval-MCP",
    "https://github.com/mu7ammad-3lii/papertrail",
    "https://github.com/meridien-engine",
    "https://github.com/mu7ammad-3li/Rifqah",
    "https://github.com/mu7ammad-3li/assist-plus",
    "https://github.com/mu7ammad-3li/cv-lize",
    "https://github.com/mu7ammad-3li/redis-clone",
    "https://github.com/mu7ammad-3li/swiftcart",
  ]) {
    assert.ok(html.includes(`href="${href}"`), `missing project link ${href}`);
  }
  assert.match(html, /<input id="project-search" type="search"/);
  assert.match(html, /id="project-count"[^>]*aria-live="polite"/);
  assert.match(html, /data-project-controls hidden/);
  assert.match(html, /id="lab-section" data-accounts="mu7ammad-3lii,mu7ammad-3li"/);
  assert.match(html, /data-exclude="mu7ammad-3lii\.github\.io,mu7ammad-3li\.github\.io,Resume"/);
  assert.match(html, /id="lab-grid"/);
});

test("resume.json is a valid JSON Resume export built from the same data", async () => {
  const resume = JSON.parse(await readDist("resume.json"));
  assert.equal(resume.$schema, "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json");
  assert.equal(resume.basics.name, "Muhammad Ali");
  assert.equal(resume.basics.label, "AI Systems & Backend Engineer");
  assert.equal(resume.basics.email, "mu7ammad.3lii@gmail.com");
  assert.equal(resume.basics.phone, "+20 112 800 5224");
  assert.equal(resume.basics.url, `${siteOrigin}${base}/`);
  assert.equal(resume.basics.profiles.length, 3);
  assert.deepEqual(
    resume.work.map((job) => job.name),
    ["Maplora Tech", "Meridien Engine", "Cubeish (MediaSee)", "Bella Egypt"]
  );
  assert.equal(resume.work[0].startDate, "2026-08");
  assert.equal(resume.work[0].endDate, undefined);
  assert.equal(resume.work[1].startDate, "2025-09");
  assert.equal(resume.work[1].endDate, "2026-11");
  assert.equal(resume.work[2].startDate, "2024-09");
  assert.equal(resume.work[2].endDate, "2025-09");
  assert.equal(resume.work[3].startDate, "2023-02");
  assert.equal(resume.work[3].endDate, "2025-02");
  assert.equal(resume.projects.length, 9);
  assert.equal(resume.projects[0].name, "GraphEval-MCP");
  assert.equal(resume.projects[0].url, "https://github.com/mu7ammad-3lii/GraphEval-MCP");
  assert.equal(resume.projects[7].url, "https://github.com/mu7ammad-3li/redis-clone");
  assert.equal(resume.projects[8].url, "https://github.com/mu7ammad-3li/swiftcart");
  assert.equal(resume.skills.length, 8);
  assert.equal(resume.education.length, 1);
  assert.equal(resume.education[0].area, "Bachelor of Engineering in Control and Computer Engineering");
  assert.equal(resume.meta.canonical, `${siteOrigin}${base}/resume.json`);
  assert.match(resume.meta.lastModified, /^\d{4}-\d{2}-\d{2}$/);
});

test("sitemap, robots, and manifest are coherent", async () => {
  const sitemap = await readDist("sitemap.xml");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.deepEqual(locs, [
    `${siteOrigin}${base}/`,
    `${siteOrigin}${base}/projects/`,
    `${siteOrigin}${base}/stack/`,
    `${siteOrigin}${base}/resume/`,
  ]);
  assert.match(sitemap, /<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/);

  const robots = await readDist("robots.txt");
  assert.match(robots, /User-agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.ok(robots.includes(`Sitemap: ${siteOrigin}${base}/sitemap.xml`));

  const manifest = JSON.parse(await readDist("manifest.webmanifest"));
  assert.equal(manifest.start_url, `${base}/`);
  assert.equal(manifest.scope, `${base}/`);
  assert.equal(manifest.display, "standalone");
  assert.ok(manifest.icons.length >= 3);
  for (const iconEntry of manifest.icons) {
    const pathname = internalPath(iconEntry.src);
    assert.ok(pathname && (await targetExists(pathname)), `manifest icon missing: ${iconEntry.src}`);
  }
  assert.ok(manifest.icons.some((iconEntry) => iconEntry.purpose === "maskable"));
  for (const shortcut of manifest.shortcuts) {
    const pathname = internalPath(shortcut.url);
    assert.ok(pathname && (await targetExists(pathname)), `manifest shortcut missing: ${shortcut.url}`);
  }
});

test("service worker precaches valid routes and styles/scripts are versioned", async () => {
  const sw = await readDist("sw.js");
  assert.match(sw, /const VERSION = "[a-f0-9]{12}";/);
  assert.equal(sw.match(/const BASE = ("[^"]*");/)?.[1], JSON.stringify(base));
  const offline = sw.match(/const OFFLINE_URL = ("[^"]*");/)?.[1];
  assert.equal(JSON.parse(offline), `${base}/offline.html`);
  const precache = JSON.parse(sw.match(/const PRECACHE = (\[[\s\S]*?\]);/)[1]);
  assert.ok(precache.length >= 4, "precache list is too small");
  for (const raw of precache) {
    const pathname = internalPath(raw);
    assert.ok(pathname && (await targetExists(pathname)), `SW precache target missing: ${raw}`);
  }
  assert.ok(precache.includes(`${base}/`), "precache should include the home page");
  assert.ok(precache.includes(`${base}/offline.html`), "precache should include the offline page");
  assert.ok(
    !precache.some((raw) => /\.(?:woff2|pdf|webp|png)(?:$|\?)/i.test(raw) || raw.includes("theme.js")),
    "precache should not include heavy fonts, portraits, PDF, or inlined theme.js"
  );
  assert.ok(!sw.includes("ignoreSearch"), "SW must not use ignoreSearch (stale asset risk)");
  assert.ok(sw.includes('addEventListener("fetch"'));
  assert.ok(sw.includes('addEventListener("install"'));
  assert.ok(sw.includes('caches.match') || sw.includes("cache.match"));

  const version = sw.match(/const VERSION = "([a-f0-9]{12})";/)[1];
  for (const file of PAGE_FILES) {
    assert.ok(pages[file].includes(`assets/styles.css?v=${version}`), `${file}: unversioned CSS`);
    assert.ok(pages[file].includes(`assets/app.js?v=${version}`), `${file}: unversioned app.js`);
  }
  const css = await readDist("assets/styles.css");
  assert.ok(!/url\((?!["']?\.\/fonts\/)/.test(css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/url\(data:[^)]*\)/g, "")));
});

test("core interactions are wired without inline handlers", async () => {
  const app = await readDist("assets/app.js");
  for (const marker of [
    "data-theme-toggle",
    "data-cmd-open",
    "data-copy-email",
    "data-project-controls",
    "api.github.com",
    "navigator.serviceWorker",
    "data-print",
    "data-reset-filters",
  ]) {
    assert.ok(app.includes(marker), `app.js missing handling for ${marker}`);
  }
  assert.ok(!/style\s*\./.test(app), "app.js should not set inline styles");
  const theme = await readFile(path.join(ROOT, "src/assets/theme.js"), "utf8");
  assert.ok(theme.includes('localStorage.getItem("theme")'));
  assert.ok(theme.includes('classList.add("js")'));
});
