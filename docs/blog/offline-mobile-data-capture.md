---
title: "Can your mobile app finish a job without a signal?"
seoTitle: Offline Mobile Data Capture Checklist
date: "2027-01-02"
topic: Field operations
description: See how driver apps handle lost signal, delayed GPS updates and offline job evidence. Run a two-person test before letting staff rely on the app.
---

# Can your mobile app finish a job without a signal?

An inspector photographs a leak in a basement. The screen says **Saved**. Can they leave the building? Can the office send the report to the landlord?

Those are two separate decisions. The inspector needs to know the evidence will survive closing the app. The office needs to know it has received everything required for sign-off. A single green tick leaves both people guessing.

## What we learnt from driver apps in underwater tunnels

We’ve built offline features for drivers who collect photographs, video and signatures across different types of work. Some jobs require drivers trained to handle chemicals or hazardous materials. The evidence required varies by job. A signature on its own may tell the office very little if the job also needs a photograph or a video.

On some routes through underwater tunnels, we lose contact with the driver completely. Our apps show network and GPS status separately. A phone can have a position to record but no way to send it. It can also have a working data connection without a reliable new position.

When a connection returns, the app can send stored locations in batches. Operators can see the accuracy of a location reading and when it was last updated. That distinction matters when several minutes of travel arrive at once.

Imagine the office receives a batch at 10.12 containing a position recorded at 10.05. Displaying that point as a live location could put the vehicle at the tunnel entrance seven minutes after it left. In a trial, ask the dispatcher to identify both times and tell you how much confidence they have in the position.

We map zones where gaps recur over time. That helps us recognise routes where the office should expect a break in updates and investigate whether other sensors could improve the record. Where there is no reliable reading, the report should make the gap visible.

## Agree what the words on the screen mean

For this example, a property inspection requires a note and three photographs. The inspector downloads the job before entering the building.

- **Saved on this phone.** The note and all three photos can be reopened without a connection. The office may still see only the original assignment.
- **Waiting to upload.** The inspector has finished the report. The phone still holds work that has yet to reach the office.
- **Partly received.** The office has received a list of expected files and two of the three photos. Staff can see what is missing.
- **Received by the office.** The server has checked the note and all three files and confirmed receipt. A reviewer can now decide whether the evidence is good enough.

If the phone has never connected since the inspection began, the office cannot know how many photographs were taken. An honest status in that situation is “No update received”.

## Run a two-person test before rollout

Use a test job, invented details and three recognisable photographs labelled A, B and C. Give one person the phone and another the office screen. Ask them to record what they see before comparing notes.

1. **Start offline.** Open the assigned job, turn off connectivity and take all three photos. Add a note identifying the leak. Check that the app clearly says where it saved the work.
2. **Close and reopen the app.** Stay offline. Open each full photograph and read the note. A thumbnail alone cannot prove that the original image is available.
3. **Interrupt the transfer.** In a test environment, let the report details and photos A and B arrive, then hold back C. The office should see an incomplete report and be unable to sign it off.
4. **Change one fact.** While the phone is disconnected, have the office reassign the job. Restore the connection. Check that the evidence remains attached to the original inspection and the app flags the assignment change for a decision.
5. **Resolve and reconcile.** Have an authorised reviewer resolve the conflict. Confirm that one report contains the correct note and exactly three readable photographs. Check that the inspector can see confirmation on the phone.

If the server received the last photo but the phone never got the reply, run this separate [test for duplicate submissions](/blog/driver-app-retries.md).

## When can the inspector leave?

That depends on the consequence of losing the device. If the phone holds the only copy, a restart test proves that the app can reopen the work. It says nothing about whether the evidence can be recovered if the phone goes missing.

For routine jobs, the team might allow departure once the inspector has checked the local copy, with a review of outstanding uploads before the end of the shift. For a site that cannot be revisited, the team might require confirmed receipt before handing back the keys. Agree that rule with the person responsible for the report.

## What to measure in a pilot

During the first week, record how many jobs finish away from a connection, how long the oldest upload waits and how often someone has to revisit a property. Ask staff to show you the last screen that made them phone the office. That screen is a good candidate for the next change.

If you are comparing proposals, see [what offline working adds to a mobile app budget](/blog/business-mobile-app-development-cost.md). To plan a trial with our [mobile app development team](/services/mobile-apps.md), bring a blank form and tell us which missing detail would force a second visit.
