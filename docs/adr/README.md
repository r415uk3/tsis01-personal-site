# Architecture decision records

One file per decision that had a real alternative. Each record gives the context, the
options, the decision, and what it costs.

| ADR | Decision | Status |
|---|---|---|
| [ADR-001](ADR-001-prerendered-pages-per-language.md) | Pages are written once per language at build time, not translated in the browser | Accepted in the brief; confirmed 2026-12-04 |
| [ADR-002](ADR-002-hand-written-build-script.md) | The build is a small hand-written Node script, not a static site generator | Accepted in the brief; confirmed 2026-12-04 |
| [ADR-003](ADR-003-visual-direction.md) | Visual direction: prototype B (Swiss grid), tailored with elements of C, E and A, with a dark theme and glass on the floating controls; the portrait as a halftone with a glass lens; Rubik 900 for the name and the year numerals, Golos Text for the rest | Accepted by the author on 2026-12-05 (self-review CP-5). The design is frozen: further changes only as small polish in Iteration 2 |
| [ADR-004](ADR-004-contact-form-service.md) | The contact form sends its message through a third-party form service (Formspree since 2026-12-06; first Web3Forms, which refused this host's address); no PHP, no MySQL and no secret on the host | Accepted: approach decided by the author on 2026-12-05; the service holds only if probe check 10 passes. Replaces the proposal of 2026-12-04 to store messages in MySQL |
