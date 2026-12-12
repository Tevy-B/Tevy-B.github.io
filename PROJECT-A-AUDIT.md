# Project A redesign audit

## Checkpoint

Local Git tag `project-a-v1` records the prior portfolio release. Signed-out desktop and phone captures document the case study and dashboard before redesign.

## Round 1 · Data and presentation

- Reran the existing Python/DuckDB pipeline offline against the pinned replication inputs. Compared its JSON byte for byte with the portfolio copy. The pipeline checks quit rates against Nature Figure 2 and survey estimates against Extended Data Table 2.
- Reconciled the displayed 4.80% and 7.20% with 38/792 and 59/820 and the −2.40 percentage-point gap. Checked the four paired means, published quit-rate interval, survey intervals, twelve subgroup rates, and observed/assigned coverage.
- Replaced fixed count histograms with a four-item selector and shares of valid responses per group. Fixed the initial changing vertical scale so comparisons across selections use a common scale. Compared all 88 bin encodings with the pipeline and verified both groups appear on every selection.
- Replaced the repeated coverage blocks with a single survey comparison after verifying identical valid counts for all four items. The individual outcome counts remain in the data table.

## Round 2 · Responsive layout and interactions

- Inspected 1440 px and 390 px captures. Moved the case study’s preview and primary action ahead of the narrative so readers can reach the dashboard immediately. Used the portfolio’s Instrument Serif assets, forest and ivory surfaces, lime accents, and distinctive patterned office marks.
- Reran Chromium checks at 1440, 768, 390 and 320 px. Checked chart geometry against aggregates, keyboard selection, data-table disclosure, and horizontal overflow. Verified the case study button, live JSON download and responsive report in signed-out contexts after publishing.
- The existing Tableau workbook opened signed out with all three worksheets. Web authoring requires account access, and the browser session was signed out. No revised Tableau Overview was published or audited.
