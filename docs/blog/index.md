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
