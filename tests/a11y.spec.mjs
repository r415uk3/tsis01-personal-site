// Accessibility tests.
//
//   AC-23  axe finds no serious and no critical violation; one h1; landmarks; alternative
//          text; the current page is marked in the navigation
//   AC-22  keyboard: skip link first, then every control in document order, each with a
//          visible focus indicator
//   AC-42  the text of the closing sheet has a contrast of at least 4.5:1 (contrast part)
//   AC-38  the text on the glass controls keeps 4.5:1, measured from pixels
//   AC-32  print: no controls, dark text on white
//
// Raw results are written to docs/evidence/axe/ (axe and the glass measurement).
import { test, expect } from '@playwright/test';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { LANGS, PAGES, HIDDEN_PAGES, url } from './helpers.mjs';

const THEMES = ['light', 'dark'];
const NEEDED = 4.5; // WCAG 2.2 AA for text of normal size

// Every address of the site, with a name for the test titles. The chooser at the root
// belongs to no language.
const CHOOSER = { name: 'chooser', path: '/', lang: null, page: null };
const SITE_PAGES = [];
for (const lang of LANGS) {
  for (const page of [...PAGES, ...HIDDEN_PAGES]) {
    SITE_PAGES.push({ name: `${lang} ${page.id}`, path: url(lang, page), lang, page });
  }
}

// ---------- Small helpers ----------

// A computed colour, "rgb(1, 2, 3)" or "rgba(1, 2, 3, 0.5)", as numbers.
function parseColour(text) {
  if (!text.startsWith('rgb')) throw new Error(`Cannot read the colour "${text}"`);
  const parts = text.match(/[\d.]+/g).map(Number);
  return { rgb: parts.slice(0, 3), alpha: parts.length > 3 ? parts[3] : 1 };
}

// WCAG relative luminance of a colour given as [red, green, blue], each 0 to 255.
function luminance([red, green, blue]) {
  const [r, g, b] = [red, green, blue].map((value) => {
    const part = value / 255;
    return part <= 0.03928 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// WCAG contrast ratio of two colours, from 1 (the same) to 21 (black on white).
function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

// Today's date as 2026-12-06, in the time of this machine.
function today() {
  const now = new Date();
  const two = (number) => String(number).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

// Adds one result to an evidence file under docs/evidence/axe/. The file is read, the
// entry is put in under its key, and the file is written back. That is only safe when
// the tests that write to one file run one after another (see "mode: default" below).
function saveEvidence(fileName, head, key, entry) {
  const folder = fileURLToPath(new URL('../docs/evidence/axe/', import.meta.url));
  const file = folder + fileName;
  mkdirSync(folder, { recursive: true });
  const evidence = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : { ...head, results: {} };
  evidence.results[key] = { measured: new Date().toISOString(), ...entry };
  writeFileSync(file, JSON.stringify(evidence, null, 2) + '\n');
}

// Runs in the page. For every element inside "selector" that holds text of its own and
// is drawn: its colour, the size and weight of its type, the outline of its letters if it
// has one, and the colour of the nearest background behind it ("none" when no element
// behind it has one).
function textAndBackground(selector) {
  const found = [];
  for (const element of document.querySelectorAll(`${selector} *`)) {
    const ownText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== '');
    const style = getComputedStyle(element);
    if (!ownText || element.getClientRects().length === 0 || style.visibility === 'hidden') continue;
    let behind = 'none';
    for (let up = element; up && behind === 'none'; up = up.parentElement) {
      const colour = getComputedStyle(up).backgroundColor;
      if (colour !== 'rgba(0, 0, 0, 0)' && colour !== 'transparent') behind = colour;
    }
    found.push({
      text: element.textContent.trim().slice(0, 40),
      colour: style.color,
      size: parseFloat(style.fontSize),
      weight: Number(style.fontWeight),
      strokeWidth: style.webkitTextStrokeWidth,
      strokeColour: style.webkitTextStrokeColor,
      behind,
    });
  }
  return found;
}

// ---------- AC-23: axe ----------

const AXE_FILE = fileURLToPath(new URL('../node_modules/axe-core/axe.min.js', import.meta.url));
const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

// Runs axe on the page as it is now, saves a short form of the result as evidence and
// returns the serious and critical violations as lines of text.
async function runAxe(page, browserName, key) {
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.addScriptTag({ path: AXE_FILE });
  const result = await page.evaluate(async (tags) => {
    const all = await window.axe.run(document, { runOnly: { type: 'tag', values: tags } });
    // Of every rule only its name, its impact and where it was found (a selector, cut
    // at 200 characters), so the evidence file stays small.
    const short = (rules) => rules.map((rule) => ({
      rule: rule.id,
      impact: rule.impact,
      elements: rule.nodes.map((node) => node.target.join(' ').slice(0, 200)),
    }));
    return { version: window.axe.version, passes: all.passes.length, violations: short(all.violations), incomplete: short(all.incomplete) };
  }, AXE_TAGS);

  const byImpact = { critical: [], serious: [], moderate: [], minor: [] };
  for (const violation of result.violations) {
    byImpact[violation.impact].push({ rule: violation.rule, elements: violation.elements });
  }
  saveEvidence(`${today()}-axe-${browserName}.json`, {
    tool: `axe-core ${result.version}`,
    browser: browserName,
    tags: AXE_TAGS,
    note: 'Written by tests/a11y.spec.mjs (AC-23). Reduced motion is emulated, so axe sees the final state of the page. '
      + '"incomplete" are checks that axe could not decide by itself (mostly the contrast of text on glass, measured from pixels for AC-38).',
  }, key, {
    rulesPassed: result.passes,
    violations: byImpact,
    incomplete: result.incomplete.length,
    incompleteRules: result.incomplete.map((rule) => `${rule.rule} (${rule.elements.length} elements)`),
  });

  return result.violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => `${violation.rule} (${violation.impact}): ${violation.elements.join(' | ')}`);
}

test.describe('AC-23 axe', () => {
  // One after another, not in parallel: every test adds its result to the same file.
  test.describe.configure({ mode: 'default' });

  for (const theme of THEMES) {
    test.describe(`${theme} theme`, () => {
      // reducedMotion: the large lines that set like ink and the blocks that fade in may
      //   be half-way through their animation when axe looks. With reduced motion the
      //   page shows its final state at once, and that is what axe should measure.
      // bypassCSP: the site allows scripts from its own address only (script-src 'self'),
      //   so the browser would refuse the axe script that the test puts into the page.
      //   The policy is switched off for these tests only.
      test.use({ colorScheme: theme, reducedMotion: 'reduce', bypassCSP: true });

      for (const address of [CHOOSER, ...SITE_PAGES]) {
        test(`AC-23 axe: ${address.name}, ${theme}`, async ({ page, browserName }) => {
          await page.goto(address.path);
          const bad = await runAxe(page, browserName, `${address.path} ${theme}`);
          expect(bad, 'serious and critical axe violations').toEqual([]);
        });
      }

      // The same check once on a phone-sized window with the menu open: the menu sheet
      // exists only there.
      test(`AC-23 axe: en home at 360 px with the menu open, ${theme}`, async ({ page, browserName }) => {
        await page.setViewportSize({ width: 360, height: 800 });
        await page.goto('/en/');
        await page.locator('.menu-button').click();
        await expect(page.locator('#site-menu')).toBeVisible();
        const bad = await runAxe(page, browserName, `/en/ ${theme}, 360 px, menu open`);
        expect(bad, 'serious and critical axe violations').toEqual([]);
      });
    });
  }
});

// ---------- AC-23: one h1, landmarks, alternative text, current page ----------

test('AC-23 structure: chooser', async ({ page }) => {
  // The chooser is a page of its own: a name, three links and a short closing sheet. It
  // has no header and no navigation, so it needs one h1, a main and the footer.
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('body > main')).toHaveCount(1);
  await expect(page.locator('body > footer')).toHaveCount(1);
  await expect(page.locator('img:not([alt])')).toHaveCount(0);
});

for (const address of SITE_PAGES) {
  test(`AC-23 structure: ${address.name}`, async ({ page }) => {
    await page.goto(address.path);

    await expect(page.locator('h1')).toHaveCount(1);

    // The landmarks. A header and a footer are landmarks only as children of <body>.
    await expect(page.locator('body > header')).toHaveCount(1);
    await expect(page.locator('body > main')).toHaveCount(1);
    await expect(page.locator('body > footer')).toHaveCount(1);
    await expect(page.locator('header nav[aria-label]')).toHaveCount(2); // the pages and the languages
    // Every navigation has a name, and no two have the same one.
    const navNames = await page.locator('nav').evaluateAll((navs) => navs.map((nav) => nav.getAttribute('aria-label')));
    expect(navNames.every((name) => name && name.trim() !== ''), `names of the navigations: ${navNames}`).toBe(true);
    expect(new Set(navNames).size).toBe(navNames.length);

    // Every image has the attribute "alt" (it may be empty for decoration). The portrait
    // is content, so its text must not be empty.
    await expect(page.locator('img:not([alt])')).toHaveCount(0);
    const portraits = page.locator('img.portrait__photo');
    await expect(portraits).toHaveCount(address.page.id === 'home' ? 1 : 0);
    for (const alt of await portraits.evaluateAll((images) => images.map((image) => image.alt))) {
      expect(alt.trim()).not.toBe('');
    }

    // The current page. The two hidden pages are not in the navigation, so there no
    // link may be marked.
    const current = page.locator('[aria-current="page"]');
    if (PAGES.includes(address.page)) {
      await expect(current).toHaveCount(1);
      await expect(page.locator('#site-menu a[aria-current="page"]')).toHaveAttribute('href', address.path);
    } else {
      await expect(current).toHaveCount(0);
    }
  });
}

// ---------- AC-23 / NFR-03: contrast of the text in the content ----------
//
// axe decides the contrast only where it can tell which background a text has. Where
// another element lies partly over the box of a text it gives no verdict ("incomplete"
// in the evidence file). So the same rule is computed here for every piece of text in
// <main>, from its computed colour and the nearest background colour behind it:
// at least 4.5:1, and 3:1 for large text (24 px and more, or 18.66 px and more in bold).
// Limits: a background picture or a gradient is not seen, only background colours; the
// text on the glass controls is measured from pixels instead (AC-38).

for (const theme of THEMES) {
  test.describe(`AC-23 text contrast, ${theme} theme`, () => {
    // Reduced motion: the final state of the page, as for axe.
    test.use({ colorScheme: theme, reducedMotion: 'reduce' });

    for (const lang of [null, ...LANGS]) {
      // null stands for the chooser, which belongs to no language.
      const which = lang === null ? 'chooser' : `${lang}, every page`;
      test(`AC-23 text contrast in the content: ${which}, ${theme}`, async ({ page }) => {
        const addresses = lang === null ? [CHOOSER] : SITE_PAGES.filter((one) => one.lang === lang);
        const problems = [];
        for (const address of addresses) {
          await page.goto(address.path);
          const texts = await page.evaluate(textAndBackground, 'main');
          expect(texts.length, `pieces of text in ${address.path}`).toBeGreaterThan(2);
          for (const text of texts) {
            // Letters drawn in outline (the expected year) count with the colour of the outline.
            const drawn = parseFloat(text.strokeWidth) > 0 ? text.strokeColour : text.colour;
            const colour = parseColour(drawn);
            const behind = parseColour(text.behind);
            const large = text.size >= 24 || (text.size >= 18.66 && text.weight >= 700);
            const ratio = contrast(colour.rgb, behind.rgb);
            if (colour.alpha < 1 || behind.alpha < 1 || ratio < (large ? 3 : NEEDED)) {
              problems.push(`${address.path}: "${text.text}" ${drawn} on ${text.behind} at ${text.size} px is ${ratio.toFixed(2)}:1`);
            }
          }
        }
        expect(problems).toEqual([]);
      });
    }
  });
}

// ---------- AC-22: keyboard ----------

// Runs in the page: remembers the elements at which Tab should stop, in document order,
// and returns for each a short name and how it looks while it does not have the focus.
function rememberTabStops() {
  const candidates = document.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]');
  window.tabStops = [...candidates].filter((element) =>
    element.tabIndex >= 0 && !element.disabled && element.getClientRects().length > 0
    && getComputedStyle(element).visibility !== 'hidden');
  return window.tabStops.map((element) => {
    const style = getComputedStyle(element);
    const words = (element.textContent.trim() || element.getAttribute('aria-label') || element.name || '').slice(0, 30);
    return {
      name: `<${element.tagName.toLowerCase()}> "${words}"`,
      skipLink: element.matches('a.skip'),
      outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
      shadow: style.boxShadow,
    };
  });
}

// Runs in the page: which of the remembered elements has the focus now, and how it looks.
function focusedStop() {
  const element = document.activeElement;
  const style = getComputedStyle(element);
  const box = element.getBoundingClientRect();
  // What is drawn at the middle of the element. Outside the window this is null; under
  // another element (the floating navigation, a sheet) it is that other element.
  const atMiddle = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
  return {
    index: window.tabStops.indexOf(element),
    html: element.outerHTML.slice(0, 80),
    outline: `${style.outlineStyle} ${style.outlineWidth} ${style.outlineColor}`,
    hasOutline: style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0,
    shadow: style.boxShadow,
    hasSize: box.width > 0 && box.height > 0,
    inView: atMiddle !== null && element.contains(atMiddle),
    // For the message of a failed test: where the element is, and what is drawn there.
    where: `at ${Math.round(box.left)}, ${Math.round(box.top)}, ${Math.round(box.width)} x ${Math.round(box.height)} px; `
      + `at its middle: ${atMiddle === null ? 'outside the window' : atMiddle.outerHTML.slice(0, 60)}`,
  };
}

// What has the focus now. Safari brings a focused text field into the window a moment
// after the key press, not at once. So a stop that is not in view yet is looked at again,
// for up to 1.5 seconds, before it counts as not visible.
async function lookAtFocus(page) {
  let now = await page.evaluate(focusedStop);
  for (let tries = 0; tries < 15 && !now.inView; tries += 1) {
    await page.waitForTimeout(100);
    now = await page.evaluate(focusedStop);
  }
  return now;
}

// Presses Tab "count" times from the top of the page and returns what is wrong, as lines
// of text: a stop out of order, a stop that cannot be seen, a stop without an indicator.
async function walkTabStops(page, tabKey, count) {
  const stops = await page.evaluate(rememberTabStops);
  const problems = [];
  const presses = Math.min(count, stops.length);
  for (let i = 0; i < presses; i += 1) {
    await page.keyboard.press(tabKey);
    const now = await lookAtFocus(page);
    const expected = stops[i];
    if (now.index !== i) {
      problems.push(`stop ${i + 1}: expected ${expected.name}, the focus is on ${now.html}`);
      break; // from here on every stop would be reported as out of order
    }
    if (!now.hasSize || !now.inView) problems.push(`stop ${i + 1} ${expected.name}: not visible in the window (${now.where})`);
    // A visible indicator: an outline that is not there without the focus, or a
    // box-shadow that differs from the one without the focus.
    const outlineShown = now.hasOutline && now.outline !== expected.outline;
    const shadowShown = now.shadow !== 'none' && now.shadow !== expected.shadow;
    if (!outlineShown && !shadowShown) problems.push(`stop ${i + 1} ${expected.name}: no focus indicator (outline ${now.outline})`);
  }
  return { stops, presses, problems };
}

// Goes back from the last stop to the first with Shift+Tab and returns what is wrong.
// Going back, the browser brings a control in at the top edge of the window, where the
// floating navigation is. A control that ends up under it cannot be seen (WCAG 2.2,
// "Focus Not Obscured").
async function walkBack(page, tabKey, stops) {
  const problems = [];
  for (let i = stops.length - 2; i >= 0; i -= 1) {
    await page.keyboard.press(`Shift+${tabKey}`);
    const now = await lookAtFocus(page);
    if (now.index !== i) {
      problems.push(`back to stop ${i + 1}: expected ${stops[i].name}, the focus is on ${now.html}`);
      break;
    }
    if (!now.hasSize || !now.inView) problems.push(`back at stop ${i + 1} ${stops[i].name}: not visible in the window (${now.where})`);
  }
  return problems;
}

// Safari on a Mac stops at links only with Option+Tab unless the visitor switched on
// "Press Tab to highlight each item"; Playwright's WebKit behaves the same.
const tabKeyOf = (browserName) => (browserName === 'webkit' ? 'Alt+Tab' : 'Tab');

// The skip link is tested on the chooser too; the walks through the tab stops below are
// for the pages of a language, and the chooser has a walk of its own after them.
for (const address of [CHOOSER, ...SITE_PAGES]) {
  test(`AC-22 skip link: ${address.name}`, async ({ page, browserName }) => {
    const tabKey = tabKeyOf(browserName);
    await page.goto(address.path);
    await page.evaluate(rememberTabStops);

    // The first stop is the skip link, and with the focus it can be seen.
    await page.keyboard.press(tabKey);
    const skip = page.locator('a.skip');
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();

    // Activating it leads to the main content: the address ends in #main, the top edge
    // of <main> is in the window, and the next Tab goes on from there, not from the header.
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
    const top = await page.evaluate(() => document.getElementById('main').getBoundingClientRect().top);
    const windowHeight = page.viewportSize().height;
    expect(top, 'top edge of <main>, in px from the top of the window').toBeGreaterThanOrEqual(0);
    expect(top, 'top edge of <main>, in px from the top of the window').toBeLessThan(windowHeight);

    const firstAfterMain = await page.evaluate(() => {
      const main = document.getElementById('main');
      // The first remembered stop that comes after the start of <main> in the document.
      return window.tabStops.findIndex((element) =>
        (main.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);
    });
    await page.keyboard.press(tabKey);
    const now = await lookAtFocus(page);
    expect(now.index, `the focus after the skip link is on ${now.html}`).toBe(firstAfterMain);
  });

  if (address === CHOOSER) continue;

  // Home in English and Contact in all three languages (the form) are walked to the end
  // and back again, the other pages for 8 stops. Not every page: the walk is slow, and in
  // Firefox it is the test that sometimes fails for a reason outside the site (DEF-08).
  const whole = address.page.id === 'contact' || (address.lang === 'en' && address.page.id === 'home');
  test(`AC-22 tab order and focus indicator: ${address.name} (${whole ? 'every stop, there and back' : 'first 8 stops'})`, async ({ page, browserName }) => {
    const tabKey = tabKeyOf(browserName);
    await page.goto(address.path);
    const walk = await walkTabStops(page, tabKey, whole ? 1000 : 8);
    expect(walk.stops[0].skipLink, 'the first stop is the skip link').toBe(true);
    expect(walk.presses).toBeGreaterThanOrEqual(8);
    expect(walk.problems).toEqual([]);
    if (whole) expect(await walkBack(page, tabKey, walk.stops)).toEqual([]);
  });
}

test('AC-22 tab order and focus indicator: chooser (every stop)', async ({ page, browserName }) => {
  // The stops of the chooser, in order: the skip link, the three languages, the four
  // links of the closing sheet.
  await page.goto('/');
  const walk = await walkTabStops(page, tabKeyOf(browserName), 1000);
  expect(walk.stops[0].skipLink, 'the first stop is the skip link').toBe(true);
  expect(walk.presses).toBe(8);
  expect(walk.problems).toEqual([]);
});

test('AC-22 keyboard: the menu at 360 px, en home', async ({ page, browserName }) => {
  // On a phone-sized window the six links are in a menu. By keyboard: Tab to the button,
  // Enter opens the menu, and the next Tab stops are its links, in order.
  const tabKey = tabKeyOf(browserName);
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/en/');
  await page.keyboard.press(tabKey); // the skip link
  await page.keyboard.press(tabKey); // the name of the site
  await page.keyboard.press(tabKey);
  await expect(page.locator('.menu-button')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#site-menu')).toBeVisible();

  const links = page.locator('#site-menu a');
  for (let i = 0; i < PAGES.length; i += 1) {
    await page.keyboard.press(tabKey);
    await expect(links.nth(i)).toBeFocused();
    await expect(links.nth(i)).toBeInViewport();
    const outline = await links.nth(i).evaluate((link) => {
      const style = getComputedStyle(link);
      return style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0;
    });
    expect(outline, `menu link ${i + 1} shows an outline with the focus`).toBe(true);
  }
});

// ---------- AC-42: contrast of the closing sheet ----------

for (const theme of THEMES) {
  test.describe(`AC-42 closing sheet, ${theme} theme`, () => {
    test.use({ colorScheme: theme });

    for (const lang of LANGS) {
      test(`AC-42 closing sheet contrast: ${lang}, every page, ${theme}`, async ({ page }) => {
        const problems = [];
        for (const address of SITE_PAGES.filter((one) => one.lang === lang)) {
          await page.goto(address.path);

          // The sheet itself: its text colour is --closing-ink, its background --closing-paper.
          const sheet = await page.evaluate(() => {
            const style = getComputedStyle(document.querySelector('footer.closing'));
            return { ink: style.color, paper: style.backgroundColor };
          });
          const paper = parseColour(sheet.paper);
          expect(paper.alpha, 'the paper of the closing sheet is not see-through').toBe(1);
          const ratio = contrast(parseColour(sheet.ink).rgb, paper.rgb);
          if (ratio < NEEDED) problems.push(`${address.path}: --closing-ink on the sheet is ${ratio.toFixed(2)}:1`);

          // Every piece of text on the front of the sheet (the back layer is decoration
          // and hidden from screen readers), against the background behind it.
          const texts = await page.evaluate(textAndBackground, '.closing__front');
          expect(texts.length).toBeGreaterThan(5);
          for (const text of texts) {
            const colour = parseColour(text.colour);
            const behind = parseColour(text.behind);
            const textRatio = contrast(colour.rgb, behind.rgb);
            if (colour.alpha < 1 || behind.alpha < 1 || textRatio < NEEDED) {
              problems.push(`${address.path}: "${text.text}" ${text.colour} on ${text.behind} is ${textRatio.toFixed(2)}:1`);
            }
          }
        }
        expect(problems).toEqual([]);
      });
    }
  });
}

// ---------- AC-38: contrast of the text on the glass controls ----------
//
// A glass control shows the page through itself, so its background has no single colour
// and cannot be read from the style sheet. This test looks at the picture instead, the
// way scripts/check-glass.mjs did for the prototype. (That script takes an address, but
// it cannot measure the built site: it puts a style into the page, and the site's
// Content-Security-Policy, style-src 'self', refuses that. Here the policy is switched
// off for this one test.)
//
// For each glass control: put something behind it, make its text see-through, take a
// screenshot of the control and read the pixels where the text stands. The contrast of
// the text colour against each of those pixels is computed; the lowest value counts.
//
// What is put behind the control:
//   the whole page in one colour   ink, red, paper, and the black and white of the
//                                  closing sheet. Nothing on a page is darker or lighter
//                                  than these, so they are the worst cases.
//   the real page                  scrolled until the name, a large line or a year
//                                  numeral lies behind the control.
//
// Limits: Chromium only (Firefox and Safari draw the glass differently); English Home
// only; the pointer is not over the control, so hover is not measured; text that is
// crossing the edge of a letter-sized area half-way is measured as it is in that one
// scroll position, not in every position.

const GLASS_CONTROLS = ['.nav-pill', '.lang-switch'];

// Runs in the page: the box of a control and the box and colour of every piece of its text.
function describeControl(selector) {
  const control = document.querySelector(selector);
  const box = control.getBoundingClientRect();
  if (box.width === 0 || box.height === 0) return null;
  const texts = [];
  const walker = document.createTreeWalker(control, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.textContent.trim() === '') continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const rect of range.getClientRects()) {
      if (rect.width === 0 || rect.height === 0) continue;
      texts.push({
        text: node.textContent.trim().slice(0, 24),
        colour: getComputedStyle(node.parentElement).color,
        x: rect.left, y: rect.top, width: rect.width, height: rect.height,
      });
    }
  }
  return { x: box.left, y: box.top, width: box.width, height: box.height, texts };
}

// Takes a screenshot of the control with its text see-through and returns the lowest
// contrast between a text colour and a pixel behind that text. null: nothing to measure.
async function lowestContrast(page, selector) {
  const control = await page.evaluate(describeControl, selector);
  if (control === null || control.texts.length === 0) return null;
  const clip = {
    x: Math.max(0, Math.floor(control.x)), y: Math.max(0, Math.floor(control.y)),
    width: Math.ceil(control.width), height: Math.ceil(control.height),
  };
  const hide = await page.addStyleTag({
    content: `${selector}, ${selector} * { color: transparent !important; -webkit-text-fill-color: transparent !important; text-shadow: none !important; }
              ${selector} svg { visibility: hidden !important; }`,
  });
  const picture = await page.screenshot({ clip });
  await hide.evaluate((element) => element.remove());
  const { data, info } = await sharp(picture).raw().toBuffer({ resolveWithObject: true });

  let lowest = { ratio: 21, text: control.texts[0].text };
  for (const text of control.texts) {
    const colour = parseColour(text.colour).rgb;
    const left = Math.max(0, Math.floor(text.x - clip.x));
    const top = Math.max(0, Math.floor(text.y - clip.y));
    const right = Math.min(info.width, Math.ceil(text.x - clip.x + text.width));
    const bottom = Math.min(info.height, Math.ceil(text.y - clip.y + text.height));
    for (let y = top; y < bottom; y += 1) {
      for (let x = left; x < right; x += 1) {
        const at = (y * info.width + x) * info.channels;
        const ratio = contrast(colour, [data[at], data[at + 1], data[at + 2]]);
        if (ratio < lowest.ratio) lowest = { ratio, text: text.text };
      }
    }
  }
  return lowest;
}

test.describe('AC-38 glass', () => {
  // One after another: every test adds its result to the same evidence file.
  test.describe.configure({ mode: 'default' });

  for (const theme of THEMES) {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      test.describe(`${theme} theme, ${width} px`, () => {
        // bypassCSP: see the comment above. deviceScaleFactor 1: one pixel of the
        // screenshot is one CSS pixel, so the boxes of the text can be used as they are.
        test.use({ colorScheme: theme, viewport: { width, height }, deviceScaleFactor: 1, bypassCSP: true });

        test(`AC-38 glass contrast: en home, ${theme}, ${width} px`, async ({ page, browserName }) => {
          // Firefox and WebKit draw the glass without the bend, as a styled fallback (L-03).
          // Their pixels are measured only on request: GLASS_EVERY_BROWSER=1 npx playwright test -g "AC-38"
          test.skip(browserName !== 'chromium' && !process.env.GLASS_EVERY_BROWSER, 'The pixels of the glass are measured in Chromium; in Firefox and WebKit only with GLASS_EVERY_BROWSER=1.');
          test.setTimeout(90_000);
          const measured = {}; // what was behind which control: the lowest contrast found
          const note = (selector, behind, result) => {
            measured[`${selector} over ${behind}`] = result === null ? 'not shown' : `${result.ratio.toFixed(2)}:1 (at "${result.text}")`;
          };

          await page.goto('/en/');
          await page.evaluate(() => document.fonts.ready.then(() => true));
          await page.waitForTimeout(2500); // the page-load sequence has ended
          await page.mouse.move(width - 2, height - 2); // away from the controls

          // 1. The worst cases: the page in one colour, everything but the glass hidden.
          const colours = await page.evaluate(() => {
            const root = getComputedStyle(document.documentElement);
            const closing = getComputedStyle(document.querySelector('.closing'));
            return {
              ink: root.getPropertyValue('--color-ink').trim(),
              red: root.getPropertyValue('--color-red').trim(),
              paper: root.getPropertyValue('--color-paper').trim(),
              'closing paper': closing.getPropertyValue('--closing-paper').trim(),
              'closing ink': closing.getPropertyValue('--closing-ink').trim(),
            };
          });
          const menuButton = page.locator('.menu-button');
          for (const [name, colour] of Object.entries(colours)) {
            const fill = await page.addStyleTag({
              content: `html, body { background: ${colour} !important; }
                        body *, body::before, body::after, html::before, html::after { visibility: hidden !important; }
                        .glass, .glass * { visibility: visible !important; }`,
            });
            await page.waitForTimeout(300);
            for (const selector of GLASS_CONTROLS) {
              note(selector, `only ${name} ${colour}`, await lowestContrast(page, selector));
            }
            // Where the window shows the menu button, the open menu sheet is glass too.
            if (await menuButton.isVisible()) {
              await page.evaluate(() => document.getElementById('site-menu').showPopover());
              await page.waitForTimeout(400);
              note('.site-menu (open)', `only ${name} ${colour}`, await lowestContrast(page, '.site-menu'));
              await page.evaluate(() => document.getElementById('site-menu').hidePopover());
              await page.waitForTimeout(200);
            }
            await fill.evaluate((element) => element.remove());
          }

          // 2. The real page: the name, the first large line and each year numeral,
          //    scrolled behind each control. Only what really ends up behind it counts.
          const targets = await page.evaluate(() => {
            const found = [];
            for (const element of document.querySelectorAll('.hero__name, .headline, .year')) {
              const box = element.getBoundingClientRect();
              const words = (element.querySelector('.sr-only') ?? element).textContent.trim().replace(/\s+/g, ' ').slice(0, 20);
              found.push({ name: `${element.className.split(' ').slice(0, 2).join('.')} "${words}"`, index: found.length, middle: box.top + window.scrollY + box.height / 2 });
            }
            return found;
          });
          let behindCount = 0;
          for (const target of targets) {
            for (const selector of GLASS_CONTROLS) {
              const control = await page.evaluate(describeControl, selector);
              await page.evaluate((top) => window.scrollTo(0, top), target.middle - (control.y + control.height / 2));
              await page.waitForTimeout(900); // the control becomes a little smaller once the page is scrolled
              const isBehind = await page.evaluate(([controlSelector, index]) => {
                const a = document.querySelector(controlSelector).getBoundingClientRect();
                const b = document.querySelectorAll('.hero__name, .headline, .year')[index].getBoundingClientRect();
                return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
              }, [selector, target.index]);
              if (!isBehind) continue; // at this width it never passes behind this control
              behindCount += 1;
              note(selector, target.name, await lowestContrast(page, selector));
              await page.evaluate(() => window.scrollTo(0, 0));
              await page.waitForTimeout(300);
            }
          }

          saveEvidence(`${today()}-glass-contrast-${browserName}.json`, {
            browser: browserName,
            note: 'Written by tests/a11y.spec.mjs (AC-38). Lowest contrast between the text colour of a glass control and the pixels behind its text, '
              + 'read from a screenshot with the text made see-through. Needed: 4.5:1.',
          }, `/en/ ${theme}, ${width} x ${height}`, { lowest: measured });

          // The numerals pass behind the navigation at both widths; if nothing was found
          // behind a control, the test did not measure what it says.
          expect(behindCount, 'things of the real page that were behind a control').toBeGreaterThanOrEqual(3);
          const tooLow = Object.entries(measured).filter(([, value]) => value !== 'not shown' && parseFloat(value) < NEEDED);
          expect(tooLow, `text on glass below ${NEEDED}:1`).toEqual([]);
          // Every control was measured over every one-colour page.
          const notShown = Object.entries(measured).filter(([, value]) => value === 'not shown');
          expect(notShown, 'controls that could not be measured').toEqual([]);
        });
      });
    }
  }
});

// ---------- AC-32: print ----------

// The three ways a page can be dark or light when it is printed.
const PRINT_CASES = [
  { name: 'light theme', colorScheme: 'light', chosen: null },
  { name: 'dark theme of the system', colorScheme: 'dark', chosen: null },
  { name: 'dark theme chosen with the button', colorScheme: 'light', chosen: 'dark' },
];
const PRINT_PAGES = PAGES.filter((page) => page.id === 'about' || page.id === 'education');
const WHITE = [255, 255, 255];

for (const printCase of PRINT_CASES) {
  test.describe(`AC-32 print, ${printCase.name}`, () => {
    test.use({ colorScheme: printCase.colorScheme });

    for (const lang of LANGS) {
      for (const printPage of PRINT_PAGES) {
        test(`AC-32 print: ${lang} ${printPage.id}, ${printCase.name}`, async ({ page }) => {
          if (printCase.chosen) {
            // The theme button saves the choice in the browser; theme.js reads it back.
            await page.addInitScript((theme) => localStorage.setItem('theme', theme), printCase.chosen);
          }
          await page.goto(url(lang, printPage));
          if (printCase.chosen) await expect(page.locator('html')).toHaveAttribute('data-theme', printCase.chosen);

          // On the screen the controls are there ...
          await expect(page.locator('.nav-pill')).toBeVisible();
          await expect(page.locator('.lang-switch')).toBeVisible();
          await expect(page.locator('#theme-toggle')).toBeVisible();

          // ... on paper they are not.
          await page.emulateMedia({ media: 'print' });
          await expect(page.locator('.nav-pill')).toBeHidden();
          await expect(page.locator('#site-menu')).toBeHidden();
          await expect(page.locator('.lang-switch')).toBeHidden();
          await expect(page.locator('#theme-toggle')).toBeHidden();

          // Dark on white: every piece of text is dark enough to be read on white (the
          // same 4.5:1), and behind it is white or nothing. Letters drawn in outline
          // (the expected year) count with the colour of their outline.
          const texts = await page.evaluate(textAndBackground, 'body');
          expect(texts.length).toBeGreaterThan(10);
          const problems = [];
          for (const text of texts) {
            const drawn = parseFloat(text.strokeWidth) > 0 ? text.strokeColour : text.colour;
            const colour = parseColour(drawn);
            const ratio = contrast(colour.rgb, WHITE);
            if (colour.alpha < 1 || ratio < NEEDED) problems.push(`"${text.text}" is ${drawn}: ${ratio.toFixed(2)}:1 on white`);
            if (text.behind !== 'none' && text.behind !== 'rgb(255, 255, 255)') problems.push(`"${text.text}" stands on ${text.behind}`);
          }
          expect(problems).toEqual([]);
        });
      }
    }
  });
}
