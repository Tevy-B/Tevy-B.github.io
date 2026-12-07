# Tevy Bong portfolio

A static Astro site for product case studies, experience, independent experiments, and future editorial work. Source for the redesign lives in `src/`. The original template files remain at the repository root so the existing branch-based publishing setup can continue serving its current content until an approved Pages cutover.

## Local preview

Use Node.js 24.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. To check the deployable output, run `npm run build` followed by `npm run preview`. The build writes to `dist/`.

## Publishing content

- Add a Markdown file to `src/content/work/` for a case study. Its filename becomes the URL under `/work/`. Copy the frontmatter from a neighboring entry and assign a unique `order`. The first three selected cases appear as homepage cards and the next two as text links. Set `archived: true` for supporting work under `/archive/`, with a separate display order. Use `tools` for verified methods and technologies and `artifact` for an original image with alt text, dimensions, and a caption.
- Give each case a clear problem, your role, the decisions or trade-offs you can document, and actual outcomes. Label future experiments as proposals. Add an `evidence` link only for an artifact cleared for public sharing.
- Add a page under `src/pages/insights/` when an article is ready and link it from its index. Update the lab index when an experiment changes stage.
- Put web-ready assets in `public/media/`. The included Instrument Serif font files are licensed under the SIL Open Font License.
- To add a cleared résumé, place the approved PDF in `public/docs/` and replace the résumé request link in the contact page with a descriptive PDF link. The site currently sends a résumé request by email.

## Pages release

This branch is intended for review. The workflow builds pull requests to `master`. After approval and merge, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** and manually run **Portfolio** on `master`. The workflow permits a Pages deployment only for a manual run on `master`. Verify the production domain and the historical `/index.html`, `/generic.html`, and `/elements.html` URLs after deployment.

## Editorial items to confirm

- Fidelity case-specific decision, outcome, and public disclosure clearance for any scale figures.
- Taro role and operating timeline, MVP maturity, and original artifacts approved for publication.
- Ada IQ title wording across the résumé and LinkedIn. The public case uses the supplied résumé title and dates shared by both documents.
- Dataset methodology for the complaints dashboard and exact interpretation of NIST's reported accuracy figure before citing it.
- Approval for the résumé PDF and any portrait or additional original artifacts.
