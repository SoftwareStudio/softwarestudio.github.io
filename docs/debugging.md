---
description: Evidence-based software debugging, root cause analysis, regression testing and recovery.
---

# Software debugging & recovery

An AI assistant fixes a failing test. The next day, the same fault appears in a different screen. We investigate what the failures have in common, using evidence and reproducible tests rather than repeated speculative changes.

## From symptom to cause

We start with a reproducible example, compare working and failing requests, and trace the relevant code and data. If a problem only appears after deployment, we compare the build and configuration across environments.

## When two screens disagree

Imagine a [school trip register](/industries/schools.md) showing 29 pupils on screen and 30 on the printout. Start by comparing the names on both lists. Is one pupil missing, or does one appear twice?

Use a test register to repeat the last change. If a withdrawal appears immediately on screen but takes five minutes to reach the printout, check when the print service last refreshed its copy. If the extra name persists after a refresh, compare how the two reports filter withdrawn places. Keep the test register small enough for a teacher to verify by hand.

## A fix your team can maintain

For an agreed repair we deliver a focused code change, a regression test and release notes with verification and rollback steps. If the cause is still uncertain, we document what we ruled out and the next measurement needed.

[Explore ongoing supervision](/supervision.md)
