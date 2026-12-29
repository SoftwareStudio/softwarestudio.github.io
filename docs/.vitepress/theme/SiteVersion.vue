<script setup lang="ts">
// Generated from package.json by predev, prebuild and postversion.
import { siteVersion } from './version.generated.js'
</script>

<template>
  <span class="site-version" :data-site-version="siteVersion">v{{ siteVersion }}</span>
</template>
