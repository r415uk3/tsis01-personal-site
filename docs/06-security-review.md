# 06. Security and dependability review (T6)

| Field | Value |
|---|---|
| Project | Personal website of Yergali Ussibaliyev, TSIS #01, Software Engineering, KBTU |
| Version | 0.2. The first version (0.1) was written before the site was uploaded. On 2026-12-06 at 21:28 the site came up; the results of the real host are added in the note at the end of section 1, in the summary table and in the open points of section 8. The other sections still read as written before the upload |
| Date | 2026-12-06 |
| Reviewed state | Commit `ecf2cab` (95 commits on `main`), read first. Its site files (`src/`, `templates/`, `content/`, `tests/`) are those of commit `0d5e130`, the build of test run 3. While this was written, the main session changed `src/js/site.js` and `tests/network.spec.mjs` for open point O-1; the line numbers of `site.js` below are those after that change |
| Requirements | `NFR-04` (privacy), `NFR-05` (security), `NFR-09` (dependability); `AC-17`, `AC-18`, `AC-19`, `AC-25`, `AC-26`, `AC-27`, `AC-28`; risks `R-05`, `R-06`, `R-10`, `R-11`, `R-12`; ADR-004; backlog `B-31` |
| Tool and model | Claude Code, Claude Fable 5.2 (a subagent wrote the first version; the author reviews it) |

This document goes topic by topic. For each topic it says what can go wrong, what the
site does about it, where that is in the code, and how it was checked. A check is called
"verified by test" only if the test ran and its output is saved under `docs/evidence/`.
"Verified by reading" means: the line was read in the file, nothing was run. What nobody
has checked yet is written as "not verified", with the name of who has to check it.

## 1. Scope and method

### 1.1 What was reviewed

- The built static site: the templates, the two scripts that every page loads
  (`src/js/theme.js`, `src/js/site.js`), the script of the Contact page
  (`src/js/form.js`), and the content files.
- The server rules: `src/.htaccess` and `src/lang.htaccess`.
- The contact form and what it sends to the form service (ADR-004).
- The repository: secrets, private values, the pre-commit hook.
- The dev tooling in `package.json`.

Not reviewed here: `src/js/portrait.js` (only searched for storage and HTML insertion,
none found), the helper scripts under `scripts/`, the prototypes, and the form service
itself, which belongs to another company.

### 1.2 What the site does not have, on purpose

The smallest attack surface is the part that does not exist. `AGENTS.md`, section 2, and
ADR-004 leave these out:

| Not there | Why that helps |
|---|---|
| Authentication, accounts, sessions | No password to steal, no session to take over. No private content is published, so nothing needs a login. |
| Server-side code (no PHP) | No code of ours runs on the host, so there is nothing to inject into on the server. |
| A database | No SQL injection, no stored data to leak. On this host the database password is the hosting account password (ADR-004, "Context"), so a database would have put that password into a file on the host. |
| A secret on the host | Nothing on the host is worth stealing. The `.htaccess` file protects no secret. |
| A cookie of the site's own | Nothing to steal from a cookie, no consent banner needed. |
| Analytics, trackers, CDN requests, third-party scripts | No visitor data goes to a third party while a page loads (`AC-28`). |

### 1.3 Method, and what is missing

1. **Code reading.** Every line of `src/.htaccess`, `src/lang.htaccess`, `src/js/form.js`,
   `src/js/theme.js`, `src/js/site.js`, `templates/contact.html` and
   `templates/thanks.html` was read for this review.
2. **The automated tests.** Run 3 of the local suite: 1941 tests, 1931 passed, 0 failed,
   10 skipped (`docs/06-testing.md`, section 2.1; raw output
   `docs/evidence/playwright/2026-12-06-local-run3.txt`). The 10 skipped tests are about
   the glass controls (`AC-38`, `AC-39`), not about security. This review did not run the
   tests again; it cites that run.
3. **The scans.** gitleaks, `npm audit`, and the metadata check of the images (sections 5
   and 6).
4. **A second reading.** An independent review subagent read the code on 2026-12-06
   (`docs/evidence/review/2026-12-06-agentic-review-raw.md`). Its section 3 lists the
   security points it found in order. It is cited here as a second reading, not as a test:
   it ran nothing.

**The local tests use a stand-in for the host.** `tests/server.mjs` reads the built
`.htaccess` files and does what three kinds of lines say: it sends the `Header set`
headers, it sends `Cache-Control` for HTML, and it answers an unknown address with the
`ErrorDocument` page and the status 404. So a local pass proves that the file says what
was meant. It does not prove that the real host obeys it.

**The checks on the real host had not run when this was written.** The site was not
uploaded yet (`docs/08-launch.md`, section 1.3: the public address showed no site at
20:45). `npm run test:deployed` (`tests/deployed.spec.mjs`) therefore has no result.
Everything in this document that says "on the host: not verified" waits for that run.
The main session adds the result to `docs/08-launch.md`, section 1.3.

**Added on 2026-12-06 at 21:45, after the upload.** The site came up at 21:28 and serves
the final build since 21:32. `npm run test:deployed` passed, 37 of 37, at 21:33
(`docs/evidence/playwright/2026-12-06-deployed-run4.txt`, `.json`): the redirect to HTTPS
answers 301; the six headers reach the browser exactly as written in `src/.htaccess`; a
wrong address answers 404 with the page of its language; a folder answers 403 and
`.htaccess` cannot be read; no page asks another origin; the only cookie is the host's
`__test`. Nothing had to be removed from `.htaccess`. Where a section below says "on the
host: not verified", the summary table in section 8 now says what was seen. Two things
were found on the host that no local check could show: the host changes some image files
on the way out, without adding metadata (`docs/08-launch.md`, L-04), and **the first form
service refused every message from the address of this host** (`docs/06-testing.md`,
DEF-12; open point O-5).

**Added on 2026-12-06 at 22:00: the form service changed.** The form now goes to
Formspree (ADR-004, "Replaced on 2026-12-06"). Sections 3 and 4 below were written for
Web3Forms and are kept as written. What differs now: the Content-Security-Policy names
`https://formspree.io` in `connect-src` and `form-action` instead of
`https://api.web3forms.com`; there is no access key at all (the address of the form is
public by design and names the form); the script sends four values, not five
(`_subject`, `name`, `email`, `message`), packed like an ordinary form; the trap is a
hidden text field `_gotcha` instead of a checkbox; "sent" means status OK and `ok: true`;
without JavaScript the visitor ends on the service's own "thank you" page, not on ours.
Unchanged: the checks and limits of the fields, text only through `textContent`, the
guard against a double press, the time-out, the failure message, and that the host holds
no secret. The tests of the form were changed with it and pass (run 5).

## 2. Transport: HTTPS

**Threat.** Over plain `http://` anyone on the same network can read or change a page.

| What the site does | Where | Verified locally | Verified on the host |
|---|---|---|---|
| Every `http://` address is sent to the same address with `https://` (status 301) | `src/.htaccess`, block 3, lines 39 to 42 | **No.** The stand-in does not read rewrite rules. `AC-27` can only be shown by the real host (`docs/06-testing.md`, matrix row `AC-27`) | Not verified. Test: `AC-27 http:// is sent to https://` |
| The browser remembers for 180 days to use HTTPS only (HSTS) | `src/.htaccess`, line 50: `Strict-Transport-Security "max-age=15552000"` | By test: the header is sent by the stand-in (section 3) | Not verified. Test: `NFR-05 the security headers reach the browser` |

Notes:

- 15552000 seconds are 180 days.
- The header has no `includeSubDomains` and no `preload`. The comment in lines 48 and 49
  gives the reason: the parent domain `great-site.net` is not the author's (risk `R-11`,
  constraint `C-04`). A header for all subdomains of a domain that belongs to someone
  else would be wrong.
- The certificate is the host's certificate for free subdomains (`C-04`). The site
  cannot install its own.
- The redirect rule is the one from the host's knowledge base, unchanged (comment in
  lines 34 to 38). The address is never changed to `www.`, because that name has no
  certificate.

## 3. Security headers

**Threat.** Without these headers a browser is more permissive than the site needs:
it would run an injected script, show the site inside a frame of another site, or send
the full address of a page to other sites.

All headers are in block 4 of `src/.htaccess` and are set with `Header set`.

| Header and value | Line | What it protects against |
|---|---|---|
| `Strict-Transport-Security: max-age=15552000` | 50 | A later visit over plain `http://` (section 2) |
| `X-Content-Type-Options: nosniff` | 53 | The browser guessing the type of a file, for example running a text file as a script |
| `Referrer-Policy: strict-origin-when-cross-origin` | 56 | Another site learning which page a visitor came from. It learns only the domain, and nothing over `http://` |
| `Permissions-Policy: camera=(), microphone=(), geolocation=()` | 59 | The page, or anything embedded in it, asking for the camera, the microphone or the location |
| `Content-Security-Policy: …` (below) | 76 | An injected script or style, loading from other sites, sending data to other sites, being shown in a frame |
| `Cache-Control: no-cache`, for `.html` only | 80 to 82 | Not a security header. A browser asks each time whether a page has changed, so a correction is seen at once (`NFR-09`) |

The file sets no `X-Frame-Options` header. Framing is forbidden by the
`frame-ancestors 'none'` part of the Content-Security-Policy instead.

### 3.1 The Content-Security-Policy, part by part

The value in line 76, read from left to right:

| Directive | In simple words |
|---|---|
| `default-src 'self'` | Whatever is not named below may come from our own address only. |
| `script-src 'self'` | Scripts: only our own files. There is no `'unsafe-inline'`, so a script written into the page is refused, and so is an `onclick="…"` attribute. That is why `theme.js` is a file of its own and not a few lines in the `<head>` (its comment, lines 1 to 4). There is no `'unsafe-eval'`, so text cannot be run as code. |
| `style-src 'self'` | Styles: only our own style sheet. No `<style>` block and no `style="…"` attribute in the HTML. |
| `img-src 'self'` | Images: only our own files. No `data:` address. |
| `font-src 'self'` | Typefaces: only our own WOFF2 files (they are self-hosted, `C-10`). |
| `connect-src 'self' https://api.web3forms.com` | `fetch` may reach our own address and the form service, nothing else. `form.js` needs the second entry to send a message. A script could not send data to any other server. |
| `form-action 'self' https://api.web3forms.com` | A form may post to the form service and to us, nothing else. `'self'` must stay: without JavaScript the service sends the visitor back to our own confirmation page, and Chromium checks that address too (comment in lines 66 to 68; ADR-004). |
| `base-uri 'self'` | No injected `<base>` tag can change where relative links point. |
| `frame-ancestors 'none'` | No other site can show ours inside a frame (protection against clickjacking). |
| `object-src 'none'` | No plug-ins. |

### 3.2 How the headers were verified

| Test (title as in the file) | File | What it shows | Result |
|---|---|---|---|
| `NFR-05 the answers of the test server carry the security headers of .htaccess` | `tests/network.spec.mjs` | Five addresses carry the policy with the parts above and without `unsafe-inline`, `unsafe-eval` or `*`; `nosniff`, the referrer policy and the permissions policy with their exact values; HSTS with a `max-age` above zero | Passed in run 3, three browsers |
| `NFR-05 <address> breaks no rule of the Content Security Policy and logs no error` | `tests/network.spec.mjs` | On each of the 25 pages, at 360 px, after using the menu, the theme button, the portrait and scrolling: no policy violation, no console error, no failed file | Passed in run 3, three browsers |
| `NFR-05 the policy is in force in these tests: an inline script is refused and reported` | `tests/network.spec.mjs` | The control test: an inline script put into the page does not run and is reported. Without it "no violation" would prove nothing | Passed in run 3, three browsers |
| `NFR-05 the security headers reach the browser` | `tests/deployed.spec.mjs` | The six headers on the real host | **Not run** |
| `NFR-05 a folder shows no list of files, and .htaccess cannot be read` | `tests/deployed.spec.mjs` | Block 1 (`Options -Indexes`, line 25) on the real host | **Not run** |

The matrix in `docs/06-testing.md` counts 27 passed tests for `NFR-05` in each browser.
`tests/network.spec.mjs` does not read `Cache-Control`; only the deployed test does.

**Second reading.** The independent review compared the built pages with the policy: no
`<style>`, no inline `<script>`, no `style=` attribute, no event-handler attribute and no
`data:` address in the 25 HTML pages (its section 3, "Built output against the CSP").

### 3.3 Not verified, and stated in the file itself

`src/.htaccess` says openly what nobody has seen on the real host (lines 19 to 21, 30
and 31, 45 and 46, 72 to 75):

- Nothing in the file was tested on the real host before the first deployment. The probe
  in `probe/` was not run.
- The host accepts only some directives, and one directive that is not allowed replaces
  every page with the host's error page. The file therefore uses only what the host's
  staff confirmed, and lists the order in which blocks are removed if that happens
  (lines 12 to 18; `docs/08-launch.md`, section 1.2).
- `Header set` is used, not `Header always set` (not confirmed for this host). So the
  headers may be missing on the "page not found" answer and on the redirect answer.
- The host shows its own browser check before the first page. If the policy reached that
  check page, its inline script would be blocked and no visitor could get in. According
  to the hosting research the check is sent before `.htaccess` applies. If not, the
  policy line is removed first (comment in lines 72 to 75).

Who checks: the main session with `npm run test:deployed`, and the author with the block
checks of `docs/08-launch.md`, section 1.2.

## 4. Input handling and the contact form

**Threats.** Text typed by a visitor is shown as HTML (script injection). A program
sends spam through the form. The same message is sent twice. The service is down and the
visitor is left without an answer or with a technical error.

The form is the only place where the site takes input. It is an ordinary HTML form in
`templates/contact.html` that posts to the form service; `src/js/form.js` improves it
when JavaScript runs.

### 4.1 Validation and limits

| Field | Rule | Values from `content/site.json` (`form.limits`) |
|---|---|---|
| Name | required, shortest and longest length | 2 to 80 characters |
| Email | required, looks like an address, longest length | at most 120 characters |
| Message | required, shortest and longest length | 10 to 2000 characters |

- The rules stand once, as HTML attributes of the fields (`required`, `minlength`,
  `maxlength`, `type="email"`; `templates/contact.html`, lines 66 to 98). `form.js`
  reads the limits from those attributes (`problemOf`, lines 37 to 55), so the rules
  with and without JavaScript cannot drift apart.
- With JavaScript every field is checked on "Send", each wrong field gets its message in
  the page language, the focus goes to the first wrong field, and nothing is sent
  (lines 109 to 121).
- The email pattern in line 30 is simple on purpose. It catches typing mistakes. Only a
  reply can prove that an address exists (comment in lines 28 and 29).

**Validation in the browser is a convenience, not a protection.** Anyone can send a
request to the form service directly and skip our page. There is no server of ours that
could check it (ADR-004, "No validation on a server of ours"). The form service is the
party that receives the data and applies its own checks. What makes this acceptable: the
site never stores a message and never shows a message on a page, so a bad message has
nowhere on the site to do harm.

### 4.2 Nothing typed is ever inserted as HTML

- `form.js` writes text into the page with `textContent` only: lines 64, 69, 78 and 83
  (and the button label in lines 136 and 163). The texts it writes are the site's own
  messages from `data-msg-…` attributes, never the visitor's input.
- A search of `src/js/` for `innerHTML`, `insertAdjacentHTML`, `eval(` and
  `document.cookie` found no use. The only hit is the comment in `form.js`, line 58.
- Values read back from the browser's storage are compared with a fixed list before use:
  the theme must be `light` or `dark` (`theme.js`, line 16), the language must be one of
  the languages offered on the page (`site.js`, line 190). Neither value is written into
  the page as text or HTML.
- The build escapes `& < > " '` in every content value (`scripts/build.mjs`, `escapeHtml`,
  lines 59 to 66). According to the independent review (section 3, "Build escaping") the
  unescaped form is used once, for the finished page inside the layout. This review read
  only the escaping function, not the whole build script.

### 4.3 The trap field, double submit, time-out

| Topic | What the code does | Where | Test in `tests/form.spec.mjs` |
|---|---|---|---|
| Trap field | A checkbox named `botcheck` that people cannot see and the Tab key skips. With JavaScript, a ticked trap means: send nothing, say nothing | `templates/contact.html`, lines 62 to 64; `form.js`, lines 104 to 107 | `AC-17 [lang] a ticked trap field: nothing is sent` |
| Double submit | The button is disabled while a message is on its way; a second press is ignored | `form.js`, lines 99 to 102 and 135 | `AC-18 [lang] a double click sends the message only once` |
| Time-out | The request is given up after `data-timeout` milliseconds (10000, from `form.timeoutMs`) | `form.js`, lines 139 to 142 | `AC-19 [lang] the service does not answer in time: …` (the test lowers the wait to 300 ms; the real 10 seconds are not tested, `docs/06-testing.md`, row N-14) |
| Wrong input | Nothing is sent; each wrong field says why | `form.js`, lines 109 to 121 | `AC-17 [lang] <example>: nothing is sent, each wrong field says why` (eight examples) |

About the trap: the vendor's documentation calls the `botcheck` field deprecated and
recommends a captcha instead. A captcha would load a third-party script, which `NFR-04`
forbids, so the trap stays (ADR-004, "As built"). It stops only simple programs.

### 4.4 What the visitor sees on failure (`AC-19`)

A message counts as sent only when the HTTP status is a success **and** the JSON answer
says `success: true` (`form.js`, line 154). Everything else is "not sent": no network, a
time-out, an error status, an answer that is not JSON (lines 155 to 159). The visitor
then reads one plain sentence in the page language (in English: "The message was not
sent. Please try again later or use one of the links above."), with no status code and
no technical detail. What was typed stays in the fields (line 169).

Tests: `AC-19 [lang] <failure>: a plain sentence, the links and the text stay`, with five
simulated failures (the service answers 500; 500 although its JSON says success; 200
with `success: false`; something that is not JSON; the request fails on the way), and
the time-out test. 18 passed in each browser in run 3.

### 4.5 Without JavaScript

`form.js` does not run, and the browser posts the form itself:

- The browser's own check stops a wrong value, from the same attributes. The form has no
  `novalidate` in the HTML; `form.js` switches the browser's check off only when it runs
  (line 33).
- After a successful post the service sends the visitor to our own page
  `/<lang>/contact/thanks/` (hidden field `redirect`, `templates/contact.html`, line 57;
  `templates/thanks.html`).
- **A limit, recorded in ADR-004:** if the service is down or refuses the message, a
  visitor without JavaScript sees the browser's or the service's error page and has to
  go back. Not tested: no test may post to the real service.

Tests: `AC-17 AC-18 [lang] without JavaScript the form is an ordinary post to the
service` (`tests/form.spec.mjs`) and `AC-25 lang: without JavaScript the contact form is
a plain form that the browser checks and posts to the form service`
(`tests/nojs.spec.mjs`). Both read the form; neither presses "Send".

### 4.6 What is sent to the form service

| Path | Values sent | Where |
|---|---|---|
| With JavaScript (`fetch`, JSON) | Five: `access_key`, `subject`, `name`, `email`, `message` | `form.js`, lines 126 to 132; ADR-004, "As built" |
| Without JavaScript (ordinary post) | The same five, plus `redirect` and, if ticked, the trap `botcheck` | `templates/contact.html`, lines 55 to 57 and 63 |

Our script adds no page address and no browser data. The browser itself adds what it
adds to every request (for example the address of our site as origin). Test:
`AC-18 [lang] a correct form is sent once, with five values and nothing else`.

One requirement describes this less exactly than the code: `NFR-04` says the message
"contains only the three fields the visitor filled in". The exact statement is: three
fields from the visitor and two fixed settings of the service. The table in ADR-004,
"How the form works", said at commit `ecf2cab` that the script also sends the trap field
(finding R-13 of the independent review); the main session corrected that cell while
this was written, not committed yet.

**No test sends a real message.** Every test that presses "Send" first replaces the
service with an answer of its own, and fails if any request leaves the machine
(`tests/form.spec.mjs`, head comment). What the real service does with a real message is
checked by the author by hand, once per language, from the public site (`AC-18`,
`docs/06-testing.md`, row N-02). **Not done yet.**

### 4.7 The access key is public, not a secret

The value `form.accessKey` in `content/site.json` stands in the HTML of every Contact
page, where any visitor can read it. The vendor calls it public by design: it only lets
someone send a message to the owner's mailbox (ADR-004, "What the author has to do").
gitleaks reports it as a possible key; the finding is explained in `.gitleaksignore`.
The mailbox address behind it is private and is not in the repository.

### 4.8 Residual risks of the form

| Risk | Why it remains | What limits it |
|---|---|---|
| Spam through the public key | Anyone who reads the HTML can post to the service with the key. Restricting the key to one domain is a paid feature (ADR-004) | The service's own filter and its limit of 250 messages a month. The key is replaced by changing one line of `content/site.json`. If spam becomes a problem, the form is switched off and the links remain (ADR-004, risk `R-06`) |
| The monthly limit is used up by someone else | Same cause | Visitors with JavaScript get the "not sent" sentence and use the links |
| Dependence on a third party | If the service changes its free plan, blocks the address or closes, the form stops working (risk `R-12`) | The three contact links do not depend on it. Moving to another service means changing the form's address, its hidden fields and two policy entries |
| The visitor's data is at another company | Name, email address and message pass through the service, on servers in the United States, and it may keep a copy | The privacy statement on the Contact page says so before the visitor types, names the service and links to its privacy policy (`content/<lang>.json`, `contact.privacy`). The author deletes a message after the reply, at the latest after 90 days (decision `D-8`) |
| Whether the service accepts posts from this free subdomain | Read in the vendor's documentation, not tested (ADR-004, "Not verified yet") | The author's real messages after the upload |

## 5. Privacy and data

**Threat.** The site leaks something about the visitor (to third parties, or by storing
it) or something private about the author (in a page, an image or the repository).

| Topic | What the site does | Where | How verified |
|---|---|---|---|
| Cookies | The site sets none | No use of `document.cookie` in `src/js/` | By test: `AC-28 NFR-04 <address> asks no other origin, sets no cookie, stores nothing` (25 pages) |
| The host's cookie | The host's browser check sets one cookie, `__test`. The site does not control it. The privacy statement tells the visitor (`contact.privacy`, last sentence) | `tests/deployed.spec.mjs`, head comment; `docs/08-launch.md`, L-02 | On the host: not verified. Test: `NFR-04 the only cookie is the one of the host's browser check` |
| `localStorage` key `theme` | Written only when the visitor presses the theme button; holds `light` or `dark`; removed when the choice is "system" | `site.js`, lines 39 to 49; read in `theme.js`, lines 14 to 21 | By test: `NFR-04 [lang] the theme and the language are stored only when the visitor chooses them` |
| `localStorage` key `lang` | Written when the visitor follows a link of the language switch or of the language chooser; holds `en`, `ru` or `kk`; used only to mark one language as suggested on the first page | `site.js`, lines 165 to 174 and 184 to 191 | Same test. **Until today any link with `hreflang` wrote it: open point O-1** |
| Both values | Stay in the browser. No script sends them anywhere. If storage is blocked, the site still works (`try` and `catch` around every use) | `theme.js`, `site.js` | Tests `AC-37 … when storage is refused …` passed in run 3 |
| Requests while a page loads | None to another origin: no CDN, no analytics, typefaces self-hosted | Policy `default-src 'self'`; `C-10` | By test, locally: the `AC-28` test above logs every request. On the host: not verified (`AC-28 no request to another origin, no error in the console: every page in <lang>`) |
| A request to the form service | Only when the visitor presses "Send" | `form.js`, line 146 | The `AC-28` tests see none on a plain visit |
| External links | `rel="noopener noreferrer"`, no `target` | `templates/contact.html`, lines 16, 23, 30, 121 | By reading; second reading: independent review, section 3 |
| Metadata in images | 16 published images, none with EXIF, XMP or IPTC | The portrait is prepared by `scripts/render-portrait.mjs`; the photo as supplied is git-ignored (`src/img/originals/`) | `docs/evidence/links/2026-12-06-links-and-files-run4.txt`, part 6: "0 FAIL" |
| What may be published at all | The classification public / private / omitted, and decisions `D-1` to `D-10` | `docs/02-content-privacy-ethics.md`, sections 3 and 4 | `AC-10`, `AC-13`, `AC-16` in the matrix of `docs/06-testing.md` |
| No email address, no phone number on the site | Contact is through three profile links and the form (`D-1`) | `templates/contact.html` | `AC-16`: 7 passed in each browser |
| Private values in the public repository | Transcripts and logs are redacted before a commit: hosting account name, email addresses, the local user name, the patronymic, and a git-ignored list of literal values | `scripts/redact-transcript.mjs` | A pre-commit hook runs the same script with `--check` on every staged file under `docs/` and blocks the commit (`.githooks/pre-commit`) |

Notes:

- The pre-commit hook works only in a clone where it was enabled once
  (`git config core.hooksPath .githooks`). This review did not check that setting.
- The hook checks `docs/` only. Files outside `docs/` are covered by gitleaks (section 6)
  and by the reading of the independent review ("no local user paths in tracked files").

## 6. Secrets, the repository and dependencies

| Topic | State | Evidence |
|---|---|---|
| A secret on the host | None exists. No password, no PHP, no database, no file the site writes to (ADR-004) | By reading: `src/` holds static files and two `.htaccess` files |
| The hosting password | Never given to an agent, never committed, never stored on the host (hard rule 3 of `AGENTS.md`, `C-11`). The author uploads himself (`docs/08-launch.md`, section 1.1) | By rule; nothing to scan for |
| Secrets in the working tree | gitleaks 8.30.1, `gitleaks dir .`: no leaks found | `docs/evidence/secret-scan/2026-12-06-this-repo-run2.txt` (18:38) |
| Secrets in the history | `gitleaks git .`: 89 commits scanned, no leaks found | Same file. **The repository has 95 commits now; the six later ones change documents only and are not scanned yet (open point O-6)** |
| The one explained finding | The public key of the form service, two fingerprints (working tree and the commit that added it) | `.gitleaksignore`, with the reason; section 4.7 |
| The linked repositories | A repository is linked only after its history was scanned (decision `D-6`) | `docs/02-content-privacy-ethics.md`, section 4; `docs/evidence/secret-scan/` |
| Known vulnerabilities in dependencies | `npm audit`: found 0 vulnerabilities | `docs/evidence/npm-audit/2026-12-06-npm-audit.txt` |
| Dependencies shipped to visitors | None. `package.json` has six `devDependencies` (Playwright, axe-core, html-validate, Lighthouse, Mermaid, sharp) with exact versions and no `dependencies` entry. The site is HTML, one style sheet and four scripts of its own | `package.json`; licences in `docs/licenses.md` |
| Files that must never be committed | `.env` files, the probe's config file, private evidence, the photo as supplied | `.gitignore` |

## 7. Dependability and graceful failure

**Threat.** Something fails (a wrong address, a script, the form service, the host, the
author's computer) and the visitor is stuck, or the work is lost.

| What fails | What happens | Where | How verified |
|---|---|---|---|
| A wrong address inside a language folder | "Page not found" in that language, with a link to its home page (`AC-26`) | `src/lang.htaccess`, line 14 (one copy per language folder); `templates/notFound.html` | Locally by test: `NFR-09 [lang] an unknown address answers 404 with the page of that language`. On the host: not verified (`AC-26 an address that does not exist under /<lang>/ …`) |
| A wrong address outside the language folders | The English "page not found" page | `src/.htaccess`, line 32 | Locally by test: `NFR-09 an unknown address outside the language folders answers 404 with the English page`. On the host: not verified |
| The status of that answer | It should stay 404. The file itself says this is not verified on the real host (lines 30 and 31) | – | Only `npm run test:deployed` can show it |
| JavaScript is off or a script does not load | Every page shows all content; navigation, language links and the form work (`AC-25`). JavaScript is an addition only | `site.js`, head comment; `templates/contact.html`, lines 40 to 46 | By test: `tests/nojs.spec.mjs`, 18 passed for `AC-25` in each browser |
| JavaScript is off **on the real host** | The visitor does not get past the host's own browser check, which needs JavaScript. Limitation L-02, accepted by the author | `docs/08-launch.md`, section 2 | Nobody can change it on this host (`docs/06-testing.md`, row N-11) |
| The form service is down, slow or refuses | One plain sentence, the typed text stays, the links are named (section 4.4) | `form.js`, lines 154 to 170 | By test (`AC-19`) |
| The form cannot be used at all | The three profile links stand first on the Contact page, above the form, and again in the closing sheet of every page | `templates/contact.html`, lines 10 to 38; `templates/layout.html`, lines 157 to 161 | By test (`AC-16`, `AC-42` in the matrix) |
| Storage is blocked in the browser | Theme and language still work for the page; nothing is remembered | `theme.js`, lines 19 to 21; `site.js`, lines 46 to 48 and 170 to 172 | By test (`AC-37`) |
| An old browser without `fetch` | `form.js` changes nothing; the browser posts the form in the ordinary way | `form.js`, lines 16 to 20 | By reading |
| A correction is uploaded | Browsers ask each time whether a page changed (`Cache-Control: no-cache`) | `src/.htaccess`, lines 80 to 82 | On the host: not verified |
| One `.htaccess` line is not allowed by the host | Every page is replaced by the host's error page. The removal order is prepared | `src/.htaccess`, lines 12 to 18; `docs/08-launch.md`, section 1.2 | At the first upload, by the author |
| The database is down | **This case does not exist.** The brief mentions a message for a database outage. The site has no database (ADR-004), so there is nothing that can be down and no such message |  – | – |

### 7.1 Backup and restore

- **Backup.** The source is a git repository with a remote on GitHub:
  <https://github.com/r415uk3/tsis01-personal-site>. When this was written, `main` had 95
  commits, and the local record of the remote showed no commit that was not pushed. This
  review made no network request, so it did not ask GitHub itself.
- **Release tag.** `NFR-09` asks for a tagged release. The only tag is
  `v0.1-first-output`. The release tag `v1.0` is planned and **not set yet**.
- **Restore.** Clone the repository, run `npm install` and `npm run build`, and upload
  the contents of `dist/` to the host (`docs/08-launch.md`, section 1.1). `dist/` is not
  in git on purpose; it is rebuilt.
- **Not in the backup.** Two git-ignored folders exist only on the author's computer:
  `src/img/originals/` (the photo as supplied; needed only to draw the portrait again)
  and `docs/evidence/private/` (unredacted evidence). The account at the host and the
  account at the form service are the author's and are not part of the repository.
- **If the host fails.** The site is static files only, so it can be uploaded to any
  other static host. The address would change, because the subdomain belongs to this
  host.

## 8. Summary and open points

| Topic | Status | Evidence |
|---|---|---|
| HTTPS redirect (`AC-27`) | **Verified on the host** (301 to `https://`) | deployed run 4, test "AC-27 http:// is sent to https://" |
| HSTS and the four other headers, the policy | Verified by test locally and **on the host** (on `/en/contact/`; not read on the redirect and "page not found" answers, O-3) | `tests/network.spec.mjs`, run 4; deployed run 4, test "NFR-05 the security headers reach the browser" |
| The pages break no rule of the policy | Verified by test locally | `tests/network.spec.mjs`, run 3, with the control test |
| No directory listing, `.htaccess` not readable | **Verified on the host** (`/assets/img/` answers 403; for `/.htaccess` the host closes the connection) | deployed run 4 |
| Form validation and limits (`AC-17`) | Verified by test | `tests/form.spec.mjs`, 33 passed in each browser |
| Sending: once, five values (`AC-18`) | Verified by test against a stand-in. **On the public site the real message is not sent (DEF-12, open)** | `tests/form.spec.mjs`, 9 passed in each browser; `docs/06-testing.md`, DEF-12 |
| Failure of the service (`AC-19`) | Verified by test against a stand-in, and **seen on the public site by the author** on 2026-12-06: the failure message appeared in all three languages when the service could not be reached | `tests/form.spec.mjs`, 18 passed in each browser; `docs/08-launch.md`, section 1.3 |
| No typed text inserted as HTML | Verified by reading (two readers) | `form.js`; independent review, section 3 |
| No request to another origin, no cookie, nothing stored on a plain visit (`AC-28`) | Verified by test locally and **on the host** (every page of the three languages; the only cookie is the host's) | `tests/network.spec.mjs`, 25 passed in each browser; deployed run 4 |
| Storage only after the visitor's choice | Verified by test in run 4, after the fix of O-1 | `tests/network.spec.mjs`; `site.js`, section 5 |
| No metadata in the images | Verified by the link and file check; on the host the changed image files were read too: no metadata | `docs/evidence/links/2026-12-06-links-and-files-run5.txt`; `docs/evidence/hosting/2026-12-06-served-images.txt` |
| No secret in the repository | Verified by scan: working tree and all 95 commits, 21:35 | `docs/evidence/secret-scan/2026-12-06-this-repo-run3.txt` |
| No vulnerable dependency | Verified by `npm audit` | `docs/evidence/npm-audit/2026-12-06-npm-audit.txt` |
| Localized "page not found" (`AC-26`) | Verified by test locally and **on the host** (status 404, the page of the language) | `tests/network.spec.mjs`; deployed run 4 |
| The site without JavaScript (`AC-25`) | Verified by test locally; on the host limited by L-02 | `tests/nojs.spec.mjs` |
| Backup on GitHub | Verified by reading the local git record | `git remote -v`, `git log` |
| Release tag | **Not set yet** | `git tag` |

### Open points

| # | Open point | Where | Who |
|---|---|---|---|
| O-1 | **Closed on 2026-12-06.** A click on the external privacy link stored a language: the listener in `site.js` reacted to every link with `hreflang`, and the link to the form service's privacy policy has `hreflang="en"`. Nothing left the browser, but a value was stored that the visitor had not chosen (`NFR-04`). Found by the independent review (R-01) | `src/js/site.js`, section 5; `templates/contact.html`; `tests/network.spec.mjs` ("a link to another site that carries hreflang is not remembered as the language") | Fixed in commit `2477569`: only the language switch and the chooser are remembered. The new test failed against the old script and passes in run 4 in three browsers |
| O-2 | **Closed on 2026-12-06 at 21:33.** The checks on the real host ran: 37 of 37 passed. HTTPS redirect (301), the six headers as written, status 404 with the page of the language, a folder answers 403, `.htaccess` is not readable, no request to another origin, the only cookie is the host's `__test` | `docs/evidence/playwright/2026-12-06-deployed-run4.*`; `docs/08-launch.md`, section 1.3 | Done |
| O-3 | The headers may be missing on the "page not found" answer and on the redirect answer, because `Header always set` is not confirmed on this host | `src/.htaccess`, lines 44 to 46 | Seen in the output of the deployed run; recorded as a limitation if so |
| O-4 | **Closed on 2026-12-06.** The host's browser check works under the Content-Security-Policy: the deployed run passes the check on every page with the policy in place | `docs/08-launch.md`, section 1.3 | Done |
| O-5 | **Closed for sending, open for two details.** The author's three real messages of 2026-12-06 about 21:37 were not sent: the first form service, Web3Forms, answered status 400, "Form submissions from this domain TLD is blocked" (read by the author in his own browser). The form showed its failure message (`AC-19`). The service was replaced by Formspree the same evening (ADR-004, "Replaced on 2026-12-06"). About 22:18 the author sent one real message per language through the new form on the public site and received all three; the checks on the real host passed on the new build (37 of 37, 22:21). Still to do: confirm that Kazakh and Russian letters arrive unchanged; the retention setting at the new service | `docs/06-testing.md`, DEF-12; ADR-004 | The author |
| O-6 | **Closed on 2026-12-06 at 21:35.** gitleaks ran again on the working tree and on all 95 commits: no leaks found. To be repeated once more before the release tag | `docs/evidence/secret-scan/2026-12-06-this-repo-run3.txt` | The main session |
| O-7 | The release tag `v1.0` is not set | `NFR-09`, risk `R-10` | The author, at release |
| O-8 | `NFR-04` describes what the form sends less exactly than the code: five values are sent, three of them from the visitor (section 4.6) | `docs/01-requirements.md`, row `NFR-04` | The author decides whether to correct the wording |
| O-9 | Spam through the public key and the dependence on the form service remain (section 4.8) | ADR-004; risks `R-06`, `R-12` | Accepted with ADR-004; watch the mailbox |
| O-10 | The real time-out of 10 seconds and the failure of the service for a visitor without JavaScript are not tested | `docs/06-testing.md`, row N-14; ADR-004 | Not planned |
