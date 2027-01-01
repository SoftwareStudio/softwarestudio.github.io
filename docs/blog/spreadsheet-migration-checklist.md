---
title: A spreadsheet migration checklist for your first workflow
seoTitle: Spreadsheet Migration Checklist for Businesses
date: "2027-01-01"
topic: Workflow automation
description: Try this practical checklist to clean spreadsheet data, compare old and new records and decide when a business workflow is ready to switch.
enquiry: Which part of your workbook would you like to test first?
---

# A spreadsheet migration checklist for your first workflow

Before moving a shared workbook into an application, decide what evidence will show that the new workflow is ready. Pick one process, such as the dispatch sheet used to prepare completed jobs for invoicing. Use invented records and leave live customer details out of the test.

## Identify the records and rules

List the people editing the file and the columns they depend on. Find the formulas, filters, macros and hidden sheets that influence a decision. Give each job a stable identifier. A row number can change when a colleague sorts the file.

## Try a four-row import

For this example, only completed deliveries can go to invoicing. Prepare these rows in a test copy.

- **J101, completed, £80.** Expect one invoice candidate.
- **J102, partial, £50.** Hold for dispatch to review.
- **J103, cancelled, £25.** Keep the cancellation visible and exclude it from billing.
- **J101, completed, £80 again.** Flag the repeated reference. Check it against the first row before accepting either copy.

After confirming the duplicate, you should have three distinct jobs and one invoice candidate worth £80. A total of £80 alone tells you nothing about whether the application preserved the cancellation.

## Check the import

Import a test copy. Compare the number of jobs, the unique identifiers, the amounts and the status of each job. Put dates into a consistent format. A date such as 03/04 may have been entered by colleagues using different conventions.

Do not silently merge two records just because names or totals match. Ask the owner to resolve conflicts and keep a mapping from each imported record to its original row.

## Run both processes, without duplicating work

For the trial, agree whether the workbook or the application is authoritative. If the workbook remains live initially, use a read-only copy or a controlled sync to check the new application. Keep live invoices or messages disabled on the trial system so nobody receives them twice.

Track missing, duplicate and incorrect records, time spent reconciling them and how quickly exceptions are resolved. Confirm that a cancelled job stays cancelled after a retry. Once the checks pass, agree when to switch ownership and who can approve it.

## Retire the old file carefully

Save a controlled, read-only archive under the agreed retention policy, update the team's instructions and verify that old shortcuts do not lead to a second working copy. Rehearse how new records would be recovered if the application had to be rolled back.

Explore [replacing Excel with custom software](/services/replace-excel.md), [workflow automation](/services/workflow-automation.md) or [legacy modernisation](/services/legacy-modernisation.md) to choose the right starting point.
