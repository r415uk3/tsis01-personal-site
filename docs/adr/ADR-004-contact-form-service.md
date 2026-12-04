# ADR-004: How the contact form stores a message

| Field | Value |
|---|---|
| Status | **Proposed.** Needs the author's decision, because the hosting research changed the facts. |
| Requirements | FR-09, FR-10, NFR-04, NFR-05, NFR-09; AC-17, AC-18, AC-19; risk R-06 |

## Context

The brief asks for a contact method that exposes no unnecessary personal data, and assesses
forms and their validation in three languages. The author's preferred design is a form that
stores messages in the host's MySQL database through prepared statements, with the
credentials in a file outside the web root.

The hosting research of 2026-12-04 (`docs/evidence/hosting/`) found three things that the
preferred design did not know:

1. `mail()` is not available, so a form cannot send email.
2. Files outside `htdocs` are deleted. The credentials file must be inside the web root.
3. The database password **is the hosting account password**, the same one that opens FTP
   and the control panel. There is no separate database user.

## Options

| | A. MySQL (the preferred design) | B. A file on the host | C. Links only, no form |
|---|---|---|---|
| Secret on the web server | The hosting account password, in `config.php` inside `htdocs` | None | None |
| If PHP source were ever served as text | The whole account is exposed | Nothing secret is exposed | Nothing |
| If the `.htaccess` deny rule fails | `config.php` still shows nothing, because it only returns values | The messages could be read by anyone, unless the file is a PHP file that exits at once | Nothing |
| Injection risk | SQL injection, closed by prepared statements | None of that kind; needs file locking | None |
| Shows validation in three languages, on the server | Yes | Yes | No form to validate |
| Reading messages | The host's database tool | Download the file over FTP | Not applicable |
| Deleting after 90 days (D-8) | One SQL statement | Rewrite the file | Not applicable |
| Work | About 3 hours | About 3 hours | None |
| Covers `FR-10`, `AC-17` to `AC-19` | Yes | Yes | No: they are dropped, with the decision recorded |

## Recommendation

Option A, with these conditions:

- The hosting password is unique to this account (confirmed by the author on 2026-12-04),
  so a leak would cost this site and nothing else.
- `config.php` only returns an array, is denied by a `<Files>` rule, and is never in git or
  in a transcript. The author types it on the host.
- The probe on the real host passes: PDO connects, Kazakh text survives a round trip, the
  session works, the deny rule works.
- If the probe fails, or the form is not tested end to end by the review after Iteration 1,
  the fallback is option C and backlog item B-16 is downgraded to Could (rule in
  `docs/01-requirements.md`, section 10).

Option B avoids the password but keeps visitors' messages in the web root, which trades the
author's risk for the visitors'. It is the second choice.

## Consequences of option A

- The account password exists in one more place. It is recorded as part of risk R-06 and
  E-5, and the author changes it after the course if the site stays online.
- The Contact page is a PHP page; the other pages stay static.
- Tests of the server side need PHP: a local PHP server if one is installed, otherwise the
  public site.
- Nobody but the author can read messages, and no login page exists.
