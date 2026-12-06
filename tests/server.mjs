#!/usr/bin/env node
// The test server: serves dist/ the way the real host is expected to, as far as the tests
// need it. It reads dist/.htaccess and the .htaccess of each language folder and does
// what three kinds of lines in them say:
//   Header set <name> "<value>"      every answer carries these headers (the security
//                                    headers and the Content-Security-Policy), so a
//                                    script or style that the policy forbids fails here too
//   <FilesMatch "\.html$"> …         the Cache-Control line inside it, for HTML only
//   ErrorDocument 404 <page>         an address that does not exist gets that page, with
//                                    the status 404
// It is a stand-in. What the real host does is measured on the public address
// (tests/deployed.spec.mjs).
//
//   node tests/server.mjs [folder] [port]      default: dist 4177
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

const folder = path.resolve(process.argv[2] ?? 'dist');
const port = Number(process.argv[3] ?? 4177);

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2',
};

// The lines of one .htaccess file that are not comments.
function rulesOf(file) {
  if (!existsSync(file)) return [];
  return readFileSync(file, 'utf8').split('\n').map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
}

// Headers for every answer, and headers for HTML only (inside FilesMatch).
const always = {};
const htmlOnly = {};
let inside = false;
for (const line of rulesOf(path.join(folder, '.htaccess'))) {
  if (line.startsWith('<FilesMatch')) inside = true;
  else if (line.startsWith('</FilesMatch')) inside = false;
  const header = line.match(/^Header set (\S+) "(.*)"$/);
  if (header) (inside ? htmlOnly : always)[header[1]] = header[2];
}

// The "page not found" page of a folder: the nearest .htaccess with an ErrorDocument line.
function errorPageFor(urlPath) {
  const first = urlPath.split('/')[1];
  for (const dir of [path.join(folder, first), folder]) {
    const rule = rulesOf(path.join(dir, '.htaccess')).find((line) => line.startsWith('ErrorDocument 404 '));
    if (rule) return path.join(folder, rule.split(' ')[2]);
  }
  return null;
}

function send(response, status, file) {
  const type = TYPES[path.extname(file)] ?? 'application/octet-stream';
  const headers = { 'Content-Type': type, ...always, ...(file.endsWith('.html') ? htmlOnly : {}) };
  response.writeHead(status, headers).end(readFileSync(file));
}

createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  let file = path.join(folder, path.normalize(urlPath));
  if (!file.startsWith(folder) || path.basename(file).startsWith('.ht')) {
    response.writeHead(403, { 'Content-Type': 'text/plain' }).end('Forbidden');
    return;
  }
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!urlPath.endsWith('/')) { response.writeHead(301, { Location: urlPath + '/' }).end(); return; }
    file = path.join(file, 'index.html');
  }
  if (existsSync(file) && statSync(file).isFile()) { send(response, 200, file); return; }
  const errorPage = errorPageFor(urlPath);
  if (errorPage && existsSync(errorPage)) { send(response, 404, errorPage); return; }
  response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving ${folder} like the host at http://127.0.0.1:${port}/  (Ctrl+C stops it)`);
});
