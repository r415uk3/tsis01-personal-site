# Probe: what the real host allows

Throwaway files that settle the open points of the hosting research
(`docs/evidence/hosting/2026-12-04-infinityfree-research.md`) on the real account, before
the site is built on them. Only the author can run it, because only the author has the
FTP password.

**Status: written, not run.** PHP is not installed on the development machine, so
`probe.php` has not been executed anywhere yet. Results go to
`docs/evidence/hosting/` after the author has run it.

## Upload

1. If `htdocs/` on the host already contains a `.htaccess`, download a copy first and keep it
   outside this repository.
2. Upload the **contents** of `probe/htdocs/` into `htdocs/` on the host (FTP with explicit
   TLS). That creates `htdocs/.htaccess` and `htdocs/probe/`.
3. Open the site in Chrome with DevTools open: Network tab, "Preserve log" on, "Disable
   cache" on.

If every page shows the host's error page ("Something Went Wrong!"), a directive is not
allowed: delete block 3 from `htdocs/.htaccess` and reload; if it still fails, delete block 2.
Note which block had to go.

## Checks

Replace `SITE` with the site's address. Write down what you see in the last column.

| # | Do | Expected | Settles | Result |
|---|---|---|---|---|
| 1 | Open `http://SITE/probe/` | The log shows a 301 and the page ends on `https://`. No loop. | HTTPS redirect (AC-27) | |
| 2 | Click the request for `/probe/` and read its response headers | `x-probe-set: 1`; `x-probe-always: 1`; `content-type` with `charset=utf-8`; `cache-control: no-cache`. The Kazakh letters on the page are readable. | Which header directives work; charset; cache | |
| 3 | Open `https://SITE/probe/missing` | Status **404** in the log and the text "PROBE 404, root page". The address stays the same. | Custom 404 with a real 404 status (AC-26) | |
| 4 | Open `https://SITE/probe/kk/missing` and `https://SITE/probe/kk/a/b/missing` | Status 404 and "PROBE 404, kk page" both times | A 404 page per language folder (FR-13) | |
| 5 | Open `https://SITE/probe/config.example.php`, then `https://SITE/probe/config.php` | The first shows an empty page (the file only returns values). The second is refused or not found. | A values-only PHP file shows nothing; the deny rule | |
| 6 | Open `https://SITE/probe/probe.php`, reload twice | The session counter goes 1, 2, 3. `https seen by php` and the forwarded header are shown. `file above htdocs readable: no`. | Sessions; what Apache knows about HTTPS; the limit to `htdocs` | |
| 7 | New private window. Switch JavaScript off (DevTools, Command Menu, "Disable JavaScript"). Open `https://SITE/probe/`. | Expected from the research: the host's notice, not our page. Then switch JavaScript on, load once, switch it off, reload: our page. | What a visitor without JavaScript gets (AC-25) | |
| 8 | Open `https://SITE/probe/`. In DevTools, Application, Cookies: delete `__test`. Press "Send to probe.php". | Expected from the research: `request method: GET, form fields received: 0`. Without deleting the cookie: `POST` and `1`. | What happens to a form post after the cookie is gone (FR-10) | |
| 9 | **Only if the form will use MySQL (ADR-004, option A).** Create a database in the control panel. On the host, copy `config.example.php` to `config.php` and type the values yourself. Reload `probe.php`. | `database: connected`, `text came back unchanged: yes`, `probe table removed` | PDO, prepared statements, Kazakh text through the database | |

## Afterwards

1. Copy the text that `probe.php` printed (it contains no private value) and the results of
   the table to Claude Code, or fill in the last column here.
2. Screenshots are welcome as evidence. Save the originals to `docs/evidence/private/`; they
   are redacted before anything is committed.
3. Delete `htdocs/probe/` from the host, including `config.php`. The `.htaccess` can stay
   until the first deployment replaces it.
