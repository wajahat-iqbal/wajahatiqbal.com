<script setup lang="ts">
import { site, writing } from '~/data/profile'
import { posts, formatDate } from '~/utils/posts'

const title = `Blog — ${site.name}`
const description = `Articles by ${site.name} on backend engineering, web performance, Elasticsearch and Kotlin.`

useHead({ title, link: [{ rel: 'canonical', href: `${site.url}/blog` }] })
useSeoMeta({ description, ogTitle: title, ogDescription: description, ogUrl: `${site.url}/blog`, ogType: 'website' })
</script>

<template>
  <main class="blog">
    <header class="blog-head">
      <p class="eyebrow">Writing</p>
      <h1 class="blog-title">Blog</h1>
      <p class="tagline">Notes on backend systems, web performance and mobile engineering.</p>
    </header>

    <section v-if="posts.length" class="section">
      <h2 class="label"><b>01</b> On this site</h2>
      <ul class="writing">
        <li v-for="p in posts" :key="p.slug">
          <NuxtLink :to="`/blog/${p.slug}`" class="w-title">{{ p.title }} <span class="arrow">→</span></NuxtLink>
          <span class="w-meta">{{ formatDate(p.date) }}</span>
        </li>
      </ul>
    </section>

    <section class="section">
      <h2 class="label"><b>{{ posts.length ? '02' : '01' }}</b> On Medium</h2>
      <ul class="writing">
        <li v-for="w in writing" :key="w.url">
          <a :href="w.url" target="_blank" rel="noopener" class="w-title">{{ w.title }} <span class="arrow">↗</span></a>
          <span class="w-meta">{{ w.date }}</span>
        </li>
      </ul>
    </section>
  </main>
</template>
