<script setup lang="ts">
import { site } from '~/data/profile'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <span>© {{ year }} {{ site.name }}</span>
    <span class="footer-links">
      <a :href="`mailto:${site.email}`">Email</a>
      <a :href="site.links.linkedin" target="_blank" rel="noopener me">LinkedIn</a>
      <a :href="site.links.github" target="_blank" rel="noopener me">GitHub</a>
      <a :href="site.links.medium" target="_blank" rel="noopener me">Medium</a>
    </span>
  </footer>
</template>
