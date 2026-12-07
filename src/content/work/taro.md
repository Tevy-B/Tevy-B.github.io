---
evidenceSummary:
  contribution: "Conducted discovery, developed pricing assumptions, and prototyped customer and vendor journeys."
  observed: "Marketplace concept, Figma flows, and MVP plan. Smith College reported the team’s 2021 Grinspoon Concept Award."
order: 2
name: Taro Food Delivery
title: Designing a marketplace for informal food vendors
description: Using customer interviews, market research, and prototyping to shape a food delivery concept for Phnom Penh.
category: Zero-to-one product
role: Product strategy and prototyping
stage: Marketplace concept and MVP development
tools: [Figma, Customer interviews, Competitive analysis, Financial forecasting]
motif: marketplace
evidence:
  label: Smith College coverage
  href: https://www.smith.edu/news-events/news/capturing-smiths-entrepreneurial-spirit
---

## The opportunity

Taro explored how a digital marketplace could help informal food vendors in Phnom Penh reach customers online. The concept had to address the needs of both vendors and customers, with a pricing model and operating assumptions that could support the service.

## Discovery and scope

I conducted customer discovery interviews and used market and competitor research to inform the concept. I worked on pricing and financial forecasts, translated needs into product requirements and MVP priorities, and created interactive Figma prototypes of vendor and customer workflows.

## Technical approach

I used Figma to prototype the marketplace from both sides. The flows showed how a customer would find a vendor and how a vendor would participate in the service. I paired the prototypes with requirements and a feature backlog so the team could discuss the minimum workflow needed for an MVP alongside pricing and operating assumptions.

## From prototype to pitch

I coordinated product and technical work and presented strategy, forecasts, and implementation plans to judges. Smith College recognized Taro’s team with a 2021 Grinspoon Concept Award. The outputs of this work included a marketplace concept, prototype flows, and an MVP plan.

## What I would test next

I would run a small pilot focused on whether vendors can list food and handle incoming orders during normal operations. Order completion, vendor effort, and repeat use would help determine which parts of the service to invest in next.

## Retrospective redesign: a request before a commitment

The original customer mockup included onboarding, a cart, and checkout. The redesign keeps the core ordering flow and asks a sharper product question: how can a customer tell whether a small vendor has actually accepted an order?

The proposed prototype lets someone browse a kitchen, preview the menu, review a pickup request, and see its pending state. Vendor confirmation is a distinct step. The kitchen, menu, prices, and timing are fictional examples. This redesign is a new design exercise based on the original Taro concept.

<figure class="taro-flow">
  <div class="taro-flow-grid">
    <img src="/media/taro-redesign-1.webp" width="390" height="820" loading="lazy" alt="Discover screen showing a fictional Phnom Penh kitchen that is taking orders." />
    <img src="/media/taro-redesign-2.webp" width="390" height="820" loading="lazy" alt="Kitchen menu with dishes, prices in Cambodian riel, and a link to review the order." />
    <img src="/media/taro-redesign-3.webp" width="390" height="820" loading="lazy" alt="Review screen with an itemized estimated total and a pickup window subject to confirmation." />
    <img src="/media/taro-redesign-4.webp" width="390" height="820" loading="lazy" alt="Request sent screen marked pending confirmation, with no payment taken." />
  </div>
  <figcaption>Retrospective Figma prototype. Vendor, menu, prices, pickup times, and food imagery are illustrative.</figcaption>
</figure>

### Customer and vendor journey

| Stage | Customer experience | Vendor operation |
| --- | --- | --- |
| Browse | See whether the kitchen is taking requests today. | Set an availability window and pause requests when busy. |
| Review | Check items, estimated total, and pickup expectations. | Maintain a small editable menu for the current window. |
| Request | Send the request and see that it is pending. | Check stock and accept, decline, or propose a change. |
| Confirm | See the confirmed items and pickup time, or decide whether to accept a change. | Publish the commitment the kitchen can fulfill. |

The trade-off is an extra confirmation step for customers and vendors. In a pilot, I’d check whether it prevents more wasted trips than it causes abandoned requests.

### MVP options

| Option | What it would teach | Operational cost |
| --- | --- | --- |
| Vendor directory | Whether customers search for nearby independent kitchens. | Keep listings accurate. Limited evidence about order completion. |
| Manually coordinated pickup requests | Whether customers will request an order and vendors can confirm it during service. | Vendor or coordinator time per request. |
| Marketplace with payments and delivery | Whether customers value integrated delivery and will pay for it. | Payments, dispatch, refunds, and support before supply reliability is established. |

**Proposed first test:** Start with manually coordinated pickup requests. Compare the share of submitted requests that are confirmed, the share of confirmed orders picked up, and the median time and vendor effort to respond. Ask vendors why requests were declined or missed. A pilot would establish useful thresholds and inform whether delivery or integrated payments deserve investment.
