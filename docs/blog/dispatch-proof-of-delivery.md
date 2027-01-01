---
title: "How to test proof of delivery when one parcel comes back"
seoTitle: "Proof of Delivery Test for Courier Dispatch"
date: "2027-01-01"
topic: "Logistics and driver apps"
description: Test a partial delivery with a driver and dispatcher. Check what happens to the missing parcel, a delayed photo, the customer update and the invoice.
enquiry: Where does a partial delivery get stuck between the driver and your office?
---

# How to test proof of delivery when one parcel comes back

Give a driver three parcels and ask them to bring one back. Then ask the dispatcher to explain what happened using only the office screen. If they have to ring the driver, write down the first question they ask. That question tells you what is missing from your delivery record.

In its [November 2026 parcel research](https://www.citizensadvice.org.uk/about-us/media-centre/press-releases/almost-a-third-of-consumers-faced-recent-parcel-delivery-problems-citizens-advice-reveals/), Citizens Advice found that 35% of people who had a delivery issue faced further problems trying to resolve it. This exercise tests the part a dispatch team can inspect directly. Can the next person to take the call explain the problem and arrange the next step?

## Set up a fictional job

Use a test account with customer messages and payments disabled. Create job **D104** with parcels A, B and C. For this exercise, the customer accepts A and B and refuses C because its packaging is damaged. A photo is required for the refusal. The billing rule holds the whole job until dispatch agrees what to do with C.

Give the driver and dispatcher separate screens. Have a third colleague play the customer.

## Run the stop with poor reception

1. **Take the phone offline.** Record two accepted parcels, the refusal reason and a test photo. Close and reopen the app. The driver should still see the record and which updates are waiting to send.
2. **Reconnect with the photo upload paused.** Once the item counts arrive, the office should see two accepted parcels and one refusal. The photo should show as pending. If your app sends everything together, the office should still show the last confirmed update until the full record arrives.
3. **Finish the upload and reconnect again.** Check that the photo belongs to C on this attempt. Look for a second return task or duplicate billing request as well as a [duplicate delivery record](/blog/driver-app-retries.md).
4. **Arrange a second visit.** Give the replacement parcel a new attempt linked to D104. Check that the reason for the first refusal remains visible after the replacement arrives.

## Take the customer call

Ask the colleague playing the customer to say, “I ordered three. Why does my account say delivered?”

The dispatcher should be able to identify the two accepted parcels, explain where the third is, name the person arranging the replacement and give the next confirmed update. If a replacement time is still unknown, the screen should make that clear.

Finish by asking finance to show why the invoice was held and who released it. Write down each missing answer, the system that holds it and the person who needs it. That gives you a short brief for a [dispatch integration or driver app](/industries/logistics.md).
