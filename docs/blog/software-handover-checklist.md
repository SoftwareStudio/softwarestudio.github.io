---
title: "Your software developer has left. What should you check first?"
seoTitle: Software Handover Checklist for Businesses
description: Check that your source code matches production, document the exceptions and test an invoice run before a new supplier takes over.
date: "2027-01-02"
topic: Legacy software
---

# Your software developer has left. What should you check first?

Start with the next job the business cannot afford to miss. If invoices go out on Friday, find out who can tell whether the invoice run finished, who can fix a failed batch and how accounts will spot a duplicate. You can answer those questions while someone else tracks down the source code.

If the developer is still available for one meeting, ask them to demonstrate that job from start to finish. Let the person taking over lead the demonstration. Write down the first point where they have to stop and ask for help.

## How we check that the code matches production

We’ve taken over applications where the original developer was no longer available. The hardest question is usually whether the source code we’ve been given is the code behind the system people use every day.

We look at three things together. What does the code say should happen? Which other services does it rely on? And what decisions did the developers and product owners make along the way? A rule that looks inconsistent can be the only record of an agreement with a customer.

On most takeovers we write what we call a **developer profile**. It records recurring patterns in the code. Where does the developer usually put validation rules? How do they name background jobs? Where do they record a failed update? Once we know the usual pattern, we can spot the places that deserve a closer look.

For example, imagine every order screen calls the same pricing function except the renewals screen. Before changing it, we’d ask the product owner whether renewals preserve an older contract price. Then we’d compare a renewal on a test build with a known example from the live system. A difference gives us a specific question to investigate. It could be a missing release, a configuration setting or a rule supplied by another service.

Ask the incoming team to show how the deployed release maps to a source revision, which dependencies they used to build it and which differences remain unexplained. Matching one transaction is useful evidence, but it can’t establish that the entire application matches.

## Five things to take away from the handover

1. **A list of deadlines.** Include overnight imports, month-end reports, licence renewals and supplier changes. Put a name against each one. Ask the person who uses the output how they know it is correct.
2. **An ownership record.** Identify who administers the domain, hosting, code repository, build system and external services. Record where the business manages access. Keep passwords and recovery codes out of the handover notes.
3. **A match between the code and the running application.** Ask the incoming developer to identify the version in production and build it in a separate environment. A folder called “latest” gives you very little evidence.
4. **A recovery demonstration.** Ask the team to restore a test copy, keep it disconnected from live payment and messaging services, and find a known test record. Write down what was restored, how long it took and what was missing.
5. **A decision about the next release.** Agree who can approve a change, how staff will test it and what the team will do if the change fails.

## A handover exercise for Friday’s invoice run

Imagine your booking system shows 24 completed jobs. The accounts package shows 23 invoices. The previous developer left a note saying “Run the export again if it fails.”

Would you follow that instruction? First ask accounts to compare the job references. One job might have been billed to a monthly account. Two deliveries might share an invoice. Or a connection might have dropped after the invoice was created but before the booking system recorded the reply.

Use invented orders in a test environment. Ask the incoming team to demonstrate three cases.

- **One invoice is missing.** Can they identify the job and send just that invoice?
- **The invoice already exists.** Can they match it to the original job without creating a second invoice?
- **The result is unclear.** Can someone in accounts see what is waiting, who is investigating it and when to check again?

The most useful handover document here might be one page long. It should tell the accounts team where to look, when to stop and who can authorise the next step. Include a sample of the report that proves the figures agree.

## What if nobody can find the source code?

List what you still have. A running application, an old release archive, a database export and an invoice from the hosting company each answer different questions. Ask a new supplier to establish which version can be recovered, which components rely on an existing licence and which changes they can reasonably undertake with the material available.

If the application still works, you may have time to recover missing pieces while staff continue using it. If a critical supplier is about to withdraw a service, focus the first assessment on that connection. A proposal to replace the whole system should explain why a smaller repair would fail.

## What should you ask the new supplier to quote for?

Separate the initial assessment from ongoing maintenance. Ask for a list of what the supplier has verified, what remains uncertain and the first change they would be prepared to support. If you depend on weekend cover, agree the hours and response times before an incident occurs.

At Software Studio, we offer a free introductory conversation followed by a paid technical assessment before taking ongoing responsibility. [See how our legacy software support works](/services/legacy-software-support.md) or [tell us about your next deadline](/contact/). The name of the application, the task at risk and the date it must run are enough to start.
