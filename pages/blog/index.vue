<script setup lang="ts">
import { site, writing } from '~/data/profile'
import { posts, formatDate } from '~/utils/posts'

const title = `Writing | ${site.name}`
const description = `Articles by ${site.name} on backend engineering, web performance, Elasticsearch and Kotlin.`

useHead({ title, link: [{ rel: 'canonical', href: `${site.url}/blog/` }] })
useSeoMeta({ description, ogTitle: title, ogDescription: description, ogUrl: `${site.url}/blog/`, ogType: 'website' })
</script>

<template>
  <main class="page-narrow">
    <header class="page-head">
      <p class="kicker">Writing</p>
      <h1 class="page-title">Notes on building systems</h1>
      <p class="lede">Backend architecture, search, scaling and the occasional mobile deep-dive.</p>
    </header>

    <section v-if="posts.length" class="section">
      <header class="section-head"><h2>On this site</h2></header>
      <ul class="list">
        <li v-for="p in posts" :key="p.slug">
          <NuxtLink :to="`/blog/${p.slug}`">{{ p.title }}</NuxtLink>
          <span>{{ formatDate(p.date) }}</span>
        </li>
      </ul>
    </section>

    <section class="section">
      <header class="section-head"><h2>On Medium</h2></header>
      <ul class="list">
        <li v-for="w in writing" :key="w.url">
          <a :href="w.url" target="_blank" rel="noopener">{{ w.title }} ↗</a>
          <span>{{ w.date }}</span>
        </li>
      </ul>
    </section>
  </main>
</template>
