<script setup lang="ts">
import { site, intro, pipeline, proof, caseStudies, experience, stack, quotes, writing, beyond, education } from '~/data/profile'

const title = `${site.name} | ${site.role}, ${site.position} at ${site.company}`
const description = `${site.name} is a software engineer and ${site.position.toLowerCase()} at LAAM, based in ${site.location}. He owns software end to end, from system design and cloud to backend, web, mobile and deployment. Previously Markaz (YC W22).`

useHead({
  title,
  link: [{ rel: 'canonical', href: `${site.url}/` }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: site.name,
        url: site.url,
        email: `mailto:${site.email}`,
        jobTitle: site.position,
        ...(site.portrait ? { image: `${site.url}${site.portrait}` } : {}),
        worksFor: { '@type': 'Organization', name: 'LAAM Technologies', url: 'https://laam.com' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
        address: { '@type': 'PostalAddress', addressLocality: 'Rawalpindi', addressCountry: 'PK' },
        knowsAbout: stack,
        sameAs: [site.links.linkedin, site.links.github, site.links.medium],
      },
    }),
  }],
})

useSeoMeta({ description, ogTitle: title, ogDescription: description, ogUrl: `${site.url}/`, ogType: 'profile', ogImage: `${site.url}/og.png`, ogImageWidth: 1200, ogImageHeight: 630, ogImageAlt: `${site.name}, ${site.role}`, twitterCard: 'summary_large_image', twitterImage: `${site.url}/og.png` })

const initials = site.name.split(' ').map((w) => w[0]).join('')
</script>

<template>
  <main>
    <section class="hero">
      <div class="hero-text">
        <p class="kicker">{{ site.position }} at {{ site.company }} · {{ site.location }}</p>
        <h1 class="name">{{ site.name }}</h1>
        <p class="tagline">{{ intro.tagline }}</p>
        <p class="headline">{{ intro.headline.before }}<em>{{ intro.headline.emphasis }}</em>{{ intro.headline.after }}</p>
        <div class="bio">
          <p v-for="p in intro.bio" :key="p">{{ p }}</p>
        </div>
        <div class="actions">
          <a :href="`mailto:${site.email}`" class="btn">Get in touch</a>
          <a :href="site.links.linkedin" target="_blank" rel="noopener me" class="link">LinkedIn ↗</a>
          <a :href="site.links.github" target="_blank" rel="noopener me" class="link">GitHub ↗</a>
        </div>
      </div>
      <figure class="portrait">
        <img v-if="site.portrait" :src="site.portrait" :alt="`Portrait of ${site.name}`" width="460" height="460">
        <div v-else class="monogram" aria-hidden="true">{{ initials }}</div>
      </figure>
    </section>

    <section class="ownership" aria-labelledby="ownership-title">
      <div class="ownership-inner">
        <p class="kicker light">How I work</p>
        <h2 id="ownership-title">One owner, from the first diagram to production.</h2>
        <ol class="pipeline">
          <li v-for="(p, i) in pipeline" :key="p.step" :style="{ '--i': i }">
            <span class="node" aria-hidden="true" />
            <h3>{{ p.step }}</h3>
            <p>{{ p.detail }}</p>
          </li>
        </ol>
      </div>
    </section>

    <dl class="proof">
      <div v-for="p in proof" :key="p.label">
        <dt>{{ p.label }}</dt>
        <dd>{{ p.value }}</dd>
      </div>
    </dl>

    <section id="work" class="section">
      <header class="section-head">
        <h2>Selected work</h2>
        <p>Problems I’ve owned, and what changed because of them.</p>
      </header>
      <div class="cases">
        <article v-for="c in caseStudies" :key="c.title" class="case">
          <p class="case-result">{{ c.result }}</p>
          <p class="case-meta">{{ c.company }}</p>
          <h3>{{ c.title }}</h3>
          <p>{{ c.body }}</p>
        </article>
      </div>
    </section>

    <section class="section split">
      <header class="section-head">
        <h2>Experience</h2>
      </header>
      <ol class="timeline">
        <li v-for="e in experience" :key="e.role + e.period">
          <span class="period">{{ e.period }}</span>
          <div>
            <p class="role">{{ e.role }}, <span>{{ e.company }}</span></p>
            <p class="note">{{ e.note }}</p>
          </div>
        </li>
        <li>
          <span class="period">{{ education.period }}</span>
          <div>
            <p class="role">{{ education.degree }}, <span>{{ education.school }}</span></p>
          </div>
        </li>
      </ol>
    </section>

    <section class="section">
      <header class="section-head">
        <h2>What colleagues say</h2>
      </header>
      <div class="quotes">
        <figure v-for="q in quotes" :key="q.name" class="quote">
          <blockquote>“{{ q.text }}”</blockquote>
          <figcaption><strong>{{ q.name }}</strong><span>{{ q.role }}</span></figcaption>
        </figure>
      </div>
    </section>

    <section id="writing" class="section split">
      <header class="section-head">
        <h2>Writing</h2>
        <NuxtLink to="/blog" class="link">All writing →</NuxtLink>
      </header>
      <ul class="list">
        <li v-for="w in writing" :key="w.url">
          <a :href="w.url" target="_blank" rel="noopener">{{ w.title }}</a>
          <span>{{ w.date }}</span>
        </li>
      </ul>
    </section>

    <section class="section">
      <header class="section-head">
        <h2>Beyond work</h2>
      </header>
      <div class="beyond">
        <div v-for="b in beyond" :key="b.title">
          <h3>{{ b.title }}</h3>
          <p>{{ b.body }}</p>
        </div>
      </div>
    </section>

    <section id="contact" class="section contact">
      <h2>Let’s talk.</h2>
      <p>I’m always happy to talk about backend architecture, scaling problems, or a role where I can own both. Email is the best way to reach me.</p>
      <a :href="`mailto:${site.email}`" class="contact-mail">{{ site.email }}</a>
    </section>
  </main>
</template>
