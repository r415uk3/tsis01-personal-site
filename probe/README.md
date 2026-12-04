# Probe: what the real host allows

Throwaway files that settle the open points of the hosting research
(`docs/evidence/hosting/2026-12-04-infinityfree-research.md`) on the real account, before
the site is built on them. Only the author can run it, because only the author has the
FTP password. Time needed: about 20 minutes.

**Status: written, not run.** PHP is not installed on the development machine, so
`probe.php` has not been executed anywhere yet. The results go to
`docs/evidence/hosting/` once the author reports them.

Since ADR-004 the site has no PHP and no database. Checks 5, 6, 8 and 9 are therefore no
longer needed to build the site; they are kept, at the author's request, as evidence of what
the host does. **Check 9 is optional and needs care:** it is the only one that puts the
hosting account password into a file on the host, for a few minutes, which is exactly what
the author decided against for the site. Skipping it loses nothing that the site needs.

**Check 10 was added on 2026-12-05 and is now the most important one.** It shows whether
the form service chosen in ADR-004 (Web3Forms) accepts a message from this free subdomain.
The service says it blocks free subdomains of some hosting platforms without naming them.
If check 10 fails, the form is built on the other service or left out (ADR-004).

Site address used below: `https://yergali-ussibaliyev.great-site.net`

## 1. Before uploading

1. Connect to the host with an FTP client: host `ftpupload.net`, port 21, encryption
   "explicit FTP over TLS". In FileZilla switch on *Server → Force showing hidden files*,
   or `.htaccess` files stay invisible.
2. Look into `htdocs/`. If it already contains a `.htaccess`, download it and keep the copy
   outside this repository (it may contain the account name). Note whether one existed:
   you need that in step 4.
3. On the Mac, show hidden files in Finder with Cmd + Shift + . so that you can see the two
   `.htaccess` files of the probe.

## 2. Upload exactly these ten files

| From the repository | To the host |
|---|---|
| `probe/htdocs/.htaccess` | `htdocs/.htaccess` |
| `probe/htdocs/probe/index.html` | `htdocs/probe/index.html` |
| `probe/htdocs/probe/404.html` | `htdocs/probe/404.html` |
| `probe/htdocs/probe/probe.php` | `htdocs/probe/probe.php` |
| `probe/htdocs/probe/config.example.php` | `htdocs/probe/config.example.php` |
| `probe/htdocs/probe/kk/.htaccess` | `htdocs/probe/kk/.htaccess` |
| `probe/htdocs/probe/kk/404.html` | `htdocs/probe/kk/404.html` |
| `probe/htdocs/probe/form.html` | `htdocs/probe/form.html` |
| `probe/htdocs/probe/form.js` | `htdocs/probe/form.js` |
| `probe/htdocs/probe/sent.html` | `htdocs/probe/sent.html` |

The simplest way: drag the **contents** of `probe/htdocs/` (the `.htaccess` file and the
`probe` folder) into `htdocs/`. Do not upload `probe/README.md`.

Then open Chrome, open DevTools (Cmd + Option + I), go to the **Network** tab and tick
**Preserve log** and **Disable cache**.

**If every page now shows the host's error page ("Something Went Wrong!")**, the host has
rejected a directive. Edit `htdocs/.htaccess` on the host: delete block 3 (the last four
lines) and reload. If the error stays, delete block 2 as well. Record which block had to go;
that is a result, not a failure.

## 3. The ten checks

For each check: open the address, then write down exactly what the "Record" column asks.

| # | Open | Expected | Record |
|---|---|---|---|
| 1 | `http://yergali-ussibaliyev.great-site.net/probe/` (with `http`, typed by hand) | The address bar ends on `https://…/probe/`. The Network log shows a request with status 301. No endless reloading. | The status codes of the first three rows of the Network log, in order, and the final address. |
| 2 | `https://yergali-ussibaliyev.great-site.net/probe/` then click the row `probe/` in the Network log, tab *Headers*, section *Response Headers* | `x-probe-set: 1`, `x-probe-always: 1`, `content-security-policy:` starting with `default-src 'self'` and naming `https://api.web3forms.com` twice, `content-type: text/html; charset=utf-8`, `cache-control: no-cache`. The Kazakh letters on the page are readable. | For each of the five headers: present or absent, and its value. Whether the Kazakh letters are readable. |
| 3 | `https://yergali-ussibaliyev.great-site.net/probe/missing` | The page says "PROBE 404, root page". The Network log shows status **404** for `missing`. The address does not change. | The status code. The text on the page. Whether the address changed. |
| 4 | `https://yergali-ussibaliyev.great-site.net/probe/kk/missing` and then `https://yergali-ussibaliyev.great-site.net/probe/kk/a/b/missing` | Both show "PROBE 404, kk page" with readable Kazakh letters, status 404. | For each of the two addresses: the status code and which of the two 404 pages appeared (root or kk). |
| 5 | `https://yergali-ussibaliyev.great-site.net/probe/config.example.php` and then `https://yergali-ussibaliyev.great-site.net/probe/config.php` | The first is an empty white page (the file only returns values). The second is refused (403) or not found (404), never shown. | What each address shows and its status code. |
| 6 | `https://yergali-ussibaliyev.great-site.net/probe/probe.php`, then reload twice | Plain text. `session counter` reads 1, then 2, then 3. `file above htdocs readable: no`. `database: skipped`. | Copy the whole text of the third load (it contains no private value). |
| 7 | A new **Incognito** window. Open DevTools, press Cmd + Shift + P, type "Disable JavaScript", press Enter. Open `https://yergali-ussibaliyev.great-site.net/probe/`. Then enable JavaScript again (same menu: "Enable JavaScript"), reload once, disable it again, reload. | Expected from the research: with JavaScript off the host shows its own notice that JavaScript is required, not our page. After one load with JavaScript on, our probe page appears even with JavaScript off. | What the first load shows (a few words, or a screenshot). Whether our page appears after the second part. |
| 8 | In a normal window open `https://yergali-ussibaliyev.great-site.net/probe/` and press **Send to probe.php**. Go back. In DevTools open *Application → Cookies →* the site, delete the cookie `__test`, and press **Send to probe.php** again. | First time: `request method: POST, form fields received: 1`. Second time (cookie deleted), expected from the research: `request method: GET, form fields received: 0`, and `?i=1` in the address. | The "request method" line of both attempts, and the final address of the second attempt. |
| 9 | **Optional.** In the control panel create a MySQL database. On the host, copy `htdocs/probe/config.example.php` to `htdocs/probe/config.php` and type the database host, name, user and password into it yourself (the password is the hosting account password; never paste it anywhere else). Reload `https://yergali-ussibaliyev.great-site.net/probe/probe.php`. **Delete `config.php` straight afterwards.** | `database: connected, prepared insert done`, `text came back unchanged: yes`, `probe table removed`. | The last three lines of the text. Or "skipped". |
| 10 | **Before:** create an access key at `https://web3forms.com` with the mailbox that should receive messages, and confirm the email they send (your own step: the AI tool creates no account and does not need the address). If the dashboard offers a retention setting, choose the shortest. **10a:** open `https://yergali-ussibaliyev.great-site.net/probe/form.html`, paste the key, type an address of yours as the sender, press **10a. Send as a plain form**. **10b:** go back to the form, fill in the two fields again, press **10b. Send with fetch**. | 10a: the address bar ends on `…/probe/sent.html` and the page says "PROBE: sent page". 10b: under the buttons appears `HTTP 200, success: true, …`. Two emails with the subject "Probe check 10" arrive, and the Kazakh and Russian letters in them are readable. | 10a: the final address and what the page shows; if it is a page of the service, its words. 10b: the line under the buttons; if nothing appears, the red line in the DevTools *Console*. For the emails: arrived or not, letters readable or not, and whether "Reply" answers to the sender address you typed. **Do not send the key, your addresses or a screenshot that shows them.** |

Screenshots are welcome as evidence, most of all for checks 1, 2, 3 and 7. Save the
originals to `docs/evidence/private/` (that folder is not published); they are cropped and
redacted before anything is committed.

## 4. Remove every probe file from the host

1. Delete the folder `htdocs/probe/` with everything in it: `index.html`, `404.html`,
   `probe.php`, `config.example.php`, `config.php` if you created it, `form.html`,
   `form.js`, `sent.html`, and the folder `kk/` with its `.htaccess` and `404.html`.
2. `htdocs/.htaccess`: if there was one before the probe, upload your saved copy over it.
   If there was none, delete the file.
3. If you ran check 9, delete the test database in the control panel (the probe has already
   removed its table).
4. Verify: `https://yergali-ussibaliyev.great-site.net/probe/`,
   `https://yergali-ussibaliyev.great-site.net/probe/probe.php` and
   `https://yergali-ussibaliyev.great-site.net/probe/form.html` must now show the host's
   "not found" page, and the FTP listing of `htdocs/` must show no `probe` folder.
5. Keep the access key of check 10: the site's form uses the same one. The two test
   messages can be deleted in the mailbox and in the service's dashboard.

## 5. Report back

Send the notes from the "Record" column to Claude Code, in any form, or fill in this block:

```text
Blocks removed from .htaccess (none / 3 / 3 and 2):
1. statuses:                      final address:
2. x-probe-set:        x-probe-always:        content-security-policy:
   content-type:                  cache-control:              Kazakh letters readable:
3. status:        text:                              address changed:
4. /probe/kk/missing: status      page        /probe/kk/a/b/missing: status      page
5. config.example.php:                     config.php:
6. text of the third load:
7. first load shows:                       our page after one load with JavaScript:
8. first attempt:                 second attempt:                 final address:
9. (optional)
10a. final address:                 page shows:
10b. line under the buttons:
     emails arrived:        letters readable:        Reply goes to the typed sender:
Removed from the host and verified (yes / no):
```
