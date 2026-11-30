# Stage 7 acceptance plan
Local and CI only. No production access.
- Stage 4: Chromium 390 and 1280 smoke passed at 46c126d, run 46400321882. Populated comparison requires isolated fixtures and approved real data before launch.
- Stage 5: consent default, opt-in, reload, revoke, reload, clear; both viewport sizes; legal notice navigation; no provider requests. Browser gate open.
- Stage 6: normalized registry validation, planner and emulator passed at a7a2efb, run 46400442054. Test inactive versions, private records and client write denial. Actual snapshot integrity and atomic rollback execution remain unimplemented.
- Stage 7: isolated populated fixtures, search/filter/ranking/compare, unknown fields, accessibility, mobile/desktop, Firefox/WebKit, network errors, consent and no tracking, source attribution, import rejection and rollback integrity.
- Release blockers: zero approved production vehicles, legal/operator approval, production infrastructure approval, full QA and owner sign-off.
- Never merge to main or deploy as part of this plan.
