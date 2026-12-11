# Codebook and metric dictionary

| Journey | Includes | Excludes |
|---|---|---|
| Sign-in | Login, authentication, passwords and security verification | General account or app complaints |
| Money movement | Deposits, withdrawals, transfers, bank linking and settlement | Returns, losses and the price of a security |
| Trading | Buying, selling, order entry and execution, including crypto trades | General investing opinions without an order or transaction cue |
| Portfolio visibility | Positions, holdings, balances, charts and watchlists | Trading restrictions with no mention of visibility |
| Support | Customer service, support agents and help channels | Calls to support another company or stock |

Within a clause, rules look for a journey cue and a sentiment cue. Friction includes inability, errors, delay, restrictions and confusion. Praise includes ease, speed, quality and useful capabilities. Broad positive or negative opinions without a journey are unclassified. A review may match both sentiments or several journeys. Ratings define the reporting cohort only. The code in pipeline.py is the executable dictionary.

Context tags distinguish wording about the app or interface from wording about a brokerage policy or service. A clause can receive both. Unclear means neither context cue matched that clause. Context counts overlap and are available separately. They describe wording and cannot establish why an issue occurred. A word-level match can miss implied meaning or associate a cue with the wrong journey.

| Measure | Numerator | Denominator |
|---|---|---|
| Written reviews analyzed | Distinct valid review IDs | — |
| Rating share | Distinct IDs at a given star rating | All distinct written reviews in selection |
| 1–2-star share | Distinct IDs rated 1 or 2 | All distinct written reviews in selection |
| Friction share by journey | Distinct 1–2-star IDs tagged friction for that journey | All distinct 1–2-star written reviews in selection |
| Praise share by journey | Distinct 4–5-star IDs tagged praise for that journey | All distinct 4–5-star written reviews in selection |
| Monthly volume | Distinct IDs in a calendar month | — |

Multi-label shares can sum above 100%. Rates use summed counts divided by summed denominators across selected months. Three-star reviews count toward ratings and volume. Monthly rates with fewer than 30 written reviews are suppressed. A zero denominator yields an undefined share. The dashboard rounds shares for display after calculation.

The January drill-down uses daily distinct written review counts, daily 1–2-star counts, and daily counts of those reviews coded for trading friction. January 28–31 is an exploratory window identified after inspecting daily volume. Rating mix uses all written reviews in each month. The friction heatmap uses monthly 1–2-star denominators and suppresses cells below 30 reviews. Trading context shares use low-rated reviews coded for trading friction as the denominator. Context labels can overlap within a review.
