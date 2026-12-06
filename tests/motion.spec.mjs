// motion.spec.mjs: what moves on the site, and what a visitor gets who asked the system
// for less motion or less transparency.
// (AC-24, AC-39, AC-41, and the parts of AC-40 that need JavaScript or reduced motion)
//
// How the site does it:
//   src/css/style.css   section 5 (glass), 13 (motion), 14 (type that sets like ink),
//                       17 (reduced motion: no animation, no transition)
//   src/js/site.js      the compact header after scrolling, the fallback for the ink lines
//   src/js/portrait.js  the lens of the portrait and the button "Show the original photo"
//
// Measured on 2026-12-06 with the browsers of this repository's Playwright (Chromium 159,
// Firefox 159, WebKit 27.2): all three can tie an animation to the scroll position
// (animation-timeline: view()), so all three play the ink lines that way and none takes
// the one-time fallback of site.js (class "io"). The tests below do not depend on which
// of the two ways a browser takes.
import { test, expect } from '@playwright/test';
import { LANGS, PAGES, HIDDEN_PAGES, url, content } from './helpers.mjs';

// The six pages of the navigation, then "Message sent" and "Page not found".
const ALL_PAGES = [...PAGES, ...HIDDEN_PAGES];
const HOME = PAGES[0];
const ABOUT = PAGES[1];
const EDUCATION = PAGES[2];

// The paper colour of the two themes as a browser reports it (style.css, section 1).
const PAPER = { light: 'rgb(255, 255, 255)', dark: 'rgb(14, 14, 16)' };

// ---------- Functions that run inside the page ----------

// Every animation the browser knows of, as "what on which element". A CSS animation has
// a name, a CSS transition has the property it changes.
function listAnimations() {
  return document.getAnimations().map((animation) => {
    const what = animation.animationName || animation.transitionProperty || 'an animation made by a script';
    const target = animation.effect ? animation.effect.target : null;
    return `${what} on ${target ? target.className || target.tagName : 'the page'}`;
  });
}

// Every element (and its ::before and ::after) whose style still asks for an animation,
// or for a transition that takes time.
function listMovingStyles() {
  const found = [];
  for (const element of document.querySelectorAll('*')) {
    for (const part of ['', '::before', '::after']) {
      const style = getComputedStyle(element, part || null);
      const takesTime = style.transitionDuration.split(',').some((time) => parseFloat(time) > 0);
      if (takesTime || style.animationName !== 'none') {
        found.push(`${element.tagName.toLowerCase()}.${element.className}${part}: transition ${style.transitionDuration}, animation ${style.animationName}`);
      }
    }
  }
  return found;
}

// The state of every ink line inside an element: the filter on the line, the filter on
// its words, its opacity, and whether the line is inside the window at this moment.
function readLines(container) {
  return [...container.querySelectorAll('.ink__line')].map((line) => {
    const box = line.getBoundingClientRect();
    return {
      line: getComputedStyle(line).filter,
      blot: getComputedStyle(line.querySelector('.ink__blot')).filter,
      opacity: getComputedStyle(line).opacity,
      inWindow: box.top < window.innerHeight && box.bottom > 0,
    };
  });
}

// Whether the browser brought this page in with a view transition. Added to every page
// before its own scripts run; the browser sends "pagereveal" when it first draws a page.
function watchPageReveal() {
  window.addEventListener('pagereveal', (event) => {
    window.cameWithTransition = event.viewTransition !== null;
  });
}

// The surface of a glass element: its own background and whether its two layers are drawn.
function readSurface(element) {
  return {
    background: getComputedStyle(element).backgroundColor,
    rim: getComputedStyle(element, '::before').display,
    body: getComputedStyle(element, '::after').display,
  };
}

// What is filtered behind the rim of a glass element (the standard property, and the one
// with the prefix that Safari reads).
function readRim(element) {
  const style = getComputedStyle(element, '::before');
  return `${style.backdropFilter} ${style.webkitBackdropFilter}`;
}

// ---------- Helpers of the tests ----------

// The radius of a blur in px: "blur(4.5px)" is 4.5, "none" is 0. Anything else is not a
// plain blur and gives NaN, which no test accepts.
function blurOf(filter) {
  if (filter === 'none') return 0;
  const match = /^blur\(([\d.]+)px\)$/.exec(filter);
  return match ? Number(match[1]) : NaN;
}

// A line that has set, in one word. The words of a finished line carry "blur(0px)" in
// Chromium, Firefox and WebKit, not "none": the style sheet keeps the filter and gives it
// a radius of 0, which draws nothing (a fix for Safari, style.css section 14). So the
// test asks for a radius of 0 and accepts both spellings.
function describeLine(state) {
  return `line ${state.line}, blur ${blurOf(state.blot)}, opacity ${state.opacity}`;
}
const PLAIN = 'line none, blur 0, opacity 1';

// Lets the browser draw two frames, so that what a scroll or a pointer move sets off has
// happened before the test looks.
async function twoFrames(page) {
  await page.evaluate(() => new Promise((done) => {
    requestAnimationFrame(() => requestAnimationFrame(done));
  }));
}

// Scrolls down to the end of the page in steps, as a visitor does.
async function scrollToEnd(page) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let top = 400; top < height; top += 400) {
    await page.evaluate((y) => window.scrollTo(0, y), top);
  }
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await twoFrames(page);
}

// Moves the pointer across the portrait, from its upper left to its right half.
async function pointAtPortrait(page) {
  const box = await page.locator('.portrait__frame').boundingBox();
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.move(box.x + box.width - 20, box.y + box.height / 2, { steps: 10 });
  await twoFrames(page);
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

// =====================================================================================
// The visitor asked the system for reduced motion
// =====================================================================================

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const lang of LANGS) {
    test(`AC-24 ${lang}: with reduced motion no animation runs and no transition takes time, on any page`, async ({ page }) => {
      for (const item of ALL_PAGES) {
        const where = url(lang, item);
        await page.goto(where);

        // Right after loading: the load sequence (grid lines, type) must not play.
        expect(await page.evaluate(listAnimations), `animations after loading ${where}`).toEqual([]);
        expect(await page.evaluate(listMovingStyles), `styles that move on ${where}`).toEqual([]);

        // After scrolling to the end: nothing that is tied to the scroll position plays.
        await scrollToEnd(page);
        expect(await page.evaluate(listAnimations), `animations at the end of ${where}`).toEqual([]);
        expect(await page.evaluate(listMovingStyles), `styles that move at the end of ${where}`).toEqual([]);
      }
    });

    test(`AC-24 ${lang}: with reduced motion the lens stays hidden and nothing follows the pointer or the scroll`, async ({ page }) => {
      await page.goto(url(lang, HOME));
      const html = page.locator('html');
      const lens = page.locator('.portrait__lens');
      await expect(lens).toBeHidden();

      // The pointer crosses the portrait: no lens appears and nothing is moved by script.
      await pointAtPortrait(page);
      await expect(lens).toBeHidden();
      expect(await lens.getAttribute('style'), 'style written on the lens').toBeNull();

      // The page scrolls: the portrait gets no scroll position, the header stays as it
      // is, and the hero is not held in place.
      await page.evaluate(() => window.scrollTo(0, 400));
      await twoFrames(page);
      expect(await page.locator('#portrait').evaluate((figure) => figure.style.getPropertyValue('--scroll'))).toBe('');
      await expect(html).not.toHaveClass(/scrolled/);
      await expect(html).not.toHaveClass(/holding/);
      await expect(lens).toBeHidden();

      // An inner page: the red rule at the left edge does not grow with the reading
      // position. It is shown complete from the start.
      await page.goto(url(lang, EDUCATION));
      await page.evaluate(() => window.scrollTo(0, 400));
      await twoFrames(page);
      expect(await page.locator('.reading-rule').evaluate((rule) => rule.style.getPropertyValue('--progress'))).toBe('');
      // Its transform is "scale by 1": the browser reports that as the matrix that changes nothing.
      await expect(page.locator('.reading-rule')).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)');
    });

    test(`AC-24 ${lang}: with reduced motion a change of page has no view transition and no fade`, async ({ page }) => {
      await page.addInitScript(watchPageReveal);
      await page.goto(url(lang, HOME));
      await page.locator(`.site-menu a[href="${url(lang, ABOUT)}"]`).click();
      await page.waitForURL(`**${url(lang, ABOUT)}`);
      await expect(page.locator('main h1')).toBeVisible();

      // The browser did not bring the page in with a transition (in a browser that has
      // no page transitions the note is simply missing) ...
      expect(await page.evaluate(() => window.cameWithTransition === true)).toBe(false);
      expect(await page.evaluate(() => document.documentElement.matches(':active-view-transition'))).toBe(false);
      // ... and the page does not fade in either: no animation at all, the body is opaque.
      expect(await page.evaluate(listAnimations)).toEqual([]);
      await expect(page.locator('body')).toHaveCSS('animation-name', 'none');
      await expect(page.locator('body')).toHaveCSS('opacity', '1');
    });

    test(`AC-39 ${lang}: with reduced motion nothing is refracted and the header does not slide`, async ({ page }) => {
      await page.goto(url(lang, HOME));
      const html = page.locator('html');
      const pill = page.locator('.nav-pill');
      const languages = page.locator('.lang-switch');

      // The rim of the glass does not bend the page: no SVG filter ("url(...)") behind it.
      expect(await pill.evaluate(readRim), 'rim of the navigation bar').not.toContain('url(');
      expect(await languages.evaluate(readRim), 'rim of the language switcher').not.toContain('url(');
      // The lens of the portrait would bend the photo: its bending layer is switched off.
      expect(await page.locator('.portrait__lens').evaluate((lens) => getComputedStyle(lens, '::before').display)).toBe('none');

      // Scrolling: the two floating controls keep their size and their place.
      const pillBefore = await pill.boundingBox();
      const languagesBefore = await languages.boundingBox();
      await page.evaluate(() => window.scrollTo(0, 600));
      await twoFrames(page);
      await expect(html).not.toHaveClass(/scrolled/);
      await expect(pill).toHaveCSS('transform', 'none');
      await expect(languages).toHaveCSS('transform', 'none');
      expect(await pill.boundingBox()).toEqual(pillBefore);
      expect(await languages.boundingBox()).toEqual(languagesBefore);
      expect(await pill.evaluate(readRim), 'rim of the navigation bar after scrolling').not.toContain('url(');
    });

    test(`AC-40 ${lang}: under reduced motion the treatment does not move, and the button switches at once`, async ({ page }) => {
      const words = content[lang].home;
      await page.goto(url(lang, HOME));
      const figure = page.locator('#portrait');
      const treatment = figure.locator('.portrait__treatment');
      const button = figure.locator('.portrait__toggle');
      const lens = figure.locator('.portrait__lens');

      // The print is there, still: no animation and no transition on any part of the figure.
      await expect(treatment).toBeVisible();
      await expect(treatment).toHaveCSS('opacity', '1');
      const moving = await figure.evaluate((element) => element.getAnimations({ subtree: true }).length);
      expect(moving, 'animations inside the portrait').toBe(0);
      await expect(treatment).toHaveCSS('transition-duration', '0s');
      await expect(lens).toHaveCSS('transition-duration', '0s');
      await expect(lens).toHaveCSS('animation-name', 'none');

      // Neither the pointer nor the scroll moves anything: the lens stays away.
      await pointAtPortrait(page);
      await page.evaluate(() => window.scrollTo(0, 200));
      await twoFrames(page);
      await expect(lens).toBeHidden();
      expect(await figure.evaluate((element) => element.style.getPropertyValue('--scroll'))).toBe('');
      await page.evaluate(() => window.scrollTo(0, 0));

      // The button still works, and switches without a fade: the opacity is read in the
      // same moment as the click, with no waiting, and is already final.
      await expect(button).toHaveText(words.portraitShowOriginal);
      await button.click();
      expect(await treatment.evaluate((element) => getComputedStyle(element).opacity)).toBe('0');
      await expect(button).toHaveText(words.portraitShowStylised);
      await button.click();
      expect(await treatment.evaluate((element) => getComputedStyle(element).opacity)).toBe('1');
      await expect(button).toHaveText(words.portraitShowOriginal);
    });

    test(`AC-41 ${lang}: with reduced motion every line is sharp from the start and nothing moves`, async ({ page }) => {
      await page.goto(url(lang, HOME));
      const body = page.locator('body');

      // The fallback of site.js (class "io") is not started either.
      await expect(page.locator('html')).not.toHaveClass(/\bio\b/);

      // Every ink line of the page (the two statements and the closing sheet), read at
      // the top and after every step down the page: no filter on the line, no filter on
      // its words, fully opaque. The set holds each different state once.
      const seen = new Set();
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let top = 0; top < height; top += 120) {
        await page.evaluate((y) => window.scrollTo(0, y), top);
        for (const state of await body.evaluate(readLines)) {
          seen.add(`line ${state.line}, words ${state.blot}, opacity ${state.opacity}`);
        }
      }
      expect([...seen]).toEqual(['line none, words none, opacity 1']);
      expect(await page.evaluate(listAnimations)).toEqual([]);
    });
  }
});

// =====================================================================================
// Motion is allowed (the default)
// =====================================================================================

test.describe('motion allowed', () => {
  test('AC-24 control: with motion allowed the same measurements do find transitions, the lens and the compact header', async ({ page }) => {
    // This test shows that the checks of the reduced-motion tests can fail: on the same
    // page, without the setting, each of them finds something.
    await page.goto(url('en', HOME));
    expect((await page.evaluate(listMovingStyles)).length).toBeGreaterThan(0);

    const lens = page.locator('.portrait__lens');
    await expect(lens).toBeVisible();
    await pointAtPortrait(page);
    await expect.poll(() => lens.evaluate((element) => element.style.transform)).toContain('translate3d');

    await page.evaluate(() => window.scrollTo(0, 400));
    await expect(page.locator('html')).toHaveClass(/scrolled/);
    await expect.poll(() => page.locator('#portrait').evaluate((figure) => figure.style.getPropertyValue('--scroll'))).not.toBe('');
  });

  test('AC-24 control: with motion allowed a change of page is animated', async ({ page, browserName }) => {
    await page.addInitScript(watchPageReveal);
    await page.goto(url('en', HOME));
    await page.locator(`.site-menu a[href="${url('en', ABOUT)}"]`).click();
    await page.waitForURL(`**${url('en', ABOUT)}`);

    if (browserName === 'firefox') {
      // Firefox 159 has no view transitions between pages. theme.js notices that and
      // gives the page the class "faded": it fades in (style.css, section 13).
      await expect(page.locator('html')).toHaveClass(/faded/);
      await expect(page.locator('body')).toHaveCSS('animation-name', 'page-fade');
    } else {
      // Chromium and WebKit pull the new page over the old one: a view transition.
      await expect.poll(() => page.evaluate(() => window.cameWithTransition)).toBe(true);
    }
  });

  test('AC-39 control: with motion allowed the header becomes compact after scrolling, and Chromium bends the page under the rim', async ({ page, browserName }) => {
    await page.goto(url('en', HOME));
    const pill = page.locator('.nav-pill');

    await page.evaluate(() => window.scrollTo(0, 600));
    await expect(page.locator('html')).toHaveClass(/scrolled/);
    await expect(pill).toHaveCSS('transform', 'matrix(0.92, 0, 0, 0.92, 0, 0)');

    if (browserName === 'chromium') {
      // Only Chromium draws an SVG filter behind an element: the lens "#glass-lens".
      expect(await pill.evaluate(readRim)).toContain('url(');
    } else {
      // Firefox and WebKit cannot, so the style sheet gives them a blurred rim instead
      // (known limitation L-03 in docs/08-launch.md). Nothing is refracted there anyway.
      expect(await pill.evaluate(readRim)).not.toContain('url(');
      expect(await pill.evaluate(readRim)).toContain('blur(');
    }
  });

  // ---------- AC-39: reduced transparency ----------

  test('AC-39: with reduced transparency the navigation bar, the language switcher and the open menu have a solid surface', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Reduced transparency can be emulated in Chromium only (through its DevTools protocol). Playwright has no option for it, and the Firefox and WebKit of Playwright do not know the media feature at all. The test below reads the rule from the style sheet in every browser.');

    // Chromium's DevTools protocol can pretend that the system asks for something. The
    // colour scheme goes into the same command, because the command replaces what
    // Playwright emulated before.
    const devtools = await page.context().newCDPSession(page);
    const glassParts = { background: 'rgba(0, 0, 0, 0)', rim: 'block', body: 'block' };

    for (const scheme of ['light', 'dark']) {
      const solid = { background: PAPER[scheme], rim: 'none', body: 'none' };
      await devtools.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] });
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.goto(url('en', HOME));

      // Before: glass. The element itself has no background, its two layers are drawn.
      expect(await page.locator('.nav-pill').evaluate(readSurface), `navigation bar before, ${scheme}`).toEqual(glassParts);
      expect(await page.locator('.lang-switch').evaluate(readSurface), `language switcher before, ${scheme}`).toEqual(glassParts);

      // Now the system asks for reduced transparency.
      await devtools.send('Emulation.setEmulatedMedia', {
        features: [
          { name: 'prefers-color-scheme', value: scheme },
          { name: 'prefers-reduced-transparency', value: 'reduce' },
        ],
      });
      expect(await page.evaluate(() => matchMedia('(prefers-reduced-transparency: reduce)').matches), 'the emulation is on').toBe(true);

      // After: the paper colour, fully opaque, and neither layer is drawn.
      expect(await page.locator('.nav-pill').evaluate(readSurface), `navigation bar, ${scheme}`).toEqual(solid);
      expect(await page.locator('.lang-switch').evaluate(readSurface), `language switcher, ${scheme}`).toEqual(solid);

      // The third glass element is the menu sheet of a small screen, once it is open.
      await page.setViewportSize({ width: 360, height: 740 });
      await page.locator('.menu-button').click();
      await expect(page.locator('#site-menu')).toBeVisible();
      expect(await page.locator('#site-menu').evaluate(readSurface), `open menu, ${scheme}`).toEqual(solid);
      expect(await page.locator('.nav-pill').evaluate(readSurface), `navigation bar at 360 px, ${scheme}`).toEqual(solid);
    }
  });

  test('AC-39: the built style sheet makes the glass solid for reduced transparency, and for a browser that cannot blur what is behind an element', async ({ page }) => {
    // No browser of Playwright lacks "backdrop-filter", and only Chromium can emulate
    // reduced transparency. So this test reads the rules themselves, in every browser:
    // which rules style ".glass", and inside which condition each of them stands.
    await page.goto(url('en', HOME));
    const rules = await page.evaluate(() => {
      const sheet = [...document.styleSheets].find((candidate) => candidate.href && candidate.href.includes('/assets/css/site.css'));
      const found = [];
      const collect = (list, condition) => {
        for (const rule of list) {
          if (rule.selectorText && rule.selectorText.startsWith('.glass')) {
            found.push({
              condition,
              selector: rule.selectorText,
              background: rule.style.getPropertyValue('background'),
              display: rule.style.getPropertyValue('display'),
            });
          }
        }
      };
      // First the rules that apply everywhere, then those inside @supports and @media.
      collect(sheet.cssRules, 'always');
      for (const rule of sheet.cssRules) {
        if (rule.conditionText && rule.cssRules) collect(rule.cssRules, rule.conditionText);
      }
      return found;
    });

    const find = (condition, selector) => rules.find((rule) => rule.condition.includes(condition) && rule.selector === selector);
    const position = (condition, selector) => rules.indexOf(find(condition, selector));

    // 1. Everywhere: a solid surface in the paper colour, and neither layer is drawn. A
    //    browser that cannot blur what is behind an element stops here.
    expect(find('always', '.glass')).toMatchObject({ background: 'var(--color-paper)' });
    expect(find('always', '.glass::before, .glass::after')).toMatchObject({ display: 'none' });

    // 2. Only where the browser says it can filter what lies behind an element does the
    //    surface become glass.
    expect(find('backdrop-filter', '.glass')).toMatchObject({ background: 'none' });
    expect(find('backdrop-filter', '.glass::before, .glass::after')).toMatchObject({ display: 'block' });

    // 3. Reduced transparency takes the glass off again. Its rules stand after those of
    //    point 2 and are as specific, so they win.
    expect(find('prefers-reduced-transparency', '.glass')).toMatchObject({ background: 'var(--color-paper)' });
    expect(find('prefers-reduced-transparency', '.glass::before, .glass::after')).toMatchObject({ display: 'none' });
    expect(position('prefers-reduced-transparency', '.glass')).toBeGreaterThan(position('backdrop-filter', '.glass'));
    expect(position('prefers-reduced-transparency', '.glass::before, .glass::after')).toBeGreaterThan(position('backdrop-filter', '.glass::before, .glass::after'));
  });

  // ---------- AC-40: the button of the portrait ----------

  for (const lang of LANGS) {
    test(`AC-40 ${lang}: the photo has its alternative text, and a button that the keyboard reaches shows the plain photo and says which picture a press shows`, async ({ page, browserName }) => {
      const words = content[lang].home;
      await page.goto(url(lang, HOME));
      const figure = page.locator('#portrait');
      const photo = figure.locator('img.portrait__photo');
      const treatment = figure.locator('.portrait__treatment');
      const button = figure.locator('.portrait__toggle');

      // The photo is an image with the alternative text of this language.
      await expect(photo).toHaveAttribute('alt', words.portraitAlt);
      await expect(page.getByRole('img', { name: words.portraitAlt, exact: true })).toBeVisible();

      // The button: a real <button>, shown by portrait.js, reached with the keyboard.
      await expect(button).toBeVisible();
      expect(await button.evaluate((element) => element.tagName)).toBe('BUTTON');
      expect(await tabTo(page, browserName, '.portrait__toggle'), 'the keyboard reaches the button').toBe(true);
      await expect(button).toBeFocused();

      // State 1, the stylised portrait. The text of the button names the picture that a
      // press will show, so it tells the two states apart in words. The button has no
      // "pressed" state on purpose (ADR-003, deviation 10).
      await expect(figure).not.toHaveClass(/is-original/);
      await expect(treatment).toHaveCSS('opacity', '1');
      await expect(button).toHaveText(words.portraitShowOriginal);
      await expect(button).toHaveAccessibleName(words.portraitShowOriginal);

      // Enter: the treatment fades away and the plain photo is seen.
      await page.keyboard.press('Enter');
      await expect(figure).toHaveClass(/is-original/);
      await expect(treatment).toHaveCSS('opacity', '0');
      await expect(button).toHaveText(words.portraitShowStylised);
      await expect(button).toHaveAccessibleName(words.portraitShowStylised);

      // Space: back to the stylised portrait. The focus never left the button.
      await page.keyboard.press('Space');
      await expect(figure).not.toHaveClass(/is-original/);
      await expect(treatment).toHaveCSS('opacity', '1');
      await expect(button).toHaveText(words.portraitShowOriginal);
      await expect(button).toBeFocused();
    });
  }

  // ---------- AC-41: type that sets like ink ----------

  for (const lang of LANGS) {
    test(`AC-41 ${lang}: each line of a large statement sets from a blot into plain text as it scrolls into view`, async ({ page }) => {
      const lines = content[lang].home.intro[0];
      await page.goto(url(lang, HOME));
      const statement = page.locator('.intro .headline.ink').first();
      expect(await statement.locator('.ink__line').count()).toBe(lines.length);

      // Scroll down in small steps until the statement has left the window at the top.
      // After every step each line is looked at. A line "is a blot" at a moment when it
      // is inside the window, carries the filter #ink and its words are blurred.
      const wasBlot = lines.map(() => false);
      for (let step = 0; step < 100; step += 1) {
        await page.evaluate(() => window.scrollBy(0, 30));
        const states = await statement.evaluate(readLines);
        states.forEach((state, index) => {
          if (state.inWindow && state.line.includes('url(') && blurOf(state.blot) > 0) wasBlot[index] = true;
        });
        const bottom = await statement.evaluate((element) => element.getBoundingClientRect().bottom);
        if (bottom < 0) break;
      }
      expect(wasBlot, 'each line was a blot at some moment in the window').toEqual(lines.map(() => true));

      // When it has set, every line is plain text: no filter on the line, and a blur of
      // radius 0 on its words (see describeLine above for why not "no filter" there).
      await expect.poll(async () => (await statement.evaluate(readLines)).map(describeLine)).toEqual(lines.map(() => PLAIN));
    });

    test(`AC-41 ${lang}: on every page the lines of the closing sheet are plain text when the sheet has arrived`, async ({ page }) => {
      const words = content[lang].closing;
      for (const item of ALL_PAGES) {
        const where = url(lang, item);
        await page.goto(where);
        const sheet = page.locator('footer.closing');
        expect(await sheet.locator('.ink__line').allTextContents(), `lines of the closing sheet on ${where}`).toEqual([words.title, ...words.say]);

        await scrollToEnd(page);
        await expect.poll(async () => (await sheet.evaluate(readLines)).map(describeLine), `closing sheet at the end of ${where}`).toEqual([words.title, ...words.say].map(() => PLAIN));
      }
    });

    test(`AC-41 ${lang}: the statement is ordinary text: it can be selected while it sets and afterwards, and it reads as one sentence`, async ({ page }) => {
      const lines = content[lang].home.intro[0];
      const sentence = lines.join(' ');
      await page.goto(url(lang, HOME));
      const statement = page.locator('.intro .headline.ink').first();
      const secondLine = statement.locator('.ink__line').nth(1);

      // The words are in the page as text, line by line as in the content file.
      expect(await statement.locator('.ink__line').allTextContents()).toEqual(lines);

      // Selects the whole statement the way "select all" inside it would, and returns
      // the selected text with every run of spaces and line breaks as one space.
      const selectStatement = async () => {
        const selected = await statement.evaluate((element) => {
          const selection = window.getSelection();
          selection.selectAllChildren(element);
          return selection.toString();
        });
        return selected.replace(/\s+/g, ' ').trim();
      };

      // Scroll until the second line is in the middle of setting.
      let setting = false;
      for (let step = 0; step < 100 && !setting; step += 1) {
        await page.evaluate(() => window.scrollBy(0, 30));
        const state = (await statement.evaluate(readLines))[1];
        setting = state.inWindow && state.line.includes('url(') && blurOf(state.blot) > 0;
      }
      expect(setting, 'the second line is a blot in the window').toBe(true);

      // While it sets: nothing forbids selecting, the whole statement can be selected,
      // and three clicks on a line select that line, as on any text.
      for (const part of ['.ink__line', '.ink__blot']) {
        const userSelect = await statement.locator(part).nth(1).evaluate((element) => {
          const style = getComputedStyle(element);
          return style.userSelect || style.webkitUserSelect;
        });
        expect(userSelect, `user-select of ${part}`).not.toBe('none');
      }
      expect(await selectStatement()).toBe(sentence);
      await secondLine.click({ clickCount: 3 });
      expect((await page.evaluate(() => window.getSelection().toString())).trim()).toBe(lines[1]);

      // A screen reader gets one paragraph with the sentence: no part of it is hidden
      // from it and none has a role of its own.
      expect(await statement.locator('[aria-hidden], [role]').count()).toBe(0);
      const heard = await statement.ariaSnapshot();
      expect(heard.split('\n')).toHaveLength(1);
      expect(heard).toContain('paragraph');
      expect(heard).toContain(sentence);

      // Afterwards: scroll on until every line has set, and select again.
      for (let step = 0; step < 100; step += 1) {
        await page.evaluate(() => window.scrollBy(0, 30));
        const bottom = await statement.evaluate((element) => element.getBoundingClientRect().bottom);
        if (bottom < 0) break;
      }
      await expect.poll(async () => (await statement.evaluate(readLines)).map(describeLine)).toEqual(lines.map(() => PLAIN));
      expect(await selectStatement()).toBe(sentence);
    });
  }
});

// =====================================================================================
// JavaScript is switched off
// =====================================================================================

test.describe('JavaScript off', () => {
  test.use({ javaScriptEnabled: false });

  // AC-41 says: "Given JavaScript is switched off [...] then every line is sharp from the
  // start and nothing moves." This test asserts exactly that.
  //
  // KNOWN TO FAIL on 2026-12-06 in Chromium 159, Firefox 159 and WebKit 27.2. All three
  // can tie an animation to the scroll position, and that part of the style sheet
  // (style.css section 14, "@supports (animation-timeline: view())") needs no script. So
  // without JavaScript the lines are blots below the window and set while they scroll
  // in, exactly as with JavaScript. They are sharp from the start only in a browser
  // without scroll-driven animation. The test is left as the criterion is written; the
  // author decides whether the criterion or the style sheet changes.
  test('AC-41: with JavaScript off every line is sharp from the start and nothing moves', async ({ page }) => {
    for (const lang of LANGS) {
      await page.goto(url(lang, HOME));
      const body = page.locator('body');

      // Every ink line of the page, read after every step through the first part of the
      // page (WebKit ties the lines to the scroll position only after its first frame,
      // so one reading at the very start would not be enough). Counted: the largest
      // number of lines that were not plain text at one scroll position.
      let mostBlots = 0;
      for (let top = 0; top <= 1200; top += 120) {
        await page.evaluate((y) => window.scrollTo(0, y), top);
        const states = await body.evaluate(readLines);
        const blots = states.filter((state) => describeLine(state) !== PLAIN).length;
        mostBlots = Math.max(mostBlots, blots);
      }
      expect.soft(mostBlots, `ink lines on ${url(lang, HOME)} that were not plain text at one scroll position`).toBe(0);

      // "Nothing moves": the browser knows of no animation on the ink lines.
      const inkAnimations = (await page.evaluate(listAnimations)).filter((entry) => entry.startsWith('ink-'));
      expect.soft(inkAnimations.length, `animations on the ink lines of ${url(lang, HOME)}`).toBe(0);
    }
  });
});
