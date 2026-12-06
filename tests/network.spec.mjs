// What the pages do on the network and in the browser's storage
// (AC-28; NFR-04, NFR-05, NFR-09).
//
// These tests run against tests/server.mjs, which sends the headers of .htaccess and its
// "page not found" pages. That proves the file says what was meant. What the real host
// sends is measured on the public address (tests/deployed.spec.mjs).
//
// No request of these tests leaves the machine: a guard on the browser context stops and
// writes down every request to another origin, and after each test that list must be
// empty. No test here sends the contact form.
import { test, expect } from '@playwright/test';
import { LANGS, PAGES, HIDDEN_PAGES, url, content } from './helpers.mjs';

// Every page of the site: the language chooser at the root, then the eight pages of each
// language. "home" marks the pages that have the portrait.
const EVERY_PAGE = [{ path: '/', lang: null, home: false }];
for (const lang of LANGS) {
  for (const page of [...PAGES, ...HIDDEN_PAGES]) {
    EVERY_PAGE.push({ path: url(lang, page), lang, home: page.id === 'home' });
  }
}

// Stops every request that would leave the test server and returns the list of their
// addresses.
async function guardNetwork(context, baseURL) {
  const own = new URL(baseURL).origin;
  const escaped = [];
  await context.route((address) => address.origin !== own, async (route) => {
    escaped.push(route.request().url());
    await route.abort();
  });
  return escaped;
}

// Scrolls down one window height at a time, as a reader does, so that everything a page
// loads or does on the way down happens.
async function scrollToBottom(page) {
  const step = page.viewportSize().height;
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = step; y < height + step; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(50);
  }
}

// The names of everything the page has saved in the browser.
function storedKeys(page) {
  return page.evaluate(() => Object.keys(localStorage).concat(Object.keys(sessionStorage)).sort());
}

// One list per test of the requests that tried to leave. The tests of one worker run one
// after another, so one variable is enough.
let escaped;

test.beforeEach(async ({ context, baseURL }) => {
  escaped = await guardNetwork(context, baseURL);
});

test.afterEach(() => {
  expect(escaped, 'requests that tried to leave the test server').toEqual([]);
});

// ---------- AC-28, NFR-04: no other origin, no cookie, nothing stored ----------

for (const { path } of EVERY_PAGE) {
  test(`AC-28 NFR-04 ${path} asks no other origin, sets no cookie, stores nothing`, async ({ page, context, baseURL }) => {
    // The request log: the address of every request the browser makes for this page.
    const requests = [];
    context.on('request', (request) => requests.push(request.url()));

    await page.goto(path);
    await scrollToBottom(page);
    await page.waitForLoadState('networkidle');

    // The log is not empty (the page, its style sheet, its scripts), and every address
    // in it starts with the address of this site.
    const own = new URL(baseURL).origin + '/';
    expect(requests.length).toBeGreaterThan(1);
    expect(requests.filter((address) => !address.startsWith(own))).toEqual([]);

    // A plain visit leaves nothing behind in the browser.
    expect(await context.cookies()).toEqual([]);
    expect(await storedKeys(page)).toEqual([]);
  });
}

for (const lang of LANGS) {
  test(`NFR-04 [${lang}] the theme and the language are stored only when the visitor chooses them`, async ({ page, context }) => {
    await page.goto(`/${lang}/`);
    expect(await storedKeys(page)).toEqual([]);

    // The theme button: system, then light. Now, and only now, "theme" is stored.
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await storedKeys(page)).toEqual(['theme']);
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('light');

    // A link to another language: "lang" is stored with the language of the link.
    const other = LANGS.find((code) => code !== lang);
    await page.locator(`.lang-switch a[hreflang="${other}"]`).click();
    await page.waitForURL(`**/${other}/`);
    expect(await storedKeys(page)).toEqual(['lang', 'theme']);
    expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe(other);

    // The chosen theme is put back on the next page.
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    // Light, dark, and back to system: "system" is the state without a stored value.
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.locator('#theme-toggle').click();
    await expect(page.locator('html')).not.toHaveAttribute('data-theme');
    expect(await storedKeys(page)).toEqual(['lang']);

    // Both values stay in the browser. Still no cookie.
    expect(await context.cookies()).toEqual([]);
  });

  // Found by the review of Phase 6 (docs/07-agentic-review.md, R-01): the link to the
  // privacy statement of the form service carries hreflang="en", and a click on it was
  // remembered as the visitor's language. Only the language switch and the chooser may
  // do that.
  test(`NFR-04 [${lang}] a link to another site that carries hreflang is not remembered as the language`, async ({ page }) => {
    await page.goto(`/${lang}/contact/`);
    const link = page.locator('main a[hreflang][href^="https://"]');
    await expect(link).toHaveCount(1);

    // The test keeps the browser from following the link (nothing leaves the machine);
    // the script of the site sees the click all the same.
    await link.evaluate((element) => element.addEventListener('click', (event) => event.preventDefault()));
    await link.click();
    expect(await storedKeys(page)).toEqual([]);
  });
}

// ---------- NFR-05: the Content Security Policy ----------

// Runs in the page before any script of the site. It keeps a list of everything the
// policy refuses: the browser reports each refusal as a "securitypolicyviolation" event.
// Playwright puts this script in through the browser's own tooling, so the policy of the
// page, which forbids inline scripts, does not stop it.
function listenForViolations() {
  window.cspViolations = [];
  document.addEventListener('securitypolicyviolation', (event) => {
    window.cspViolations.push(`${event.violatedDirective} blocked ${event.blockedURI}`);
  });
}

test.describe('on a phone-sized window', () => {
  // 360 px wide: the six links are folded into the menu, so the menu can be opened.
  test.use({ viewport: { width: 360, height: 740 } });

  for (const { path, lang, home } of EVERY_PAGE) {
    test(`NFR-05 ${path} breaks no rule of the Content Security Policy and logs no error`, async ({ page }) => {
      // Errors the browser writes to its console, errors thrown by a script, and files
      // the page asks for but does not get.
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });
      page.on('pageerror', (error) => errors.push(`script: ${error.message}`));
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(`${response.status()}: ${response.url()}`);
      });
      await page.addInitScript(listenForViolations);

      await page.goto(path);

      // Use the page a little. The language chooser at the root has no menu and no
      // theme button.
      if (lang) {
        await page.locator('.menu-button').click();
        await expect(page.locator('#site-menu')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(page.locator('#site-menu')).toBeHidden();

        await page.locator('#theme-toggle').click();
        await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
      }
      if (home) {
        // The lens of the portrait follows the mouse; the button shows the plain photo.
        const frame = page.locator('.portrait__frame');
        await frame.hover();
        const box = await frame.boundingBox();
        await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.3, { steps: 5 });
        await page.mouse.move(box.x + box.width * 0.7, box.y + box.height * 0.6, { steps: 5 });
        await page.locator('.portrait__toggle').click();
        await expect(page.locator('#portrait')).toHaveClass(/is-original/);
        await page.locator('.portrait__toggle').click();
        await expect(page.locator('#portrait')).not.toHaveClass(/is-original/);
      }
      await scrollToBottom(page);
      await page.waitForLoadState('networkidle');

      expect(await page.evaluate(() => window.cspViolations)).toEqual([]);
      expect(errors).toEqual([]);
    });
  }
});

test('NFR-05 the policy is in force in these tests: an inline script is refused and reported', async ({ page }) => {
  // This test tests the test above. If the test server sent no policy, or the listener
  // did not work, "no violation" would mean nothing.
  await page.addInitScript(listenForViolations);
  await page.goto('/en/');

  // Put an inline script into the page, as an injected script would be.
  await page.evaluate(() => {
    const script = document.createElement('script');
    script.textContent = 'window.inlineScriptRan = true;';
    document.head.append(script);
  });

  // It did not run, and the browser reported why.
  expect(await page.evaluate(() => window.inlineScriptRan)).toBeUndefined();
  await expect.poll(() => page.evaluate(() => window.cspViolations.length)).toBe(1);
  expect(await page.evaluate(() => window.cspViolations[0])).toContain('script-src');
});

test('NFR-05 the answers of the test server carry the security headers of .htaccess', async ({ request }) => {
  // A page of each kind, and one file that is not a page.
  const addresses = ['/', '/en/', '/ru/contact/', '/kk/404.html', '/assets/js/form.js'];
  for (const address of addresses) {
    const response = await request.get(address);
    expect(response.status(), address).toBe(200);
    const headers = response.headers();

    const policy = headers['content-security-policy'];
    expect(policy, address).toContain("default-src 'self'");
    expect(policy, address).toContain("script-src 'self';");
    expect(policy, address).toContain("style-src 'self';");
    // fetch and a form may reach this site and the form service, nothing else.
    expect(policy, address).toContain("connect-src 'self' https://api.web3forms.com;");
    expect(policy, address).toContain("form-action 'self' https://api.web3forms.com;");
    expect(policy, address).toContain("frame-ancestors 'none'");
    // Nothing that would switch the protection off again.
    expect(policy, address).not.toContain('unsafe-inline');
    expect(policy, address).not.toContain('unsafe-eval');
    expect(policy, address).not.toContain('*');

    expect(headers['x-content-type-options'], address).toBe('nosniff');
    expect(headers['referrer-policy'], address).toBe('strict-origin-when-cross-origin');
    expect(headers['permissions-policy'], address).toBe('camera=(), microphone=(), geolocation=()');
    expect(headers['strict-transport-security'], address).toMatch(/^max-age=[1-9]\d*$/);
  }
});

// ---------- NFR-09: a wrong address ----------

for (const lang of LANGS) {
  test(`NFR-09 [${lang}] an unknown address answers 404 with the page of that language`, async ({ page, baseURL }) => {
    // The address of every answer that says "not found" or another error.
    const failed = [];
    page.on('response', (response) => {
      if (response.status() >= 400) failed.push(response.url());
    });

    // Two wrong addresses: directly in the language folder, and deeper inside it. The
    // deeper one also shows that the page finds its style sheet from anywhere.
    for (const wrong of [`/${lang}/no-such-page/`, `/${lang}/about/old/link.html`]) {
      failed.length = 0; // empty the list for this address

      const response = await page.goto(wrong);
      expect(response.status()).toBe(404);

      // The page is in the language of the folder and says what happened.
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveText(content[lang].notFound.title);
      await expect(page.locator('main')).toContainText(content[lang].notFound.lead);
      await expect(page).toHaveTitle(content[lang].notFound.metaTitle);

      // Only the wrong address itself was not found: the files of the page (style
      // sheet, scripts, typefaces) all were.
      await page.waitForLoadState('networkidle');
      expect(failed).toEqual([new URL(wrong, baseURL).href]);

      // The way out: a link to the home page of the same language, and it works.
      const home = page.locator(`main a[href="/${lang}/"]`);
      await expect(home).toBeVisible();
      await expect(home).toContainText(content[lang].notFound.backHome);
      await home.click();
      await page.waitForURL(`**/${lang}/`);
      await expect(page.locator('h1')).toBeVisible();
    }
  });
}

test('NFR-09 an unknown address outside the language folders answers 404 with the English page', async ({ page }) => {
  const response = await page.goto('/no-such-folder/page.html');
  expect(response.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('h1')).toHaveText(content.en.notFound.title);
  await expect(page.locator('main a[href="/en/"]')).toBeVisible();
});
