# Reflection: from first prompt to launch

## 1. Starting point

When I started TSIS #01, I expected the plan in my first prompt to hold: a static site in three languages, a contact form that stores messages in MySQL through a small PHP handler, and subtle scroll animations. That prompt set up how Claude Code and I would work: eight phases with a stop for my approval after each one, an interview and written requirements before any code, and a rule never to invent facts about me. This mattered because the grade depends on evidence as much as on the site, and I have to explain every line in a live demo.

## 2. What changed

The biggest change was in the design. After building five prototypes, the AI recommended variant E as the lowest-risk base before the deadline, but I chose B, the Swiss grid, because it felt the most confident and the least like a template. I then tailored it with elements of three other variants, a halftone portrait with a lens, and liquid glass on the floating controls. The glass, and later an animated blur on the large lines, were deliberate exceptions to my own anti-pattern list, and ADR-003 records their limits.

The architecture also changed: originally the contact form was going to write to MySQL, but when the hosting research found that the database password on InfinityFree is the hosting account password, I rejected the AI's recommendation to keep MySQL and decided on a third-party form service, with no PHP, no database and no secret on the host. Late in the project, on the evening of the deadline, Web3Forms refused every message from my free subdomain (status 400, "domain TLD is blocked"). That forced me to move the form to Formspree the same evening; after the new upload, one real message in each language arrived. Overall, the final site differs from the first prompt in that it has no server-side code at all, and its motion goes well past the "subtle scroll-reveal" I first asked for.

## 3. What I verified

I did not accept the AI's output without checking. For example, when the form failed on the public site, Claude Code blamed a security check it had met in its headless test browser; I opened the developer tools in my own Chrome and read the real answer of the service. My own browser testing showed that no real message was sent, which 1,940 passing local tests and 37 checks on the live host had missed, because no test may send a message. The user test with a native Kazakh speaker revealed no correction to the Kazakh text, but the portrait lens did not react to a held finger, and my previous school took two to three minutes to find. In the agentic review, I accepted eleven of fourteen findings, corrected two, and rejected R-10 because the "GET … 404" line is a deliberate signature of the frozen design, not a request log.

## 4. Limitations

Some limitations remain: the glass bends the page only in Chromium browsers, while Safari and Firefox get a styled fallback; a visitor without JavaScript does not get past the host's own browser check; scrolling Home is less smooth in a desktop browser without graphics acceleration; and the host re-compresses some of my images. One keyboard test is flaky in Firefox, and the Russian text still waits for my review. These are recorded in the launch document because the brief asks for the hosting limitations at launch, and each row says how the limit was found, who notices it and what could be done later.

## 5. Next improvement

If I continued this project, my first improvement would be to fix what the user test found, the lens on touch screens and the hard-to-find school, because they are the problems a real visitor ran into that are still open. The main lesson I take from this is to test on the real host early: the probe that would have caught the Web3Forms block was planned and never run.
