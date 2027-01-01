---
title: "How to tell which evidence closed an audit finding"
seoTitle: "Audit Evidence Checklist for Closing Findings"
date: "2027-01-01"
topic: "Audit workflows"
description: Try a two-person test for audit evidence. Replace a document while a review is open, then check which version the software records against the decision.
enquiry: Can your reviewers still open the exact evidence they approved after a file changes?
---

# How to tell which evidence closed an audit finding

Open a closed finding and follow its evidence link. If the document shows a revision date later than the decision, you have a useful question for the next review. Where is the copy the reviewer actually saw?

Here is a test you can run with a colleague in a test workspace. Use fictional records and separate test accounts. Assign one colleague the action owner role and the other the reviewer role.

## Write the evidence request first

Suppose a warehouse has a backup dispatch system. During a drill, the team can look up an order but cannot print a shipping label. The next test needs to show that a colleague can prepare a parcel for collection using the backup alone.

Use these fields to write a request someone else could answer.

- **Finding and owner.** Record the label printing failure as F17 and assign the repeat test to the warehouse supervisor.
- **Scope.** Use test order D104 on the backup system with the primary system unavailable for the exercise.
- **Evidence required.** Supply a test label matching D104, the printer used and the start and finish times.
- **Decision rule.** The reviewer checks the order reference and compares the elapsed time with the team’s agreed recovery target.

## Change the file during review

1. The owner submits a report with a missing label. The reviewer opens it and leaves the tab open.
2. The owner submits a corrected report under the same filename. This time it includes the label for D104.
3. From the original tab, the reviewer tries to return the first report with the comment “Please attach the label.”
4. Check which version received the comment. The software can flag the change and require a fresh review, or record the comment against the first version. The corrected report should still await a decision.
5. Open the corrected version, check it against the request and record the decision. Add another revision afterwards. Check that the earlier decision still opens the exact copy reviewed.

If your tool prevents edits while a review is open, try the same exercise after returning the first version. The original decision and its supporting document should remain linked.

## Check what the next reviewer can see

Ask a colleague with the right permissions to reconstruct the sequence. They should be able to identify the request, each submission, the reviewer, the reason for the decision and any follow-up. If they need the original owner’s inbox, note which detail was lost.

## If AI drafts the summary

In a [late 2025 survey of 373 North American internal audit leaders](https://www.theiia.org/en/content/communications/press-releases/2026/new-survey-from-the-iia-and-auditboard-report-reveals-growing-awareness-of-ai-enabled-fraud-varying-perception-of-audit-preparedness/), 83% expected their teams to increase AI use over the following year. You can use the same exercise to check how well an AI summary captures the evidence.

If your team uses an approved drafting tool, give it the first fictional report. Check whether it mistakes access to the order for a successful print. Keep the source revision with the draft and have a reviewer verify every statement before signing off.

We can help [design an audit evidence workflow](/industries/audit.md) or [review the code behind an approval](/code-review.md). For the original control and repeat test, see [risk management software](/industries/risk-management.md).
