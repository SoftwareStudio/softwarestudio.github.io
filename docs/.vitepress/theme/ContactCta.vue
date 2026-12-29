<script setup lang="ts">
import { useData } from 'vitepress'

const { theme } = useData()
</script>

<template>
  <a v-if="!theme.isolatedPreview" class="button" :href="theme.whatsapp"><slot/></a>
  <span v-else class="button"><slot/></span>
</template>
