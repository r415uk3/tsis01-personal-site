# Screenshots

Evidence screenshots for the report. Files are named `t<task>-<nn>-<what>.png`.

## Hosting setup (T8), taken by the author on 2026-12-04

| File | What it shows |
|---|---|
| `t8-01-account-created.png` | InfinityFree confirms that the hosting account for `yergali-ussibaliyev.great-site.net` was created. |
| `t8-02-placeholder-live.png` | The placeholder page is live on the subdomain, with the Kazakh-specific letters rendered. |
| `t8-03-placeholder-https.png` | The same page with Chrome's site information open: "Connection is secure". This is the HTTPS proof. |

`t8-02` does not prove plain HTTP: Chrome hides the URL scheme and shows no "Not secure"
label in it, so the caption says "placeholder live" and nothing more. The original file
was named `t8-02-placeholder-live-http.png`.

## Real Safari on the author's Mac, 2026-12-06 (folder `safari/`)

Taken by Claude Code with the author's permission of that day (only Safari, only this site
on the local preview, closed afterwards), with the system's own `screencapture` of the
Safari window. Dark theme unless the name says light. They show the three faults the author
reported in Safari and the state after the fix.

| File | What it shows |
|---|---|
| `2026-12-06-before-prototype-dark.png` | **Before:** `prototypes/b-final/` in Safari, scrolled into "In short". The lines that are setting are only blurred: the ink threshold is not applied. The glass is a flat dark panel. |
| `2026-12-06-after-site-dark.png` | **After:** the built site (`dist/`) at the same place. The setting lines are blots with a hard edge, the finished lines are sharp. The glass has a rim with light on its top edge. |
| `2026-12-06-after-site-light.png` | After, light theme, same place. |
| `2026-12-06-after-site-light-glass-over-text.png` | After, light theme, further down: large type passes behind the glass; finished lines are sharp, the last line is still setting. |
| `2026-12-06-before-glass-crop.png`, `2026-12-06-after-glass-crop.png`, `2026-12-06-after-glass-crop-light.png` | The navigation pill cut out of the pictures above, at full resolution. |
| `2026-12-06-after-lens-follows-1.png`, `2026-12-06-after-lens-follows-2.png` | The portrait of the built site after a pointer event at two places: the lens is on the point and shows the photo that lies under it. |
| `2026-12-06-ink-diagnosis-1.png`, `2026-12-06-ink-diagnosis-2.png` | The test page that found the cause. Rows A, B, D: the threshold works in Safari when the blur is not animated. Rows C, H: it is lost as soon as the `filter` of the words is animated. Rows I, J and "J-run": it works again when the animation changes a number (`--ink-blur`) that the filter reads. |

Nothing private is in these pictures: the address bar shows the local preview address.

## Firefox of Playwright, 2026-12-06 (folder `firefox/`)

Headless Firefox 159, the build that this repository's Playwright installs; not a Firefox
on a real desktop. The built site, scrolled into "In short".

| File | What it shows |
|---|---|
| `2026-12-06-site-dark-setting.png`, `2026-12-06-site-light-setting.png` | The ink lines while they set: blots with a hard edge, finished lines sharp. The glass with the styled rim. |
| `2026-12-06-glass-crop-dark.png`, `2026-12-06-glass-crop-light.png` | The navigation pill at full resolution. |

## Redaction

The originals are full-screen captures that show the hosting account username (which is
also the FTP login), the browser's bookmarks bar, its sidebar and the profile picture.
They are kept in `docs/evidence/private/`, which is git-ignored. The files here are
redacted copies made with ffmpeg 9.0.2:

- the account username is covered with opaque black boxes (address bar and page text of `t8-01`);
  a box is used instead of a blur because blurred text can sometimes be recovered;
- the bookmarks bar, the sidebar and the profile picture are blurred;
- the empty strip above the browser window is cropped, and the image is scaled to 1600 px wide.

Nothing else was changed. In `t8-03` the bookmarks bar is blurred only to the left and right
of the site-information popup, so the popup itself is untouched.

Commands (regions are in pixels of the 3024 x 1964 originals; run from `docs/evidence/`):

```sh
BLUR_SIDEBAR="[b2]crop=112:1732:0:232,format=gbrp,boxblur=18:4[sb]"
BLUR_AVATAR="[b3]crop=80:68:2866:78,format=gbrp,boxblur=14:4[av]"
FINISH="crop=3024:1898:0:66,scale=1600:-2:flags=lanczos"

ffmpeg -y -i private/t8-01-account-created.png -filter_complex "
[0:v]split=4[base][b1][b2][b3];
[b1]crop=3024:82:0:150,format=gbrp,boxblur=18:4[bm];$BLUR_SIDEBAR;$BLUR_AVATAR;
[base][bm]overlay=0:150:format=rgb[v1];[v1][sb]overlay=0:232:format=rgb[v2];[v2][av]overlay=2866:78:format=rgb,
drawbox=x=720:y=84:w=225:h=56:color=black:t=fill,drawbox=x=1235:y=1070:w=210:h=58:color=black:t=fill,$FINISH" \
  -frames:v 1 screenshots/t8-01-account-created.png

ffmpeg -y -i private/t8-02-placeholder-live-http.png -filter_complex "
[0:v]split=4[base][b1][b2][b3];
[b1]crop=3024:82:0:150,format=gbrp,boxblur=18:4[bm];$BLUR_SIDEBAR;$BLUR_AVATAR;
[base][bm]overlay=0:150:format=rgb[v1];[v1][sb]overlay=0:232:format=rgb[v2];[v2][av]overlay=2866:78:format=rgb,$FINISH" \
  -frames:v 1 screenshots/t8-02-placeholder-live.png

ffmpeg -y -i private/t8-03-placeholder-https.png -filter_complex "
[0:v]split=5[base][b1][b4][b2][b3];
[b1]crop=236:82:0:150,format=gbrp,boxblur=18:4[bml];[b4]crop=2136:82:888:150,format=gbrp,boxblur=18:4[bmr];$BLUR_SIDEBAR;$BLUR_AVATAR;
[base][bml]overlay=0:150:format=rgb[v0];[v0][bmr]overlay=888:150:format=rgb[v1];[v1][sb]overlay=0:232:format=rgb[v2];[v2][av]overlay=2866:78:format=rgb,$FINISH" \
  -frames:v 1 screenshots/t8-03-placeholder-https.png
```
