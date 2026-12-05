# Architecture decision records

One file per decision that had a real alternative. Each record gives the context, the
options, the decision, and what it costs.

| ADR | Decision | Status |
|---|---|---|
| [ADR-001](ADR-001-prerendered-pages-per-language.md) | Pages are written once per language at build time, not translated in the browser | Accepted in the brief; confirmed 2026-12-04 |
| [ADR-002](ADR-002-hand-written-build-script.md) | The build is a small hand-written Node script, not a static site generator | Accepted in the brief; confirmed 2026-12-04 |
| ADR-003 (`ADR-003-visual-direction.md`, not committed yet) | Visual direction: prototype B (Swiss grid), tailored with elements of C, E and A, with a dark theme and glass on the floating controls | Draft: base chosen by the author on 2026-12-05. The record is committed when the author has reviewed the refined design, chosen the portrait treatment and added his reasons. Until then the material is `docs/design/b-final-brief.md`, `docs/design/variants/b-final/README.md` and `docs/design/reference-13-proposal.md` |
| [ADR-004](ADR-004-contact-form-service.md) | The contact form sends its message through a third-party form service (Web3Forms); no PHP, no MySQL and no secret on the host | Accepted: approach decided by the author on 2026-12-05; the service holds only if probe check 10 passes. Replaces the proposal of 2026-12-04 to store messages in MySQL |
