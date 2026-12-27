---
quickLink:
  label: See the four-screen redesign and MVP trade-off
  heading: Retrospective redesign
evidenceSummary:
  contribution: "Conducted discovery, developed pricing assumptions, and prototyped customer and vendor journeys."
  observed: "Marketplace concept, Figma flows, and MVP plan. Smith College reported the team’s 2021 Grinspoon Concept Award."
order: 2
name: Taro Food Delivery
title: Designing a marketplace for informal food vendors
description: A two-sided marketplace concept for Phnom Penh, with a retrospective prototype that explores where vendor confirmation belongs in the pickup flow.
category: Zero-to-one product
role: Product strategy and prototyping
stage: Marketplace concept and MVP development
tools: [Figma, Customer interviews, Competitive analysis, Financial forecasting]
motif: marketplace
evidence:
  label: Smith College coverage
  href: https://www.smith.edu/news-events/news/capturing-smiths-entrepreneurial-spirit
---

## Retrospective redesign

**The decision:** Require vendor confirmation before a customer treats pickup as booked. This adds a step but gives vendors time to check stock and avoids sending customers to pick up an order the kitchen cannot fulfill.

The original customer mockup included onboarding, a cart, and checkout. The redesign explores an alternative within that ordering flow. It shows a pickup request as pending and keeps payment out of the prototype. The vendor, menu, prices, pickup times, and food imagery are illustrative.

<div class="taro-flow taro-flow-grid">
  <figure>
    <img src="/media/taro-redesign-1.webp" width="390" height="820" loading="lazy" alt="A kitchen taking requests today." />
    <figcaption><strong>Discover</strong><br />Show availability before a customer spends time browsing.</figcaption>
  </figure>
  <figure>
    <img src="/media/taro-redesign-2.webp" width="390" height="820" loading="lazy" alt="A fictional menu and estimated prices in Cambodian riel." />
    <figcaption><strong>Vendor menu</strong><br />Make the offered items and their prices clear before review.</figcaption>
  </figure>
  <figure>
    <img src="/media/taro-redesign-3.webp" width="390" height="820" loading="lazy" alt="An itemized total and pickup window awaiting confirmation." />
    <figcaption><strong>Review request</strong><br />Show the estimated total and pickup window before the customer submits.</figcaption>
  </figure>
  <figure>
    <img src="/media/taro-redesign-4.webp" width="390" height="820" loading="lazy" alt="A request marked pending. No payment has been taken." />
    <figcaption><strong>Pending confirmation</strong><br />Use a separate status so sending a request cannot be mistaken for booking pickup.</figcaption>
  </figure>
</div>

### Customer and vendor journey

| Stage | Customer experience | Vendor operation |
| --- | --- | --- |
| Discover | Find a nearby kitchen taking requests today. | Set an availability window or pause requests when busy. |
| Check menu | Check available items, estimated total, and pickup expectations. | Maintain a small editable menu for the current window. |
| Request | Send the request and see that it is pending. | Check stock and accept, decline, or propose a change. |
| Confirm | See the confirmed items and pickup time, or decide whether to accept a change. | Commit to a specific order and pickup window. |
| Pick up | Arrive within the confirmed window. | Hand off the order and record completion. |

The trade-off is an extra confirmation step for customers and vendors. In a pilot, I’d check whether it prevents more wasted trips than it causes abandoned requests.

### MVP options to compare

| Option | What it would teach | Vendor effort | Operating cost |
| --- | --- | --- | --- |
| Vendor directory | Whether customers search for nearby independent kitchens. | Update listings. | Low. No order coordination. |
| Manually coordinated pickup requests | Whether customers will request an order and vendors can confirm it during service. | Check stock and respond to each request. | Manual coordination and missed-request follow-up. |
| Marketplace with payments and delivery | Whether customers value integrated delivery and will pay for it. | Manage orders under delivery deadlines. | Payments, dispatch, refunds, and ongoing support. |

**Proposed first test:** Run a small pickup pilot. A directory is enough if customers mainly want to discover vendors and can arrange pickup independently. If customers repeatedly abandon pickup because they need delivery, test that demand separately after vendors can reliably fulfill requests.

### Proposed pilot measures

| Measure | Definition | Decision it informs |
| --- | --- | --- |
| Confirmation rate | Confirmed requests ÷ submitted requests, including declined and expired requests in the denominator. | Whether to improve availability information or how requests reach vendors. |
| Pickup completion | Completed pickups ÷ confirmed requests. | Whether customers have enough clarity about timing and handoff. |
| Response time | Median time from request to first vendor response, with unanswered requests tracked separately. | Whether manual coordination fits the service window. |
| Vendor effort | Median active handling minutes per reviewed request, including requests that are declined. | Whether the workflow is manageable during service and which step to simplify. |

These measures would be collected in a pilot. The retrospective prototype has no observed results for them.

## Original concept and competition

Taro explored how a digital marketplace could help informal food vendors in Phnom Penh reach customers online. The concept had to address the needs of both vendors and customers, with a pricing model and operating assumptions that could support the service.

## Discovery and scope

I conducted customer discovery interviews and used market and competitor research to inform the concept. I worked on pricing and financial forecasts, translated needs into product requirements and MVP priorities, and created interactive Figma prototypes of vendor and customer workflows.

## Technical approach

I used Figma to prototype the marketplace from both sides. The flows showed how a customer would find a vendor and how a vendor would participate in the service. I paired the prototypes with requirements and a feature backlog so the team could discuss the minimum workflow needed for an MVP alongside pricing and operating assumptions.

## From prototype to pitch

I coordinated product and technical work and presented strategy, forecasts, and implementation plans to judges. Smith College recognized Taro’s team with a 2021 Grinspoon Concept Award. The outputs of this work included a marketplace concept, prototype flows, and an MVP plan.
