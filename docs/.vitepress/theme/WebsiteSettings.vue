<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useData } from 'vitepress'
const { isDark } = useData()
const key = 'studio-appearance-v1'
const themeKey = 'vitepress-theme-appearance'
const mode = ref('auto')
const size = ref('normal')
const contrast = ref('normal')
const colour = ref('green')
const notice = ref('')
function apply() {
  const root = document.documentElement
  root.dataset.studioSize = size.value
  root.dataset.studioContrast = contrast.value
  root.dataset.studioColour = colour.value
  try {
    localStorage.setItem(key, JSON.stringify({ size: size.value, contrast: contrast.value, colour: colour.value }))
    notice.value = 'Appearance preferences saved on this device.'
  } catch { notice.value = 'Appearance applied for this visit; browser storage is unavailable.' }
}
function changeMode() {
  // VitePress uses this key to initialise the theme before rendering.
  isDark.value = mode.value === 'dark' || (mode.value === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches)
  try { localStorage.setItem(themeKey, mode.value) } catch { /* current visit only */ }
  apply()
}
function reset() {
  mode.value = 'auto'; size.value = 'normal'; contrast.value = 'normal'; colour.value = 'green'
  changeMode()
}
function openPrivacy() { window.dispatchEvent(new Event('studio-privacy-open')) }
onMounted(() => {
  try {
    const storedMode = localStorage.getItem(themeKey)
    if (storedMode && ['auto','light','dark'].includes(storedMode)) mode.value = storedMode
    const p = JSON.parse(localStorage.getItem(key) || '{}')
    if (['normal','large','larger'].includes(p.size)) size.value = p.size
    if (['normal','high'].includes(p.contrast)) contrast.value = p.contrast
    if (['green','blue','violet'].includes(p.colour)) colour.value = p.colour
  } catch { /* defaults */ }
})
</script>

<template>
  <div class="website-settings">
    <fieldset>
      <legend>Appearance</legend>
      <label>Theme
        <select v-model="mode" @change="changeMode"><option value="auto">System default</option><option value="light">Light</option><option value="dark">Dark</option></select>
      </label>
      <label>Text size
        <select v-model="size" @change="apply"><option value="normal">Standard (100%)</option><option value="large">Large (112.5%)</option><option value="larger">Extra large (125%)</option></select>
      </label>
      <label>Contrast
        <select v-model="contrast" @change="apply"><option value="normal">Standard</option><option value="high">High contrast</option></select>
      </label>
      <label>Accent colour
        <select v-model="colour" @change="apply"><option value="green">Studio green</option><option value="blue">Blue</option><option value="violet">Violet</option></select>
      </label>
      <div class="settings-preview"><strong>Appearance preview</strong><p>Readable text, <a href="/about.html">a sample link</a> and a primary action.</p><a class="button green" href="/contact/">Contact</a></div>
      <button type="button" @click="reset">Reset appearance</button>
      <p role="status">{{ notice }}</p>
    </fieldset>
    <fieldset>
      <legend>Cookies and privacy</legend>
      <p>Review or withdraw permission for optional analytics and live chat. Appearance settings are separate from these choices.</p>
      <button type="button" @click="openPrivacy">Manage cookie choices</button>
      <p><a href="/cookie-policy.html">Read our Cookie Policy</a></p>
    </fieldset>
  </div>
</template>
