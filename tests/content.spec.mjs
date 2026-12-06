// content.spec.mjs: is the content that the requirements ask for on the built pages, in
// every language? (AC-01 to AC-05, AC-08 to AC-16, AC-33, AC-42 without contrast, NFR-11)
//
// The expected texts are not typed here. They are read from content/<lang>.json and
// content/site.json (tests/helpers.mjs), the same files the pages were built from.
// No test follows a link that leaves the site: external links are only read.
import { test, expect } from '@playwright/test';
import { LANGS, PAGES, HIDDEN_PAGES, url, content, site } from './helpers.mjs';

// The six pages of the navigation, then "Message sent" and "Page not found".
const ALL_PAGES = [...PAGES, ...HIDDEN_PAGES];
const THANKS = HIDDEN_PAGES[0];
const NOT_FOUND = HIDDEN_PAGES[1];

// AC-01 and AC-04 name the three languages by these words, in this order, so they are
// typed here once; the tests also compare them with content/site.json.
const NAMES = { kk: 'Қазақша', ru: 'Русский', en: 'English' };
const NAME_ORDER = ['Қазақша', 'Русский', 'English'];

// The two languages a page is not written in.
function otherLanguages(lang) {
  return LANGS.filter((code) => code !== lang);
}

// The addresses a link may lead to outside the site: the three profiles, the three
// repositories that were scanned and approved, and the privacy policy of the form service.
const PROFILE_URLS = Object.values(site.links).map((link) => link.url);
const REPOSITORY_URLS = Object.values(site.repositories);
const APPROVED_URLS = [...PROFILE_URLS, ...REPOSITORY_URLS, site.form.privacyUrl];

// Everything a page says, as a list of texts: the title, the text of the body (also what
// is hidden at first), and the value of every attribute (alternative texts, validation
// messages, addresses of links, meta tags). Two things are left out because nobody reads
// them: class names, and the numbers of the drawings inside <svg>.
async function readTexts(page) {
  return page.evaluate(() => {
    const texts = [document.title, document.body.textContent];
    for (const element of document.querySelectorAll('*')) {
      if (element.closest('svg')) continue;
      for (const attribute of element.attributes) {
        if (attribute.name !== 'class') texts.push(attribute.value);
      }
    }
    return texts;
  });
}

// ---------- AC-01, AC-02: the language chooser at the site root ----------

// Used with JavaScript on and off: the three links, and where one of them leads.
async function expectChooserLink(page, code) {
  await page.goto('/');
  const links = page.locator('main a[hreflang]');
  await expect(links).toHaveCount(3);
  await expect(links.locator('.row__title')).toHaveText(NAME_ORDER);

  const link = page.locator(`main a[hreflang="${code}"]`);
  await expect(link.locator('.row__title')).toHaveText(NAMES[code]);
  await expect(link).toHaveAttribute('lang', code);
  await link.click();
  await expect(page).toHaveURL(`/${code}/`);
  await expect(page.locator('html')).toHaveAttribute('lang', code);
  await expect(page).toHaveTitle(content[code].home.metaTitle);
}

test('AC-01 the names of the languages in content/site.json are Қазақша, Русский, English', () => {
  expect(site.languages.map((language) => language.name)).toEqual(NAME_ORDER);
  for (const language of site.languages) expect(NAMES[language.code]).toBe(language.name);
});

for (const code of LANGS) {
  test(`AC-01 root page: the link ${NAMES[code]} opens the ${code} home page`, async ({ page }) => {
    await expectChooserLink(page, code);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  for (const code of LANGS) {
    test(`AC-01 root page, JavaScript off: the link ${NAMES[code]} opens the ${code} home page`, async ({ page }) => {
      await expectChooserLink(page, code);
      // Nothing is suggested without JavaScript: the chooser is three plain links.
      await page.goto('/');
      await expect(page.locator('main a.is-suggested')).toHaveCount(0);
    });
  }
});

// One language is marked, the two others are not, and the address is still the root.
async function expectSuggested(page, lang) {
  await expect(page).toHaveURL('/');
  const marked = page.locator(`main a[hreflang="${lang}"]`);
  await expect(marked).toHaveClass(/is-suggested/);
  await expect(marked.locator('.row__label')).toBeVisible();
  await expect(marked.locator('.row__label')).toHaveText(content[lang].chooser.suggested);
  for (const other of otherLanguages(lang)) {
    const link = page.locator(`main a[hreflang="${other}"]`);
    await expect(link).not.toHaveClass(/is-suggested/);
    await expect(link.locator('.row__label')).toBeHidden();
  }
}

for (const [locale, lang] of [['ru-RU', 'ru'], ['kk-KZ', 'kk'], ['en-GB', 'en']]) {
  test.describe(`browser language ${locale}`, () => {
    test.use({ locale });

    test(`AC-02 root page: a browser in ${locale} gets ${lang} suggested and is not redirected`, async ({ page }) => {
      await page.goto('/');
      await expectSuggested(page, lang);
    });
  });
}

test.describe('a saved choice', () => {
  // The browser asks for Russian, so a suggestion other than Russian comes from the choice.
  test.use({ locale: 'ru-RU' });

  test('AC-02 root page: a language chosen in the chooser wins over the browser language', async ({ page }) => {
    await page.goto('/');
    await expectSuggested(page, 'ru');
    await page.locator('main a[hreflang="en"]').click();
    await expect(page).toHaveURL('/en/');
    expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('en');

    await page.goto('/');
    await expectSuggested(page, 'en');
  });

  test('AC-02 root page: a language chosen in the switcher of a page wins over the browser language', async ({ page }) => {
    await page.goto('/ru/about/');
    await page.locator('.lang-switch a[hreflang="kk"]').click();
    await expect(page).toHaveURL('/kk/about/');

    await page.goto('/');
    await expectSuggested(page, 'kk');
  });
});

// ---------- AC-03, AC-04: the language switcher ----------

for (const lang of LANGS) {
  // "Page not found" is tested below: it has no address of its own.
  for (const pageInfo of [...PAGES, THANKS]) {
    test(`AC-03 the language switcher keeps the page: ${lang} ${pageInfo.id} → ${otherLanguages(lang).join(', ')}`, async ({ page }) => {
      for (const other of otherLanguages(lang)) {
        await page.goto(url(lang, pageInfo));
        await page.locator(`.lang-switch a[hreflang="${other}"]`).click();
        await expect(page).toHaveURL(url(other, pageInfo));
        await expect(page.locator('html')).toHaveAttribute('lang', other);
        // The title shows that this is the page itself, not the "page not found" page.
        await expect(page).toHaveTitle(content[other][pageInfo.id].metaTitle);
      }
    });
  }

  // The "page not found" page answers for any address that does not exist, so there is
  // no "same page" in another language. Its switcher leads to the home page of that
  // language (scripts/build.mjs, "same"). This is the one exception to AC-03.
  test(`AC-03 the language switcher of "page not found" leads to the home pages: ${lang}`, async ({ page }) => {
    for (const other of otherLanguages(lang)) {
      await page.goto(`/${lang}/an-address-that-does-not-exist/`);
      await expect(page).toHaveTitle(content[lang].notFound.metaTitle);
      await page.locator(`.lang-switch a[hreflang="${other}"]`).click();
      await expect(page).toHaveURL(`/${other}/`);
      await expect(page).toHaveTitle(content[other].home.metaTitle);
    }
  });

  test(`AC-04 the language switcher on every ${lang} page: three names, the current one marked, lang and hreflang`, async ({ page }) => {
    for (const pageInfo of ALL_PAGES) {
      await page.goto(url(lang, pageInfo));
      const links = page.locator('.lang-switch a');
      await expect(links, pageInfo.id).toHaveCount(3);
      await expect(links, pageInfo.id).toHaveText(NAME_ORDER);

      for (const code of LANGS) {
        const link = page.locator(`.lang-switch a[hreflang="${code}"]`);
        await expect(link, pageInfo.id).toHaveText(NAMES[code]);
        await expect(link, pageInfo.id).toHaveAttribute('lang', code);
      }

      // Exactly one link is marked, and it is the language of the page.
      const current = page.locator('.lang-switch a[aria-current]');
      await expect(current, pageInfo.id).toHaveCount(1);
      await expect(current, pageInfo.id).toHaveAttribute('aria-current', 'true');
      await expect(current, pageInfo.id).toHaveAttribute('hreflang', lang);
    }
  });
}

// ---------- AC-05: language of the page, title, description, Open Graph, hreflang ----------

for (const lang of LANGS) {
  for (const pageInfo of ALL_PAGES) {
    test(`AC-05 lang, title, description and Open Graph tags in the page language: ${lang} ${pageInfo.id}`, async ({ page }) => {
      const text = content[lang];
      const language = site.languages.find((entry) => entry.code === lang);
      await page.goto(url(lang, pageInfo));

      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page).toHaveTitle(text[pageInfo.id].metaTitle);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', text[pageInfo.id].metaDescription);

      // Which key feeds which tag: templates/layout.html and scripts/build.mjs ("page").
      const openGraph = {
        'og:title': text[pageInfo.id].metaTitle,
        'og:description': text[pageInfo.id].metaDescription,
        'og:site_name': text.site.name,
        'og:locale': language.locale,
        'og:url': site.origin + url(lang, pageInfo),
        'og:image': `${site.origin}/assets/img/og/og-${lang}.png`,
        'og:image:alt': text.site.shareImageAlt,
      };
      for (const [property, expected] of Object.entries(openGraph)) {
        const tag = page.locator(`meta[property="${property}"]`);
        await expect(tag, property).toHaveCount(1);
        await expect(tag, property).toHaveAttribute('content', expected);
      }
    });
  }
}

// "Page not found" is left out here: it answers for any address, so it has no versions
// with an address of their own to point to.
for (const pageInfo of [...PAGES, THANKS]) {
  test(`AC-05 hreflang links point to the versions of the page in the other languages: ${pageInfo.id}`, async ({ page }) => {
    for (const lang of LANGS) {
      await page.goto(url(lang, pageInfo));
      for (const other of otherLanguages(lang)) {
        const link = page.locator(`link[rel="alternate"][hreflang="${other}"]`);
        await expect(link, `${lang} → ${other}`).toHaveCount(1);
        await expect(link, `${lang} → ${other}`).toHaveAttribute('href', site.origin + url(other, pageInfo));
      }
    }
  });
}

// ---------- AC-08: the same structure in the three languages ----------

// Runs in the page. The outline is every landmark, section and heading in the order of
// the page (with its id where it has one); the navigation is the list of its addresses.
function readStructure() {
  const outline = [];
  for (const element of document.querySelectorAll('header, nav, main, section, article, footer, h1, h2, h3, h4, h5, h6')) {
    outline.push(element.tagName.toLowerCase() + (element.id ? `#${element.id}` : ''));
  }
  const navigation = [];
  for (const link of document.querySelectorAll('.site-menu a')) {
    navigation.push(link.getAttribute('href'));
  }
  // The entries of the lists (hobbies, subjects, links …): the same number everywhere.
  const listItems = document.querySelectorAll('main li').length;
  return { outline, navigation, listItems };
}

for (const pageInfo of ALL_PAGES) {
  test(`AC-08 the same sections in the same order and the same navigation in the three languages: ${pageInfo.id}`, async ({ page }) => {
    const structures = {};
    for (const lang of LANGS) {
      await page.goto(url(lang, pageInfo));
      const structure = await page.evaluate(readStructure);
      // "/ru/about/" becomes "about/", so that the three lists can be compared.
      structure.navigation = structure.navigation.map((href) => href.replace(`/${lang}/`, ''));
      structures[lang] = structure;
    }

    // The navigation is the six pages, in the order of tests/helpers.mjs.
    expect(structures.en.navigation).toEqual(PAGES.map((item) => item.path));
    expect(structures.en.outline.filter((entry) => entry === 'h1')).toHaveLength(1);
    expect(structures.ru).toEqual(structures.en);
    expect(structures.kk).toEqual(structures.en);
  });
}

// ---------- AC-09 to AC-12, AC-14: what each page shows ----------

for (const lang of LANGS) {
  const text = content[lang];

  test(`AC-09 home shows the name, the role, the current work, the introduction, the portrait and five links: ${lang}`, async ({ page }) => {
    await page.goto(url(lang, PAGES[0]));
    const main = page.locator('main');

    await expect(main.locator('h1')).toHaveText(text.site.name);
    // The role line names the field of study.
    await expect(main.locator('.hero__role')).toHaveText(text.home.role);

    // The current work: the job with its year, the study, the project in progress.
    const now = main.locator('section[aria-labelledby="now-title"]');
    await expect(now.locator('h2')).toHaveText(text.home.nowTitle);
    await expect(now).toContainText(text.home.nowJob);
    await expect(now.locator(`time[datetime="${site.years.jobStart}"]`)).toHaveCount(1);
    await expect(now).toContainText(text.home.nowStudy);
    await expect(now).toContainText(text.home.nowProject);

    // The introduction is cut into lines; every line of every paragraph must be there.
    const intro = main.locator('section[aria-labelledby="intro-title"]');
    await expect(intro.locator('h2')).toHaveText(text.home.introTitle);
    for (const paragraph of text.home.intro) {
      for (const line of paragraph) await expect(intro).toContainText(line);
    }

    // The portrait: a picture that has loaded, with the alternative text of the language.
    const portrait = main.locator('img.portrait__photo');
    expect(text.home.portraitAlt.trim()).not.toBe('');
    await expect(portrait).toHaveAttribute('alt', text.home.portraitAlt);
    await expect.poll(() => portrait.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);

    // Links to About, Education, Projects, Plans and Contact, by their names.
    for (const target of PAGES.slice(1)) {
      const link = main.locator(`a[href="${url(lang, target)}"]`);
      await expect(link, target.id).toHaveCount(1);
      await expect(link.locator('.row__title'), target.id).toHaveText(text.nav[target.id]);
    }
  });

  test(`AC-10 about shows the bio, the hobbies, the achievements and the activity outside class: ${lang}`, async ({ page }) => {
    await page.goto(url(lang, PAGES[1]));
    const blocks = [
      { id: 'bio-title', title: text.about.bioTitle, entries: text.about.bio },
      { id: 'hobbies-title', title: text.about.hobbiesTitle, entries: text.about.hobbies },
      { id: 'achievements-title', title: text.about.achievementsTitle, entries: text.about.achievements },
      { id: 'outside-title', title: text.about.outsideTitle, entries: text.about.outside },
    ];
    for (const block of blocks) {
      const section = page.locator(`main section[aria-labelledby="${block.id}"]`);
      await expect(section.locator('h2')).toHaveText(block.title);
      const entries = section.locator('li.entry');
      await expect(entries, block.id).toHaveCount(block.entries.length);
      for (const [index, entry] of block.entries.entries()) {
        await expect(entries.nth(index).locator('h3')).toHaveText(entry.title);
        await expect(entries.nth(index).locator('.entry__text')).toHaveText(entry.text);
        // Only the achievements carry a year.
        if (entry.year) await expect(entries.nth(index).locator('time')).toHaveText(entry.year);
      }
    }
  });

  test(`AC-11 plans states the study plan and the career plan for both horizons: ${lang}`, async ({ page }) => {
    await page.goto(url(lang, PAGES[4]));

    const study = page.locator('main section[aria-labelledby="study-title"]');
    await expect(study.locator('h2')).toHaveText(text.plans.studyTitle);
    await expect(study.locator('.entry__text')).toHaveText(text.plans.studyText);
    await expect(study.locator(`time[datetime="${site.years.studyEnd}"]`)).toHaveText(site.years.studyEnd);

    // Two horizons: the next one to two years, and the long term.
    expect(text.plans.career).toHaveLength(2);
    const career = page.locator('main section[aria-labelledby="career-title"]');
    await expect(career.locator('h2')).toHaveText(text.plans.careerTitle);
    const entries = career.locator('li.entry');
    await expect(entries).toHaveCount(2);
    for (const [index, entry] of text.plans.career.entries()) {
      await expect(entries.nth(index).locator('h3')).toHaveText(entry.title);
      await expect(entries.nth(index).locator('.entry__text')).toHaveText(entry.text);
    }
  });

  test(`AC-12 education shows the university, the lyceum and six subjects with a description each: ${lang}`, async ({ page }) => {
    await page.goto(url(lang, PAGES[2]));

    // The university: name, school, programme, start year and expected end year.
    const university = page.locator('main section[aria-labelledby="kbtu-title"]');
    await expect(university.locator('h2')).toHaveText(text.education.university);
    await expect(university).toContainText(text.education.universitySchool);
    await expect(university).toContainText(text.education.universityProgramme);
    await expect(university.locator(`time[datetime="${site.years.studyStart}"]`)).toHaveText(site.years.studyStart);
    await expect(university.locator(`time[datetime="${site.years.studyEnd}"]`)).toHaveText(site.years.studyEnd);
    await expect(university.locator('.band__years')).toContainText(text.site.yearsExpected);

    // The lyceum: its name ends with the city (one text in the content file), then the
    // graduation year and the profile.
    const lyceum = page.locator('main section[aria-labelledby="lyceum-title"]');
    await expect(lyceum.locator('h2')).toHaveText(text.education.lyceum);
    await expect(lyceum.locator(`time[datetime="${site.years.lyceumEnd}"]`)).toHaveCount(1);
    await expect(lyceum.locator('time .sr-only')).toHaveText(site.years.lyceumEnd);
    await expect(lyceum).toContainText(text.education.lyceumProfile);

    // Six subjects, each with its name and a description that is not empty.
    expect(text.education.subjects).toHaveLength(6);
    const subjects = page.locator('main ol[aria-labelledby="subjects-title"] > li');
    await expect(subjects).toHaveCount(6);
    for (const [index, subject] of text.education.subjects.entries()) {
      expect(subject.text.trim()).not.toBe('');
      await expect(subjects.nth(index).locator('h4')).toHaveText(subject.title);
      await expect(subjects.nth(index).locator('.entry__text p')).toHaveText(subject.text);
    }
  });

  test(`AC-14 projects shows title, text, role, technologies and status of every project, a link only with a repository: ${lang}`, async ({ page }) => {
    await page.goto(url(lang, PAGES[3]));
    const projects = text.projects.list;
    const cards = page.locator('main article.entry');
    await expect(cards).toHaveCount(projects.length);

    for (const [index, project] of projects.entries()) {
      const card = cards.nth(index);
      await expect(card.locator('h3')).toHaveText(project.title);
      await expect(card.locator('.entry__text > p').first()).toHaveText(project.text);
      await expect(card.locator('dt').nth(0)).toHaveText(text.projects.roleLabel);
      await expect(card.locator('dd').nth(0)).toHaveText(project.role);
      await expect(card.locator('dt').nth(1)).toHaveText(text.projects.techLabel);
      await expect(card.locator('dd').nth(1)).toHaveText(project.tech);
      await expect(card.locator('.entry__head .label')).toHaveText(`${text.projects.statusLabel}: ${project.status}`);

      // A project without a repository (in progress, or not public) has no link at all.
      const links = card.locator('a');
      if (project.repository) {
        await expect(links, project.title).toHaveCount(1);
        await expect(links, project.title).toHaveAttribute('href', site.repositories[project.repository]);
      } else {
        await expect(links, project.title).toHaveCount(0);
      }

      if (project.note) await expect(card, project.title).toContainText(project.note);
    }
  });
}

// ---------- AC-13: no grades ----------

// A word that starts with one of these is a word about grades: GPA, grade(s),
// transcript(s), score(s); оценка, отметка, транскрипт, успеваемость, балл, зачётка;
// баға, үлгерім, ұпай. All three lists are used on every page.
const GRADE_WORDS = [
  'gpa', 'grade', 'transcript', 'score',
  'оценк', 'оценок', 'отметк', 'транскрипт', 'успеваемост', 'балл', 'зачётк', 'зачетк',
  'баға', 'үлгерім', 'ұпай',
];

// The words of the texts that start with one of the given beginnings.
function wordsStartingWith(texts, beginnings) {
  // A word is a run of letters and digits; everything else separates words.
  const words = texts.join(' ').toLowerCase().split(/[^\p{L}\p{N}]+/u);
  return words.filter((word) => beginnings.some((beginning) => word.startsWith(beginning)));
}

// The only scores on the site: the IELTS and SAT results on About (decision D-3). Their
// two texts are taken out of the About page before it is searched.
function withoutAllowedScores(texts, lang) {
  const allowed = content[lang].about.achievements
    .filter((entry) => entry.title.startsWith('IELTS') || entry.title.startsWith('SAT'))
    .map((entry) => entry.text);
  expect(allowed).toHaveLength(2);
  return texts.map((value) => {
    for (const score of allowed) value = value.replaceAll(score, ' ');
    return value;
  });
}

for (const lang of LANGS) {
  test(`AC-13 no grade, GPA or transcript word on any ${lang} page; the only scores are IELTS and SAT on About`, async ({ page }) => {
    const found = [];
    for (const pageInfo of ALL_PAGES) {
      await page.goto(url(lang, pageInfo));
      let texts = await readTexts(page);
      if (pageInfo.id === 'about') texts = withoutAllowedScores(texts, lang);
      for (const word of wordsStartingWith(texts, GRADE_WORDS)) found.push(`${url(lang, pageInfo)}: ${word}`);
    }
    expect(found).toEqual([]);
  });
}

test('AC-13 no grade, GPA or transcript word on the root page', async ({ page }) => {
  await page.goto('/');
  expect(wordsStartingWith(await readTexts(page), GRADE_WORDS)).toEqual([]);
});

// ---------- AC-15: external links ----------

// Every link of the page that leaves the site, as { href, rel }. Nothing is followed.
async function readExternalLinks(page) {
  const links = await page.evaluate(() => {
    const found = [];
    for (const link of document.querySelectorAll('a[href]')) {
      // link.href is the complete address, also for a link written as "/en/about/".
      found.push({ href: link.href, rel: link.getAttribute('rel') || '' });
    }
    return found;
  });
  const ownOrigin = new URL(page.url()).origin;
  return links.filter((link) => {
    const origin = new URL(link.href).origin;
    return origin !== ownOrigin && origin !== site.origin;
  });
}

// What is wrong with the external links of the page that is open (an empty list: nothing).
async function externalLinkProblems(page) {
  const problems = [];
  for (const link of await readExternalLinks(page)) {
    if (!link.href.startsWith('https://')) problems.push(`${page.url()}: ${link.href} is not https`);
    if (!link.rel.split(' ').includes('noopener')) problems.push(`${page.url()}: ${link.href} has no rel="noopener"`);
    if (!APPROVED_URLS.includes(link.href)) problems.push(`${page.url()}: ${link.href} is not on the approved list`);
  }
  return problems;
}

for (const lang of LANGS) {
  test(`AC-15 every external link on every ${lang} page uses https, has rel noopener and is on the approved list`, async ({ page }) => {
    const problems = [];
    for (const pageInfo of ALL_PAGES) {
      await page.goto(url(lang, pageInfo));
      problems.push(...await externalLinkProblems(page));
    }
    expect(problems).toEqual([]);
  });

  test(`AC-15 the project links are exactly the three approved repositories: ${lang}`, async ({ page }) => {
    await page.goto(url(lang, PAGES[3]));
    const links = await page.locator('main article.entry a').evaluateAll((list) => list.map((link) => link.href));
    expect(REPOSITORY_URLS).toHaveLength(3);
    expect(links.sort()).toEqual([...REPOSITORY_URLS].sort());
  });
}

test('AC-15 the root page has no external link that breaks the rules', async ({ page }) => {
  await page.goto('/');
  expect(await externalLinkProblems(page)).toEqual([]);
});

// ---------- AC-16: contact links, privacy statement, no email address, no phone number ----------

// The one address that is allowed: the validation message of the form says "for example
// name@example.com". example.com is a domain reserved for examples (RFC 2606); nobody
// has a mailbox there, so it is not a real email address.
const EXAMPLE_ADDRESS = 'name@example.com';
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
// A phone number: 10 to 15 digits, with at most two spaces, dots, dashes or brackets
// between two digits ("+7 (701) 123-45-67"), with or without "+" in front. A year or a
// date has fewer digits.
const PHONE = /\+?\d(?:[ ().-]{0,2}\d){9,14}/g;

// The email addresses and phone numbers in the page that is open (an empty list: none).
async function privateContactData(page) {
  const found = [];
  for (const value of await readTexts(page)) {
    const text = value.replaceAll(EXAMPLE_ADDRESS, ' ');
    for (const match of text.match(EMAIL) || []) found.push(`${page.url()}: email ${match}`);
    for (const match of text.match(PHONE) || []) found.push(`${page.url()}: phone ${match}`);
    // A link that writes an email, dials or sends a text message.
    if (/^(mailto|tel|sms):/i.test(text.trim())) found.push(`${page.url()}: link ${text}`);
  }
  return found;
}

for (const lang of LANGS) {
  const text = content[lang];

  test(`AC-16 contact shows the three profile links and the privacy statement: ${lang}`, async ({ page }) => {
    await page.goto(url(lang, PAGES[5]));

    const links = page.locator('main section[aria-labelledby="links-title"] a');
    await expect(links).toHaveCount(3);
    for (const profile of ['github', 'linkedin', 'telegram']) {
      const link = page.locator(`main section[aria-labelledby="links-title"] a[href="${site.links[profile].url}"]`);
      await expect(link, profile).toHaveCount(1);
      await expect(link.locator('.row__title'), profile).toHaveText(site.links[profile].name);
      await expect(link.locator('.row__route'), profile).toHaveText(site.links[profile].label);
      await expect(link.locator('.row__text'), profile).toHaveText(text.contact[`${profile}Text`]);
    }

    // The privacy statement: its heading and every paragraph, in the page language.
    const privacy = page.locator('main section[aria-labelledby="privacy-title"]');
    await expect(privacy.locator('h2')).toHaveText(text.contact.privacyTitle);
    await expect(privacy.locator('p')).toHaveText(text.contact.privacy);
  });

  test(`AC-16 no email address and no phone number in the text or the attributes of any ${lang} page`, async ({ page }) => {
    const found = [];
    for (const pageInfo of ALL_PAGES) {
      await page.goto(url(lang, pageInfo));
      found.push(...await privateContactData(page));
    }
    expect(found).toEqual([]);
  });
}

test('AC-16 no email address and no phone number on the root page', async ({ page }) => {
  await page.goto('/');
  expect(await privateContactData(page)).toEqual([]);
});

// ---------- AC-33: the date of the last update ----------

// The date the build recorded: it writes the same date into sitemap.xml as <lastmod>.
async function readBuildDate(request) {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  return sitemap.match(/<lastmod>([^<]+)<\/lastmod>/)[1];
}

// The footer of the page that is open shows the build date in a <time> element.
async function expectUpdateDate(page, buildDate, label) {
  const date = page.locator('footer time[datetime]');
  await expect(date, label).toHaveCount(1);
  await expect(date, label).toHaveAttribute('datetime', buildDate);
  // The words differ by language, but the year and the day are always written as digits.
  await expect(date, label).toContainText(buildDate.slice(0, 4));
  await expect(date, label).toContainText(String(Number(buildDate.slice(8, 10))));
}

for (const lang of LANGS) {
  test(`AC-33 the footer of every ${lang} page shows the date of the build in a time element`, async ({ page, request }) => {
    const buildDate = await readBuildDate(request);
    expect(buildDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    for (const pageInfo of ALL_PAGES) {
      await page.goto(url(lang, pageInfo));
      await expectUpdateDate(page, buildDate, pageInfo.id);
      await expect(page.locator('footer'), pageInfo.id).toContainText(content[lang].site.updated);
    }
  });
}

// FR-12 says "every page has a title, a meta description and Open Graph tags". AC-05 is
// about the pages of a language; the chooser has none, so it carries the description of
// the default language's Home. (Found by Lighthouse: docs/06-testing.md, DEF-05.)
test('AC-05 root page: it has a title, a meta description and Open Graph tags, in the default language', async ({ page }) => {
  const text = content[site.defaultLanguage];
  await page.goto('/');
  await expect(page).toHaveTitle(text.site.name);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', text.home.metaDescription);
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', text.home.metaDescription);
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', text.site.name);
  await expect(page.locator('html')).toHaveAttribute('lang', site.defaultLanguage);
});

// AC-33 says "any page", and the language chooser is a page too.
test('AC-33 the footer of the root page shows the date of the build in a time element', async ({ page, request }) => {
  // The author's decision of 2026-12-06: the chooser gets a short closing sheet, so that
  // the criterion holds for the root page too. Its few words are in the default language.
  const buildDate = await readBuildDate(request);
  await page.goto('/');
  await expectUpdateDate(page, buildDate, 'root');
  await expect(page.locator('footer')).toContainText(content[site.defaultLanguage].site.updated);
});

// ---------- AC-42: the closing sheet (structure; the contrast is tested elsewhere) ----------

for (const lang of LANGS) {
  for (const pageInfo of ALL_PAGES) {
    test(`AC-42 the page ends in the closing sheet with four links, the date and the request line: ${lang} ${pageInfo.id}`, async ({ page }) => {
      await page.goto(url(lang, pageInfo));

      // "Ends in": the closing sheet is the last element of the body.
      const closing = page.locator('body > footer.closing');
      await expect(closing).toHaveCount(1);
      expect(await page.evaluate(() => document.body.lastElementChild.matches('footer.closing'))).toBe(true);

      // Four links: the three profiles and the contact page of this language.
      const links = closing.locator('.closing__links a');
      await expect(links).toHaveCount(4);
      for (const profile of Object.values(site.links)) {
        const link = closing.locator(`.closing__links a[href="${profile.url}"]`);
        await expect(link, profile.name).toHaveCount(1);
        await expect(link, profile.name).toContainText(profile.name);
      }
      const contact = closing.locator(`.closing__links a[href="${url(lang, PAGES[5])}"]`);
      await expect(contact).toHaveCount(1);
      await expect(contact).toContainText(content[lang].closing.form);

      await expect(closing.locator('time[datetime]')).toHaveCount(1);

      // The request line of this page: "GET /en/about/ 200"; "page not found" answers 404.
      const status = pageInfo.id === 'notFound' ? '404' : '200';
      await expect(closing.locator('.closing__request')).toHaveText(`GET ${url(lang, pageInfo)} ${status}`);

      // The layer of names behind the sheet is decoration: hidden from screen readers.
      await expect(closing.locator('.closing__back')).toHaveAttribute('aria-hidden', 'true');
    });
  }
}

// AC-42 says "any page", and the language chooser is a page too.
test('AC-42 the root page ends in the closing sheet', async ({ page }) => {
  // The author's decision of 2026-12-06: the chooser ends in a short closing sheet: the
  // four links, the date and the request line, without the two large lines. The contact
  // link leads to the contact page of the default language.
  await page.goto('/');
  const closing = page.locator('body > footer.closing');
  await expect(closing).toHaveCount(1);
  expect(await page.evaluate(() => document.body.lastElementChild.matches('footer.closing'))).toBe(true);
  await expect(closing.locator('.closing__links a')).toHaveCount(4);
  for (const profile of Object.values(site.links)) {
    await expect(closing.locator(`.closing__links a[href="${profile.url}"]`), profile.name).toHaveCount(1);
  }
  await expect(closing.locator(`.closing__links a[href="${url(site.defaultLanguage, PAGES[5])}"]`)).toHaveCount(1);
  await expect(closing.locator('time[datetime]')).toHaveCount(1);
  await expect(closing.locator('.closing__request')).toHaveText('GET / 200');
  await expect(closing.locator('.closing__back')).toHaveAttribute('aria-hidden', 'true');
});

// ---------- NFR-11: no placeholder text ----------

// What is left of unfinished work in the page that is open (an empty list: nothing).
async function leftovers(page) {
  const text = (await readTexts(page)).join('\n');
  const found = [];
  // "TODO" as a word of its own, in capitals or not; filler text; a gap the build did not fill.
  for (const pattern of [/\btodo\b/i, /lorem/i, /ipsum/i, /placeholder text/i, /\{\{|\}\}/]) {
    const match = text.match(pattern);
    if (match) found.push(`${page.url()}: ${match[0]}`);
  }
  return found;
}

for (const lang of LANGS) {
  test(`NFR-11 no TODO, lorem ipsum or placeholder text on any ${lang} page`, async ({ page }) => {
    const found = [];
    for (const pageInfo of ALL_PAGES) {
      await page.goto(url(lang, pageInfo));
      found.push(...await leftovers(page));
    }
    expect(found).toEqual([]);
  });
}

test('NFR-11 no TODO, lorem ipsum or placeholder text on the root page', async ({ page }) => {
  await page.goto('/');
  expect(await leftovers(page)).toEqual([]);
});
