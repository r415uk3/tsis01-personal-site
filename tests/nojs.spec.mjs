// nojs.spec.mjs: the site with JavaScript switched off.
// (AC-25, AC-36, and the part of AC-40 that is about JavaScript being off)
//
// Every test here runs in a browser in which the scripts of the page do not run. The
// commands of the test itself (page.evaluate and the like) still work: Playwright runs
// them through the debugging channel of the browser, not as a script of the page.
//
// The contact form is only read and filled in here. It is never sent.
import { test, expect } from '@playwright/test';
import { LANGS, PAGES, HIDDEN_PAGES, url, content, site, FORM_SERVICE } from './helpers.mjs';

test.use({ javaScriptEnabled: false });

// The six pages of the navigation, then "Message sent" and "Page not found".
const ALL_PAGES = [...PAGES, ...HIDDEN_PAGES];
const HOME = PAGES[0];
const CONTACT = PAGES[5];
const THANKS = HIDDEN_PAGES[0];

// The colours of the two themes as a browser reports them (style.css, section 1).
const THEME = {
  light: { paper: 'rgb(255, 255, 255)', ink: 'rgb(0, 0, 0)' },
  dark: { paper: 'rgb(14, 14, 16)', ink: 'rgb(236, 235, 231)' },
};
const RED = 'rgb(227, 6, 19)';

// Runs inside the page. Lists everything in <main> and in the footer that a visitor
// could not read: an element that is transparent, hidden, or still blurred.
// Two things are left out, because they are not content:
//   - what carries the attribute "hidden": controls that only a script can use (the
//     button and the lens of the portrait, the empty error lines of the form);
//   - what is "display: none": the trap field of the form, which nobody is meant to see.
function findUnreadable() {
  const found = [];
  for (const element of document.querySelectorAll('main, main *, footer, footer *')) {
    if (element.closest('[hidden]')) continue;
    const style = getComputedStyle(element);
    if (style.display === 'none') continue;
    const blur = /blur\(([\d.]+)px\)/.exec(style.filter);
    const blurred = style.filter.includes('url(') || (blur !== null && Number(blur[1]) > 0);
    if (Number(style.opacity) < 1 || style.visibility === 'hidden' || blurred) {
      found.push(`<${element.tagName.toLowerCase()} class="${element.className}">: opacity ${style.opacity}, visibility ${style.visibility}, filter ${style.filter}`);
    }
  }
  return found;
}

// Opens every page of a language and expects all of its content to be readable.
async function expectEveryPageReadable(page, lang) {
  for (const item of ALL_PAGES) {
    const where = url(lang, item);
    await page.goto(where);

    // No script ran: theme.js would have put the class "js" on <html>.
    expect(await page.locator('html').getAttribute('class'), `class of <html> on ${where}`).toBeNull();

    // The main heading and the first paragraph are there at once.
    const heading = page.locator('main h1');
    await expect(heading, `main heading of ${where}`).toBeVisible();
    await expect(heading, `main heading of ${where}`).not.toBeEmpty();
    await expect(page.locator('main p').first(), `first paragraph of ${where}`).toBeVisible();

    // The load sequence hides text only under "html.js" (style.css, section 13), so
    // without JavaScript every element of that sequence is fully there from the start.
    const waiting = await page.locator('.reveal').evaluateAll((elements) => elements.filter((element) => getComputedStyle(element).opacity !== '1').length);
    expect(waiting, `elements of the load sequence that are not shown on ${where}`).toBe(0);

    // The lines that set like ink and the year digits that land are tied to the scroll
    // position by the style sheet alone, so they are looked at when the page has been
    // scrolled to its end: by then every line and every digit must be plain to read.
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect.poll(() => page.evaluate(findUnreadable), `unreadable content at the end of ${where}`).toEqual([]);
  }
}

// ---------- AC-25: content, navigation, language links, menu, form ----------

for (const lang of LANGS) {
  test(`AC-25 ${lang}: without JavaScript every page shows its heading and text, and nothing stays hidden`, async ({ page }) => {
    await expectEveryPageReadable(page, lang);
  });

  test(`AC-25 ${lang}: without JavaScript the links of the navigation lead to their pages`, async ({ page }) => {
    await page.goto(url(lang, HOME));

    // Round the six pages: About, Education, Projects, Plans, Contact, and back to Home.
    for (const item of [...PAGES.slice(1), HOME]) {
      const link = page.locator(`.site-menu a[href="${url(lang, item)}"]`);
      await expect(link).toBeVisible();
      await link.click();
      await page.waitForURL(`**${url(lang, item)}`);
      await expect(page.locator('main h1')).toBeVisible();
      // The link of the page that is open is marked as the current one.
      await expect(page.locator(`.site-menu a[href="${url(lang, item)}"]`)).toHaveAttribute('aria-current', 'page');
    }
  });

  test(`AC-25 ${lang}: without JavaScript the language links lead to the same page in the other languages`, async ({ page }) => {
    for (const item of PAGES) {
      for (const other of LANGS.filter((code) => code !== lang)) {
        await page.goto(url(lang, item));
        await page.locator(`.lang-switch a[hreflang="${other}"]`).click();
        await page.waitForURL(`**${url(other, item)}`);
        await expect(page.locator('html')).toHaveAttribute('lang', other);
        await expect(page.locator('main h1')).toBeVisible();
      }
    }
  });

  test(`AC-25 ${lang}: without JavaScript the contact form is a plain form that the browser checks and posts to the form service`, async ({ page }) => {
    const words = content[lang].contact;
    const limits = site.form.limits;

    // A safety net. This test never presses "Send"; if a form were sent by mistake, the
    // request would be stopped here and would not leave the machine.
    await page.route(FORM_SERVICE, (route) => route.abort());
    await page.goto(url(lang, CONTACT));

    // The form itself: sent with POST to the form service. No "novalidate", so the
    // browser checks the fields before it sends.
    const form = page.locator('#contact-form');
    await expect(form).toBeVisible();
    await expect(form).toHaveAttribute('method', 'post');
    await expect(form).toHaveAttribute('action', site.form.action);
    await expect(form).not.toHaveAttribute('novalidate');

    // The three settings the form service reads. After sending, it leads the visitor back
    // to the "Message sent" page of this language on the site's own address.
    await expect(form.locator('input[type="hidden"][name="access_key"]')).toHaveValue(site.form.accessKey);
    await expect(form.locator('input[type="hidden"][name="subject"]')).toHaveValue(words.subject);
    await expect(form.locator('input[type="hidden"][name="redirect"]')).toHaveValue(`${site.origin}${url(lang, THANKS)}`);
    const thanks = await page.request.get(url(lang, THANKS));
    expect(thanks.status(), 'the "Message sent" page exists').toBe(200);

    // The three fields, found by their visible labels, with the rules the browser checks.
    const name = form.getByLabel(words.nameLabel, { exact: true });
    await expect(name).toBeVisible();
    await expect(name).toHaveAttribute('name', 'name');
    await expect(name).toHaveAttribute('type', 'text');
    await expect(name).toHaveAttribute('required');
    await expect(name).toHaveAttribute('minlength', String(limits.nameMin));
    await expect(name).toHaveAttribute('maxlength', String(limits.nameMax));

    const email = form.getByLabel(words.emailLabel, { exact: true });
    await expect(email).toBeVisible();
    await expect(email).toHaveAttribute('name', 'email');
    await expect(email).toHaveAttribute('type', 'email');
    await expect(email).toHaveAttribute('required');
    await expect(email).toHaveAttribute('maxlength', String(limits.emailMax));

    const message = form.getByLabel(words.messageLabel, { exact: true });
    await expect(message).toBeVisible();
    expect(await message.evaluate((element) => element.tagName)).toBe('TEXTAREA');
    await expect(message).toHaveAttribute('name', 'message');
    await expect(message).toHaveAttribute('required');
    await expect(message).toHaveAttribute('minlength', String(limits.messageMin));
    await expect(message).toHaveAttribute('maxlength', String(limits.messageMax));

    const send = form.locator('button[type="submit"]');
    await expect(send).toBeVisible();
    await expect(send).toBeEnabled();
    await expect(send).toHaveText(words.send);

    // The browser's own check, asked directly (nothing is sent by asking).
    // An empty form is not accepted: all three fields are missing.
    expect(await form.evaluate((element) => element.checkValidity()), 'an empty form is valid').toBe(false);
    for (const field of [name, email, message]) {
      expect(await field.evaluate((element) => element.validity.valueMissing)).toBe(true);
    }

    // Wrong values, typed key by key as a visitor types them: too short, not an address.
    await name.pressSequentially('A'.repeat(limits.nameMin - 1));
    await email.pressSequentially('not-an-address');
    await message.pressSequentially('M'.repeat(limits.messageMin - 1));
    expect(await name.evaluate((element) => element.validity.tooShort), 'a name that is too short').toBe(true);
    expect(await email.evaluate((element) => element.validity.typeMismatch), 'an address without @').toBe(true);
    expect(await message.evaluate((element) => element.validity.tooShort), 'a message that is too short').toBe(true);
    expect(await form.evaluate((element) => element.checkValidity()), 'a form with wrong values is valid').toBe(false);

    // Good values are accepted.
    await name.fill('Test Visitor');
    await email.fill('visitor@example.com');
    await message.fill('A message that is long enough to be sent.');
    expect(await form.evaluate((element) => element.checkValidity()), 'a form with good values is valid').toBe(true);
  });
}

test.describe('on a 360 px screen', () => {
  test.use({ viewport: { width: 360, height: 740 } });

  for (const lang of LANGS) {
    test(`AC-25 ${lang}: without JavaScript the menu opens on a 360 px screen and its links work`, async ({ page }) => {
      await page.goto(url(lang, HOME));

      // The six links are folded into a menu. The button opens it through the Popover
      // API of the browser (the attribute "popovertarget"), which needs no script.
      const button = page.locator('.menu-button');
      const menu = page.locator('#site-menu');
      await expect(button).toBeVisible();
      await expect(button).toHaveText(content[lang].site.menu);
      await expect(menu).toBeHidden();

      await button.click();
      await expect(menu).toBeVisible();
      for (const item of PAGES) {
        await expect(menu.locator(`a[href="${url(lang, item)}"]`)).toBeVisible();
      }

      // A link of the open menu leads to its page, where the menu is closed again.
      await menu.locator(`a[href="${url(lang, CONTACT)}"]`).click();
      await page.waitForURL(`**${url(lang, CONTACT)}`);
      await expect(page.locator('main h1')).toBeVisible();
      await expect(menu).toBeHidden();
    });

    test(`AC-25 ${lang}: without JavaScript every page is readable on a 360 px screen too`, async ({ page }) => {
      await expectEveryPageReadable(page, lang);
    });
  }
});

// ---------- AC-36: the system theme, and no toggle ----------

for (const lang of LANGS) {
  for (const scheme of ['light', 'dark']) {
    test(`AC-36 ${lang}: without JavaScript every page follows a ${scheme} system and shows no toggle`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });

      for (const item of ALL_PAGES) {
        const where = `${url(lang, item)} with a ${scheme} system`;
        await page.goto(url(lang, item));

        // The button is in the page (site.js would show it) but stays hidden.
        const toggle = page.locator('#theme-toggle');
        await expect(toggle, `toggle on ${where}`).toHaveCount(1);
        await expect(toggle, `toggle on ${where}`).toBeHidden();

        // Nothing sets data-theme, so the style sheet follows the system.
        expect(await page.locator('html').getAttribute('data-theme'), `data-theme on ${where}`).toBeNull();
        const colours = await page.evaluate(() => ({
          paper: getComputedStyle(document.documentElement).backgroundColor,
          ink: getComputedStyle(document.body).color,
        }));
        expect(colours, `colours on ${where}`).toEqual(THEME[scheme]);
      }
    });
  }
}

// ---------- AC-40: the portrait without JavaScript ----------

for (const lang of LANGS) {
  test(`AC-40 ${lang}: without JavaScript the photo is an image with its alternative text, and the halftone treatment is shown`, async ({ page }) => {
    const alt = content[lang].home.portraitAlt;

    // Which files of the portrait the server handed out, for example "200 /assets/img/portrait/portrait-ink.png".
    const answers = [];
    page.on('response', (response) => {
      const path = new URL(response.url()).pathname;
      if (path.startsWith('/assets/img/portrait/')) answers.push(`${response.status()} ${path}`);
    });

    // The print has its own pair of files in each theme (portrait.css, section 1).
    for (const scheme of ['light', 'dark']) {
      const suffix = scheme === 'dark' ? '-dark.png' : '.png';
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(url(lang, HOME));

      // The photo: a real <img> that has loaded, with the alternative text of this language.
      const photo = page.locator('#portrait img.portrait__photo');
      await expect(photo).toHaveAttribute('alt', alt);
      await expect(page.getByRole('img', { name: alt, exact: true })).toBeVisible();
      expect(await photo.evaluate((image) => image.complete && image.naturalWidth > 0), 'the photo has loaded').toBe(true);

      // The treatment lies over the whole photo and is fully opaque.
      const treatment = page.locator('.portrait__treatment');
      await expect(treatment).toBeVisible();
      await expect(treatment).toHaveCSS('opacity', '1');
      const frameBox = await page.locator('.portrait__frame').boundingBox();
      const treatmentBox = await treatment.boundingBox();
      expect(Math.round(treatmentBox.width)).toBe(Math.round(frameBox.width));
      expect(Math.round(treatmentBox.height)).toBe(Math.round(frameBox.height));
      expect(frameBox.width).toBeGreaterThan(100);

      // Its two layers of dots: a coloured rectangle each, cut out by a mask file.
      for (const [layer, colour] of [['red', RED], ['ink', THEME[scheme].ink]]) {
        const file = `/assets/img/portrait/portrait-${layer}${suffix}`;
        const dots = await page.locator(`.portrait__dots--${layer}`).evaluate((element) => {
          const style = getComputedStyle(element);
          return {
            mask: style.maskImage || style.webkitMaskImage,
            colour: style.backgroundColor,
            width: element.getBoundingClientRect().width,
          };
        });
        expect(dots.mask, `mask of the ${layer} dots, ${scheme}`).toContain(file);
        expect(dots.colour, `colour of the ${layer} dots, ${scheme}`).toBe(colour);
        expect(Math.round(dots.width)).toBe(Math.round(frameBox.width));
        expect(answers, `the server handed out ${file}`).toContain(`200 ${file}`);
      }

      // The two things that need a script are not shown: the lens and the button.
      await expect(page.locator('.portrait__lens')).toBeHidden();
      await expect(page.locator('.portrait__toggle')).toBeHidden();
    }
  });
}
