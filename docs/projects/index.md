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

## Explore our product work

[Mobile applications](/apps/) · [Mobile games](/games/) · [Full portfolio](/work.md)
