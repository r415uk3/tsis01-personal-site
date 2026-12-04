#!/usr/bin/env node
// Serves a folder over HTTP on this machine only, for previews and tests.
//
//   node scripts/serve.mjs [folder] [port]      default: prototypes 4173
//
// No dependency: Node's own http and file modules.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";

const folder = resolve(process.argv[2] ?? "prototypes");
const port = Number(process.argv[3] ?? 4173);

const TYPES = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".avif": "image/avif", ".gif": "image/gif", ".ico": "image/x-icon", ".woff2": "font/woff2",
  ".mp4": "video/mp4", ".webm": "video/webm", ".txt": "text/plain; charset=utf-8",
  ".md": "text/plain; charset=utf-8", ".xml": "application/xml; charset=utf-8",
};

const server = createServer(async (request, response) => {
  // The path without the query string. A path that leaves the served folder is refused.
  const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  let file = normalize(join(folder, path));
  if (file !== folder && !file.startsWith(folder + sep)) {
    response.writeHead(403, { "Content-Type": "text/plain" }).end("Forbidden");
    return;
  }
  try {
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith("/")) {
        // Without the slash, relative links on the page would point one folder too high.
        response.writeHead(301, { Location: path + "/" }).end();
        return;
      }
      file = join(file, "index.html");
    }
    const body = await readFile(file);
    response.writeHead(200, {
      "Content-Type": TYPES[extname(file)] ?? "application/octet-stream",
      "Cache-Control": "no-store", // always show the latest version while working
    });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Serving ${folder} at http://localhost:${port}/  (Ctrl+C stops it)`);
});
