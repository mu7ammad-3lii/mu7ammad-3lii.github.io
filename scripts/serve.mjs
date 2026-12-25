#!/usr/bin/env node
/** Tiny zero-dependency static server for previewing dist/ locally. */

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(ROOT, "dist");
const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
};

function resolveSafe(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  const normalized = path.posix.normalize(decoded).replace(/^\/+/, "");
  const candidate = path.resolve(DIST, normalized);
  if (candidate !== DIST && !candidate.startsWith(DIST + path.sep)) return null;
  return candidate;
}

async function fileInfo(file) {
  try {
    const info = await stat(file);
    return info.isFile() ? info : null;
  } catch {
    return null;
  }
}

async function sendFile(req, res, file, status = 200) {
  const body = await readFile(file);
  const ext = path.extname(file).toLowerCase();
  res.writeHead(status, {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "Content-Length": body.length,
    "Cache-Control": "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });
  res.end(req.method === "HEAD" ? undefined : body);
}

const server = createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" });
    res.end("Method not allowed");
    return;
  }

  let pathname = "/";
  try {
    pathname = new URL(req.url || "/", "http://localhost").pathname;
  } catch {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  // If built with BASE_PATH, allow previewing under that prefix as well.
  let target = pathname;
  const baseFile = path.join(DIST, "index.html");
  let baseAttr = "";
  try {
    const html = await readFile(baseFile, "utf8");
    const match = html.match(/<html[^>]*\bdata-base="([^"]*)"/);
    baseAttr = match ? match[1] : "";
  } catch {
    /* fall through to 404 */
  }
  if (baseAttr && (target === baseAttr || target.startsWith(baseAttr + "/"))) {
    target = target.slice(baseAttr.length) || "/";
  }

  const candidate = resolveSafe(target);
  if (!candidate) {
    res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Bad request");
    return;
  }

  let info = await fileInfo(candidate);
  if (info) {
    await sendFile(req, res, candidate);
    return;
  }

  if (!path.extname(candidate)) {
    const withHtml = candidate + ".html";
    if (await fileInfo(withHtml)) {
      await sendFile(req, res, withHtml);
      return;
    }
    const indexFile = path.join(candidate, "index.html");
    if (await fileInfo(indexFile)) {
      if (!pathname.endsWith("/")) {
        res.writeHead(301, { Location: pathname + "/" + (req.url?.includes("?") ? `?${req.url.split("?")[1]}` : "") });
        res.end();
        return;
      }
      await sendFile(req, res, indexFile);
      return;
    }
  }

  const notFound = path.join(DIST, "404.html");
  if (await fileInfo(notFound)) {
    await sendFile(req, res, notFound, 404);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Preview server: http://localhost:${PORT}`);
  console.log("Press Ctrl+C to stop.");
});
