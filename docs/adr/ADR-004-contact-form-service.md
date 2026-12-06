# ADR-004: The contact form sends its message through a third-party form service

| Field | Value |
|---|---|
| Status | **Accepted.** The approach (a form service instead of PHP and MySQL) was decided by the author on 2026-12-05. The service, Web3Forms, was chosen from the research below, as the author asked; the choice holds only if a test from the real host passes (probe check 10), and the author confirms or changes it at the Phase 2 gate. **Changed on 2026-12-06: the service is now Formspree.** Web3Forms refused messages from this address on the real host (section "Replaced on 2026-12-06" at the end). The approach of this record is unchanged; the sections above that section describe the first service and are kept as the history of the decision. |
| Replaces | The proposal of 2026-12-04 in this record ("store the message in MySQL"), which the author rejected. The earlier text is in the git history of this file under its former name, `ADR-004-contact-form-storage.md`. |
| Requirements | FR-09, FR-10, NFR-04, NFR-05, NFR-09; AC-17, AC-18, AC-19, AC-25, AC-28; risks R-06, R-12 |
| Evidence | `docs/evidence/forms/2026-12-05-form-services.md`, `docs/evidence/hosting/2026-12-04-infinityfree-research.md` |

## Context

The brief asks for a contact method that exposes no unnecessary personal data, and assesses
forms and their validation in three languages.

The first design stored messages in the host's MySQL database through a small PHP handler.
The hosting research of 2026-12-04 found three facts that it did not know:

1. `mail()` is not available, so a form cannot send email from the host.
2. Files outside `htdocs` are deleted, so a credentials file must lie inside the web root.
3. The database password **is the hosting account password**, the same one that opens FTP
   and the control panel. There is no separate database user.

The AI tool still recommended MySQL, with the credentials file denied in `.htaccess`. The
author rejected that on 2026-12-05: the password would be on the host, and on this host one
unsupported `.htaccess` line breaks the rules for the whole site, so a single mistake could
expose the whole account. The author decided instead:

- a real HTML form with name, email and message, validated in the browser with our own
  messages in three languages, with accessible errors, a trap field and length limits;
- the message is sent to a free third-party form service;
- no secret, no PHP and no MySQL on the host;
- the three profile links stay as the fallback way to make contact.

What was left to decide is which service, and how the form behaves around it.

## Options

Two services were compared on their free plans (the author named both). The full comparison
with sources is in the evidence file; these are the points that decide.

| | Web3Forms | Formspree |
|---|---|---|
| Messages a month, free | 250 | 50; the vendor describes the free plan as for testing and development |
| Plain HTML post without JavaScript | Yes | Yes |
| Where a visitor without JavaScript ends up | **On a page of our own site:** a hidden `redirect` field is free when the address is on the same domain as the form | On the vendor's own "Thanks" page. Sending the visitor to our page is a paid feature. The vendor's page can be shown in Russian, not in Kazakh |
| Sending with `fetch` and reading the answer as JSON | Yes | Yes |
| The value that stands in the HTML | An access key, which the vendor calls public by design: it only lets someone send mail to the owner | A form ID in the address |
| Restricting the key to our domain | Paid | Free, but it relies on the `Referer` header |
| Spam protection without a third-party script | Trap field, the vendor's own filter, a per-address limit | Trap field, the vendor's own filter, a per-minute limit |
| Does the vendor keep the messages? | Its documentation contradicts itself: one page says they are not kept, another says they are kept for up to three years unless the owner sets less. We assume they are kept. | Yes, until the owner deletes them |
| Company and servers | Web3Creative, India; servers in the United States | Formspree, Inc., United States |
| Known risk for this project | **The vendor blocks some domains and says that free subdomains of some hosting platforms are not approved.** It names none. Our address is such a subdomain. | None found |

A third option is always available: no form, links only. It is the fallback, not the choice,
because the brief assesses forms and validation.

## Decision

**Web3Forms, free plan**, on one condition: a real message sent from a page on
`yergali-ussibaliyev.great-site.net` arrives. That is check 10 of the host probe
(`probe/README.md`), which the author runs. The form is built only after it has passed.

Reasons:

1. It is the only one of the two that brings a visitor without JavaScript back to **our own
   confirmation page, in the visitor's language**, at no cost. That is what `AC-25` and
   `FR-10` ask for. With Formspree a Kazakh visitor without JavaScript would end on an
   English or Russian page of another company.
2. 250 messages a month instead of 50, on a plan the vendor does not call a test plan.
3. The vendor states that the key is public, so having it in the HTML and in this public
   repository is the intended use, not a leak.
4. No third-party script is needed, so pages still load nothing from other origins (`AC-28`).

If check 10 fails, the order is: **Formspree** (sending with `fetch` and our own messages; a
visitor without JavaScript ends on the vendor's page, recorded as a limit of `AC-25`); and if
that fails too, **links only**, with `FR-10` downgraded to Could by the rule in
`docs/01-requirements.md`, section 10. Either change is recorded here.

## How the form works

```html
<form method="post" action="https://api.web3forms.com/submit">
  hidden: access_key   the public key, from content/site.json
  hidden: subject      a fixed subject line for the author's mailbox
  hidden: redirect     https://yergali-ussibaliyev.great-site.net/<lang>/contact/thanks/
  hidden: botcheck     the trap field, a checkbox that people cannot see or reach
  name, email, message the three visible fields, each with a label
</form>
```

| Situation | What happens |
|---|---|
| JavaScript on, input wrong | `form.js` shows a message in the page language at each wrong field and sends nothing (`AC-17`). |
| JavaScript on, input valid | `form.js` sends five values with `fetch`: the three fields, the key and the subject (no `redirect`; the trap field is read by the script and never sent, see "As built") and reads the JSON answer. Success: the confirmation appears in place (`AC-18`). |
| JavaScript on, the service is down, refuses the message or does not answer within 10 seconds | One plain message in the page language: not sent, please use the links above. No technical detail (`AC-19`). What the visitor typed stays in the fields. |
| JavaScript off, input wrong | The browser's own check stops the form, from the same rules written as HTML attributes. Its words are the browser's, in the browser's language. |
| JavaScript off, input valid | The browser posts the form. The service answers with a redirect to `/<lang>/contact/thanks/`, a small static page of ours in the page language with links back (`AC-25`). |
| JavaScript off, the service is down or refuses the message | The visitor sees the browser's or the service's error page and can go back. **A limit of a form without script; recorded, not hidden.** |
| The monthly limit is reached | The service refuses further messages until the next month; visitors with JavaScript get the "not sent" message with the links. The service warns the owner by email before that. |

Three pages are added for this: `/en/contact/thanks/`, `/ru/contact/thanks/` and
`/kk/contact/thanks/`. They are not in the navigation or the sitemap file and are marked
`noindex`.

## Consequences and trade-offs

- **A third-party data processor.** A visitor's name, email address and message pass
  through, and are kept by, a company the author does not control, on servers in the United
  States. The privacy statement beside the form names the service and links to its privacy
  policy, before the visitor types anything (`docs/02-content-privacy-ethics.md`, section 7,
  and item CI-21 of the content inventory). The author sets the shortest retention the
  service offers and deletes messages as before (decision D-8).
- **Nothing on the host can be stolen.** No password, no PHP, no database, no file the site
  writes to. The `.htaccess` file no longer protects anything secret.
- **No validation on a server of ours.** A request that bypasses the browser goes straight
  to the service, which applies its own checks. Nothing typed by a visitor is ever stored by
  the site or shown on it, so there is nothing to inject into. The former server-side part
  of `AC-17` is removed.
- **The key is public.** Anyone who reads the HTML can send mail to the author through it,
  up to the monthly limit. That is the same exposure as a published email address, without
  publishing the address, and the key can be replaced in one line of `content/site.json`.
- **Free-plan limits.** 250 messages a month; a per-address limit that blocks a sender for
  about an hour; restricting the key to one domain and CAPTCHA without a third-party script
  are paid. Enough for a personal site.
- **Content Security Policy.** Two entries name the service and nothing else:
  `form-action 'self' https://api.web3forms.com` and
  `connect-src 'self' https://api.web3forms.com`. `'self'` must stay in `form-action`,
  because the service redirects back to our own page and Chromium checks that address too.
- **No CAPTCHA.** The vendor's free CAPTCHA would load a script from another origin on our
  page, against `NFR-04`. Spam is limited by the trap field, the length limits and the
  vendor's filter. If spam becomes a problem, the form is switched off and the links remain.
- **Dependence on a small vendor.** If it changes its free plan, blocks our address or
  closes, the form stops working; the site and the links do not. The form can be moved to
  another service by changing the form's address, its hidden fields and the two CSP entries.
- **Testing.** Automated tests never send a real message: they intercept the request and
  simulate the service's answer. One real message is sent by the author from the deployed
  site (`AC-18`).

## What the author has to do

**Done on 2026-12-06.** The author created the access key at Web3Forms himself (the AI
tool does not create accounts and was not given the mailbox address) and supplied it with
the words "public by design, OK to commit". It stands in one place, `content/site.json`
(`form.accessKey`), and from there in the hidden field `access_key` of the three Contact
pages. It is not a secret: it only lets someone send a message to the owner's mailbox, and
anyone can read it in the page source. The mailbox address is private and is never
written into the repository.

Still the author's: set the retention of messages at the service to the shortest value
offered, and send one real message from the deployed site (`AC-18`). Probe check 10 was
not run before the build.

## As built (2026-12-06)

- **Processor:** Web3Forms (`https://api.web3forms.com/submit`), named with a link to its
  privacy policy in the privacy statement on the Contact page, in the three languages.
- **The confirmation page is `/<lang>/contact/thanks/`**, not `/contact/sent/` as first
  written here: the author named the address when he supplied the key.
- **Fields sent:** `access_key`, `subject`, `name`, `email`, `message`; without JavaScript
  also `redirect` and the trap `botcheck`. Nothing else: no page address, no browser data
  added by our script.
- **The trap field.** The vendor's documentation, read again on 2026-12-06, calls the
  `botcheck` checkbox deprecated and no longer recommends it; its replacement is a
  captcha, which loads a third-party script and is out of scope (no runtime request to a
  third party except the form post itself). The trap stays, as the author asked: it costs
  nothing, and `form.js` does not send a message at all when it is filled.
- **Content Security Policy:** `connect-src` and `form-action` allow
  `https://api.web3forms.com` and nothing else outside the site (`src/.htaccess`).
- **The answer of the service** is described in two different shapes in the vendor's
  documentation. `form.js` counts a message as sent only when the HTTP status is a success
  and the answer says `success: true`; everything else is "not sent".

## Not verified yet

Read in the vendors' documentation on 2026-12-05, not tested: that the service accepts a
post from our free subdomain; that "same domain" covers our address for the free redirect;
the exact JSON answers; what a visitor without JavaScript sees when the service refuses a
message; that Kazakh and Russian letters arrive intact; that the notification email does not
show the owner's address to the sender. Check 10 covers the first, second and fifth; the
rest are tested when the form is built.

## Replaced on 2026-12-06: Formspree instead of Web3Forms

**What happened.** The site went up on 2026-12-06 at 21:28. About 21:37 the author sent
one real message from the Contact page in Kazakh, Russian and English. None was sent,
and the form said so (`AC-19`). The author then read the answer of the service in the
developer tools of his own Chrome: status 400 with the JSON
`{"success":false,"message":"Error! Form submissions from this domain TLD is blocked"}`.
Web3Forms blocks the address ending of this free host (`great-site.net`). His screenshots
of the developer tools are the evidence; they are not in the repository because they
show his address. This is risk `R-12` of `docs/01-requirements.md` ("the form service
refuses messages from this free subdomain"), which this record had named and for which
it had kept the way out short: another address for the form, other hidden fields, two
entries of the Content-Security-Policy.

**What the planned safeguard was, and why it did not catch this.** The choice of
Web3Forms held "only if a test from the real host passes" (probe check 10). That probe
was never run: the site was built and tested first, and the host was reached only on the
evening of the deadline. No local test could see the refusal, because no test may send a
message to the service; the tests answer in its place.

**A wrong first diagnosis, recorded.** Before the author looked, Claude Code repeated the
request in the headless test browser with an invalid key and met the security check of a
protection service in front of Web3Forms. It reported that as the cause. It was the
answer a headless browser gets, not the answer the author's Chrome got
(`docs/06-testing.md`, DEF-12).

**The author's decision (2026-12-06, about 21:53):** "switch the form to Formspree", with
the address of his form and the note "public by design". He checked the address himself
with one request that carried the site's own `Origin` and `Referer`; the service answered
`{"next":"/thanks","ok":true}`. Formspree was the second service in the comparison of
this record (`docs/evidence/forms/2026-12-05-form-services.md`).

**As built now.**

| Point | Web3Forms (until 21:55) | Formspree (now) |
|---|---|---|
| Address of the form | `https://api.web3forms.com/submit` | `https://formspree.io/f/…` (in `content/site.json`, `form.action`). The address itself names the form; there is no separate key |
| Hidden settings | `access_key`, `subject`, `redirect` | `_subject` only |
| Trap field | checkbox `botcheck` | text field `_gotcha`, hidden from people in the same way. The service throws away a message that has it filled; `form.js` does not even send it |
| With JavaScript | `fetch`, JSON body, five values | `fetch` with the header `Accept: application/json`; the body is packed like an ordinary form (`URLSearchParams`), four values: `_subject`, `name`, `email`, `message`. An ordinary form body needs no second "may I?" request to the other site |
| Sent means | status OK and `success: true` in the JSON | status OK and `ok: true` in the JSON |
| Without JavaScript | post, then back to our `/<lang>/contact/thanks/` | post, then **the service's own "thank you" page**, in English (the author: "Formspree's thank-you page is fine"). Our three confirmation pages are still built but no form leads to them |
| Content-Security-Policy | `connect-src` and `form-action` name `https://api.web3forms.com` | both name `https://formspree.io` |
| Privacy statement | names Web3Forms and links its policy | names Formspree and links its policy; the rest of the sentence is unchanged ("a form service run by another company on servers in the United States … may keep a copy") |

Unchanged: the localized checks of the fields and their limits, the three localized
states of the form (summary of errors, sent, not sent), the guard against a double
press, the time-out of 10 seconds, and that the site holds no secret.

**Verified on 2026-12-06, about 22:18 to 22:21.** The new build is on the public address
(compared file by file), the checks on the real host passed on it (37 of 37), and the
author sent one real message per language from the public site and received all three
(`AC-18`; `docs/08-launch.md`, section 1.3).

**Not verified yet.**

- That Kazakh and Russian letters arrive unchanged (not reported with the three messages), what the notification shows to the
  sender, and how long the service keeps a message in the author's account. The privacy
  statement says "may keep a copy"; the author reads the service's policy and sets the
  shortest retention it offers (open item 8 of `docs/02-content-privacy-ethics.md`).
- The post without JavaScript on the public site: the host's own browser check needs
  JavaScript (limitation L-02), so this path can only be tried with JavaScript switched
  off after the page has loaded.
- The key of Web3Forms stays in the history of this repository and in the first prompt
  of `docs/04-implementation-notes.md`. It was public by design and now belongs to a
  form that nothing uses; the author may delete that form at the service.
