<script setup lang="ts">
import { site, about, impact, experience, stack, education, certifications, writing, quotes } from '~/data/profile'

const title = `${site.name} — ${site.role}`
const description = `${site.name} is a software engineer in ${site.location} working on backend, web and mobile with Go, Python, TypeScript, Nuxt and Kotlin. Currently at LAAM, previously Markaz (YC W22).`

useHead({
  title,
  link: [{ rel: 'canonical', href: site.url }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.name,
      url: site.url,
      email: `mailto:${site.email}`,
      jobTitle: site.role,
      worksFor: { '@type': 'Organization', name: 'LAAM Technologies', url: 'https://laam.com' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      address: { '@type': 'PostalAddress', addressLocality: 'Rawalpindi', addressCountry: 'PK' },
      knowsAbout: stack,
      sameAs: [site.links.linkedin, site.links.github, site.links.medium],
    }),
  }],
})

useSeoMeta({
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: site.url,
  ogType: 'profile',
  twitterCard: 'summary',
})

const year = new Date().getFullYear()
</script>

<template>
  <div class="page">
    <nav class="nav">
      <a href="#top" class="logo">WI<span>.</span></a>
      <div class="nav-links">
        <a href="#work">Work</a>
        <a href="#writing">Writing</a>
        <a href="#contact" class="pill">Contact</a>
      </div>
    </nav>

    <header id="top" class="hero">
      <p class="eyebrow">{{ site.role }} · {{ site.location }}</p>
      <h1 class="name">
        <span>Wajahat</span>
        <span class="outline">Iqbal</span>
      </h1>
      <p class="tagline">{{ site.tagline }}</p>
      <div class="hero-cta">
        <a :href="`mailto:${site.email}`" class="btn">Get in touch →</a>
        <a :href="site.links.linkedin" target="_blank" rel="noopener me" class="btn ghost">LinkedIn</a>
        <a :href="site.links.github" target="_blank" rel="noopener me" class="btn ghost">GitHub</a>
      </div>
    </header>

    <div class="marquee" aria-hidden="true">
      <div class="track">
        <span v-for="n in 2" :key="n">
          <template v-for="s in stack" :key="s + n">{{ s }} <i>✦</i> </template>
        </span>
      </div>
    </div>

    <main>
      <section class="section about">
        <h2 class="label"><b>01</b> About</h2>
        <div class="about-text">
          <p v-for="p in about" :key="p">{{ p }}</p>
        </div>
      </section>

      <section class="section">
        <h2 class="label"><b>02</b> Impact</h2>
        <div class="impact">
          <div v-for="i in impact" :key="i.label" class="stat">
            <div class="stat-value">{{ i.value }}</div>
            <div class="stat-label">{{ i.label }}</div>
            <div class="stat-where">{{ i.where }}</div>
          </div>
        </div>
      </section>

      <section id="work" class="section">
        <h2 class="label"><b>03</b> Experience</h2>
        <article v-for="job in experience" :key="job.company" class="job">
          <div class="job-head">
            <h3>{{ job.company }}</h3>
            <span class="meta">{{ job.meta }}</span>
          </div>
          <ul class="roles">
            <li v-for="r in job.roles" :key="r.title"><strong>{{ r.title }}</strong><span>{{ r.period }}</span></li>
          </ul>
          <ul class="points">
            <li v-for="p in job.points" :key="p">{{ p }}</li>
          </ul>
          <div class="tags"><span v-for="t in job.stack" :key="t">{{ t }}</span></div>
        </article>
      </section>

      <section id="writing" class="section">
        <h2 class="label"><b>04</b> Writing · <a :href="site.links.medium" target="_blank" rel="noopener me" class="more">All on Medium ↗</a></h2>
        <ul class="writing">
          <li v-for="w in writing" :key="w.title">
            <a :href="w.url" target="_blank" rel="noopener" class="w-title">{{ w.title }} <span class="arrow">↗</span></a>
            <span class="w-meta">{{ w.where }} · {{ w.date }}</span>
          </li>
        </ul>
      </section>

      <section class="section">
        <h2 class="label"><b>05</b> Kind words</h2>
        <div class="quotes">
          <figure v-for="q in quotes" :key="q.name" class="quote">
            <blockquote>“{{ q.text }}”</blockquote>
            <figcaption><strong>{{ q.name }}</strong> — {{ q.role }}</figcaption>
          </figure>
        </div>
      </section>

      <section class="section">
        <h2 class="label"><b>06</b> Education & certifications</h2>
        <div class="edu">
          <div>
            <h3>{{ education.school }}</h3>
            <p class="meta">{{ education.degree }} · {{ education.period }}</p>
            <ul class="points">
              <li v-for="n in education.notes" :key="n">{{ n }}</li>
            </ul>
          </div>
          <ul class="certs">
            <li v-for="c in certifications" :key="c.name">
              <span>{{ c.name }}</span><span class="meta">{{ c.issuer }} · {{ c.year }}</span>
            </li>
          </ul>
        </div>
      </section>

      <section id="contact" class="section contact">
        <h2 class="label"><b>07</b> Contact</h2>
        <p class="contact-big">Let’s build something <em>fast</em>.</p>
        <a :href="`mailto:${site.email}`" class="contact-mail">{{ site.email }}</a>
      </section>
    </main>

    <footer class="footer">
      <span>© {{ year }} {{ site.name }}</span>
      <span>
        <a :href="site.links.linkedin" target="_blank" rel="noopener me">LinkedIn</a> ·
        <a :href="site.links.github" target="_blank" rel="noopener me">GitHub</a> ·
        <a :href="site.links.medium" target="_blank" rel="noopener me">Medium</a>
      </span>
    </footer>
  </div>
</template>
