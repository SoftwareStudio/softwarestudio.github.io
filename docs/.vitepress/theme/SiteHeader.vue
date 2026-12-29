<script setup>
import { ref } from 'vue'
import { useData } from 'vitepress'
import { ArrowUpRight, Menu, X } from '@lucide/vue'
import ContactCta from './ContactCta.vue'

const { theme } = useData()
const open = ref(false)
const servicesMenu = ref(null)

function closeNavigation() {
  open.value = false
  if (servicesMenu.value) servicesMenu.value.open = false
}

function closeNavigationFromLink(event) {
  if (event.target.closest('a')) closeNavigation()
}
</script>

<template>
  <header @keydown.esc="closeNavigation">
    <div class="wrap bar" @click="closeNavigationFromLink">
      <a class="brand" href="/"><img src="/logo.webp" width="37" height="37" alt="">Software Studio</a>
      <nav id="main-navigation" :class="{ open }" aria-label="Main navigation">
        <details ref="servicesMenu" class="services-menu">
          <summary>Engineering services</summary>
          <div class="services-dropdown">
            <a href="/#services">All engineering services</a>
            <a v-for="(url, label) in theme.services" :key="label" :href="url">{{ label }}</a>
          </div>
        </details>
        <a v-for="(url, label) in theme.nav" :key="label" :href="url">{{ label }}</a>
      </nav>
      <ContactCta class="contact-button" aria-label="Talk to an engineer on WhatsApp">
        <span class="contact-desktop">Talk to an engineer</span>
        <span class="contact-mobile">WhatsApp</span>
        <ArrowUpRight/>
      </ContactCta>
      <button class="menu-toggle" @click="open = !open" :aria-expanded="open" aria-controls="main-navigation" aria-label="Navigation">
        <component :is="open ? X : Menu"/>
      </button>
    </div>
  </header>
</template>
