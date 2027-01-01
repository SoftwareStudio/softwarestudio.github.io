---
title: How to test a school MIS migration before the first day of term
seoTitle: School MIS Migration Checklist for Term Time
date: "2027-01-01"
topic: School systems
description: Rehearse a school MIS switch with a fictional trip register. Check pupil IDs, permissions, attendance and staff access before retiring the old connection.
enquiry: Which connected system worries you most about your school’s MIS switch?
---

# How to test a school MIS migration before the first day of term

A trip register shows 28 pupils before a school changes its management information system (MIS). The new register also shows 28. Can you sign it off?

One pupil could have withdrawn and another joined the trip. If the import missed both changes, the headcount looks right and two entries are wrong. This rehearsal gives school business managers, trust IT leads and suppliers a practical way to catch that mistake.

## Work backwards from the first day staff need the data

The Department for Education’s [guide to choosing a new MIS](https://buyingforschools.blog.gov.uk/2026/11/23/choosing-a-new-management-information-system-mis-heres-what-you-need-to-know-before-you-buy/) advises schools in England to allow time for implementation, training and migration. Include the teams that take data *out* of the MIS when you agree those dates.

List each connection, the person who relies on it and the latest time they need fresh data. For a trip leaving on Monday, Friday’s export may already be out of date by departure. Check whether the office will have access to both suppliers’ support teams during the rehearsal.

## Run a 28-pupil test with fictional records

Start with a test trip and 28 confirmed places. Keep a copy of the expected register. Disable messages to families in the test environment.

1. **Withdraw one permission.** Change pupil 07 from confirmed to withdrawn after the initial export. Record the time and issue a new register. The original entry should remain in the history and disappear from the confirmed list.
2. **Fill the place.** Add pupil 29 with confirmed permission. Match the old and new pupil identifiers using a mapping agreed with the supplier. Check both changes by ID even though the total is back to 28.
3. **Change the group.** Move pupil 12 to a different class. The pupil should appear once on the trip, with the original permission still attached.
4. **Test attendance separately.** Mark one confirmed pupil absent in the test scenario. The trip leader should see 28 confirmed places and 27 present. Check with the attendance lead how staff record the difference in the school’s official register.
5. **Repeat the import.** Run the same update again. Look for duplicate places, restored permissions or an extra message waiting to go out.

## Decide when to pause the switch

Ask a colleague covering the trip to open the current list. Repeat with a member of staff who has no role on the trip. Include access controls in the [school’s review of third-party suppliers](https://cyber-security-hub.education.gov.uk/third-party-suppliers).

If a withdrawal is missing or an unauthorised user can open the register, pause that connection. Name the person who will maintain the agreed working list, log any further changes and check them again before switching. Reverting to Friday’s file alone would lose the very update this trial was designed to catch.

For a multi-academy trust, repeat the test at a second school with different club or attendance arrangements. Use the results to scope [school MIS integration](/industries/schools.md) and [a phased migration](/services/legacy-modernisation.md) around the term calendar.
