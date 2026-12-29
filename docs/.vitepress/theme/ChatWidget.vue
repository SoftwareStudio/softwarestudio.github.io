<script setup>
import { onMounted } from 'vue'
import { useData } from 'vitepress'

const { theme } = useData()
onMounted(() => {
  if (theme.value.isolatedPreview) return
  const selector = 'script[src="//code.jivosite.com/widget/KQWNVWlNff"]'
  if (document.querySelector(selector)) return

  const script = document.createElement('script')
  script.src = '//code.jivosite.com/widget/KQWNVWlNff'
  script.async = true
  document.head.appendChild(script)
})
</script>

<template>
  <span class="chat-widget" aria-hidden="true"></span>
</template>
