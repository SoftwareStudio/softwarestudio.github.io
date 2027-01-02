---
title: "How do you modernise ASP.NET Web Forms while customers keep working?"
seoTitle: Modernising ASP.NET Web Forms in Stages
description: See how we introduced Vue alongside ASP.NET Web Forms with shared sign-in and data. Try a booking change to test pricing, permissions and rollback.
date: "2027-01-02"
topic: .NET migration
---

# How do you modernise ASP.NET Web Forms while customers keep working?

Pick one screen that users want to change. Keep their sign-in and the records they already rely on. Give them a way to try the new screen while the old one is still available.

## How we introduced Vue alongside Web Forms

We’ve migrated applications one screen at a time. Web Forms continued to authenticate users, and both versions shared the same database. We exposed the existing business functions through an API and built a Vue interface alongside the original screen. That let users try the new workflow on familiar records and tell us where it slowed them down.

We ask the people doing the job which step they most want to change. Then we ask the product owner which result matters most. When those answers agree, we can usually move that feature across quickly. When they differ, watching someone complete the task often explains why. A dispatcher might ask for a quicker date picker when the real delay is waiting for a manager to confirm the new price.

For the new screens we’ve used TypeScript with Vite and, on some projects, Vite Plus. The team can build and test a new interface without having to convert every Web Forms page first.

Here’s how we’d apply that approach to a booking amendment.

## Find the rule behind the Save button

Imagine a dispatcher moves a Friday delivery to Saturday. New orders attract a weekend surcharge. Existing customers who booked before a price change keep their original rate.

In a Web Forms application, the screen might read the original quote when the page loads, calculate the surcharge in a button handler and ask a database procedure to save the total. A separate overnight job may send that total to accounts.

Ask a developer and a product owner to trace one amendment together. Get them to agree which date determines the price, who can waive the charge and what happens if another person has already changed the booking. Record the answers as examples that both applications must pass.

| Test booking | Expected result |
| --- | --- |
| A customer on the previous rate changes to Saturday | The agreed rate survives the change. |
| A new booking moves to Saturday | The surcharge appears once, even after a second save. |
| Dispatch opens an order that accounts then cancels | The old screen cannot bring the cancelled order back to life. |

These rules are illustrative. Your staff may have a different answer for each row. Resolve disagreements before treating the old system’s behaviour as the specification.

## Separate the calculation from the screen

First, give the pricing calculation explicit inputs such as the original booking date, delivery date and contract. Check that the existing Web Forms screen still produces the agreed totals after that change.

Next, test the proposed .NET calculation against the same examples without saving a second amendment. Compare the reason for the price as well as the amount. A waived surcharge and a customer entitled to the old price might both show £0 today but behave differently on the next amendment.

If you need a lower-risk place to practise comparing results, [start with a read-only report](/blog/dotnet-migration.md).

## Run the old and new pages side by side

[Microsoft’s incremental migration guide](https://learn.microsoft.com/en-us/aspnet/core/migration/fx-to-core/start) describes running an ASP.NET Core application alongside the existing .NET Framework application. A reverse proxy can route requests for pages that have yet to move back to the original system.

For a pilot, give a small group of dispatchers the new amendment page. Keep the original booking list and invoice screens available. Before going live, demonstrate the full round trip.

1. Sign in through the usual route and open a booking from the existing list.
2. Check that the new page recognises the same user, business account and permissions. Try a user who can view a price but cannot change it.
3. Save one amendment through a single agreed write path. Return to the old list and reopen the order.
4. Confirm that the invoice and customer message reflect the same amount and that each was generated once.

Agree how to handle a form left open during the switch. A dispatcher who started in the old application should either finish there or be asked to reload safely before saving.

## Rehearse the way back

In a test environment, save a Saturday amendment through the new page and route the next request back to Web Forms. Can the original page read the revised date, explain the price and make another valid change? If it drops the pricing reason on the next save, switching the route back is only a partial recovery.

Before widening the pilot, record the release versions, test cases, outstanding differences and who can pause the rollout. Keep those notes with the code so the next developer can repeat the checks.

[Talk to our .NET development team](/services/dotnet-development.md) about a screen that has become difficult to change. If you are still deciding how much of the application to keep, [compare refactoring with a rewrite](/blog/rewrite-or-refactor-legacy-software.md).
