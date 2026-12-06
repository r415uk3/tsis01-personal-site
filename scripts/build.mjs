// build.mjs: writes the whole site into dist/ (ADR-001, ADR-002). No dependencies: only
// the standard library of Node.
//
//   content/en.json, ru.json, kk.json   every visible text, same keys in all three
//   content/site.json                   values that are the same in every language
//   templates/*.html                    HTML with gaps such as {{about.title}}
//   src/                                style sheets, scripts, fonts, images, .htaccess
//        |
//        v
//   dist/                               what is uploaded to htdocs/ on the host
//
// Usage:  node scripts/build.mjs [--content <folder>] [--out <folder>]
// The two options exist for the tests, which build from a changed copy of the content.
//
// The build stops with exit code 1, and names the key, when a text is missing or empty
// in any language (AC-06) or when a template asks for a value that does not exist.

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { LANGUAGES, loadContent } from './check-i18n.mjs';

// ---------- 1. Where things are ----------

function option(name, fallback) {
  const index = process.argv.indexOf(name);
  return index === -1 ? fallback : process.argv[index + 1];
}

const CONTENT = option('--content', 'content');
const OUT = option('--out', 'dist');
const TEMPLATES = 'templates';
const SRC = 'src';

// The style sheets, in the order in which they are joined into one file.
const STYLES = ['fonts.css', 'style.css', 'portrait.css', 'pages.css', 'form.css', 'print.css'];

// The pages of one language. "path" is the folder under /<lang>/; "file" is used where
// the page is not a folder (the 404 page). The first six are the navigation, in order.
const PAGES = [
  { id: 'home', path: '', scripts: ['portrait.js'] },
  { id: 'about', path: 'about/', readingRule: true },
  { id: 'education', path: 'education/', readingRule: true },
  { id: 'projects', path: 'projects/', readingRule: true },
  { id: 'plans', path: 'plans/', readingRule: true },
  { id: 'contact', path: 'contact/', readingRule: true, scripts: ['form.js'] },
  { id: 'thanks', path: 'contact/thanks/', hidden: true },
  { id: 'notFound', path: '', file: '404.html', hidden: true, status: '404' },
];
const NAVIGATION = PAGES.filter((page) => !page.hidden);

// ---------- 2. The template language ----------
// Four constructs, and nothing else:
//   {{a.b.c}}                 the value, with & < > " ' escaped
//   {{{a.b.c}}}               the value as it is (used once: the page inside the layout)
//   {{#each a.b}} … {{/each}} repeats for every item of a list; inside, "this" is the item
//   {{#if a.b}} … {{/if}}     only when the value exists and is not empty

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Finds a value by its path. "this…" starts at the innermost list item, anything else at
// the view of the page. Returns undefined when a step of the path does not exist.
function lookup(pathText, view, items) {
  const steps = pathText.split('.');
  let value = view;
  if (steps[0] === 'this') {
    value = items[items.length - 1];
    steps.shift();
  }
  for (const step of steps) {
    if (value === null || value === undefined) return undefined;
    value = value[step];
  }
  return value;
}

// Fills one template. "name" is only used in error messages.
function render(source, view, name) {
  // Cut the text at every {{…}}; the odd pieces are the tags.
  const pieces = source.split(/(\{\{\{[^{}]+\}\}\}|\{\{[^{}]+\}\})/);
  let position = 0;

  // Renders pieces until the closing tag "until" (or the end). When "active" is false the
  // pieces are read but produce nothing (the inside of an {{#if}} that does not apply).
  function renderUntil(until, items, active) {
    let html = '';
    while (position < pieces.length) {
      const piece = pieces[position];
      position += 1;
      if (!piece.startsWith('{{')) {
        if (active) html += piece;
        continue;
      }
      const raw = piece.startsWith('{{{');
      const tag = piece.slice(raw ? 3 : 2, raw ? -3 : -2).trim();

      if (tag === until) return html;

      if (tag.startsWith('#each ')) {
        const list = active ? lookup(tag.slice(6).trim(), view, items) : [];
        if (active && !Array.isArray(list)) {
          throw new Error(`${name}: {{${tag}}} is not a list`);
        }
        const start = position;
        if (list.length === 0) {
          renderUntil('/each', items, false);
        }
        for (const item of list) {
          position = start;
          html += renderUntil('/each', [...items, item], active);
        }
      } else if (tag.startsWith('#if ')) {
        const value = active ? lookup(tag.slice(4).trim(), view, items) : undefined;
        const yes = Array.isArray(value) ? value.length > 0 : Boolean(value);
        html += renderUntil('/if', items, active && yes);
      } else if (active) {
        const value = lookup(tag, view, items);
        if (value === undefined || value === null || typeof value === 'object') {
          throw new Error(`${name}: no value for {{${tag}}}`);
        }
        html += raw ? value : escapeHtml(value);
      }
    }
    if (until) throw new Error(`${name}: {{${until}}} is missing`);
    return html;
  }

  return renderUntil(null, [], true);
}

// ---------- 3. Small helpers ----------

function read(file) {
  return readFileSync(file, 'utf8');
}

function write(file, text) {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, text);
}

// "Since January {year}" becomes { before: "Since January", after: "" }: the words that
// stand above and below a large year. Each language puts the year where it wants it.
function splitAtYear(text, where) {
  if (!text.includes('{year}')) throw new Error(`${where} must contain {year}`);
  const [before, after] = text.split('{year}');
  return { before: before.trim(), after: after.trim() };
}

// A project or a subject names its repository by a key of site.json ("tether"); the
// address is looked up here, so that an address is written in one place only.
function withRepositoryLinks(list, repositories, where) {
  return list.map((item) => {
    if (!item.repository) return item;
    if (!repositories[item.repository]) {
      throw new Error(`${where}: unknown repository "${item.repository}"`);
    }
    return { ...item, url: repositories[item.repository] };
  });
}

// ---------- 4. Read and check the content ----------

const { content, problems } = loadContent(CONTENT);
if (problems.length > 0) {
  console.error(`Build stopped: the content files are not complete (${problems.length}).`);
  for (const problem of problems) console.error(`  ${problem}`);
  process.exit(1);
}
const cfg = JSON.parse(read(path.join(CONTENT, 'site.json')));

// A year as a value and as single digits; the digits are separate boxes on the page.
const years = {};
for (const [name, value] of Object.entries(cfg.years)) {
  years[name] = { value, digits: value.split('') };
}

// The date of this build, for "Last updated" (FR-18). The site's time zone is Almaty.
const now = new Date();
const buildDate = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Almaty' }).format(now); // 2026-12-06
const DATE_LOCALES = { en: 'en-GB', ru: 'ru', kk: 'kk' };

// ---------- 5. Copy the assets ----------

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const skipPrivate = (file) => !file.includes('originals') && !file.endsWith('.DS_Store');
cpSync(path.join(SRC, 'fonts'), path.join(OUT, 'assets/fonts'), { recursive: true, filter: skipPrivate });
cpSync(path.join(SRC, 'img'), path.join(OUT, 'assets/img'), { recursive: true, filter: skipPrivate });
cpSync(path.join(SRC, 'js'), path.join(OUT, 'assets/js'), { recursive: true, filter: skipPrivate });

// One style sheet: fewer requests, and one file to cache.
const css = STYLES.map((file) => read(path.join(SRC, 'css', file))).join('\n');
write(path.join(OUT, 'assets/css/site.css'), css);

// A short fingerprint of the styles and scripts. It is added to their addresses
// (site.css?v=1a2b3c4d), so a browser that kept an old file fetches the new one.
const scripts = ['theme.js', 'site.js', 'portrait.js', 'form.js'].map((file) => read(path.join(SRC, 'js', file)));
const version = createHash('sha256').update(css).update(scripts.join('')).digest('hex').slice(0, 8);

// The rules for the web server: one file at the root, one line per language folder.
cpSync(path.join(SRC, '.htaccess'), path.join(OUT, '.htaccess'));
for (const lang of LANGUAGES) {
  write(path.join(OUT, lang, '.htaccess'), read(path.join(SRC, 'lang.htaccess')).replaceAll('LANG', lang));
}
cpSync(path.join(SRC, 'site.webmanifest'), path.join(OUT, 'site.webmanifest'));

// ---------- 6. Write the pages ----------

const layout = read(path.join(TEMPLATES, 'layout.html'));
const address = (lang, page) => `/${lang}/${page.file || page.path}`;
let count = 0;

for (const lang of LANGUAGES) {
  const text = content[lang];
  const language = cfg.languages.find((entry) => entry.code === lang);
  const paths = {};
  for (const page of PAGES) paths[page.id] = address(lang, page);

  for (const page of PAGES) {
    const index = NAVIGATION.indexOf(page);
    // The page after this one in the navigation; after Contact comes Home again.
    const following = index > 0 ? NAVIGATION[(index + 1) % NAVIGATION.length] : null;
    // The 404 page answers for any address, so its language links lead to the home pages.
    const same = page.id === 'notFound' ? PAGES[0] : page;

    const view = {
      ...text,
      cfg,
      years,
      when: {
        nowJob: splitAtYear(text.home.nowJobWhen, `${lang}: home.nowJobWhen`),
        lyceum: splitAtYear(text.education.lyceumWhen, `${lang}: education.lyceumWhen`),
        study: splitAtYear(text.plans.studyWhen, `${lang}: plans.studyWhen`),
      },
      subjects: withRepositoryLinks(text.education.subjects, cfg.repositories, `${lang}: education.subjects`),
      projectList: withRepositoryLinks(text.projects.list, cfg.repositories, `${lang}: projects.list`),
      page: {
        id: page.id,
        lang,
        locale: language.locale,
        title: text[page.id].metaTitle,
        description: text[page.id].metaDescription,
        path: paths[page.id],
        url: cfg.origin + paths[page.id],
        home: paths.home,
        paths,
        thanksUrl: cfg.origin + paths.thanks,
        indexed: !page.hidden,
        hidden: Boolean(page.hidden),
        // Every page that exists in the three languages names its other versions (AC-05),
        // also the confirmation page, which no search engine lists. The "not found" page
        // is left out: it stands for an address that does not exist in any language.
        alternates: page.id !== 'notFound',
        readingRule: Boolean(page.readingRule),
        scripts: (page.scripts || []).map((file) => `/assets/js/${file}?v=${version}`),
        version,
        shareImage: `${cfg.origin}/assets/img/og/og-${lang}.png`,
        request: `GET ${paths[page.id]} ${page.status || '200'}`,
        updatedIso: buildDate,
        updatedText: new Intl.DateTimeFormat(DATE_LOCALES[lang], {
          day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Almaty',
        }).format(now),
        // The navigation: six links, the current one marked.
        nav: NAVIGATION.map((item) => ({
          label: text.nav[item.id],
          href: paths[item.id],
          current: item === page,
        })),
        // "Where to go next" on Home: the five other pages with one line each.
        sections: NAVIGATION.slice(1).map((item) => ({
          title: text.nav[item.id],
          href: paths[item.id],
          text: text.teaser[item.id],
        })),
        next: following && {
          title: text.nav[following.id],
          href: paths[following.id],
          text: text.teaser[following.id],
        },
        // The language switcher: the same page in the three languages (FR-03).
        languages: cfg.languages.map((entry) => ({
          code: entry.code,
          name: entry.name,
          href: address(entry.code, same),
          url: cfg.origin + address(entry.code, same),
          current: entry.code === lang,
        })),
        languageNumber: cfg.languages.indexOf(language) + 1, // puts the thumb of the switcher
        // The name in the two other scripts (under the name on Home).
        otherNames: cfg.languages.filter((entry) => entry.code !== lang).reverse(),
        // The three rows of names behind the closing sheet: Latin, Russian, Kazakh.
        backRows: [...cfg.languages].reverse(),
      },
    };

    view.content = render(read(path.join(TEMPLATES, `${page.id}.html`)), view, `${page.id}.html (${lang})`);
    write(path.join(OUT, lang, page.file || path.join(page.path, 'index.html')), render(layout, view, `layout.html (${lang})`));
    count += 1;
  }
}

// The language chooser at the site root (FR-01). It has no language of its own; the few
// words of its skip link and of its short closing sheet are those of the default language.
const defaultText = content[cfg.defaultLanguage];
const chooserView = {
  cfg,
  site: defaultText.site,
  closing: defaultText.closing,
  // The description for search engines (FR-12): the one of the default language's Home.
  description: defaultText.home.metaDescription,
  page: {
    version,
    shareImage: `${cfg.origin}/assets/img/og/og-${cfg.defaultLanguage}.png`,
    contact: address(cfg.defaultLanguage, PAGES.find((page) => page.id === 'contact')),
    request: 'GET / 200',
    updatedIso: buildDate,
    updatedText: new Intl.DateTimeFormat(DATE_LOCALES[cfg.defaultLanguage], {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Almaty',
    }).format(now),
    backRows: [...cfg.languages].reverse(),
  },
  person: cfg.languages.find((entry) => entry.code === cfg.defaultLanguage).person,
  otherNames: cfg.languages.filter((entry) => entry.code !== cfg.defaultLanguage).reverse(),
  languages: cfg.languages.map((entry) => ({
    code: entry.code,
    name: entry.name,
    href: `/${entry.code}/`,
    url: `${cfg.origin}/${entry.code}/`,
    line: content[entry.code].chooser.line,
    suggested: content[entry.code].chooser.suggested,
  })),
};
write(path.join(OUT, 'index.html'), render(read(path.join(TEMPLATES, 'chooser.html')), chooserView, 'chooser.html'));
count += 1;

// ---------- 7. sitemap.xml and robots.txt (FR-16) ----------
// Every page of the navigation in every language, each with its two other versions.

let sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n';
sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
sitemap += `  <url>\n    <loc>${cfg.origin}/</loc>\n    <lastmod>${buildDate}</lastmod>\n  </url>\n`;
for (const page of NAVIGATION) {
  for (const lang of LANGUAGES) {
    sitemap += `  <url>\n    <loc>${cfg.origin}${address(lang, page)}</loc>\n    <lastmod>${buildDate}</lastmod>\n`;
    for (const other of LANGUAGES) {
      sitemap += `    <xhtml:link rel="alternate" hreflang="${other}" href="${cfg.origin}${address(other, page)}"/>\n`;
    }
    sitemap += `    <xhtml:link rel="alternate" hreflang="x-default" href="${cfg.origin}/"/>\n  </url>\n`;
  }
}
sitemap += '</urlset>\n';
write(path.join(OUT, 'sitemap.xml'), sitemap);
write(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.origin}/sitemap.xml\n`);

// ---------- 8. A last warning ----------
// The share images are drawn by hand (scripts/render-share-images.mjs) and committed; the
// build only says when they are missing. That no placeholder is left in the built pages
// (NFR-11) is checked elsewhere: scripts/check-links.mjs and tests/content.spec.mjs.

if (!existsSync(path.join(OUT, 'assets/img/og/og-en.png'))) {
  console.warn('Warning: the share images are missing. Run: node scripts/render-share-images.mjs');
}
console.log(`Built ${count} pages in ${LANGUAGES.length} languages into ${OUT}/ (version ${version}, date ${buildDate}).`);
