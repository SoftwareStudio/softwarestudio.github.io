---
title: "Windows Server 2016 end of support — does your application need a rewrite?"
seoTitle: Windows Server 2016 End of Support Guide
description: Decide whether to move your application, change one dependency or plan a phased replacement. Test a booking, an invoice and a rollback before switching.
date: "2027-01-02"
topic: Legacy software
---

# Windows Server 2016 end of support — does your application need a rewrite?

A server support deadline gives you a reason to check the application. On its own, it tells you very little about the cost of moving it. An old booking site might run on a newer server unchanged, while a small reporting component could hold up the whole move.

Microsoft lists **12 January 2027** as the [end of support for Windows Server 2016](https://learn.microsoft.com/en-gb/lifecycle/products/windows-server-2016). If you need more time, check eligibility for [Extended Security Updates](https://learn.microsoft.com/en-us/windows-server/get-started/extended-security-updates-windows-server-2016) with your provider. These updates cover eligible security fixes. You still need a plan for the application and its suppliers.

## What should you ask your supplier to demonstrate?

Ask for one ordinary working day on a test copy of the proposed server. Use invented customer records, a test payment account and a mailbox that cannot send messages to customers. Keep scheduled jobs isolated from live queues.

For a booking business, the following checks reveal more than a working sign-in screen.

| Try this | Check the result |
| --- | --- |
| Take a booking and change the delivery address | The customer sees the agreed amount and dispatch sees the revised address. |
| Generate the invoice | The PDF opens, has the expected layout and reaches the test mailbox once. |
| Run the overnight export | The job runs under its scheduled account. Its total agrees with the invoice list, including cancellations. |
| Restart the application | Staff can find the same booking and the export does not run twice. |

If the PDF fails, record which component produced it, its version and whether the supplier supports it on the target server. A replacement PDF library may solve the problem without touching the booking screens.

## Choose the smallest move that passes the checks

- **Move the existing application** if the components are supported and the business checks pass. Keep the application version fixed during the server change so faults are easier to trace.
- **Replace a dependency first** if one driver, report or supplier connection fails. Repeat the original checks after the change.
- **Migrate in stages** if several parts rely on obsolete technology. A [read-only .NET report](/blog/dotnet-migration.md) lets you compare outputs while the existing system still takes orders.

## Can you switch back without losing the morning’s orders?

Suppose the new server takes six bookings before the first invoice fails. Before agreeing to switch back, ask the release lead to show where those six records will be and how staff will reconcile them. Restoring a database from before the move would leave those bookings out.

Write down who can stop the change, what triggers that decision and how to account for every update since the switch. Rehearse it with the person who checks the figures at the end of the day.

If the original developer has left, start with a [legacy software handover](/services/legacy-software-support.md). If you already know which component needs replacing, [plan a phased migration](/services/legacy-modernisation.md) with the workflow and deadline that matter most.
