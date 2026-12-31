---
title: Which part of a legacy .NET application should move first?
seoTitle: Where to start a legacy .NET migration
date: "2026-12-29"
topic: .NET and SQL
description: Use a read-only report to uncover hidden dependencies and compare business results before moving live writes.
---

# Which part of a legacy .NET application should move first?

A simple-looking order screen can update stock, create a payment request and email a customer. Replacing it first means testing all three effects on day one. A daily sales report often exposes the same underlying data with a smaller operational risk.

## Compare the same snapshot

Give the old and new reports the same input data. Fix the reporting window, time zone and user permissions. Compare the order IDs behind each total. Two totals can agree even if a missing refund and a missing sale cancel each other out.

## Look for a rule nobody wrote down

Suppose the old report groups orders by booking date and the new one uses payment date. An order placed on Friday and paid on Monday lands in different weeks. Show both results to the person who closes the accounts before changing the query.

Keep a small set of examples covering cancellations, late payments and month end. Run them each time another part of the application moves. Once users agree the results and you can switch back, consider the next dependency.

[Plan a phased legacy migration](/services/legacy-modernisation.md)
