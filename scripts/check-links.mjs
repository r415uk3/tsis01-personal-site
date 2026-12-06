// check-links.mjs: do the links and files of the built site hold together?
// (AC-15, AC-31, NFR-04, NFR-11)
//
// Works on the files in dist/ without a browser. Six sections:
//   1. Internal references  every href, src, srcset candidate, form address, share image,
//                           manifest icon and url(...) of the style sheet leads to a file
//                           in dist/, and every #fragment to an id in the target page
//   2. AC-31                sitemap.xml lists every indexed page with its language
//                           alternates, robots.txt points to it, every page declares a
//                           favicon and a share image, pages that are not indexed say so
//   3. AC-15                every external link is https:// and is one of the approved
//                           addresses in content/site.json, and each of those is linked
//   4. External links       the only network step: each external address is requested
//                           once and its status is printed. The submit address of the
//                           form service is never requested: a request there is a message.
//                           LinkedIn, Telegram and a page behind Cloudflare's browser check
//                           do not tell a program whether the page exists: they are marked
//                           "hand" and are opened by a person once (AC-15).
//   5. NFR-11               no "TODO", "FIXME", "lorem ipsum" or "{{" in a built file
//   6. NFR-04               no EXIF, XMP or IPTC metadata in a published image
//
// Usage:  node scripts/check-links.mjs [--offline]       (npm run check:links)
//         --offline   skip section 4, so that nothing is requested from the network
// Output: per section one line per check, "ok" or "FAIL"; "hand" marks an external link
//         that cannot be confirmed automatically and has to be opened by a person once.
// Exit code 0: no FAIL. Exit code 1: at least one FAIL.
// The site must be built first (npm run build); this script does not build it.

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIST = 'dist';
const offline = process.argv.includes('--offline');
const site = JSON.parse(readFileSync('content/site.json', 'utf8'));
const LANGUAGES = site.languages.map((language) => language.code);

// The pages of each language that search engines may index, as the end of their address.
// The "thank you" page and the "page not found" page are left out on purpose.
const INDEXED_PAGES = ['', 'about/', 'education/', 'projects/', 'plans/', 'contact/'];

// Sites that do not tell an automated client whether a profile exists.
const CANNOT_CONFIRM = {
  'www.linkedin.com': 'LinkedIn answers automated clients with 999 or a login page',
  't.me': 'Telegram answers 200 for any name',
};

// What a browser sends as its name. Generic on purpose: it says nothing about this project.
const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// ---------- Printing and counting ----------

const count = { ok: 0, fail: 0, hand: 0 };
function section(title) { console.log(`\n${title}`); }
function ok(text) { count.ok += 1; console.log(`  ok    ${text}`); }
function fail(text) { count.fail += 1; console.log(`  FAIL  ${text}`); }
function hand(text) { count.hand += 1; console.log(`  hand  ${text}`); }
function note(text) { console.log(`  note  ${text}`); }

// ---------- Reading dist/ ----------

// Every file in a folder and the folders inside it, in alphabetical order.
function filesIn(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...filesIn(full));
    else found.push(full);
  }
  return found.sort();
}

// The tags of an HTML or XML text as a list of { name, attrs }. Comments are removed
// first, because a comment may contain something that looks like a tag.
function tagsOf(text) {
  const tags = [];
  const withoutComments = text.replace(/<!--[\s\S]*?-->/g, '');
  // A tag: "<", a name, then quoted texts or any character that is not ">".
  for (const tag of withoutComments.matchAll(/<([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) {
    const attrs = {};
    // An attribute: a name, and perhaps "=" with a value in double quotes, single quotes or none.
    for (const attr of tag[2].matchAll(/([^\s"'=<>/]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      const value = attr[2] ?? attr[3] ?? attr[4] ?? '';
      attrs[attr[1].toLowerCase()] = value.replaceAll('&amp;', '&');
    }
    tags.push({ name: tag[1].toLowerCase(), attrs });
  }
  return tags;
}

// The file in dist/ that the server sends for a path of the site, or null if there is none.
// A path that ends in "/" means the index.html of that folder.
function fileFor(urlPath) {
  let relative = decodeURIComponent(urlPath);
  if (relative.endsWith('/')) relative += 'index.html';
  const file = path.join(DIST, relative);
  return existsSync(file) && statSync(file).isFile() ? file : null;
}

// The address of a file of dist/ on the site: dist/en/index.html is /en/.
function addressOf(file) {
  const address = '/' + path.relative(DIST, file).split(path.sep).join('/');
  return address.endsWith('/index.html') ? address.slice(0, -'index.html'.length) : address;
}

if (!existsSync(DIST)) {
  console.error('There is no dist/ folder. Build the site first: npm run build');
  process.exit(1);
}

const allFiles = filesIn(DIST);

// Every page with its tags, the ids in it and everything it refers to.
const pages = allFiles.filter((file) => file.endsWith('.html')).map((file) => {
  const tags = tagsOf(readFileSync(file, 'utf8'));
  const references = [];
  for (const tag of tags) {
    for (const name of ['href', 'src', 'action', 'poster']) {
      if (tag.attrs[name] !== undefined) references.push(tag.attrs[name]);
    }
    // srcset is a list "address width, address width": take the address of each item.
    for (const name of ['srcset', 'imagesrcset']) {
      if (tag.attrs[name] === undefined) continue;
      for (const candidate of tag.attrs[name].split(',')) references.push(candidate.trim().split(/\s+/)[0]);
    }
    if (tag.name === 'meta' && tag.attrs.property === 'og:image') references.push(tag.attrs.content);
    // The address the form service sends the visitor back to after a message.
    if (tag.name === 'input' && tag.attrs.name === 'redirect') references.push(tag.attrs.value);
  }
  const ids = new Set(tags.filter((tag) => tag.attrs.id).map((tag) => tag.attrs.id));
  return { file, address: addressOf(file), tags, ids, references };
});
const pageByFile = new Map(pages.map((page) => [page.file, page]));

// External addresses found in the pages: address -> the pages that link to it.
const external = new Map();

// Checks one reference found in the file at "fromAddress". Returns a problem as text, or
// null if the reference is fine. An external address is only collected here (section 3).
function problemWith(reference, fromAddress, fromFile) {
  // new URL() completes an address the way a browser does: "/a", "../a", "#a" and full
  // addresses all become a full address on the public origin or on another one.
  const url = new URL(reference, site.origin + fromAddress);
  if (url.origin !== site.origin) {
    if (!external.has(reference)) external.set(reference, new Set());
    external.get(reference).add(fromFile);
    return null;
  }
  // The "?v=..." of a style sheet or script is ignored: url.pathname does not contain it.
  const target = fileFor(url.pathname);
  if (!target) return `${reference} -> no file ${path.join(DIST, decodeURIComponent(url.pathname))}`;
  if (url.hash) {
    const id = decodeURIComponent(url.hash.slice(1));
    const page = pageByFile.get(target);
    const found = page ? page.ids.has(id) : readFileSync(target, 'utf8').includes(`id="${id}"`);
    if (!found) return `${reference} -> no id "${id}" in ${target}`;
  }
  return null;
}

console.log(`Links and files of ${DIST}/, checked ${new Date().toISOString()}`);
console.log(`Public origin (content/site.json): ${site.origin}`);
console.log(`${allFiles.length} files in ${DIST}/, ${pages.length} of them pages`);

// ---------- 1. Internal references ----------

section('1. Internal references lead to a file in dist/, fragments to an id');
for (const page of pages) {
  const problems = page.references.map((reference) => problemWith(reference, page.address, page.file)).filter(Boolean);
  for (const problem of problems) fail(`${page.file}: ${problem}`);
  if (problems.length === 0) ok(`${page.file}: ${page.references.length} references`);
}

// The icons of the web manifest.
const manifestFile = path.join(DIST, 'site.webmanifest');
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
for (const icon of manifest.icons ?? []) {
  const problem = problemWith(icon.src, addressOf(manifestFile), manifestFile);
  if (problem) fail(`${manifestFile}: icon ${problem}`);
  else ok(`${manifestFile}: icon ${icon.src}`);
}

// url(...) in the style sheets. url(#name) points at an SVG filter that is written into
// the pages, so it has no file: the id must exist in at least one page.
for (const file of allFiles.filter((name) => name.endsWith('.css'))) {
  const values = [...readFileSync(file, 'utf8').matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)].map((match) => match[1]);
  const distinct = [...new Set(values)].filter((value) => !value.startsWith('data:'));
  let problems = 0;
  for (const value of distinct) {
    let problem = null;
    if (value.startsWith('#')) {
      if (!pages.some((page) => page.ids.has(value.slice(1)))) problem = `url(${value}) -> no page has this id`;
    } else {
      problem = problemWith(value, addressOf(file), file);
      if (problem) problem = `url(...) value ${problem}`;
    }
    if (problem) {
      problems += 1;
      fail(`${file}: ${problem}`);
    }
  }
  if (problems === 0) ok(`${file}: ${distinct.length} distinct url(...) values`);
}

// ---------- 2. AC-31: sitemap, robots.txt, favicon, share image, noindex ----------

section('2. AC-31: sitemap.xml, robots.txt, favicon and share image, noindex');

// The sitemap as a map: address of the page -> { language: address of the alternate }.
const sitemapFile = path.join(DIST, 'sitemap.xml');
const listed = new Map();
for (const block of readFileSync(sitemapFile, 'utf8').split('<url>').slice(1)) {
  const loc = block.match(/<loc>([^<]*)<\/loc>/)[1].trim();
  const alternates = {};
  for (const tag of tagsOf(block)) {
    if (tag.name === 'xhtml:link' && tag.attrs.rel === 'alternate') alternates[tag.attrs.hreflang] = tag.attrs.href;
  }
  listed.set(loc, alternates);
}

// The address in dist/ of a full address on the public origin, or null.
function fileForPublic(address) {
  if (address !== site.origin && !address.startsWith(site.origin + '/')) return null;
  return fileFor(address.slice(site.origin.length) || '/');
}

// Every indexed page must be listed, with an alternate for each language and x-default.
const expected = new Set();
for (const page of INDEXED_PAGES) {
  for (const lang of LANGUAGES) {
    const address = `${site.origin}/${lang}/${page}`;
    expected.add(address);
    const alternates = listed.get(address);
    if (!alternates) {
      fail(`${sitemapFile}: ${address} is not listed`);
      continue;
    }
    const problems = [];
    for (const other of LANGUAGES) {
      const wanted = `${site.origin}/${other}/${page}`;
      if (alternates[other] !== wanted) problems.push(`alternate ${other} is ${alternates[other] ?? 'missing'}, expected ${wanted}`);
    }
    if (!alternates['x-default']) problems.push('alternate x-default is missing');
    else if (!fileForPublic(alternates['x-default'])) problems.push(`alternate x-default ${alternates['x-default']} is not a file in ${DIST}/`);
    for (const problem of problems) fail(`${sitemapFile}: ${address}: ${problem}`);
    if (problems.length === 0) ok(`${sitemapFile}: ${address} with alternates ${Object.keys(alternates).join(', ')}`);
  }
}

// Every listed address must exist, and nothing else may be listed. The chooser at the
// root is the one extra: it is indexed and it is the x-default of every page.
const chooser = `${site.origin}/`;
for (const address of listed.keys()) {
  if (!fileForPublic(address)) fail(`${sitemapFile}: ${address} is listed but is not a file in ${DIST}/`);
  else if (address === chooser) ok(`${sitemapFile}: ${address} (the language chooser) is listed and exists`);
  else if (!expected.has(address)) fail(`${sitemapFile}: ${address} is listed but is not one of the indexed pages`);
}
const missingFiles = [...expected].filter((address) => !fileForPublic(address));
if (missingFiles.length === 0) ok(`${sitemapFile}: all ${expected.size} indexed pages exist in ${DIST}/ (${listed.size} addresses listed)`);
for (const address of missingFiles) fail(`${address} is an indexed page but is not a file in ${DIST}/`);

// robots.txt names the sitemap with its full public address.
const robotsFile = path.join(DIST, 'robots.txt');
const sitemapLine = `Sitemap: ${site.origin}/sitemap.xml`;
const robotsLines = readFileSync(robotsFile, 'utf8').split('\n').map((line) => line.trim());
if (robotsLines.includes(sitemapLine)) ok(`${robotsFile}: "${sitemapLine}"`);
else fail(`${robotsFile}: the line "${sitemapLine}" is missing`);

// Every page: a favicon and a share image that exist; "noindex" on every page that is not
// one of the indexed pages (the "thank you" pages and the "page not found" pages), and
// on no other.
for (const page of pages) {
  const problems = [];

  const icon = page.tags.find((tag) => tag.name === 'link' && (tag.attrs.rel ?? '').split(/\s+/).includes('icon'));
  if (!icon) problems.push('no <link rel="icon">');
  else if (!fileFor(new URL(icon.attrs.href, site.origin + page.address).pathname)) problems.push(`favicon ${icon.attrs.href} is not a file`);

  const image = page.tags.find((tag) => tag.name === 'meta' && tag.attrs.property === 'og:image');
  if (!image) problems.push('no <meta property="og:image">');
  else if (!fileForPublic(image.attrs.content)) problems.push(`share image ${image.attrs.content} is not a file on the public origin`);

  const robots = page.tags.find((tag) => tag.name === 'meta' && tag.attrs.name === 'robots');
  const noindex = robots !== undefined && robots.attrs.content.includes('noindex');
  const address = site.origin + page.address;
  const indexed = expected.has(address) || address === chooser;
  if (indexed && noindex) problems.push('is an indexed page but carries noindex');
  if (!indexed && !noindex) problems.push('is not an indexed page and does not carry noindex');

  for (const problem of problems) fail(`${page.file}: ${problem}`);
  if (problems.length === 0) {
    const share = image.attrs.content.slice(site.origin.length);
    ok(`${page.file}: favicon ${icon.attrs.href}, share image ${share}, ${noindex ? 'noindex (not an indexed page)' : 'indexed, no noindex'}`);
  }
}

// ---------- 3. AC-15: external links ----------

section('3. AC-15: external links are https:// and on the approved list');

// The approved addresses and where each one is recorded in content/site.json.
const approved = new Map();
for (const [key, link] of Object.entries(site.links)) approved.set(link.url, `site.links.${key}`);
for (const [key, address] of Object.entries(site.repositories)) approved.set(address, `site.repositories.${key}`);
approved.set(site.form.action, 'site.form.action');
approved.set(site.form.privacyUrl, 'site.form.privacyUrl');

const externalAddresses = [...external.keys()].sort();
for (const address of externalAddresses) {
  const where = `${external.get(address).size} page${external.get(address).size === 1 ? '' : 's'}`;
  const problems = [];
  if (!address.startsWith('https://')) problems.push('is not https://');
  if (!approved.has(address)) problems.push('is not an approved address of content/site.json');
  for (const problem of problems) fail(`${address} (${where}; first: ${[...external.get(address)][0]}) ${problem}`);
  if (problems.length === 0) ok(`${address}  (${approved.get(address)}; ${where})`);
}
for (const [address, source] of approved) {
  if (!external.has(address)) fail(`${address} (${source}) is approved but no page links to it`);
}

// ---------- 4. The external links answer ----------

section('4. External links: one request each (GET, redirects followed, 10 s time-out)');

// Requests an address once. Returns { status, final, challenge } or { error }.
// "challenge": the answer came from Cloudflare's browser check and not from the site. It
// says so itself in the header "cf-mitigated: challenge"; only a real browser passes it.
async function request(address) {
  try {
    const response = await fetch(address, {
      redirect: 'follow',
      signal: AbortSignal.timeout(10000),
      headers: { 'User-Agent': USER_AGENT },
    });
    await response.body?.cancel(); // the status is enough; the page itself is not read
    const challenge = response.headers.get('cf-mitigated') === 'challenge';
    return { status: response.status, final: response.url, challenge };
  } catch (error) {
    return { error: error.cause?.code ?? error.name };
  }
}

if (offline) {
  note('skipped: --offline was given, nothing was requested');
} else {
  for (const address of externalAddresses) {
    // A request to the submit address would be a message to the form service.
    if (address === site.form.action) {
      note(`not requested, only listed: ${address} (the submit address of the form service)`);
      continue;
    }
    const answer = await request(address);
    const result = answer.error
      ? `no answer (${answer.error})`
      : `${answer.status}${answer.final !== address ? `, redirected to ${answer.final}` : ''}`;
    let reason = CANNOT_CONFIRM[new URL(address).hostname];
    if (answer.challenge) reason = 'the answer is a Cloudflare browser check (header "cf-mitigated: challenge"), not the page';
    if (reason) hand(`${address}: ${result}. Cannot be confirmed automatically (${reason}); open it by hand once.`);
    else if (answer.status >= 200 && answer.status < 300) ok(`${address}: ${result}`);
    else fail(`${address}: ${result}`);
  }
}

// ---------- 5. NFR-11: no placeholder left ----------

section('5. NFR-11: no "TODO", "FIXME", "lorem ipsum" or "{{" in a built file');

const TEXT_FILES = ['.html', '.css', '.js', '.xml', '.txt', '.webmanifest'];
const PLACEHOLDERS = [/TODO/, /FIXME/, /lorem ipsum/i, /\{\{/];
const textFiles = allFiles.filter((file) => TEXT_FILES.includes(path.extname(file)));
let placeholders = 0;
for (const file of textFiles) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, index) => {
    for (const pattern of PLACEHOLDERS) {
      if (!pattern.test(line)) continue;
      placeholders += 1;
      fail(`${file}:${index + 1}: ${pattern} in "${line.trim().slice(0, 100)}"`);
    }
  });
}
if (placeholders === 0) ok(`${textFiles.length} files (${TEXT_FILES.join(', ')}): none found`);

// ---------- 6. NFR-04: no metadata in the images ----------

section('6. NFR-04: published images carry no EXIF, XMP or IPTC metadata');

// GPS coordinates are stored inside the EXIF block, so an image without EXIF has none.
const IMAGE_FILES = ['.jpg', '.jpeg', '.webp', '.avif', '.png'];
const imageDir = path.join(DIST, 'assets', 'img');
for (const file of filesIn(imageDir).filter((name) => IMAGE_FILES.includes(path.extname(name)))) {
  const metadata = await sharp(file).metadata();
  const present = ['exif', 'xmp', 'iptc'].filter((field) => metadata[field] !== undefined);
  const about = `${file}: ${metadata.format} ${metadata.width} x ${metadata.height}`;
  // A colour profile says how to show the colours and nothing about the person or place.
  const profile = metadata.icc ? `; ICC colour profile of ${metadata.icc.length} bytes (allowed)` : '';
  if (present.length > 0) fail(`${about}, contains ${present.join(', ')}${profile}`);
  else ok(`${about}, no exif, xmp or iptc${profile}`);
}

// ---------- Result ----------

console.log(`\nResult: ${count.fail} FAIL, ${count.ok} ok, ${count.hand} to confirm by hand.`);
process.exit(count.fail > 0 ? 1 : 0);
