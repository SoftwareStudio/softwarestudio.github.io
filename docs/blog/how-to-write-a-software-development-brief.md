---
title: How to write a software development brief
seoTitle: Software Development Brief Template
date: "2027-01-02"
topic: Project planning
description: Use a one-page template and a property listing example to explain the business goal, describe a difficult case and agree how to test the first release.
enquiry: What would you like someone to be able to do in the first release?
---

# How to write a software development brief

“Let homeowners upload their own videos” sounds specific enough to quote. A developer can estimate an upload form, storage and a video player. But what happens when the estate agent opens the first video and decides it can’t go on the listing?

On a property project, we looked into the quality an agency could expect from footage recorded by homeowners. The agency wanted a consistent standard across its listings. We also had to consider privacy. If a passport is lying on the kitchen table, who spots it before the video goes live?

We explored a service with local photographers and videographers. An agency could book several properties in the same area for one day, and the professional could use an app to manage the visits. That changed the software we needed to plan.

**Start your brief with the result someone needs and give one example of what could go wrong.** Include your preferred solution as an idea the team can investigate.

## Copy this one-page brief

Use a sentence or two for each prompt. Mark anything you want the supplier to investigate as an open question.

1. **Business goal.** What should improve, and how will you tell whether it has?
2. **People.** Who does the work, who approves it and who deals with exceptions?
3. **Current process.** Walk through a recent job. Where did someone wait, retype information or ask for help?
4. **First release.** What is the smallest job a user should be able to complete from start to finish? What can wait?
5. **Difficult case.** Describe one job that went wrong and what the user should be able to do next time.
6. **Systems and constraints.** Which records, applications, access rules or deadlines must the team work with?
7. **Acceptance test.** What will a member of staff do and what result should they see?
8. **Budget and timing.** What can you spend on the first stage? Which date matters, and why?
9. **Feedback.** Who can try the first version, how often and who can approve changes?

Attach a blank form, an anonymised example or a sample report. If two departments disagree about the result, include both views so the supplier can investigate before estimating.

## A worked example for an estate agency

Here’s an illustrative first release based on the property problem. The pilot and acceptance test are examples you can adapt.

| Part of the brief | Example answer |
| --- | --- |
| Goal | Reduce the number of listings held up because photographs or videos need to be taken again. Record the reason for each repeat visit. |
| People and process | The branch books a visit, a photographer supplies the images and a negotiator checks them before publication. |
| First release | Pilot one branch. Let staff book nearby properties together and review each property separately. Leave automated route planning for later. |
| Difficult case | One photograph shows a passport. The negotiator needs a replacement while the other properties go ahead. |
| Constraints | Keep the existing property reference so photographs can be matched to the right listing. |
| Acceptance test | Flag the photograph, check it stays unpublished, then approve a different property from the same day’s visits. |
| Budget and timing | Quote for the branch trial separately. Agree a spending limit and a review date before booking further branches. |
| Feedback | A negotiator and photographer try a day’s bookings together. The branch manager decides whether to extend the trial. |

## How the brief becomes an estimate

At Software Studio we ask the product owner about the wider **vision** first. For the agency, that might be a consistent standard of presentation across every branch. Fewer repeat visits is one **goal** that contributes to it.

The **plan** describes how bookings and approvals should work. Developers then break the work into **tasks** they can estimate, implement, test and review. A task might be to prevent a rejected image appearing on a live listing. The developer chooses how to implement that check. The negotiator can verify it using the example in the brief.

We estimate the work at task level. A database specialist, developer and tester might each contribute to the same plan. Once the team has tested and reviewed a change, we can show the product owner which part of the plan is complete and what remains before the branch can try it.

Ask for costs against the work involved and progress against the goal. A completed upload form tells the branch manager very little about whether fewer visits are needed. The record of repeat visits gives them something to compare with the previous process.

## Set a pace your staff can review

Write down the next date your staff can test a working version. If the branch has one afternoon every fortnight, ask the supplier to give the negotiator a single booking to check on a test site. Let them flag a photo and explain what they expect the photographer to see next.

Agree who will record the feedback and who can authorise extra work. Ask the supplier to explain which refinements fit the original estimate, how much a new request would cost and whether it would delay the next release.

## What if you don’t know which technology to use?

Suppose you need one report from three systems. Write down when someone acts on the figures. If accounts checks yesterday’s totals at 9 am, an overnight update may be enough. If dispatch reallocates work during the day, say how old the figures can be before someone makes a bad decision.

That detail helps a supplier assess whether an [integration with an existing reporting tool](/services/api-integration.md) would cover the work. Ask them to price the investigation separately if data access is still uncertain.

Before you send the brief, give it to the person who handled the last difficult case. Ask them to walk through it using your acceptance test. Add the first step they say is missing. Then use the same brief to [compare software development companies](/blog/choosing-a-software-development-company.md) or [walk through it with our Manchester team](/manchester/).
