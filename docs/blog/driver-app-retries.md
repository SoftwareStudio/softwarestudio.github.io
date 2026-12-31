---
title: How to stop a driver app recording the same delivery twice
seoTitle: Prevent duplicate driver app records
date: "2026-12-29"
topic: Mobile apps and APIs
description: A lost response can turn one delivery into two records. Use a stable event ID and a retry test to catch the problem before rollout.
---

# How to stop a driver app recording the same delivery twice

A driver taps **Delivered**. The server saves the update, but the phone loses reception before it gets the reply. The driver taps again. If the app treats every tap as a new event, the office may see two deliveries and finance may receive two requests to invoice.

## Give the action an identity

Create an event ID on the device when the driver confirms the delivery. Save it with the pending update. A retry uses the same ID, even after the app restarts. A second genuine delivery gets its own ID, even if it belongs to the same order.

On the server, scope the ID to the customer account. Enforce uniqueness in storage and commit the event and its status together. If the same request returns, send back the recorded result. If the ID matches but the contents differ, flag the conflict.

## Test the gap between saving and replying

1. Accept an update in a test environment, then drop the reply after the database commit.
2. Restart the phone app and reconnect.
3. Check the driver sees a confirmed update and dispatch sees one event.
4. Check any downstream billing action separately. A unique delivery row alone cannot prevent a billing worker from sending the same invoice twice.

Ask the dispatcher what they see while the update is pending. A clear pending state can save a phone call even before the connection recovers.

[Explore logistics software](/industries/logistics.md) · [See our UK logistics project](/projects/logistics.md)
