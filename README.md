# Tevy Bong portfolio

A static Astro site for product case studies, experience, independent experiments, and future editorial work. Source for the site lives in `src/`. GitHub Pages serves the compiled release from the root of `master`. Edit the source and rebuild before making a release.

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
- Replace the public résumé PDF in `public/docs/` when an updated version is ready. The homepage résumé button leads to the contact page, where the last row opens the PDF URL from `src/site.ts`. Keep the public copy to one page and omit the phone number.

## Pages release

GitHub Pages uses **Deploy from a branch**, with `master` and `/ (root)` selected. After reviewing a change, run `npm ci` and `npm run build` using Node.js 24. Copy the contents of `dist/` to the repository root in the release commit, retaining `.nojekyll` so Pages serves Astro assets under `/_astro/`. Commit the source and matching output together on `master`. Verify the production homepage, sitemap, and the historical `/index.html`, `/generic.html`, and `/elements.html` URLs after Pages deploys.

The Portfolio workflow also builds pull requests. The manual Actions deployment path is available if the repository is later configured to use **GitHub Actions** as its Pages source.

## Editorial items to confirm

- Fidelity case-specific decision, outcome, and public disclosure clearance for any scale figures.
- Taro role and operating timeline, MVP maturity, and original artifacts approved for publication.
- Ada IQ title wording across the résumé and LinkedIn. The public case uses the supplied résumé title and dates shared by both documents.
- Dataset methodology for the complaints dashboard and exact interpretation of NIST's reported accuracy figure before citing it.
- Approval for any portrait or additional original artifacts.
