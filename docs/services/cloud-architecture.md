---
description: Compare AWS, Microsoft Azure and Google Cloud architecture for a migration, including database options, operating cost and recovery testing.
---

# Cloud architecture and migration

We help teams choose between AWS, Microsoft Azure and Google Cloud using the workload they actually run. Start with a month of usage, the busiest trading hour and how long the business can operate without the system.

## Compare the same service on each platform

- **Azure** — For an existing .NET application, test the Windows and SQL Server dependencies before pricing a managed alternative.
- **AWS** — Compare a like-for-like move to EC2 with a design that delegates database operations to RDS. Check which maintenance tasks your team retains.
- **Google Cloud** — For a containerised API, test how the service starts, scales and connects to the database during a burst of requests.

## Price the transition too

Allow for parallel running, data transfer, licences, backups, monitoring and support. Rehearse a restore and time it before choosing the cutover window. If a dependency cannot move yet, document how traffic will cross the two environments.

## What counts as a successful recovery?

Suppose your [dispatch team](/industries/logistics.md) can work from a printed list for an hour. A database restore takes 40 minutes, but reconnecting the driver app takes another 30. The recovery misses the deadline even though the database is back in time.

Measure the interval from the outage to the first successful delivery update. Check which jobs drivers completed during the gap and how the office will reconcile them.

[Plan a legacy migration](/services/legacy-modernisation.md) · [Review the architecture](/architecture.md)
