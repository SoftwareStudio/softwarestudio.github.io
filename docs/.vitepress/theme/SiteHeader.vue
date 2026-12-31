<script setup lang="ts">
import { ref } from 'vue'
import { useData } from 'vitepress'
import { ArrowUpRight, Menu, X } from '@lucide/vue'

const { theme } = useData()
const open = ref(false)
const servicesMenu = ref<HTMLDetailsElement | null>(null)
const projectsMenu = ref<HTMLDetailsElement | null>(null)
const aboutMenu = ref<HTMLDetailsElement | null>(null)

function closeNavigation() {
  open.value = false
  if (servicesMenu.value) servicesMenu.value.open = false
  if (projectsMenu.value) projectsMenu.value.open = false
  if (aboutMenu.value) aboutMenu.value.open = false
}

function closeNavigationFromLink(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest('a')) closeNavigation()
}
</script>

<template>
  <header @keydown.esc="closeNavigation">
    <div class="wrap bar" @click="closeNavigationFromLink">
      <a class="brand" href="/"><img src="/logo.webp" width="37" height="37" alt="">Software Studio</a>
      <nav id="main-navigation" :class="{ open }" aria-label="Main navigation">
        <details ref="servicesMenu" class="services-menu">
          <summary>Services</summary>
          <div class="services-dropdown">
            <a href="/#services">All services</a>
            <a v-for="(url, label) in theme.services" :key="label" :href="url">{{ label }}</a>
          </div>
        </details>
        <a :href="theme.nav.Industries">Industries</a>
        <details ref="projectsMenu" class="services-menu">
          <summary>Projects</summary>
          <div class="services-dropdown">
            <a href="/projects/">Selected projects</a>
            <a href="/apps/">Mobile apps</a>
            <a href="/games/">Games</a>
            <a href="/work.html">Full portfolio</a>
          </div>
        </details>
        <a :href="theme.nav.Blog">Blog</a>
        <details ref="aboutMenu" class="services-menu about-menu">
          <summary>About</summary>
          <div class="services-dropdown">
            <a href="/about.html">About us</a>
            <a href="/settings.html">Website settings</a>
            <a href="/terms-and-conditions.html">Terms and Conditions</a>
            <a href="/privacy-policy.html">Privacy Policy</a>
            <a href="/cookie-policy.html">Cookie Policy</a>
            <a href="/data-processing-agreement.html">Data Processing Agreement</a>
            <a href="/application-legal.html">Application Terms and Privacy</a>
          </div>
        </details>
      </nav>
      <a class="button contact-button" href="/contact/">
        <span class="contact-desktop">Talk to an engineer</span>
        <span class="contact-mobile">Contact</span>
        <ArrowUpRight/>
      </a>
      <button class="menu-toggle" @click="open = !open" :aria-expanded="open" aria-controls="main-navigation" aria-label="Navigation">
        <component :is="open ? X : Menu"/>
      </button>
    </div>
  </header>
</template>
