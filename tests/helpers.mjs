// What every test file needs: the languages, the pages, and the content the pages were
// built from. The tests compare the built pages with the content files, so no expected
// text is typed twice.
import { readFileSync } from 'node:fs';

export const LANGS = ['en', 'ru', 'kk'];

// The pages of one language: a name, and the path after "/<lang>/".
export const PAGES = [
  { id: 'home', path: '' },
  { id: 'about', path: 'about/' },
  { id: 'education', path: 'education/' },
  { id: 'projects', path: 'projects/' },
  { id: 'plans', path: 'plans/' },
  { id: 'contact', path: 'contact/' },
];
// Pages that exist but are not in the navigation or the sitemap.
export const HIDDEN_PAGES = [
  { id: 'thanks', path: 'contact/thanks/' },
  { id: 'notFound', path: '404.html' },
];

export const url = (lang, page) => `/${lang}/${page.path}`;

export const content = Object.fromEntries(
  LANGS.map((lang) => [lang, JSON.parse(readFileSync(new URL(`../content/${lang}.json`, import.meta.url), 'utf8'))]),
);
export const site = JSON.parse(readFileSync(new URL('../content/site.json', import.meta.url), 'utf8'));

// The form service. No test may let a request reach it: a test that submits the form
// first routes this address to an answer of its own.
export const FORM_SERVICE = 'https://api.web3forms.com/**';
