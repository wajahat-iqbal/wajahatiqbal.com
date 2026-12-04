<script setup lang="ts">
import { site } from '~/data/profile'
</script>

<template>
  <nav class="nav">
    <NuxtLink to="/" class="brand">{{ site.name }}</NuxtLink>
    <div class="nav-links">
      <a href="/#work">Work</a>
      <NuxtLink to="/blog">Writing</NuxtLink>
      <a href="/#contact">Contact</a>
    </div>
  </nav>
</template>
