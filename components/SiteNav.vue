<script setup lang="ts">
import { site } from '~/data/profile'
</script>

<template>
  <nav class="nav">
    <NuxtLink to="/" class="brand mono">wajahatiqbal<span>.com</span></NuxtLink>
    <div class="nav-links">
      <a href="/#help">Services</a>
      <a href="/#postmortems">Work</a>
      <NuxtLink to="/blog">Writing</NuxtLink>
      <a :href="`mailto:${site.email}`" class="nav-cta">Contact</a>
    </div>
  </nav>
</template>
