---
title: "When is proof of delivery enough to raise an invoice?"
seoTitle: Proof of Delivery and Invoicing
date: "2027-01-02"
topic: Logistics and driver apps
description: Follow a signed delivery through a billing cut-off. Find missing evidence, assign exceptions and prevent a late upload from triggering a second invoice.
enquiry: What held up the last delivery invoice your team had to chase?
---

# When is proof of delivery enough to raise an invoice?

Take the last job that missed your billing run. Could the accounts team tell which piece of evidence was missing, who could supply it and whether the rest of the order could be billed? If they had to ask dispatch to read through a message thread, start there.

A signed delivery note is enough for billing when it covers the work being charged for and meets the evidence requirements agreed with that customer. Two customers on the same route can have different rules.

## Follow a job through the billing cut-off

Imagine a carrier delivers six cages to a supermarket. The recipient signs for all six. The driver also records 40 minutes of waiting time. Under this example agreement, the signature covers the delivery fee, but the customer requires a supervisor’s reference before paying for the wait. The two charges can be invoiced separately.

| Time | What the office knows | What accounts can do |
| --- | --- | --- |
| 15:40 | The driver has saved the signature offline. Dispatch can see only the previous stop. | Keep both charges open. |
| 15:55 | The office has received the signed note for six cages. The supervisor’s reference is missing. | Release the delivery fee and assign the waiting charge to dispatch. |
| 16:00 | The billing run closes. | Record the invoice number against the delivery fee. |
| 16:20 | Dispatch adds the reference and the supervisor confirms the wait. | Queue only the waiting charge for the next run. |

Now change one term. The customer accepts only one invoice per job. The same evidence arrives at the same times, but accounts must hold both charges at 16:00. Ask your software supplier to demonstrate both versions with a test customer.

## Give accounts a list they can act on

For every held charge, show the job number, customer, amount, missing evidence, next action, owner and next billing cut-off. Link directly to the delivery attempt so nobody has to search for a photograph by filename.

A useful entry might read “Job 4521 · Waiting time · Dispatch to obtain supervisor reference before Thursday’s run”. A generic “POD pending” would send someone looking for a signature the office already has.

In our driver apps, evidence can include photographs, video and signatures. We’ve also worked on routes where drivers lose contact in underwater tunnels. The [time an update reaches the office](/blog/offline-mobile-data-capture.md) can be much later than the time the driver recorded it. Keep both times so the team can distinguish an upload delay from a late delivery.

## Test what happens after the invoice leaves

Replay the signed note after the first billing run. The delivery fee should still point to the original invoice. Then correct the waiting time from 40 minutes to 30. Ask accounts to show who made the change, what was originally submitted and which amount is waiting for approval.

If an invoice request times out, check whether the billing system already created it before sending another request. Our [guide to duplicate driver updates](/blog/driver-app-retries.md) covers the same problem earlier in the journey.

## Find the smallest useful change

For one billing cycle, group the held jobs by cause. Separate evidence never collected, evidence still on a phone, documents attached to the wrong job and approvals waiting in an inbox. Record how many missed the cut-off for each reason.

If the evidence is already in your transport management system, an [integration with accounts](/services/api-integration.md) may be all you need. If drivers cannot record the required information at the stop, [compare your existing app with a custom driver app](/blog/custom-driver-app-business-case.md).

[Talk to our logistics team](/industries/logistics.md) about one held invoice and the evidence that eventually released it.
