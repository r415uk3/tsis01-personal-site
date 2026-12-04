# Hosting research: what InfinityFree's free plan allows

| Field | Value |
|---|---|
| Date | 2026-12-04 |
| Done by | A research subagent of Claude Code. Its prompt is in `docs/ai-log/04-design-architecture-and-references.md`. |
| Sources | The host's own knowledge base (on forum.infinityfree.com, category "Documentation") and answers by the host's staff account ("Admin") on the official forum. "Community" means forum users, not staff. |
| Method | Reading only. **Nothing here was tested on the author's account.** The items that need a test are in `probe/README.md`. |
| Form | Findings are given in our own words with the source and its date. Short links of the form `forum.infinityfree.com/t/<number>` lead to the thread. The subagent's full report, with quotations, is kept outside the repository. |

## Findings

| # | Topic | Finding | Confidence | Sources (date of the article or post) | Official or community |
|---|---|---|---|---|---|
| 1 | PHP `mail()` | Not usable on free hosting: most mail sent with it is rejected, and the feature list says it is not available. The documented alternative is an external SMTP service. | High | [t/49242](https://forum.infinityfree.com/t/49242) (2025-09-17), [t/49316](https://forum.infinityfree.com/t/49316) (2026-11-20) | Official |
| 2 | MySQL from PHP | PDO and MySQLi are both available. PHP is 8.4 and cannot be changed. The database host is a named server, never `localhost`. The database user is the account name and **the database password is the hosting account password**. The database cannot be reached from outside the hosting account. At most 4 connections per user. The connection charset is `latin1` unless the connection asks for `utf8mb4`. The knowledge base recommends prepared statements. | High. Native (not emulated) prepared statements: medium. | [t/49340](https://forum.infinityfree.com/t/49340) (2017-12-12), [t/92848](https://forum.infinityfree.com/t/92848) (2024-04-28), [t/122048](https://forum.infinityfree.com/t/122048) (2026-11-20), [t/49338](https://forum.infinityfree.com/t/49338) (2026-11-24), [t/49339](https://forum.infinityfree.com/t/49339) (2020-03-26), [t/86252](https://forum.infinityfree.com/t/86252) (2023-11-15), [t/56998](https://forum.infinityfree.com/t/56998/3) (2022-01-17), [t/49333](https://forum.infinityfree.com/t/49333) (2025-05-12), [t/82076](https://forum.infinityfree.com/t/82076) (2023-09-02) | Official |
| 3 | `.htaccess` | Honoured. Two web servers are involved: a front server, and Apache behind it for PHP and `.htaccess`. Since about 2026-09-21 only an allow-list of directives works; a file with a directive that is not allowed makes every page show the host's error page. Staff give no full list. Confirmed by staff: rewrite rules, `Header set` (checked by staff on a live site), `ErrorDocument` with a local path, one `.htaccess` per folder, `Options -Indexes`. Blocked: other `Options` values, most `php_value` settings. A file over 10 kB is deleted. Directory listing is off by default. Static files, HTML included, get a 30-day `Cache-Control` from the host, which `Header set` can replace. | High for the confirmed directives. Medium for `Header always set` (community reports only). Low for `AddDefaultCharset` and for whether an `ErrorDocument` page keeps status 404. | [t/118554](https://forum.infinityfree.com/t/118554/6) (2026-05-17), [t/120873](https://forum.infinityfree.com/t/120873/14) (2026-09-25), [t/121464](https://forum.infinityfree.com/t/121464/9) (2026-10-21), [t/89309](https://forum.infinityfree.com/t/89309/5) (2024-01-31), [t/121987](https://forum.infinityfree.com/t/121987/9) (2026-11-16), [t/112846](https://forum.infinityfree.com/t/112846/3) (2025-07-08), [t/49354](https://forum.infinityfree.com/t/49354) (2026-11-24), [t/49350](https://forum.infinityfree.com/t/49350) (2020-03-26), [t/58664](https://forum.infinityfree.com/t/58664) (2025-08-18), [t/121842](https://forum.infinityfree.com/t/121842/7) (2026-11-10), [t/49308](https://forum.infinityfree.com/t/49308) (2026-10-20) | Official, except `Header always set` and `AddDefaultCharset` |
| 4 | HTTPS | Free subdomains have HTTPS at once through a system-wide certificate. It is enabled, not enforced, so the redirect is the site's job. The `www.` name of a free subdomain has no certificate. The knowledge base gives a redirect rule that tests the forwarded protocol and the `HTTPS` variable together; staff warn against joining the conditions with `OR` and against a second `RewriteEngine On`. Cloudflare is not available for free subdomains. | High. That the `HTTPS` variable alone is enough: medium. | [t/116209](https://forum.infinityfree.com/t/116209) (2025-10-20), [t/110169](https://forum.infinityfree.com/t/110169) (2025-05-13), [t/49322](https://forum.infinityfree.com/t/49322) (2022-04-07, staff replies 2024-02-14), [t/104180](https://forum.infinityfree.com/t/104180/12) (2025-01-10), [t/77081](https://forum.infinityfree.com/t/77081/16) (2023-06-07) | Official |
| 5 | Browser check | Every address of a site, static files included, is behind a check that the client runs JavaScript and accepts cookies. A client without the cookie receives a small page that sets a cookie named `__test` and reloads the address with `?i=1` added. It cannot be switched off. The cookie lasts about 6 hours and depends on the browser's user agent. **With JavaScript disabled the visitor sees a notice and cannot go further.** A form post sent without a valid cookie loses its data and arrives as a page request. Tools that are not browsers are stopped: cURL, validators, uptime monitors, link-preview fetchers. Headless browsers pass. Staff say the large search engines index such sites normally. | High. Behaviour of Lighthouse, PageSpeed Insights and of a custom 404 page under the check: low. | [t/49353](https://forum.infinityfree.com/t/49353) (2026-10-19), [t/49356](https://forum.infinityfree.com/t/49356) (2025-08-27), [t/121522](https://forum.infinityfree.com/t/121522) (2026-10-25), [t/116471](https://forum.infinityfree.com/t/116471/6) (2025-11-09), [t/91526](https://forum.infinityfree.com/t/91526/4) (2024-03-25), [t/121564](https://forum.infinityfree.com/t/121564/6) (2026-10-26) | Official; the PageSpeed reports are community |
| 6 | Files outside `htdocs` | Not possible. Files outside `htdocs` are deleted automatically and PHP cannot read above it. Staff advice for secrets: a PHP file that only defines values shows nothing when opened directly; a rule that denies the file can be added. | High | [t/49310](https://forum.infinityfree.com/t/49310) (2026-10-20), [t/96859](https://forum.infinityfree.com/t/96859) (2026-02-07), [t/118578](https://forum.infinityfree.com/t/118578) (2026-06-07), [t/122214](https://forum.infinityfree.com/t/122214/4) (2026-11-30), [t/121812](https://forum.infinityfree.com/t/121812) (2026-11-05) | Official; the exact path limit is from a user's post |
| 7 | PHP sessions | Work, and the default session folder is writable. The host's cookie does not affect other cookies. Session files may be cleaned up earlier than the configured lifetime. | High (no statement dated after September 2026) | [t/91084](https://forum.infinityfree.com/t/91084/5) (2024-03-16), [t/71285](https://forum.infinityfree.com/t/71285/4) (2023-01-18), [t/117294](https://forum.infinityfree.com/t/117294/4) (2026-01-20) | Official |
| 8 | Limits | HTML, PHP and JS files up to 1 MB, `.htaccess` up to 10 kB, other files up to 10 MB. 5 GB of disk. 50,000 requests a day, then the account is offline for 24 hours. The account must receive at least 5 requests every 30 days. No PHP or server error logs, no SSH, no scheduled jobs. FTP with explicit TLS only; the FTP password is the account password. Addresses that contain `chat` or `includes` are refused. Tools in the control panel (error pages, PHP options, protected folders) write into the site's own `.htaccess`. | High | [t/49308](https://forum.infinityfree.com/t/49308) (2026-10-20), [t/49310](https://forum.infinityfree.com/t/49310) (2026-10-20), [t/49331](https://forum.infinityfree.com/t/49331) (2025-09-13), [t/49330](https://forum.infinityfree.com/t/49330) (2026-05-23), [t/49328](https://forum.infinityfree.com/t/49328) (2025-06-28), [t/49220](https://forum.infinityfree.com/t/49220) (2026-11-24), [t/49352](https://forum.infinityfree.com/t/49352) (2026-11-20), [t/49307](https://forum.infinityfree.com/t/49307) (2026-11-24), [t/99359](https://forum.infinityfree.com/t/99359/5) (2024-09-25) | Official |

## Spot check

Three pages were fetched a second time by a separate agent that was given questions, not the
findings (prompt in the same AI-log entry). It confirmed: the browser check covers every
address, shows a "requires JavaScript" page to a client without JavaScript, cannot be
switched off, and stops cURL, validators, monitors and link previews
([t/49353](https://forum.infinityfree.com/t/49353)); the database password is the password
of the control panel and FTP, and the host name is not `localhost`
([t/49340](https://forum.infinityfree.com/t/49340)); files outside `htdocs` are deleted, and
the file size limits are as listed ([t/49310](https://forum.infinityfree.com/t/49310)).
The spot check saw the dates of the first posts (2021, 2017, 2020), not the dates of the last
edits that the table gives, so the dates in the table rest on the first research alone.
The other sources were not opened a second time.

## What this means for the assumptions

| Assumption | Result |
|---|---|
| `AS-1` `.htaccess` is honoured | True, with a limit the assumption did not know: only allow-listed directives, and one wrong line takes the site down. |
| `AS-2` PHP can write to MySQL; `mail()` is restricted | True. `mail()` is not available at all. New facts: the database password is the account password, and the default charset is `latin1`. |
| `AS-3` a challenge stands in front of non-browser clients | True, and stricter: it also stops a person whose browser has JavaScript switched off. `AC-25` cannot be met on the first visit on this host. |
| Brief: config file outside `htdocs` if the host permits | The host does not permit it. |

## Not verified

Everything in the "Confidence" column below "high", and everything that depends on our own
account. The probe (`probe/README.md`) settles: `Header always set`, `AddDefaultCharset`, the
status of a custom 404 page, a 404 page per language folder, the deny rule for the config
file, sessions, the UTF-8 round trip through the database, what a visitor without JavaScript
sees, and what happens to a form post after the cookie is gone.
