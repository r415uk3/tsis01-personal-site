// The checks on the public address: what only the real host can show.
//
//   npm run test:deployed
//   (= DEPLOYED_URL=https://yergali-ussibaliyev.great-site.net playwright test --project=chromium)
//
// AC-07  Kazakh letters and UTF-8          AC-26  localized "page not found", status 404
// AC-27  http:// is sent to https://       AC-28  no request to another origin
// AC-31  sitemap, robots, favicon, share image
// NFR-05 security headers, no list of files, .htaccess not readable
//
// The host puts its own browser check in front of the first request: a small page whose
// script sets the cookie "__test" and loads the address again. All tests therefore share
// one browser context, which passes that check once in beforeAll.
//
// Nothing is sent through the contact form here. The author sends the real messages by hand.
import { test, expect } from '@playwright/test';
import { LANGS, PAGES, HIDDEN_PAGES, url, content, site } from './helpers.mjs';

test.describe.configure({ mode: 'serial' });

const ORIGIN = process.env.DEPLOYED_URL ?? site.origin;
const HOST = new URL(ORIGIN).host;
const KAZAKH_LETTERS = 'әғқңөұүһі';

let context;
let page;

// Opens an address and returns the answer of the page itself. If the host's browser check
// comes first, the page loads a second time on its own; then the answer is asked for again.
async function open(path) {
  let response = await page.goto(path, { waitUntil: 'load' });
  const isOurs = () => page.locator('link[rel="icon"][href^="/assets/"]').count();
  if (!(await isOurs())) {
    // The check page reloads the address by itself (it adds "?i=1").
    await page.waitForFunction(() => document.querySelector('link[rel="icon"][href^="/assets/"]'), null, { timeout: 20_000 });
    response = await page.goto(path, { waitUntil: 'load' });
  }
  return response;
}

// Writes what was seen into the report, next to pass or fail.
function note(text) {
  test.info().annotations.push({ type: 'observed', description: text });
}

test.beforeAll(async ({ browser }) => {
  context = await browser.newContext();
  page = await context.newPage();
  await open('/en/');
});

test.afterAll(async () => {
  await context.close();
});

test('the site is up: Home in English is our page', async () => {
  const response = await open('/en/');
  expect(response.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText(content.en.site.name);
  await expect(page).toHaveTitle(content.en.home.metaTitle);
});

for (const lang of LANGS) {
  for (const p of [...PAGES, ...HIDDEN_PAGES.filter((hidden) => hidden.id !== 'notFound')]) {
    test(`every page answers 200 with its language: ${url(lang, p)}`, async () => {
      const response = await open(url(lang, p));
      expect(response.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveCount(1);
    });
  }
}

test('AC-07 a Kazakh page declares UTF-8 and shows the Kazakh letters in the site font', async () => {
  const response = await open('/kk/education/');
  const type = response.headers()['content-type'] ?? '';
  note(`Content-Type of /kk/education/: ${type}`);
  // The page says it itself in its first line of <head>; the header may or may not repeat it.
  await expect(page.locator('meta[charset]')).toHaveAttribute('charset', /utf-8/i);
  if (/charset=/i.test(type)) expect(type.toLowerCase()).toContain('utf-8');

  // Eight of the nine letters stand in the text of this page. The ninth, һ, is in no word
  // of the site's Kazakh texts (content/kk.json), so no page can show it; that the
  // typeface has it is checked below with all nine.
  const text = await page.locator('main').innerText();
  for (const letter of KAZAKH_LETTERS.replace('һ', '')) {
    expect(text.toLowerCase(), `the letter ${letter} is on the page`).toContain(letter);
  }
  // The reading face is loaded from our own address and has these letters.
  await page.evaluate(() => document.fonts.ready);
  const fonts = await page.evaluate((letters) => ({
    golos: document.fonts.check('16px "Golos Text"', letters),
    family: getComputedStyle(document.querySelector('main p')).fontFamily,
    loaded: [...document.fonts].filter((face) => face.status === 'loaded').map((face) => face.family),
  }), KAZAKH_LETTERS);
  note(`fonts: ${JSON.stringify(fonts)}`);
  expect(fonts.golos).toBe(true);
  expect(fonts.family).toContain('Golos Text');
  expect(fonts.loaded.join(' ')).toContain('Golos Text');
});

for (const lang of LANGS) {
  test(`AC-26 an address that does not exist under /${lang}/ answers 404 with the page in that language`, async () => {
    const response = await open(`/${lang}/no-such-page-${lang}/`);
    note(`status: ${response.status()}`);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveText(content[lang].notFound.title);
    await expect(page.locator(`main a[href="/${lang}/"]`).first()).toBeVisible();
    expect(response.status()).toBe(404);
  });
}

test('AC-26 an address outside the language folders answers 404 with the English page', async () => {
  const response = await open('/no-such-page/');
  note(`status: ${response.status()}`);
  await expect(page.locator('h1')).toHaveText(content.en.notFound.title);
  expect(response.status()).toBe(404);
});

test('AC-27 http:// is sent to https://', async () => {
  // A request without following redirects shows the answer of the host itself. The
  // browser context already holds the cookie of the host's check.
  const plain = `http://${HOST}/en/about/`;
  const answer = await context.request.get(plain, { maxRedirects: 0 });
  note(`GET ${plain}: status ${answer.status()}, Location ${answer.headers().location ?? '(none)'}`);
  // Then the same in the page, as a visitor would do it.
  await page.goto(plain, { waitUntil: 'load' });
  note(`a visitor who types http:// ends at ${page.url()}`);
  expect(page.url().startsWith(`https://${HOST}/en/about/`)).toBe(true);
  expect([301, 302, 307, 308]).toContain(answer.status());
  expect(answer.headers().location).toMatch(new RegExp(`^https://${HOST}/en/about/`));
});

test('NFR-05 the security headers reach the browser', async () => {
  const response = await open('/en/contact/');
  const headers = response.headers();
  const wanted = ['strict-transport-security', 'x-content-type-options', 'referrer-policy', 'permissions-policy', 'content-security-policy', 'cache-control'];
  for (const name of wanted) note(`${name}: ${headers[name] ?? '(not sent)'}`);
  expect.soft(headers['strict-transport-security']).toContain('max-age=15552000');
  expect.soft(headers['x-content-type-options']).toBe('nosniff');
  expect.soft(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect.soft(headers['permissions-policy']).toContain('camera=()');
  expect.soft(headers['content-security-policy']).toContain("default-src 'self'");
  expect.soft(headers['content-security-policy']).toContain('https://api.web3forms.com');
  expect.soft(headers['cache-control']).toContain('no-cache');
});

// Not a requirement of its own, so nothing is asserted beyond "the files arrive". The
// local Lighthouse run is served by tests/server.mjs without compression; whether the
// real host compresses decides how far those numbers are from a visitor's (NFR-06).
test('NFR-06 observed: whether the host compresses the page, the style sheet and a script', async () => {
  await open('/en/');
  for (const address of ['/en/', await page.locator('link[rel="stylesheet"]').getAttribute('href'), await page.locator('script[src*="site.js"]').getAttribute('src')]) {
    // The browser of the page asks, so the host answers as it answers a visitor.
    const seen = await page.evaluate(async (target) => {
      const answer = await fetch(target, { cache: 'no-store' });
      const body = await answer.arrayBuffer();
      const entry = performance.getEntriesByName(new URL(target, location.href).href).pop();
      return {
        status: answer.status,
        encoding: answer.headers.get('content-encoding'),
        size: body.byteLength,
        onTheWire: entry ? entry.encodedBodySize : null,
      };
    }, address);
    note(`${address}: status ${seen.status}, content-encoding ${seen.encoding ?? '(none)'}, ${seen.size} bytes unpacked, ${seen.onTheWire ?? '?'} bytes on the wire`);
    expect(seen.status).toBe(200);
  }
});

test('NFR-05 a folder shows no list of files, and .htaccess cannot be read', async () => {
  const folder = await context.request.get(`${ORIGIN}/assets/img/`);
  const body = await folder.text();
  note(`/assets/img/: status ${folder.status()}`);
  expect(body).not.toContain('Index of');
  expect(folder.status()).not.toBe(200);
  // The host may answer with an error status, or close the connection without an answer
  // (seen on 2026-12-06). Both mean: the file cannot be read.
  let seen;
  try {
    const rules = await context.request.get(`${ORIGIN}/.htaccess`);
    seen = `status ${rules.status()}`;
    expect(rules.status()).not.toBe(200);
  } catch (error) {
    if (!/ECONNRESET|socket hang up/.test(String(error))) throw error;
    seen = 'no answer, the host closed the connection';
  }
  note(`/.htaccess: ${seen}`);
});

test('AC-31 sitemap.xml, robots.txt, favicon and share images are served', async () => {
  const sitemap = await context.request.get(`${ORIGIN}/sitemap.xml`);
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const lang of LANGS) {
    for (const p of PAGES) {
      expect(xml, `sitemap lists ${url(lang, p)}`).toContain(`<loc>${site.origin}${url(lang, p)}</loc>`);
    }
  }
  expect(xml).toContain('hreflang="x-default"');
  expect(xml).not.toContain('/contact/thanks/');

  const robots = await context.request.get(`${ORIGIN}/robots.txt`);
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain(`Sitemap: ${site.origin}/sitemap.xml`);

  await open('/ru/');
  const icon = await page.locator('link[rel="icon"]').getAttribute('href');
  const share = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect(share.startsWith(site.origin)).toBe(true);
  for (const address of [new URL(icon, ORIGIN).href, share.replace(site.origin, ORIGIN)]) {
    const image = await context.request.get(address);
    note(`${address}: ${image.status()} ${image.headers()['content-type']}`);
    expect(image.status()).toBe(200);
    expect(image.headers()['content-type']).toContain('image/png');
  }
});

for (const lang of LANGS) {
  test(`AC-28 no request to another origin, no error in the console: every page in ${lang}`, async () => {
    const outside = [];
    const failed = [];
    const errors = [];
    const onRequest = (request) => { if (new URL(request.url()).host !== HOST) outside.push(request.url()); };
    const onResponse = (response) => { if (response.status() >= 400) failed.push(`${response.status()} ${response.url()}`); };
    const onConsole = (message) => { if (message.type() === 'error') errors.push(message.text()); };
    const onError = (error) => errors.push(String(error));
    page.on('request', onRequest);
    page.on('response', onResponse);
    page.on('console', onConsole);
    page.on('pageerror', onError);
    for (const p of [...PAGES, ...HIDDEN_PAGES.filter((hidden) => hidden.id !== 'notFound')]) {
      await open(url(lang, p));
      // To the end of the page and back, so that everything that loads late has loaded.
      await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
      await page.waitForTimeout(300);
      await page.evaluate(() => window.scrollTo(0, 0));
    }
    page.off('request', onRequest);
    page.off('response', onResponse);
    page.off('console', onConsole);
    page.off('pageerror', onError);
    expect(outside, 'requests to another origin').toEqual([]);
    expect(failed, 'answers with an error status').toEqual([]);
    expect(errors, 'errors in the console (a blocked script or style would show here)').toEqual([]);
  });
}

test('NFR-04 the only cookie is the one of the host\'s browser check', async () => {
  const cookies = await context.cookies();
  note(`cookies: ${cookies.map((cookie) => cookie.name).join(', ') || '(none)'}`);
  // The site sets none of its own. "__test" belongs to the host (limitation L-02).
  expect(cookies.map((cookie) => cookie.name).filter((name) => name !== '__test')).toEqual([]);
});

test('the contact form on the public site points at the form service and at our confirmation page', async () => {
  await open('/kk/contact/');
  const form = page.locator('main form');
  await expect(form).toHaveAttribute('action', site.form.action);
  await expect(form.locator('input[name="redirect"]')).toHaveValue(`${site.origin}/kk/contact/thanks/`);
  await expect(form.locator('input[name="access_key"]')).toHaveValue(site.form.accessKey);
  // Not submitted here: a test never sends a real message.
});
