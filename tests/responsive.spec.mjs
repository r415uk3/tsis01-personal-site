// Layout tests at the four window widths of NFR-01.
//
//   AC-20  360, 768, 1280 and 1920 px: no horizontal scrolling, nothing cut off by the
//          edge of the window, the controls of the header do not overlap
//   AC-21  360 px: the menu and the language switcher can be used, and every target is
//          at least 24 x 24 CSS px
//
// What these tests cannot see: whether two pieces of text in the content overlap. The
// large type is set with tight lines on purpose, so the boxes of neighbouring lines touch
// and a rule "no two boxes may overlap" would fail on a correct page. That part of AC-20
// stays with the screenshots that a person looks through.
import { test, expect } from '@playwright/test';
import { LANGS, PAGES, HIDDEN_PAGES, url } from './helpers.mjs';

const WIDTHS = [360, 768, 1280, 1920];
const HEIGHT = 800;
const SMALLEST_TARGET = 24; // CSS px, WCAG 2.2 "Target Size (Minimum)"

// Every address of the site, with a name for the test titles. The chooser at the root
// belongs to no language.
const CHOOSER = { name: 'chooser', path: '/' };
const SITE_PAGES = [];
for (const lang of LANGS) {
  for (const page of [...PAGES, ...HIDDEN_PAGES]) {
    SITE_PAGES.push({ name: `${lang} ${page.id}`, path: url(lang, page) });
  }
}

// ---------- AC-20 ----------

// Runs in the page and measures it.
//   windowWidth, pageWidth   the page may not be wider than the window
//   cutOff     every element and every line of text in the header, the content and the
//              front of the closing sheet that reaches past the left or right edge
//   overlaps   controls of the header that lie on top of each other or stick out of
//              the glass they stand on
//   measured   how many elements were looked at (a test that looked at nothing proves nothing)
// Decoration that is hidden from screen readers (aria-hidden) is left out: the back layer
// of the closing sheet is wider than the window on purpose.
function measureLayout() {
  const root = document.documentElement;
  const windowWidth = root.clientWidth;
  const outside = (box) => box.width > 0 && (box.right > windowWidth + 1 || box.left < -1);
  const nameOf = (element) => `<${element.tagName.toLowerCase()} class="${element.className}"> "${element.textContent.trim().slice(0, 30)}"`;
  const cutOff = [];
  let measured = 0;

  for (const element of document.querySelectorAll('.site-header *, main *, .closing__front *')) {
    if (element.closest('[aria-hidden="true"]') || element.closest('.sr-only')) continue;
    if (element.getClientRects().length === 0 || getComputedStyle(element).visibility === 'hidden') continue;
    measured += 1;
    // The box of the element itself.
    const box = element.getBoundingClientRect();
    if (outside(box)) cutOff.push(`${nameOf(element)} reaches from ${Math.round(box.left)} to ${Math.round(box.right)} px`);
    // The lines of its own text: a long word can stick out of the box of its element.
    for (const node of element.childNodes) {
      if (node.nodeType !== Node.TEXT_NODE || node.textContent.trim() === '') continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const line of range.getClientRects()) {
        if (outside(line)) cutOff.push(`text of ${nameOf(element)} reaches from ${Math.round(line.left)} to ${Math.round(line.right)} px`);
      }
    }
  }

  // The header: its controls, as boxes.
  const shown = (selector) => [...document.querySelectorAll(selector)]
    .filter((element) => element.getClientRects().length > 0)
    .map((element) => ({ name: nameOf(element), box: element.getBoundingClientRect() }));
  // Two boxes overlap when they share more than 1 px in both directions. Neighbours that
  // stand edge to edge share nothing; Firefox places them at fractions of a pixel, and
  // rounding then gives an overlap of 0.00003 px, which is not one.
  const touch = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1
    && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
  const inside = (inner, outer) => inner.left >= outer.left - 1 && inner.right <= outer.right + 1
    && inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1;
  const overlaps = [];

  const pill = shown('.nav-pill')[0];
  const languages = shown('.lang-switch')[0];
  if (pill && languages && touch(pill.box, languages.box)) overlaps.push('the navigation and the language switcher overlap');

  // Inside each of the two: no control on top of another, none sticking out.
  const groups = [
    { glass: pill, controls: shown('.nav-pill a, .nav-pill button') },
    { glass: languages, controls: shown('.lang-switch a') },
  ];
  for (const group of groups) {
    if (!group.glass) continue;
    for (let i = 0; i < group.controls.length; i += 1) {
      const one = group.controls[i];
      if (!inside(one.box, group.glass.box)) overlaps.push(`${one.name} sticks out of its glass`);
      for (let j = i + 1; j < group.controls.length; j += 1) {
        if (touch(one.box, group.controls[j].box)) overlaps.push(`${one.name} and ${group.controls[j].name} overlap`);
      }
    }
  }

  return {
    windowWidth, pageWidth: root.scrollWidth, cutOff, overlaps, measured,
    headerControls: groups[0].controls.length + groups[1].controls.length,
  };
}

for (const width of WIDTHS) {
  test.describe(`AC-20 at ${width} px`, () => {
    test.use({ viewport: { width, height: HEIGHT } });

    for (const address of [CHOOSER, ...SITE_PAGES]) {
      test(`AC-20 layout: ${address.name}, ${width} px`, async ({ page }) => {
        await page.goto(address.path);
        // With the web fonts in place: a fallback font has other widths.
        await page.evaluate(() => document.fonts.ready.then(() => true));
        const layout = await page.evaluate(measureLayout);

        expect(layout.measured, 'elements looked at').toBeGreaterThan(5);
        expect(layout.pageWidth, 'width of the page (no horizontal scrolling)').toBeLessThanOrEqual(layout.windowWidth);
        expect(layout.cutOff, 'cut off by the edge of the window').toEqual([]);
        expect(layout.overlaps, 'controls of the header').toEqual([]);
        // Every page but the chooser has the header: the name, the theme button, the menu
        // button or the six links, and the three languages.
        if (address !== CHOOSER) expect(layout.headerControls, 'controls of the header that were measured').toBeGreaterThanOrEqual(6);
      });
    }
  });
}

// ---------- AC-21 ----------

// Expects every element of the locator to be at least 24 x 24 CSS px.
async function expectBigEnough(locator, what) {
  const count = await locator.count();
  expect(count, `${what}: how many there are`).toBeGreaterThan(0);
  for (let i = 0; i < count; i += 1) {
    const box = await locator.nth(i).boundingBox();
    expect(box, `${what} ${i + 1} is shown`).not.toBeNull();
    expect(box.width, `${what} ${i + 1}: width in px`).toBeGreaterThanOrEqual(SMALLEST_TARGET);
    expect(box.height, `${what} ${i + 1}: height in px`).toBeGreaterThanOrEqual(SMALLEST_TARGET);
  }
}

test.describe('AC-21 at 360 px', () => {
  test.use({ viewport: { width: 360, height: HEIGHT } });

  for (const lang of LANGS) {
    test(`AC-21 menu: ${lang}, the button opens it and every link leads to its page`, async ({ page }) => {
      const menu = page.locator('#site-menu');
      // Start on About each time, so that a click on "Home" is a real change of address.
      for (const target of PAGES) {
        await page.goto(url(lang, PAGES[1]));
        await expect(menu).toBeHidden();
        await page.locator('.menu-button').click();
        await expect(menu).toBeVisible();
        await expect(menu.locator('a')).toHaveCount(PAGES.length);

        const link = menu.locator(`a[href="${url(lang, target)}"]`);
        await expect(link).toBeInViewport({ ratio: 1 }); // the whole link is in the window
        await link.click();
        await expect(page).toHaveURL(url(lang, target));
      }
    });

    test(`AC-21 language switcher: ${lang}, every language leads to the same page in it`, async ({ page }) => {
      for (const from of PAGES) {
        for (const target of LANGS) {
          await page.goto(url(lang, from));
          const link = page.locator(`.lang-switch a[hreflang="${target}"]`);
          await expect(link).toBeInViewport({ ratio: 1 });
          await link.click();
          await expect(page).toHaveURL(url(target, from));
        }
      }
    });

    test(`AC-21 target sizes: ${lang}, every page`, async ({ page }) => {
      for (const from of [...PAGES, ...HIDDEN_PAGES]) {
        await page.goto(url(lang, from));
        await expect(page.locator('.lang-switch a')).toHaveCount(LANGS.length);
        await expectBigEnough(page.locator('.lang-switch a'), `${from.id}: language link`);
        // The name of the site, the menu button and the theme button.
        await expect(page.locator('.nav-pill > a:visible, .nav-pill > button:visible')).toHaveCount(3);
        await expectBigEnough(page.locator('.nav-pill > a:visible, .nav-pill > button:visible'), `${from.id}: control of the navigation`);
        // The six links of the open menu.
        await page.locator('.menu-button').click();
        await expect(page.locator('#site-menu a:visible')).toHaveCount(PAGES.length);
        await expectBigEnough(page.locator('#site-menu a:visible'), `${from.id}: menu link`);
      }
    });
  }
});
