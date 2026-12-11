---
order: 7
name: Where Mobile Brokerage Customers Get Stuck
title: Finding trading friction in written app reviews
description: An interactive analysis of 138,666 Robinhood reviews, with a daily drill-down into a concentrated feedback surge and hypotheses for the product team.
category: Product analytics
role: Independent data analyst and dashboard designer
stage: Published interactive dashboard
period: January–April 2021 review window
tools: [Python, DuckDB, SQL, JavaScript]
motif: analytics
evidence:
  label: Open the interactive dashboard
  href: /project-b/
evidenceSummary:
  contribution: Built and audited a reproducible review-labeling pipeline and interactive dashboard.
  observed: Trading led coded friction in every month, including after the January review surge.
---

[Explore the interactive dashboard →](/project-b/)

## The question

Which parts of the mobile brokerage journey deserve a closer look? I analyzed written Robinhood U.S. Google Play reviews to compare trading, account access, money movement, portfolio visibility, and support.

## What stood out

Trading was the leading coded friction theme, appearing in 14.3% of low-rated written reviews. January 28–31 generated 95,296 reviews, roughly 69% of the entire four-month sample. Once those dates were removed, 14.5% of the remaining low-rated reviews still matched trading friction. Trading also led coded friction in each of the four months.

## How I would investigate

I would start by comparing mobile order rejection rates by reason and week, then look at support contact within 24 hours of a rejection. Those measures could help distinguish brokerage restrictions, technical failures, and confusion about next steps. Review labels point to questions worth testing. The historical sample and the label rules affect what can be observed.
