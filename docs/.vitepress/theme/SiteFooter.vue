<script setup lang="ts">
import { ArrowUpRight, MessageCircle } from '@lucide/vue'
import { useData } from 'vitepress'
import SiteVersion from './SiteVersion.vue'

const { theme } = useData()
</script>

<template>
  <footer>
    <div class="wrap footer-wrap">
      <div>
        <div class="label">Manchester, UK</div>
        <h2>Talk to an engineer</h2>
        <a class="button footer-contact" :href="theme.whatsapp">
          <MessageCircle/> WhatsApp {{ theme.number }} <ArrowUpRight/>
        </a>
      </div>
      <div class="footer-address">
        <h3>Contact us</h3>
        <address>
          Software Studio<br>
          7 Avon Road<br>
          Manchester<br>
          M19 1HP<br>
          United Kingdom
        </address>
      </div>
      <a class="qr" :href="theme.whatsapp">
        <img src="/whatsapp.svg" width="128" height="128" alt="Scan to message Software Studio on WhatsApp">
      </a>
      <div class="footer-end">
        <div class="footer-company">
          <a href="/">© 2015 SoftwareStudio.co.uk</a>
          Part of Subhani Brothers Ltd. Reg. No. 06889671, VAT. 461855375, United Kingdom
        </div>
        <a href="/work.html">Full portfolio</a>
        <a href="/review.html">Reviews</a>
        <a href="/contact/">Contact</a>
        <a href="/about.html">About us</a>
        <a href="/terms-and-conditions.html">Terms and Conditions</a>
        <SiteVersion/>
      </div>
    </div>
  </footer>
</template>
