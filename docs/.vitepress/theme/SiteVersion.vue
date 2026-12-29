<script setup>
import { useData } from 'vitepress'

const { theme } = useData()
</script>

<template>
  <span class="site-version">Version {{ theme.version }}</span>
</template>
