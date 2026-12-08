// Local preview of the site with the headers Vercel will send: node site/scripts/serve.js [port]
// Reads vercel.json at the repository root, so a Content-Security-Policy that would break the
// page breaks it here first. Two things are left out because they only make sense over https:
// Strict-Transport-Security, and the policy's upgrade-insecure-requests.
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..", "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const dir = path.join(root, config.outputDirectory);
const port = Number(process.argv[2]) || 5177;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
};

const rules = (config.headers || []).map((rule) => ({
  match: new RegExp(`^${rule.source}$`),
  headers: rule.headers,
}));

function headersFor(urlPath) {
  const out = { "Cache-Control": "no-store" };
  for (const rule of rules) {
    if (!rule.match.test(urlPath)) continue;
    for (const { key, value } of rule.headers) {
      if (key === "Strict-Transport-Security" || key === "Cache-Control") continue;
      out[key] = key === "Content-Security-Policy" ? value.replace(/;\s*upgrade-insecure-requests/, "") : value;
    }
  }
  return out;
}

// The file a path names: itself, its index.html, or (clean URLs) the .html of the same name.
function fileFor(urlPath) {
  const wanted = path.join(dir, path.normalize(decodeURIComponent(urlPath)));
  if (!wanted.startsWith(dir)) return null;
  for (const candidate of [wanted, path.join(wanted, "index.html"), `${wanted}.html`]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

http.createServer((req, res) => {
  const urlPath = new URL(req.url, "http://localhost").pathname;
  let file = null;
  try { file = fileFor(urlPath); } catch (e) { /* a path that cannot be decoded is not found */ }
  const status = file ? 200 : 404;
  file = file || path.join(dir, "404.html");
  const headers = headersFor(urlPath);
  headers["Content-Type"] = TYPES[path.extname(file)] || "application/octet-stream";
  res.writeHead(status, headers);
  fs.createReadStream(file).pipe(res);
}).listen(port, "127.0.0.1", () => {
  console.log(`Driftforge site on http://localhost:${port} with vercel.json's headers`);
});
