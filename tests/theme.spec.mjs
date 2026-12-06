// theme.spec.mjs: the light and the dark theme, and the button that switches them.
// (AC-30, AC-34, AC-35, AC-37. The theme without JavaScript, AC-36, is in nojs.spec.mjs.)
//
// How the site does it (src/js/theme.js, src/js/site.js, src/css/style.css section 1):
// no attribute data-theme on <html> means "follow the system"; the button writes
// data-theme="light" or "dark" and saves the choice in localStorage; theme.js puts the
// saved choice back before the page is drawn.
import { test, expect } from '@playwright/test';
import { LANGS, PAGES, HIDDEN_PAGES, url, content } from './helpers.mjs';

// The six pages of the navigation, then "Message sent" and "Page not found".
const ALL_PAGES = [...PAGES, ...HIDDEN_PAGES];
const HOME = PAGES[0];
const ABOUT = PAGES[1];

// The colours of the two themes as a browser reports them: the tokens --color-paper,
// --color-ink and --color-ink-soft of style.css, section 1.
const THEME = {
  light: { paper: 'rgb(255, 255, 255)', ink: 'rgb(0, 0, 0)', quiet: 'rgb(89, 89, 89)' },
  dark: { paper: 'rgb(14, 14, 16)', ink: 'rgb(236, 235, 231)', quiet: 'rgb(165, 164, 160)' },
};

// ---------- Small helpers ----------

// The colours a page is drawn in: the paper is the background of <html>, the ink is the
// text colour of <body>.
async function readColours(page) {
  return page.evaluate(() => ({
    paper: getComputedStyle(document.documentElement).backgroundColor,
    ink: getComputedStyle(document.body).color,
  }));
}

// "rgb(14, 14, 16)" becomes [14, 14, 16].
function channels(colour) {
  return colour.match(/[\d.]+/g).slice(0, 3).map(Number);
}

// How light a colour is, from 0 (black) to 1 (white): the "relative luminance" of WCAG 2.2.
function luminance(colour) {
  const [red, green, blue] = channels(colour).map((value) => {
    const share = value / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

// The contrast ratio of WCAG 2.2: from 1 (the same colour) to 21 (black on white).
function contrast(colourA, colourB) {
  const lighter = Math.max(luminance(colourA), luminance(colourB));
  const darker = Math.min(luminance(colourA), luminance(colourB));
  return (lighter + 0.05) / (darker + 0.05);
}

// Presses the theme button until <html> carries the wanted theme ("light" is one press
// away from "system", "dark" two).
async function chooseTheme(page, theme) {
  const html = page.locator('html');
  await page.locator('#theme-toggle').click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  if (theme === 'dark') {
    await page.locator('#theme-toggle').click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
  }
}

// Where the browser can, a change of theme cross-fades for 300 ms and a change of page
// slides for 520 ms (View Transitions). This waits until no such transition is running.
// The test that collects errors uses it before it follows a link: a transition that a
// new page cuts off can leave a message in the console that has nothing to do with the
// theme (seen in Chromium, about 1 run in 24).
async function transitionOver(page) {
  await expect.poll(() => page.evaluate(() => document.documentElement.matches(':active-view-transition'))).toBe(false);
}

// Moves the keyboard focus forward until it is on the element. Returns false if the
// element was never reached.
// Safari on a Mac goes through links and buttons with Option+Tab; plain Tab does that
// only when the system setting "Keyboard navigation" is on. So WebKit gets Option+Tab.
async function tabTo(page, browserName, selector) {
  const key = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  for (let press = 0; press < 40; press += 1) {
    await page.keyboard.press(key);
    const reached = await page.evaluate((wanted) => document.activeElement === document.querySelector(wanted), selector);
    if (reached) return true;
  }
  return false;
}

// ---------- AC-30: the system theme, the toggle, the contrast ----------

for (const lang of LANGS) {
  for (const scheme of ['dark', 'light']) {
    test(`AC-30 ${lang}: with a ${scheme} system every page uses the ${scheme} theme, and its text has enough contrast`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });

      for (const item of ALL_PAGES) {
        const where = `${url(lang, item)} with a ${scheme} system`;
        await page.goto(url(lang, item));

        // Nothing was chosen, so the page follows the system.
        expect(await page.locator('html').getAttribute('data-theme'), `data-theme on ${where}`).toBeNull();
        const colours = await readColours(page);
        expect(colours.paper, `paper on ${where}`).toBe(THEME[scheme].paper);
        expect(colours.ink, `text on ${where}`).toBe(THEME[scheme].ink);
        expect(contrast(colours.ink, colours.paper), `contrast of the text on ${where}`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }

  test(`AC-30 ${lang}: the toggle changes the theme, and the choice is kept on the next page and after a reload`, async ({ page }) => {
    const html = page.locator('html');
    const toggle = page.locator('#theme-toggle');
    const linkToAbout = page.locator(`.site-menu a[href="${url(lang, ABOUT)}"]`);
    const linkToHome = page.locator(`.site-menu a[href="${url(lang, HOME)}"]`);

    // The system is dark and the visitor chooses light: the two differ, so a kept choice
    // cannot be mistaken for "follows the system".
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(url(lang, HOME));
    await expect(html).toHaveCSS('background-color', THEME.dark.paper);
    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(html).toHaveCSS('background-color', THEME.light.paper);
    await expect(page.locator('body')).toHaveCSS('color', THEME.light.ink);

    // The next page, reached the way a visitor reaches it: through a link.
    await linkToAbout.click();
    await page.waitForURL(`**${url(lang, ABOUT)}`);
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(html).toHaveCSS('background-color', THEME.light.paper);
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(html).toHaveCSS('background-color', THEME.light.paper);

    // The other way round: the system is light and the visitor goes on to dark.
    await page.emulateMedia({ colorScheme: 'light' });
    await toggle.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(html).toHaveCSS('background-color', THEME.dark.paper);
    await expect(page.locator('body')).toHaveCSS('color', THEME.dark.ink);
    await linkToHome.click();
    await page.waitForURL(`**${url(lang, HOME)}`);
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(html).toHaveCSS('background-color', THEME.dark.paper);
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(html).toHaveCSS('background-color', THEME.dark.paper);

    // The third press goes back to "system": the choice is forgotten, also after a reload.
    await toggle.click();
    await expect(html).not.toHaveAttribute('data-theme');
    await expect(html).toHaveCSS('background-color', THEME.light.paper);
    await page.reload();
    await expect(html).not.toHaveAttribute('data-theme');
    await expect(html).toHaveCSS('background-color', THEME.light.paper);
  });

  test(`AC-30 ${lang}: body text and quiet text reach a contrast of 4.5:1 on the paper in both themes`, async ({ page }) => {
    for (const scheme of ['light', 'dark']) {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(url(lang, HOME));

      const paper = (await readColours(page)).paper;
      // The role line is ordinary text; the status line above the name is the quiet grey.
      const text = await page.locator('.hero__role').evaluate((element) => getComputedStyle(element).color);
      const quiet = await page.locator('.hero__status').evaluate((element) => getComputedStyle(element).color);

      expect(paper, `paper, ${scheme}`).toBe(THEME[scheme].paper);
      expect(text, `text colour, ${scheme}`).toBe(THEME[scheme].ink);
      expect(quiet, `quiet colour, ${scheme}`).toBe(THEME[scheme].quiet);
      expect(contrast(text, paper), `text on paper, ${scheme}`).toBeGreaterThanOrEqual(4.5);
      expect(contrast(quiet, paper), `quiet text on paper, ${scheme}`).toBeGreaterThanOrEqual(4.5);
    }
  });
}

// ---------- AC-34: the wrong theme is never drawn first ----------

// This function runs inside the page before any script of the page. It notes which theme
// <html> carries at two early moments:
//   - when <body> first exists: before that there is nothing a browser could draw;
//   - in the first frame: requestAnimationFrame calls back just before a frame is drawn,
//     so its first call is the first picture of the page that a visitor sees.
function watchFirstFrame() {
  window.firstFrame = {};
  const observer = new MutationObserver(() => {
    if (document.body) {
      window.firstFrame.themeAtBody = document.documentElement.getAttribute('data-theme');
      observer.disconnect();
    }
  });
  observer.observe(document, { childList: true, subtree: true });
  requestAnimationFrame(() => {
    window.firstFrame.theme = document.documentElement.getAttribute('data-theme');
    window.firstFrame.paper = getComputedStyle(document.documentElement).backgroundColor;
  });
}

// What watchFirstFrame noted, and the same two values now that the page has loaded.
async function readFirstFrame(page) {
  // WebKit can say "the page is loaded" before it has drawn the first frame, so the test
  // waits for the note instead of assuming it is there.
  await page.waitForFunction(() => window.firstFrame && window.firstFrame.paper);
  return page.evaluate(() => ({
    themeAtBody: window.firstFrame.themeAtBody,
    themeAtFrame: window.firstFrame.theme,
    paperAtFrame: window.firstFrame.paper,
    themeAtEnd: document.documentElement.getAttribute('data-theme'),
    paperAtEnd: getComputedStyle(document.documentElement).backgroundColor,
  }));
}

for (const [system, chosen] of [['light', 'dark'], ['dark', 'light']]) {
  for (const lang of LANGS) {
    test(`AC-34 ${lang}: with a ${system} system and the choice "${chosen}", no page is drawn in the ${system} theme first, on load and on reload`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: system });
      await page.addInitScript(watchFirstFrame);

      // The visitor chooses with the button, so the choice is saved the way the site saves it.
      await page.goto(url(lang, HOME));
      await chooseTheme(page, chosen);
      expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe(chosen);

      const expected = {
        themeAtBody: chosen,
        themeAtFrame: chosen,
        paperAtFrame: THEME[chosen].paper,
        themeAtEnd: chosen,
        paperAtEnd: THEME[chosen].paper,
      };
      for (const item of ALL_PAGES) {
        await page.goto(url(lang, item));
        expect(await readFirstFrame(page), `load of ${url(lang, item)}`).toEqual(expected);
        await page.reload();
        expect(await readFirstFrame(page), `reload of ${url(lang, item)}`).toEqual(expected);
      }
    });
  }
}

for (const lang of LANGS) {
  test(`AC-34 ${lang}: on every page theme.js is a script in the head that runs before the first paint`, async ({ page }) => {
    for (const item of ALL_PAGES) {
      await page.goto(url(lang, item));
      const found = await page.evaluate(() => {
        const script = document.querySelector('head script[src*="/assets/js/theme.js"]');
        const sheet = document.querySelector('head link[rel="stylesheet"]');
        if (!script || !sheet) return null;
        return {
          // "defer", "async" and type="module" would all let the browser draw first.
          waits: script.defer || script.async || script.type === 'module',
          // Both stand in the head, so both are done before the body is drawn. Their order
          // is not part of the criterion: since DEF-04 (docs/06-testing.md) the style sheet
          // stands first. That no frame shows the other theme is measured by the tests above.
          inHead: script.parentNode === document.head && sheet.parentNode === document.head,
        };
      });
      expect(found, `theme.js and the style sheet in the head of ${url(lang, item)}`).toEqual({ waits: false, inHead: true });
    }
  });
}

// ---------- AC-35: the toggle is a real button with a name in words ----------

for (const lang of LANGS) {
  test(`AC-35 ${lang}: the toggle is a button that Tab reaches and Enter and Space work, and its name says the theme and what a press does`, async ({ page, browserName }) => {
    const words = content[lang].site;
    const html = page.locator('html');
    const toggle = page.locator('#theme-toggle');

    // A light system, so that "system", "light" and "dark" can be told apart by colour too.
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(url(lang, HOME));

    // A real <button>, so the browser gives it the keyboard behaviour by itself.
    expect(await toggle.evaluate((element) => element.tagName)).toBe('BUTTON');
    await expect(toggle).toBeVisible();

    // The three names are three different sentences: the state is said in words, it does
    // not depend on the drawing in the button or on the colours of the page.
    expect(new Set([words.themeSystem, words.themeLight, words.themeDark]).size).toBe(3);

    // Reached with the keyboard alone.
    expect(await tabTo(page, browserName, '#theme-toggle'), 'the keyboard reaches the toggle').toBe(true);
    await expect(toggle).toBeFocused();

    // Start: system. The name is what a screen reader says; the title is the tooltip.
    await expect(toggle).toHaveAccessibleName(words.themeSystem);
    await expect(toggle).toHaveAttribute('title', words.themeSystem);

    // Enter: system -> light.
    await page.keyboard.press('Enter');
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(toggle).toHaveAccessibleName(words.themeLight);
    await expect(toggle).toHaveAttribute('title', words.themeLight);

    // Space: light -> dark.
    await page.keyboard.press('Space');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(html).toHaveCSS('background-color', THEME.dark.paper);
    await expect(toggle).toHaveAccessibleName(words.themeDark);
    await expect(toggle).toHaveAttribute('title', words.themeDark);

    // Enter: dark -> system, back at the start. The focus never left the button.
    await page.keyboard.press('Enter');
    await expect(html).not.toHaveAttribute('data-theme');
    await expect(html).toHaveCSS('background-color', THEME.light.paper);
    await expect(toggle).toHaveAccessibleName(words.themeSystem);
    await expect(toggle).toBeFocused();

    // The drawings in the button are decoration: hidden from screen readers.
    expect(await toggle.locator('svg:not([aria-hidden="true"])').count()).toBe(0);
  });
}

// ---------- AC-37: the browser refuses to store anything ----------

// Two ways a browser refuses. Each function runs inside the page before its scripts.
const REFUSALS = {
  // Reading and writing throw (a full or a blocked store).
  'reading and writing throw': () => {
    const refuse = () => {
      throw new DOMException('Storage is refused', 'SecurityError');
    };
    Storage.prototype.getItem = refuse;
    Storage.prototype.setItem = refuse;
    Storage.prototype.removeItem = refuse;
  },
  // Even asking for localStorage throws (a browser that blocks all site data).
  'localStorage itself throws': () => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Storage is refused', 'SecurityError');
      },
    });
  },
};

for (const [kind, refuse] of Object.entries(REFUSALS)) {
  for (const lang of LANGS) {
    test(`AC-37 ${lang}: when storage is refused (${kind}) the toggle still changes the theme and nothing breaks`, async ({ page }) => {
      const words = content[lang].site;
      const html = page.locator('html');
      const toggle = page.locator('#theme-toggle');

      // Every error of the page is collected: one that nobody catches, or one in the console.
      const errors = [];
      page.on('pageerror', (error) => errors.push(`uncaught: ${error.message}`));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(`console: ${message.text()}`);
      });

      await page.addInitScript(refuse);
      await page.emulateMedia({ colorScheme: 'light' });
      await page.goto(url(lang, HOME));

      // First make sure that storage really is refused in this page.
      const attempt = await page.evaluate(() => {
        try {
          localStorage.setItem('probe', '1');
          return 'stored';
        } catch (error) {
          return 'refused';
        }
      });
      expect(attempt).toBe('refused');

      // The button is there and goes through its three states on the page.
      await expect(toggle).toBeVisible();
      await expect(toggle).toHaveAccessibleName(words.themeSystem);
      await toggle.click();
      await expect(html).toHaveAttribute('data-theme', 'light');
      await expect(toggle).toHaveAccessibleName(words.themeLight);
      await toggle.click();
      await expect(html).toHaveAttribute('data-theme', 'dark');
      await expect(html).toHaveCSS('background-color', THEME.dark.paper);
      await expect(toggle).toHaveAccessibleName(words.themeDark);

      // Nothing else breaks: a link still leads to the next page. The choice could not be
      // saved, so that page follows the system again, and its button works too.
      await transitionOver(page);
      await page.locator(`.site-menu a[href="${url(lang, ABOUT)}"]`).click();
      await page.waitForURL(`**${url(lang, ABOUT)}`);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(html).not.toHaveAttribute('data-theme');
      await expect(html).toHaveCSS('background-color', THEME.light.paper);
      await transitionOver(page);
      await toggle.click();
      await expect(html).toHaveAttribute('data-theme', 'light');

      // A language link also tries to remember something (the language): it must still work.
      const other = LANGS.find((code) => code !== lang);
      await transitionOver(page);
      await page.locator(`.lang-switch a[hreflang="${other}"]`).click();
      await page.waitForURL(`**${url(other, ABOUT)}`);
      await expect(page.locator('html')).toHaveAttribute('lang', other);

      expect(errors, 'errors of the page').toEqual([]);
    });
  }
}
