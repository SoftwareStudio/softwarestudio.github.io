---
description: Modernise a legacy .NET or database application in stages, with dependency mapping, data reconciliation, rollback planning and operational checks.
---

# Legacy software modernisation

A system can be expensive to change and still contain years of useful business rules. We identify which parts need replacing and which can keep running while the team moves to a new application or cloud platform.

## Start with a dependency map

Trace one transaction through the website, APIs, database, scheduled tasks and reports. Check the month-end exports that a short demonstration might miss. This gives the team a list of consumers to test before changing a table or endpoint.

## Move a small part first

A read-only report is a useful candidate. Run it against both systems and investigate differences in totals, date boundaries and cancelled records. Move writes only when the team has agreed who owns each record and how to handle changes made during a rollback.

## Rehearse the switch back

Imagine moving an [HR onboarding form](/industries/hr.md) on Monday. By lunchtime, staff have entered three new starters and corrected two start dates. If the team restores Friday’s database, all five changes disappear.

In a rehearsal, record the five changes, switch back to the old form and ask HR to confirm the details it displays. Check that replaying a start date correction won’t send a second equipment request. Keep the old route available until the team can account for each change.

[Read the .NET migration checklist](/blog/dotnet-migration.md) · [Compare cloud options](/services/cloud-architecture.md)
