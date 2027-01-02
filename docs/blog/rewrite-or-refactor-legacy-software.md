---
title: "Should you rewrite or refactor your legacy software?"
seoTitle: Legacy Software — Rewrite or Refactor?
description: Compare refactoring, partial replacement and a rewrite. See how we cut a two-day release to under five minutes while keeping Web Forms.
date: "2027-01-02"
topic: Software strategy
---

# Should you rewrite or refactor your legacy software?

If the system still does the right job but every change takes too long, ask the team to show what makes one change difficult. Refactoring is a good candidate when the team can improve the code while preserving the behaviour you rely on. A rewrite deserves serious consideration when the business needs a different way of working and the existing design prevents it across most of the product.

There is a third option. You may be able to replace the part that limits growth and keep everything else.

## When a two-day release took less than five minutes

We’ve advised clients to keep working software when a smaller investment could remove the delay. On one project, deploying the application took two days. As the customer base grew, the business needed more people to manage releases.

We kept Web Forms in charge of sign-in. After authentication it handed work to a microservice and a separately built part of the interface, called a microfrontend. That gave us a smaller unit to change and test. [See how we migrate one Web Forms screen at a time](/blog/modernise-aspnet-web-forms.md).

We automated the release with GitHub Actions, using SSH and FTPS for deployment. The pipeline increased the version number, deployed the API and interface to staging, ran tests against prepared sample records and rolled the release out to ten live servers. **The whole run took under five minutes.**

Release time and release frequency answer different questions. Across our work introducing modern front-end tooling and automated builds, we’ve seen teams increase delivery frequency by 200–400%. That measure counts how often changes ship. The five-minute figure measures one project’s deployment process. Neither predicts what another team will achieve.

Before budgeting for a rewrite, take your last release and separate the time spent changing code from the time spent waiting, testing and deploying. If most of the delay comes after the code is ready, ask for a proposal to automate one release first.

## Start with the last change you postponed

Imagine a hire business opening a second depot. The current system assumes all equipment leaves from one address. Customers now need to collect at one depot and return at another.

Ask the team to follow one item from reservation to return. Where does the software decide whether that item is available for tomorrow’s booking?

- **The rule is copied into several screens.** If the records already show each item’s location, the team could bring the existing availability checks together, verify the old results and then add the new rule. The first step is refactoring. The second changes what the product can do.
- **The stock system holds only a company-wide total.** A new stock component could track movements by item and depot. The booking system could ask it about availability while customer records and invoicing stay where they are.
- **Every part of the product assumes one depot.** Pricing, customer contracts, dispatch, stock and financial reporting may all need to change. Compare a broader rebuild with buying a product that already supports multiple depots.

The age of the software is identical in all three cases. The evidence behind the investment decision is different.

## Ask for three comparable proposals

Give each supplier the same acceptance test. An item collected at depot A and returned to depot B must be available once at B and unavailable at A. The original invoice must still show where the customer collected it.

Ask each team to show the following in its proposal.

| Question | Why the answer matters |
| --- | --- |
| When can the second depot take its first booking? | A smaller release may let the business start trading sooner. |
| Who supports the current software during the project? | Changes to the old system can affect work already completed in the new one. |
| Which records will move, and which will remain available in an archive? | Importing ten years of history is a different job from moving open bookings. |
| What can we stop paying for after each stage? | Running two systems can extend hosting, licence and support costs. |
| What happens if we stop after the first stage? | The answer tells you whether the work has value on its own. |

For a worked comparison of initial and recurring costs, see [how to compare bespoke software quotes](/blog/bespoke-software-development-cost.md).

## When is a staged replacement a poor fit?

A staged migration needs a clear way to decide which system owns each change. If two applications can independently promise the same item to different customers, the team has to solve that problem before opening the second depot.

[Microsoft’s guidance on gradual replacement](https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig) describes how to move work behind a common entry point. That approach adds a temporary layer to maintain. For a small, self-contained application that can be replaced and tested in one short release, the extra work may be hard to justify.

## What would change your mind?

Before approving a full rewrite, commission a small investigation of the hardest assumption. In the depot example, ask the team to prove it can reconstruct the location of one returned item from existing records. If the location was never recorded, a new application cannot recreate it either. The budget may need to include a physical stock check.

Write the decision down in one paragraph. State the business change, the evidence for the chosen option, the biggest unresolved risk and the point at which you would reconsider. That gives the next project review a question it can answer.

[Discuss a phased modernisation](/services/legacy-modernisation.md) with the change your team has postponed. If you already have a rewrite proposal and want a second opinion, [request an independent software audit](/services/software-audit.md).
