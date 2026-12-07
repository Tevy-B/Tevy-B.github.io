# Phase III status

**Deadline:** December 13, 2026
**Current milestone:** 2A — privacy cleanup prepared for review
**Production baseline:** `master` at `a7dc9a7`

## Completed

Removed the seven legacy résumé PDFs from the review branch’s GitHub Pages root. They were already absent from `public/docs/`, so the Astro source and current résumé links need no changes. No site-internal references to the retired filenames were found. The current one-page résumé remains at `/docs/Tevy-Bong-Product-Management-Resume.pdf`.

## Retired paths

These paths should return HTTP 404 after the cleanup reaches production. Spaces are URL-encoded below.

- `/docs/SB%20Resume%20Summer%202021%20.pdf`
- `/docs/SB%20Software%20Engineering%20Resume.pdf`
- `/docs/SBONG%20-%20Resume.pdf`
- `/docs/SBong%20Software%20Engineering%20Resume.pdf`
- `/docs/Sethatevy%20Bong%20Resume.pdf`
- `/docs/Sethatevy%20Bong%20WE21%20Resume.pdf`
- `/docs/TB%20Software%20Engineering%20Resume%20-%20wo%20Freelance.pdf`

## Remaining privacy risks

Production still serves the legacy PDFs until the branch cleanup is released. After approval and deployment, verify seven 404 responses and that Let’s Connect still links to a working current PDF. Git history, older branches, and cached or downloaded copies may retain the retired files. No history rewrite was performed.

## Claims awaiting approval

- **Fidelity AUM:** Current résumé, page 1 under Fidelity, in the matching `public/docs/` and Pages-root `docs/` PDF copies. Existing phrase: “over $1.7T in assets under management.” Option A: “Build and analyze systems that support Fidelity’s day-to-day money market trading and cash-management workflows.” Option B: retain a verified scope and date as business context once a dated source supports them.
- **Ada IQ title:** `src/content/work/ada-iq.md`, `src/pages/about/index.astro`, their published HTML, and page 1 of the current résumé. The portfolio and résumé use “Technology Consultant (Contract).” The supplied LinkedIn export uses “Technical Product Consultant.” Confirm which title to use consistently and whether the contract qualifier should be retained.

Both claims were left as written.

## Checks and next action

Targeted local HTTP checks produced 404 for all seven retired paths and 200 for the current PDF. Verified the current PDF copies and the homepage-to-Contact résumé path. Production is pending approval. Next, approve the privacy release and confirm claim wording before any résumé or biography revision.
