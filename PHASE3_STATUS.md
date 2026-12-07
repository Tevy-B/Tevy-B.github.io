# Phase III status

**Deadline:** December 13, 2026  
**Current milestone:** 1 — targeted audit complete, awaiting instruction for milestone 2  
**Production baseline:** `master` at `a7dc9a7`

## Completed and verified

- Reviewed the homepage, About, Contact, shared navigation, content collections, Anchor AI assets, and GitHub Pages release configuration.
- Verified 22 live responses against the release, including selected work, contact, the current PDF, legacy routes, and older PDFs. The homepage résumé link leads to Contact, where the current PDF is the last contact option. The current PDF is one page and omits the phone number.
- Validated all 12 Anchor AI synthetic scenarios with the existing evaluator. The live demonstration is scripted and reports no model results.
- Verified Pages reports a built site from the root of `master`. Keep the static release procedure and existing URLs.

## Findings by priority

- **Critical · Privacy:** Seven legacy résumé PDFs remain publicly reachable by direct URL and contain a phone number. A separately approved cleanup should address the served files and preserve recruiter-facing access to the current résumé. Removing served copies does not remove Git history.
- **Critical · Claims:** The public résumé contains the previously supplied $1.7T+ AUM claim. The exact amount, scope, and as-of date still lack independent verification in available materials. Obtain a dated source or approve revised wording. Ada IQ's title is consistent across the public site and résumé, but differs from the supplied LinkedIn export. Confirm preferred official wording.
- **High value · Evidence:** Fidelity describes responsibilities and release practices. The biggest improvement would be one approved decision, trade-off, and observed result. Taro already has an annotated prototype and a proposed pilot. It needs only a verified historical discovery-to-scope example if available.
- **High value · Reuse:** Astro's existing work and article collections cover case-study presentation and static Insights publishing. Insights is in development with draft gating. Anchor AI already has a scenario selector and local evaluation harness. No framework, backend, or infrastructure change is needed.
- **Optional:** New artwork, section redesigns, and template polish. Defer.

## Relevant files

`src/pages/index.astro`, `src/pages/about/index.astro`, `src/pages/contact/index.astro`, `src/site.ts`, `src/content.config.ts`, `src/components/CaseStudy.astro`, `src/pages/insights/`, `src/pages/lab/anchor-ai/index.astro`, `scripts/anchor/`, `README.md`, `.github/workflows/portfolio.yml`.

## Pending and next action

1. **Milestone 2:** Apply approved résumé or biography updates, agree on dated AUM wording and Ada IQ title, and obtain scope approval for legacy résumé handling.
2. **Milestone 3:** Add one supplied, approved article to the existing Insights collection.
3. **Milestone 4:** Extend the existing Anchor AI demo only after requirements and criteria are approved.
4. **Milestone 5:** Update Fidelity first and Taro second if new evidence supports changes. Limit the scope to two cases unless a third has stronger evidence.
5. **Milestone 6:** Run one production build and focused browser QA for the completed changes. Deploy with approval.

Milestone 1 changed this status file only. No fresh build or full accessibility rerun was needed for the read-only site audit.
