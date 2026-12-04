# Research: Formspree and Web3Forms on their free plans

| Field | Value |
|---|---|
| Date | 2026-12-05 |
| Question | Which free form service can a static site on a free hosting subdomain post its contact form to, with and without JavaScript? |
| Used in | ADR-004; `FR-10`, `NFR-04`, `NFR-05`, `NFR-09`; `AC-17` to `AC-19`, `AC-25`, `AC-28` |
| Method | A research subagent of Claude Code read the vendors' own pages (prompt in `docs/ai-log/05-design-prototypes-and-form-service.md`). A second subagent then opened seven of those pages again and checked thirteen of the claims that decide the choice. Nothing was tested: no account was created and no form was submitted. |
| Wording | The findings are paraphrased. The vendors' pages are linked, not copied. The subagent's raw report is kept in the git-ignored `docs/evidence/private/`. |

## Limits of this research

- **Read, not tested.** Every statement below is what a vendor's page said on 2026-12-05.
  The list at the end names what only a real submission can show.
- **Some pages could not be opened.** The main Web3Forms site (home, pricing, privacy,
  terms, data processing agreement) refused the tool with HTTP 403; its documentation site
  and its machine-readable summary (`llms.txt`) opened. Statements marked *(excerpt)* come
  from a search engine's excerpt of such a page, not from the page itself.
- Statements marked *(inference)* are the researcher's reasoning, not a vendor statement.

## Findings that decide the choice

1. **Coming back to our own page without JavaScript.** Formspree: a paid feature; on the
   free plan the visitor ends on the vendor's "Thanks" page, which a hidden field can
   switch to Russian but not to Kazakh. Web3Forms: free through a hidden `redirect` field
   with a full `https://` address on the same domain as the form; another domain is paid.
2. **Web3Forms blocks some domains by default,** and says that free subdomains of some
   hosting platforms are not approved without a custom domain or a paid plan. It names
   none. Whether `great-site.net` is affected was not found.
3. **Web3Forms contradicts itself on storage.** Its documentation FAQ says submissions are
   not stored and only logs are kept, deleted about every two months. Its `llms.txt` says
   submissions are kept for up to three years by default, adjustable per form from seven
   days, with thirty days of history on the free plan.
4. **Formspree's domain restriction is free but reads the `Referer` header,** so the site's
   `Referrer-Policy` may not be stricter than `strict-origin-when-cross-origin`.
5. **Formspree calls its free plan a plan for testing and development.** Its terms do not
   forbid other use.

## Comparison

| | Formspree | Web3Forms |
|---|---|---|
| Free plan | 50 messages a month, any number of forms, no time limit. Over the limit, messages are saved in a separate folder and not emailed. An account with a verified email address is needed. | 250 messages a month, any number of forms and domains. Over the limit, messages are refused until the next month *(excerpt)*. The key is issued after the email address is verified. |
| Plain HTML post | Supported. Ends on the vendor's "Thanks" page (English, Russian and others; no Kazakh). | Supported. Without a `redirect` field it ends on a vendor page with a "Go back" link. |
| Free redirect to our page | No | Yes, to the same domain |
| `fetch` | All plans. `POST https://formspree.io/f/{id}` with `Accept: application/json`. Failure gives a JSON list of errors; HTTP 429 when too many are sent. | Free. `POST https://api.web3forms.com/submit` as JSON. HTTP 200 with `success: true`; HTTP 400 or 429 with `success: false` and a message. The `redirect` field must be left out. |
| Spam protection | Trap field `_gotcha`; the vendor's filter on the free plan; 20 posts a minute; optional reCAPTCHA shown on the vendor's page. | Trap checkbox `botcheck`; a check on the vendor's side; an address that sends too much is blocked for about an hour; free hCaptcha, which loads a script from the vendor on our page. |
| Validation by the service | Rules for required fields, email and length on all plans. | Only "HTTP 400 with a message" is documented. |
| Data | Kept until the owner deletes it; the free dashboard shows thirty days. Formspree, Inc.; servers at AWS in the United States. | See finding 3. Web3Creative, Kerala, India; servers at AWS in the eastern United States. A data processing agreement exists *(excerpt)*. |
| Value in the HTML | A form ID in the form's address; the mailbox is never in the HTML. | `access_key`, described as public by design: it stands in for the mailbox, and a stranger can only send mail to the owner. Restricting it to a domain is paid. |
| Reliability | Public status page, all operational on the day. In business since 2015. No promise of availability in the terms. | Public status page, no outage shown for the last ninety days. In business since about 2019 or 2020 (other sources). No promise in the terms *(excerpt)*. |
| Conflicts with this project | None found. | Finding 2. The service expects calls from a browser; calls from a server may be refused with HTTP 403. |
| Content Security Policy | `form-action` and `connect-src`: `https://formspree.io` | `form-action 'self' https://api.web3forms.com` (the redirect comes back to our origin, and Chromium checks that address too *(inference)*); `connect-src https://api.web3forms.com` |

## Spot-check by a second subagent

Seven pages were opened again on 2026-12-05; all opened. Thirteen claims were checked.

| Claim | Result |
|---|---|
| Web3Forms: a hidden `redirect` field with a full `https` address sends the visitor there after success | Confirmed. The page adds that it is meant for the plain HTML form without JavaScript. |
| Web3Forms: free for the same domain, paid for another domain | Confirmed. The page does not define "same domain". |
| Web3Forms: some domains are blocked; free subdomains of some platforms are not approved | Confirmed. No platform or domain is named; InfinityFree and its domains do not appear on the page. |
| Web3Forms: meant for calls from a browser; server calls get HTTP 403 | Confirmed, with the page's own hedge: such calls "might" be refused. |
| Web3Forms: too many submissions from one address give HTTP 429 for about an hour | Confirmed |
| Web3Forms FAQ: submissions are not stored | Confirmed that the FAQ says so |
| Web3Forms `llms.txt`: submissions are kept up to three years by default; thirty days of history on the free plan | Confirmed that `llms.txt` says so. The two pages contradict each other. |
| Web3Forms: 250 submissions a month on the free plan | Confirmed in `llms.txt`; the pricing page was not opened |
| Web3Forms: the access key is public by design | Confirmed on three pages |
| Formspree: a redirect to one's own page is not on the free plan | Confirmed: the feature is listed for the three paid plans only |
| Formspree: a hidden `_language` field translates the vendor's pages; Russian yes, Kazakh no | Confirmed, and narrowed: it translates the "Thanks" page and the CAPTCHA page only |
| Formspree: 50 submissions a month on the free plan | Confirmed |
| Formspree: the free plan is described as for testing and development | Confirmed |

The second subagent's own remark: the pages support the conclusion that only Web3Forms
returns a visitor without JavaScript to our own page for free, and the largest risk is the
blocking of free subdomains, which no page can settle for our address.

## What only a real submission can show

1. That Web3Forms accepts a post from a page on `great-site.net`, as a plain form and with
   `fetch`.
2. That the redirect reaches our page under the planned Content Security Policy.
3. What a visitor without JavaScript sees when the service refuses a message.
4. That Kazakh and Russian letters arrive intact in the name and the message.
5. The exact JSON answers for success, a refused message and too many messages.
6. Where the retention is set, and that a stored message can be deleted.
7. That the notification email does not show the owner's address to the sender.

Items 1, 2 and 4 are check 10 of the host probe (`probe/README.md`).

## Sources

All opened on 2026-12-05 unless marked.

Formspree:
<https://formspree.io/plans> ·
<https://help.formspree.io/articles/form-and-project-settings/thank-you-redirect> ·
<https://help.formspree.io/articles/building-your-form/localization-and-translation> ·
<https://help.formspree.io/articles/account-management/account-limits> ·
<https://help.formspree.io/articles/form-and-project-settings/over-limit-submissions> ·
<https://help.formspree.io/articles/form-and-project-settings/system-limits> ·
<https://help.formspree.io/articles/form-and-project-settings/restrict-to-domain> ·
<https://help.formspree.io/articles/building-your-form/honeypot-spam-filtering> ·
<https://help.formspree.io/articles/building-your-form/getting-started-with-workflow> ·
<https://formspree.io/blog/formspree-ajax/> ·
<https://formspree.io/security/> ·
<https://formspree.io/legal/terms-of-service/> ·
<https://status.formspree.io/>

Web3Forms:
<https://web3forms.com/llms.txt> ·
<https://docs.web3forms.com/getting-started/installation.md> ·
<https://docs.web3forms.com/getting-started/customizations/redirection.md> ·
<https://docs.web3forms.com/getting-started/api-reference.md> ·
<https://docs.web3forms.com/getting-started/faq.md> ·
<https://docs.web3forms.com/getting-started/troubleshooting.md> ·
<https://docs.web3forms.com/getting-started/customizations/spam-protection.md> ·
<https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha.md> ·
<https://docs.web3forms.com/getting-started/pro-features.md> ·
<https://docs.web3forms.com/how-to-guides/html-and-javascript.md> ·
<https://status.web3forms.com/> ·
not opened, excerpt only: <https://web3forms.com/pricing>, <https://web3forms.com/privacy>,
<https://web3forms.com/dpa>, <https://web3forms.com/terms>
