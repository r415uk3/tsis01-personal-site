# Reflection: from first prompt to launch

## 1. Starting point

When I started TSIS #01, I expected the plan in my first prompt to hold: a static site in three languages, a contact form backed by MySQL, and subtle scroll animations. That prompt also set up how Claude Code and I would work: eight phases with a stop for my approval after each, requirements before code, and no invented facts about me. This mattered because the grade depends on evidence as much as on the site, and I must explain every line in a live demo.

## 2. What changed

The biggest change was in the design. From five prototypes, the AI recommended variant E as the lowest-risk base. I chose B, the Swiss grid, because it felt the most confident and the least like a template. I then tailored it with a dark theme, a halftone portrait and liquid glass on the floating controls. The glass, and later an animated blur on the large lines, were deliberate exceptions to my own anti-pattern list.

The architecture also changed. Originally the contact form was going to write to MySQL, but the hosting research found that on InfinityFree the database password is the hosting account password. I rejected the AI's recommendation to keep MySQL and chose a third-party form service, with no PHP, no database and no secret on the host. On the evening of the deadline, Web3Forms refused all three real messages from my free subdomain (status 400, "domain TLD is blocked"). That forced me to move the form to Formspree, and after the new upload one message in each language arrived. Compared with the first prompt, the final site has no server-side code, and its motion goes well past the "subtle scroll-reveal" I asked for.

## 3. What I verified

I did not accept the AI's output without checking. When the form failed, Claude Code blamed a security check it had met in its headless test browser. I opened the developer tools in my own Chrome and read the real answer of the service. My own browser testing showed that no real message was sent, which 1,940 passing local tests had missed, because no test may send a message. In the user test, a native Kazakh speaker named no correction to the Kazakh text, but a held finger did not move the portrait lens, and my previous school took two to three minutes to find. In the agentic review, I accepted eleven findings, corrected two, and rejected R-10 because the "GET … 404" line is a deliberate signature of the frozen design, not a request log.

## 4. Limitations

Some limitations remain. The glass bends the page only in Chromium browsers; Safari and Firefox get a styled fallback. A visitor without JavaScript is stopped by the host's own browser check. Scrolling Home is less smooth in a desktop browser without graphics acceleration, and the host re-compresses some of my images. These four are recorded in the launch document because the brief asks for hosting limitations at launch, and each row says how the limit was found and who notices it. The Russian text also still waits for my review.

## 5. Next improvement

If I continued, my first improvement would be to fix what the user test found: the lens on touch screens and the hard-to-find school. A real visitor ran into both, and both are still open. My main lesson is to test on the real host early: the probe that would have caught the Web3Forms block was planned and never run.
