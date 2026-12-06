// The contact form (FR-10; AC-17, AC-18, AC-19; ADR-004).
//
// The form posts to a form service on another origin, and the access key in the page is
// real: a request that got out would send a real message to the author. So NO request of
// these tests leaves the machine. Two things make sure of it:
//   1. every test that presses "Send" first routes the address of the service to an
//      answer written here (routeService);
//   2. a guard on the whole browser context stops and writes down every request to any
//      other origin, and after each test that list must be empty (guardNetwork).
// What the real service does with a real message is therefore NOT tested here. The author
// sends one real message by hand on the deployed site (AC-18, manual part).
import { test, expect } from '@playwright/test';
import { LANGS, content, site, FORM_SERVICE } from './helpers.mjs';

const limits = site.form.limits;
const FIELDS = ['name', 'email', 'message']; // the ids of the three fields, in page order

// A correct form. The message holds the nine letters that only Kazakh has, in both cases,
// and Russian text, to see that they arrive unchanged.
const GOOD = {
  name: 'Әлия Тестова',
  email: 'visitor@example.com',
  message: 'Сәлем! ә ғ қ ң ө ұ ү һ і Ә Ғ Қ Ң Ө Ұ Ү Һ І. Привет, это проверка формы: ё й щ ъ.',
};

// The page and the service are two origins, so the browser reads an answer only if the
// answer allows it with this header (CORS).
const CORS = { 'access-control-allow-origin': '*' };

// What the service answers when it has taken a message.
const SUCCESS = {
  status: 200,
  contentType: 'application/json',
  headers: CORS,
  body: JSON.stringify({ success: true, message: 'Email sent successfully!' }),
};

// Stops every request that would leave the test server and returns the list of their
// addresses. A route on the page (routeService) is asked before this one, so a request to
// the service that a test has routed never comes here.
async function guardNetwork(context, baseURL) {
  const own = new URL(baseURL).origin;
  const escaped = [];
  await context.route((address) => address.origin !== own, async (route) => {
    escaped.push(route.request().url());
    await route.abort();
  });
  return escaped;
}

// Puts the test in the place of the form service. "answer" is a function that decides
// what the service says. Returns the list of the calls that reached it.
async function routeService(page, answer) {
  const calls = [];
  await page.route(FORM_SERVICE, async (route) => {
    const request = route.request();
    calls.push({
      method: request.method(),
      address: request.url(),
      type: request.headers()['content-type'],
      body: request.postData(),
    });
    await answer(route);
  });
  return calls;
}

// Opens the Contact page and waits until form.js has taken the form over. The script
// switches the browser's own check off (noValidate) as the first thing it does.
async function openForm(page, lang) {
  await page.goto(`/${lang}/contact/`);
  await expect(page.locator('#contact-form')).toHaveJSProperty('noValidate', true);
}

// Types into the three fields the way a visitor does.
async function fillForm(page, values) {
  for (const id of FIELDS) {
    await page.locator(`#${id}`).fill(values[id]);
  }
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

// ---------- AC-17: wrong values ----------

// "wrong" names, for each field that must be refused, the key of its message in
// content/<lang>.json. form.js picks the message by the kind of problem: required, short,
// long, invalid. "byScript" marks the values that are longer than maxlength.
const WRONG = [
  {
    title: 'every field empty',
    values: { name: '', email: '', message: '' },
    wrong: { name: 'nameRequired', email: 'emailRequired', message: 'messageRequired' },
  },
  {
    title: 'only spaces in every field',
    values: { name: '   ', email: '   ', message: '   ' },
    wrong: { name: 'nameRequired', email: 'emailRequired', message: 'messageRequired' },
  },
  {
    title: 'a name that is too short',
    values: { ...GOOD, name: 'Ә'.repeat(limits.nameMin - 1) },
    wrong: { name: 'nameShort' },
  },
  {
    title: 'a name that is too long',
    values: { ...GOOD, name: 'Ә'.repeat(limits.nameMax + 1) },
    wrong: { name: 'nameLong' },
    byScript: 'name',
  },
  {
    title: 'an email address without @',
    values: { ...GOOD, email: 'visitor.example.com' },
    wrong: { email: 'emailInvalid' },
  },
  {
    title: 'an email address that is too long',
    values: { ...GOOD, email: 'a'.repeat(limits.emailMax) + '@example.com' },
    wrong: { email: 'emailLong' },
    byScript: 'email',
  },
  {
    title: 'a message that is too short',
    values: { ...GOOD, message: 'қ'.repeat(limits.messageMin - 1) },
    wrong: { message: 'messageShort' },
  },
  {
    title: 'a message that is too long',
    values: { ...GOOD, message: 'қ'.repeat(limits.messageMax + 1) },
    wrong: { message: 'messageLong' },
    byScript: 'message',
  },
];

for (const lang of LANGS) {
  const text = content[lang].contact;

  for (const example of WRONG) {
    test(`AC-17 [${lang}] ${example.title}: nothing is sent, each wrong field says why`, async ({ page }) => {
      const calls = await routeService(page, (route) => route.fulfill(SUCCESS));
      await openForm(page, lang);
      await fillForm(page, example.values);

      if (example.byScript) {
        const field = page.locator(`#${example.byScript}`);
        const tooLong = example.values[example.byScript];
        // A browser does not let a person type more than maxlength: what was typed above
        // was cut off. That is the first line of defence.
        expect((await field.inputValue()).length).toBeLessThan(tooLong.length);
        // The check in form.js is the second line: for a value that got in another way.
        // So the test puts the long value in with a script, which maxlength does not stop.
        await field.evaluate((element, value) => { element.value = value; }, tooLong);
      }

      await page.locator('.form__send').click();

      // The summary, in the language of the page, in the region a screen reader reads.
      const status = page.locator('#form-status');
      await expect(status).toHaveText(text.errorSummary);
      await expect(status).toHaveAttribute('role', 'status');

      for (const id of FIELDS) {
        const field = page.locator(`#${id}`);
        const error = page.locator(`#${id}-error`);
        // Every field names the paragraph of its message, so a screen reader reads it.
        const described = await field.getAttribute('aria-describedby');
        expect(described.split(' ')).toContain(`${id}-error`);

        if (example.wrong[id]) {
          await expect(error).toBeVisible();
          await expect(error).toHaveText(text[example.wrong[id]]);
          await expect(field).toHaveAttribute('aria-invalid', 'true');
        } else {
          // A field that is fine is not marked and shows no message.
          await expect(error).toBeHidden();
          await expect(field).not.toHaveAttribute('aria-invalid');
        }
      }

      // form.js moves the focus to the first wrong field, in page order.
      const firstWrong = FIELDS.find((id) => example.wrong[id]);
      await expect(page.locator(`#${firstWrong}`)).toBeFocused();

      // Give a request that should not exist time to show up, then count.
      await page.waitForTimeout(250);
      expect(calls).toEqual([]);
    });
  }

  test(`AC-17 [${lang}] the fields carry the same rules as HTML attributes`, async ({ page }) => {
    await page.goto(`/${lang}/contact/`);

    const name = page.locator('#name');
    await expect(name).toHaveAttribute('required', '');
    await expect(name).toHaveAttribute('minlength', String(limits.nameMin));
    await expect(name).toHaveAttribute('maxlength', String(limits.nameMax));

    const email = page.locator('#email');
    await expect(email).toHaveAttribute('type', 'email');
    await expect(email).toHaveAttribute('required', '');
    await expect(email).toHaveAttribute('maxlength', String(limits.emailMax));

    const message = page.locator('#message');
    await expect(message).toHaveAttribute('required', '');
    await expect(message).toHaveAttribute('minlength', String(limits.messageMin));
    await expect(message).toHaveAttribute('maxlength', String(limits.messageMax));

    // The messages name the limits in words. The number in each must be the real limit.
    expect(text.nameShort).toContain(String(limits.nameMin));
    expect(text.nameLong).toContain(String(limits.nameMax));
    expect(text.emailLong).toContain(String(limits.emailMax));
    expect(text.messageShort).toContain(String(limits.messageMin));
    expect(text.messageLong).toContain(String(limits.messageMax));
  });

  test(`AC-17 [${lang}] a ticked trap field: nothing is sent`, async ({ page }) => {
    const calls = await routeService(page, (route) => route.fulfill(SUCCESS));
    await openForm(page, lang);
    await fillForm(page, GOOD);

    // No person can see or reach the trap, so only a script can tick it, as a spam
    // program would.
    const trap = page.locator('input[name="botcheck"]');
    await expect(trap).toBeHidden();
    await expect(trap).toHaveAttribute('tabindex', '-1');
    await trap.evaluate((box) => { box.checked = true; });

    await page.locator('.form__send').click();

    // form.js sends nothing and says nothing.
    await page.waitForTimeout(250);
    expect(calls).toEqual([]);
    await expect(page.locator('#form-status')).toHaveText('');
  });
}

// ---------- AC-18: a correct form ----------

for (const lang of LANGS) {
  const text = content[lang].contact;

  test(`AC-18 [${lang}] a correct form is sent once, with five values and nothing else`, async ({ page }) => {
    const calls = await routeService(page, (route) => route.fulfill(SUCCESS));
    await openForm(page, lang);
    await fillForm(page, GOOD);
    await page.locator('.form__send').click();

    // The confirmation, in the language of the page, in a live region that has the focus.
    const status = page.locator('#form-status');
    await expect(status).toHaveText(text.success);
    await expect(status).toHaveAttribute('role', 'status');
    await expect(status).toHaveAttribute('aria-live', 'polite');
    await expect(status).toBeFocused();

    // Exactly one call, a POST with a JSON body, to the address in content/site.json.
    expect(calls).toHaveLength(1);
    expect(calls[0].method).toBe('POST');
    expect(calls[0].address).toBe(site.form.action);
    expect(calls[0].type).toBe('application/json');

    // The body: the two settings of the service and the three fields, as typed. toEqual
    // fails on a missing key and on any extra key (no "redirect", no "botcheck").
    expect(JSON.parse(calls[0].body)).toEqual({
      access_key: site.form.accessKey,
      subject: text.subject,
      name: GOOD.name,
      email: GOOD.email,
      message: GOOD.message,
    });

    // The form is empty again and ready for another message.
    for (const id of FIELDS) {
      await expect(page.locator(`#${id}`)).toHaveValue('');
    }
    await expect(page.locator('.form__send')).toBeEnabled();
    await expect(page.locator('.form__send')).toHaveText(text.send);
  });

  test(`AC-18 [${lang}] a double click sends the message only once`, async ({ page }) => {
    // The service answers only when the test says so (release), so the second press
    // comes while the first message is still on its way.
    let release;
    const held = new Promise((resolve) => { release = resolve; });
    const calls = await routeService(page, async (route) => {
      await held;
      await route.fulfill(SUCCESS);
    });
    await openForm(page, lang);
    await fillForm(page, GOOD);

    const button = page.locator('.form__send');
    await button.dblclick();

    // While the message is on its way the button is switched off and says so.
    await expect(button).toBeDisabled();
    await expect(button).toHaveText(text.sending);
    // The Enter key in a field is the other way to send a form.
    await page.locator('#name').press('Enter');

    release();
    await expect(page.locator('#form-status')).toHaveText(text.success);
    expect(calls).toHaveLength(1);
  });
}

// ---------- AC-19: the service fails ----------

// Words that would be technical detail. Some stand in the simulated answers below; the
// others are what a browser calls a failed request. None may appear on the page.
const TECHNICAL = [
  'Internal Server Error', 'Invalid access key', 'Bad Gateway', '500', '502',
  'Error', 'Failed to fetch', 'Load failed', 'JSON', 'undefined', 'null',
];

// After a failed sending: the plain sentence, nothing technical, the links, the text.
async function expectFailure(page, lang) {
  const text = content[lang].contact;
  const status = page.locator('#form-status');
  await expect(status).toHaveText(text.failure);
  await expect(status).toBeFocused();

  // A Russian or Kazakh page says it in its own language: no Latin letter in the sentence.
  if (lang !== 'en') {
    expect(text.failure).not.toMatch(/[A-Za-z]/);
  }
  const visible = await page.locator('main').innerText();
  for (const word of TECHNICAL) {
    expect(visible).not.toContain(word);
  }

  // The three links the sentence points to are still there.
  for (const link of Object.values(site.links)) {
    await expect(page.locator(`main a[href="${link.url}"]`)).toBeVisible();
  }

  // What the visitor typed is not lost, and the button can be pressed again.
  for (const id of FIELDS) {
    await expect(page.locator(`#${id}`)).toHaveValue(GOOD[id]);
  }
  await expect(page.locator('.form__send')).toBeEnabled();
  await expect(page.locator('.form__send')).toHaveText(text.send);
}

const FAILURES = [
  {
    title: 'the service answers 500',
    answer: (route) => route.fulfill({
      status: 500,
      contentType: 'application/json',
      headers: CORS,
      body: JSON.stringify({ success: false, message: 'Internal Server Error' }),
    }),
  },
  {
    // Sent means both: the status is fine AND the JSON says success. This answer has
    // only the second.
    title: 'the service answers 500 although its JSON says success',
    answer: (route) => route.fulfill({ ...SUCCESS, status: 500 }),
  },
  {
    title: 'the service answers 200 with success: false',
    answer: (route) => route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: CORS,
      body: JSON.stringify({ success: false, message: 'Invalid access key' }),
    }),
  },
  {
    title: 'the service answers with something that is not JSON',
    answer: (route) => route.fulfill({
      status: 200,
      contentType: 'text/html',
      headers: CORS,
      body: '<html><body><h1>502 Bad Gateway</h1></body></html>',
    }),
  },
  {
    title: 'the request fails on the way',
    answer: (route) => route.abort('failed'),
  },
];

for (const lang of LANGS) {
  for (const failure of FAILURES) {
    test(`AC-19 [${lang}] ${failure.title}: a plain sentence, the links and the text stay`, async ({ page }) => {
      const calls = await routeService(page, failure.answer);
      await openForm(page, lang);
      await fillForm(page, GOOD);
      await page.locator('.form__send').click();

      await expectFailure(page, lang);
      expect(calls).toHaveLength(1); // it was tried once, and not repeated behind the visitor's back
    });
  }

  test(`AC-19 [${lang}] the service does not answer in time: a plain sentence, the links and the text stay`, async ({ page }) => {
    // The simulated service answers "sent" after 1.5 seconds: too late.
    const calls = await routeService(page, async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      // By then the page has given up on the request, so answering can fail. That is fine.
      await route.fulfill(SUCCESS).catch(() => {});
    });
    await openForm(page, lang);

    // The page waits as long as content/site.json says (10 seconds).
    const form = page.locator('#contact-form');
    await expect(form).toHaveAttribute('data-timeout', String(site.form.timeoutMs));
    // To keep the test short, the wait is lowered to 0.3 seconds through the same
    // attribute, which form.js reads at the moment of sending. The code that gives up is
    // the real one; only the number is smaller.
    await form.evaluate((element) => { element.setAttribute('data-timeout', '300'); });

    await fillForm(page, GOOD);
    await page.locator('.form__send').click();
    await expectFailure(page, lang);

    // When the late answer has come, the page still says "not sent".
    await page.waitForTimeout(1500);
    await expectFailure(page, lang);
    expect(calls).toHaveLength(1);
  });
}

// ---------- Without JavaScript ----------

// form.js never runs here, so the browser itself would post the form to the service and
// the service would send the visitor to the address in "redirect". The tests only read
// the form. They do not press "Send": the answer of the real service cannot be simulated
// in a way that proves anything, and nothing may leave the machine.
test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  for (const lang of LANGS) {
    test(`AC-17 AC-18 [${lang}] without JavaScript the form is an ordinary post to the service`, async ({ page }) => {
      await page.goto(`/${lang}/contact/`);

      const form = page.locator('#contact-form');
      await expect(form).toHaveAttribute('method', 'post');
      await expect(form).toHaveAttribute('action', site.form.action);
      // The browser's own check of required, minlength, maxlength and type is on.
      await expect(form).not.toHaveAttribute('novalidate');

      // The settings of the service, and the page the visitor comes back to.
      await expect(form.locator('input[name="access_key"]')).toHaveValue(site.form.accessKey);
      await expect(form.locator('input[name="subject"]')).toHaveValue(content[lang].contact.subject);
      await expect(form.locator('input[name="redirect"]')).toHaveValue(`${site.origin}/${lang}/contact/thanks/`);

      // The three fields are posted under the names the service expects.
      for (const id of FIELDS) {
        await expect(form.locator(`#${id}`)).toHaveAttribute('name', id);
      }
      await expect(form.locator('button[type="submit"]')).toBeVisible();
      // The trap is in the form and no person sees it.
      await expect(form.locator('input[name="botcheck"]')).toBeHidden();

      // The page named in "redirect" exists on this site, in this language.
      const thanks = await page.goto(`/${lang}/contact/thanks/`);
      expect(thanks.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
    });
  }
});
