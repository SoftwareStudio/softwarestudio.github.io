<script setup>
import { ArrowUpRight, MessageCircle } from '@lucide/vue'
import { useData } from 'vitepress'
import ContactCta from './ContactCta.vue'
import SiteVersion from './SiteVersion.vue'

const { theme } = useData()
</script>

<template>
  <footer>
    <div class="wrap footer-wrap">
      <div>
        <div class="label">Manchester, UK</div>
        <h2>Talk to an engineer</h2>
        <ContactCta class="footer-contact"><MessageCircle/> WhatsApp +44 330 043 2703 <ArrowUpRight/></ContactCta>
      </div>
      <a v-if="!theme.isolatedPreview" class="qr" href="https://wa.me/message/CAJ7IHEIPTUCO1">
        <img src="/whatsapp.svg" width="128" alt="Scan to message Software Studio on WhatsApp">
      </a>
      <div class="footer-end">
        <a href="/">© Software Studio</a>
        <a href="/review.html">Sample review</a>
        <a href="/about.html">About us</a>
        <SiteVersion/>
      </div>
    </div>
  </footer>
</template>
