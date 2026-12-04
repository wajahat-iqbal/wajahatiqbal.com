<script setup lang="ts">
import { site } from '~/data/profile'
import { posts, formatDate } from '~/utils/posts'

const route = useRoute()
const post = posts.find((p) => p.slug === route.params.slug)
if (!post) throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true })

const url = `${site.url}/blog/${post.slug}`
useHead({
  title: `${post.title} — ${site.name}`,
  link: [{ rel: 'canonical', href: url }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      url,
      author: { '@type': 'Person', name: site.name, url: site.url },
    }),
  }],
})
useSeoMeta({ description: post.description, ogTitle: post.title, ogDescription: post.description, ogUrl: url, ogType: 'article' })
</script>

<template>
  <main class="post">
    <NuxtLink to="/blog" class="eyebrow back">← All posts</NuxtLink>
    <h1 class="post-title">{{ post!.title }}</h1>
    <p class="eyebrow">{{ formatDate(post!.date) }} · {{ site.name }}</p>
    <article class="prose" v-html="post!.html" />
  </main>
</template>
