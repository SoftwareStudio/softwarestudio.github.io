---
title: Software Development Projects
description: Explore our UK logistics integration and CashOut mobile expense app, including the business process and the engineering decisions behind each.
collection: true
---
<script setup lang="ts">
import { data } from '../.vitepress/theme/projects.data'
</script>

# Selected projects

Two examples of how we connect the work people do on a phone with the information they need later.

<div class="row md:row-cols-2">
  <a v-for="project in data" :key="project.url" class="entry" :href="project.url">
    <span class="label">{{ project.sector }}</span>
    <strong>{{ project.title }} →</strong>
    <span>{{ project.description }}</span>
  </a>
</div>

## What connects the two projects?

Both start with a small action on a phone. The difference lies in who needs the result. In logistics, a dispatcher may have to answer a customer’s question before the driver returns. In CashOut, the person taking the photograph needs to recognise the purchase later and check the amount.

Consider the last time someone on your team had to retype a detail from another system. Could the person who made the original entry see why it needed correcting? Which record did they trust? How did they know that a correction had reached everyone who needed it?

If the problem starts in the field, explore our approach to [mobile app development](/services/mobile-apps.md). If the delay happens between departments, see how we plan a [workflow integration](/services/workflow-automation.md).

## Explore our product work

[Mobile applications](/apps/) · [Mobile games](/games/) · [Full portfolio](/work.md)
