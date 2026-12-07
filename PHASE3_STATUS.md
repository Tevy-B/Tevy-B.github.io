# Phase III status

**Deadline:** December 13, 2026
**Current milestone:** 2B — professional wording and privacy cleanup ready for review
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

## Milestone 2B

- The homepage Résumé CTA opens the current PDF directly. Let’s Connect still lists the same PDF after the contact links.
- The résumé uses approved wording that places the $1.7T+ figure at Fidelity’s business level. The Fidelity case cites Crane Data’s July 2026 rankings for $1.724 trillion in money fund assets.
- The Ada IQ case, About page, and résumé use **Technology Consultant (Product Development)**. The supplied résumé documents **Technology Consultant (Contract)**, so the new wording uses the documented title stem and a functional qualifier. Dates and project claims are unchanged.
- The seven legacy PDFs remain removed from the release candidate. No Git history changes.

## Checks and next action

The Astro build passed. Targeted checks covered direct résumé access, the Contact path, source and title consistency, a one-page extractable PDF with no phone number, and the seven legacy 404s in the candidate. Production remains pending approval. Approve deployment before checking the seven live legacy URLs again. Research publication and Anchor AI work are outside this milestone.
