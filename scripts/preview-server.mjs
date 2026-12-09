#!/usr/bin/env node
/**
 * Minimal static preview server for Playwright E2E and WCAG 2.2 AA tests.
 * Cross-platform alternative to inline shell-escaped `node -e` in playwright.config.mjs.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".png": "image/png"
};

http
  .createServer((req, res) => {
    let urlPath = (req.url || "/").split("?")[0];
    if (urlPath.endsWith("/")) urlPath += "index.html";
    const filePath = path.resolve(ROOT, urlPath.replace(/^\/+/, ""));
    if (!filePath.startsWith(ROOT) || !fs.existsSync(filePath)) {
      res.writeHead(404);
      res.end("404");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  })
  .listen(4173, "127.0.0.1");
