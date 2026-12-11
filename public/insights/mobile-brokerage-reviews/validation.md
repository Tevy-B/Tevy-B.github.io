# Label validation

Manually read the text of 40 real reviews, eight per star rating, from one app. The seeded sample was selected before comparing predictions with manual journey–sentiment labels. Generic sentiment without an in-scope journey was left unclassified. A second seeded sample of 20 reviews, four per star rating, was read and coded as a holdout. The benchmark uses ordinal positions and contains no review text or identifiers.

| Sample and rules | Reviews | Matching labels | Extra labels | Missed labels | Exact review matches |
|---|---:|---:|---:|---:|---:|
| Development, MVP v1 | 40 | 7 | 0 | 19 | 22 |
| Development, revised | 40 | 17 | 0 | 9 | 31 |
| Holdout, revised | 20 | 2 | 1 | 7 | 13 |

The first pass missed wording about canceled purchases, trading interruptions, order-entry difficulty and verification email failures. Edits added cues for those patterns, plus comparative praise and explicit feature benefits. Holdout misses included implied restrictions, slow support and portfolio feature gaps. One positive cue was attached to a pending-deposit complaint. The low holdout recall (2 of 9 manual labels) means the chart rates measure explicit rule matches and may undercount journeys unevenly. The small, rating-balanced samples are diagnostic and should not be reweighted into a population accuracy estimate.

Context was spot-checked qualitatively. Explicit restrictions are brokerage-policy cues, and interface and crash language are app-usability cues. Generic support can be identified as a journey even when the underlying reason is unknown. Context tags were excluded from quantitative validation and must be read as exploratory wording cues.

A single reviewer produced the reference labels. The archive covers Robinhood only, so no cross-app validation was possible. The source review and the pipeline number reproduce each ordinal in the benchmark.
