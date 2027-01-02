---
seoTitle: Legacy Software Modernisation UK
description: Replace ageing business software one workflow at a time. Plan a parallel run, reconcile data and rehearse rollback to minimise disruption to day-to-day operations.
enquiry: Which part of your system has to keep running during the move?
---

# Legacy software modernisation without stopping operations

When a booking system needs replacing, customers still need to place orders and finance still needs to close the month. We help UK and US teams move one workflow at a time, test it alongside the old system and rehearse switching back before staff depend on it.

## Do you need a new system or help with the one you have?

If your supplier has left and the next release is uncertain, start with [legacy software support](/services/legacy-software-support.md). If a platform limit is blocking a change, we can isolate the affected component, estimate that stage separately and agree the pace of the work around your budget.

Use [one postponed change to compare a rewrite, refactoring and partial replacement](/blog/rewrite-or-refactor-legacy-software.md) before committing to a rebuild.

## When an old application becomes a business risk

Sometimes the problem is a single application that only runs on an old front-desk PC or Windows server. Updating the operating system without checking the application can break access to years of records or a critical workflow.

- Microsoft lists 12 January 2027 as the end of extended support for [Windows Server 2016](https://learn.microsoft.com/en-gb/lifecycle/products/windows-server-2016). [Check whether you need a server move or an application rewrite](/blog/windows-server-2016-end-of-support.md).
- Standard support for Windows 10 version 22H2 ended on 14 October 2025. The second year of [commercial Extended Security Updates](https://learn.microsoft.com/en-us/lifecycle/faq/extended-security-updates) began in October 2026.
- Microsoft [Office 2021](https://learn.microsoft.com/en-us/lifecycle/products/office-2021) reached retirement in October 2026. Check any macros, add-ins and document integrations before upgrading.

Check the exact edition and support arrangements with your IT provider. We can test the application on the proposed platform and identify which integrations need to change.

## Start with a dependency map

Trace one transaction through the website, APIs, database, scheduled tasks and reports. Check the month-end exports that a short demonstration might miss. This gives the team a list of consumers to test before changing a table or endpoint.

## Move a small part first

A read-only report is a useful candidate. Run it against both systems and investigate differences in totals, date boundaries and cancelled records. Move writes only when the team has agreed who owns each record and how to handle changes made during a rollback.

For a legacy .NET application, establish a supported target runtime, inventory third-party libraries, identify database and authentication dependencies, and test representative transactions before introducing live traffic. Our [legacy .NET migration checklist](/blog/dotnet-migration.md) explains how to choose that first report.

For an application built with ASP.NET, [follow a Web Forms amendment through a staged migration](/blog/modernise-aspnet-web-forms.md), including the return to the old screen.

## What should a parallel run prove?

Give both versions the same set of orders and compare individual references as well as totals. One missing £50 order and one duplicate £50 order leave the total unchanged. Keep just one system responsible for collecting payment and sending confirmations. Agree who investigates each mismatch before moving the next workflow.

## Rehearse the switch back

Imagine moving an [HR onboarding form](/industries/hr.md) on Monday. By lunchtime, staff have entered three new starters and corrected two start dates. If the team restores Friday’s database, all five changes disappear.

In a rehearsal, record the five changes, switch back to the old form and ask HR to confirm the details it displays. Check that replaying a start date correction won’t send a second equipment request. Keep the old route available until the team can account for each change.

## What to agree before a production release

- **Continuity:** which workflows must remain available, and which can tolerate an agreed short maintenance window?
- **Data:** who owns each record during the parallel run, and how will you reconcile missing or duplicate changes?
- **Acceptance:** which real-world examples and operational measurements must pass before the next phase?
- **Recovery:** when is rollback triggered, who authorises it, and how are transactions preserved?

See our [logistics integration project](/projects/logistics.md) for an example of connecting operational systems, or [compare cloud options](/services/cloud-architecture.md).

## Frequently asked questions

### Can we migrate without downtime?

We aim to keep essential operations running, using parallel systems and gradual cutovers where the architecture permits. Some databases and integrations require a short maintenance window. We agree when a pause is acceptable and test how long it takes before scheduling the switch.

### What should move first?

Choose a small, measurable workflow that exposes important dependencies without changing critical live records. A read-only report or a standalone approval process may be a good candidate.

### Do we need to replace everything at once?

No. A supported integration, a new front end or replacing one ageing module may be enough. We compare options before agreeing a larger rebuild.

### What if the main problem is a spreadsheet?

If Excel controls approvals, job status or shared records, start with our [spreadsheet replacement approach](/services/replace-excel.md).
