---
title: Software Engineering Blog
description: Practical notes on mobile apps, .NET, APIs, cloud migrations and the software decisions behind everyday business workflows.
collection: true
---
<script setup lang="ts">
import { data } from '../.vitepress/theme/archive.data'
const months = Object.entries(Object.groupBy(data, post => post.date.slice(0, 7)))
const format = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
</script>

# Engineering blog

Practical decisions behind business software, from database migrations to mobile apps.

<section v-for="[month, posts] in months" :key="month">
  <h2>{{ format.format(new Date(month + '-01')) }}</h2>
  <a v-for="post in posts" :key="post.url" class="entry" :href="post.url">
    <time :datetime="post.date">{{ post.date }}</time> · {{ post.topic }}
    <strong>{{ post.title }}</strong>
    <span>{{ post.description }}</span>
  </a>
</section>

## Try a test with your team

Pick a job that someone had to correct last week. Write down the result they expected, what the software recorded and what they did to fix it. Use made-up records to repeat that sequence in a test environment.

Now change one thing. Interrupt the connection just after saving, move a payment across a reporting deadline or put two totals on the same receipt. Ask a colleague to explain what happened using only the information on screen.

If they need a developer to check the database, you have found a useful starting point for a [code review](/code-review.md).
