<script setup lang="ts">
import { site, intro, uptime, help, postmortems, changelog, stack, quotes, writing, offDuty, education } from '~/data/profile'

const title = `${site.name} | ${site.role} at ${site.company}`
const description = `${site.name} is a software engineer in ${site.location} who designs, builds and runs backend systems that hold up in production. Software Engineer at LAAM, previously Markaz (YC W22). Available for select projects.`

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
        image: `${site.url}${site.portrait}`,
        jobTitle: site.role,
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

const ticket = `mailto:${site.email}?subject=${encodeURIComponent('Project inquiry')}&body=${encodeURIComponent('Hi Wajahat,\n\nWhat we are building:\n\nWhat is not working / what we need:\n\nTimeline:\n')}`

// One bar per month, coloured by company; "now" resolves at build time
function monthsBetween(from: string, to: string) {
  const [fy, fm] = from.split('-').map(Number)
  const end = to === 'now' ? new Date() : new Date(`${to}-01`)
  const out: string[] = []
  for (let d = new Date(fy, fm - 1, 1); d <= end; d.setMonth(d.getMonth() + 1)) {
    out.push(d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }))
  }
  return out
}
const segments = uptime.map((u) => ({ company: u.company, months: monthsBetween(u.from, u.to) }))
const totalMonths = segments.reduce((n, s) => n + s.months.length, 0)
const years = Math.floor(totalMonths / 12)
</script>

<template>
  <main>
    <ClientOnly><TechFloat /></ClientOnly>
    <section class="hero">
      <div class="status-pill"><span class="dot" aria-hidden="true" />{{ site.status }}</div>
      <div class="hero-grid">
        <div>
          <h1 class="name">{{ site.name }}</h1>
          <p class="tagline">{{ intro.tagline }}</p>
          <p v-for="l in intro.lines" :key="l" class="lede">{{ l }}</p>
          <div class="actions">
            <a :href="ticket" class="btn">Open a ticket</a>
            <a href="#postmortems" class="btn ghost">See the track record</a>
          </div>
        </div>
        <img :src="site.portrait" :alt="`Photo of ${site.name}`" width="460" height="460" class="portrait">
      </div>
    </section>

    <section class="block" aria-labelledby="uptime-title">
      <div class="block-head">
        <h2 id="uptime-title">Uptime</h2>
        <span class="mono muted">{{ years }} years shipping to production</span>
      </div>
      <div class="uptime">
        <div v-for="s in segments" :key="s.company" class="segment" :style="{ flexGrow: s.months.length }">
          <div class="bars">
            <span v-for="m in s.months" :key="m" class="bar" :title="`${m} · ${s.company} · operational`" />
          </div>
          <span class="mono seg-label">{{ s.company }}</span>
        </div>
      </div>
      <div class="uptime-legend mono muted">
        <span>Dec 2021</span><span><span class="dot small" aria-hidden="true" /> All systems operational</span><span>Today</span>
      </div>
    </section>

    <section id="help" class="block">
      <div class="block-head">
        <h2>How I can help</h2>
        <span class="mono muted">Problems I’m good at</span>
      </div>
      <ul class="help">
        <li v-for="h in help" :key="h.problem">
          <h3>{{ h.problem }}</h3>
          <p>{{ h.how }}</p>
          <p class="proof"><span class="mono">Proof</span> {{ h.proof }}</p>
        </li>
      </ul>
    </section>

    <section id="postmortems" class="block">
      <div class="block-head">
        <h2>Postmortems</h2>
        <span class="mono muted">Resolved incidents</span>
      </div>
      <article v-for="p in postmortems" :key="p.id" class="pm">
        <header class="pm-head">
          <span class="mono pm-id">{{ p.id }}</span>
          <h3>{{ p.title }}</h3>
          <span class="badge"><span class="dot small" aria-hidden="true" />Resolved · {{ p.where }}</span>
        </header>
        <dl class="pm-body">
          <div><dt class="mono">Impact</dt><dd>{{ p.impact }}</dd></div>
          <div><dt class="mono">Cause</dt><dd>{{ p.cause }}</dd></div>
          <div><dt class="mono">Fix</dt><dd>{{ p.fix }}</dd></div>
          <div class="pm-outcome"><dt class="mono">Outcome</dt><dd>{{ p.outcome }}</dd></div>
        </dl>
      </article>
    </section>

    <section id="changelog" class="block">
      <div class="block-head">
        <h2>Changelog</h2>
        <span class="mono muted">Career, newest first</span>
      </div>
      <ol class="changelog">
        <li v-for="c in changelog" :key="c.version">
          <span class="mono version">{{ c.version }}</span>
          <div>
            <p class="cl-title">{{ c.title }} <span class="mono muted">{{ c.period }}</span></p>
            <ul class="cl-notes">
              <li v-for="n in c.notes" :key="n">{{ n }}</li>
            </ul>
          </div>
        </li>
      </ol>
    </section>

    <section class="block">
      <div class="block-head">
        <h2>From people I’ve worked with</h2>
      </div>
      <div class="quotes">
        <figure v-for="q in quotes" :key="q.name">
          <blockquote>“{{ q.text }}”</blockquote>
          <figcaption><strong>{{ q.name }}</strong> · {{ q.role }}</figcaption>
        </figure>
      </div>
    </section>

    <section class="block">
      <div class="block-head">
        <h2>Writing</h2>
        <NuxtLink to="/blog" class="mono more">All writing →</NuxtLink>
      </div>
      <ul class="list">
        <li v-for="w in writing" :key="w.url">
          <a :href="w.url" target="_blank" rel="noopener">{{ w.title }}</a>
          <span class="mono">{{ w.date }}</span>
        </li>
      </ul>
    </section>

    <section class="block off">
      <span class="mono muted">Off duty</span>
      <p>{{ offDuty }}</p>
    </section>

    <section id="contact" class="contact">
      <h2>Have something that needs to work, and keep working?</h2>
      <p>Tell me what you’re building and what’s getting in the way. I read every message.</p>
      <div class="actions center">
        <a :href="ticket" class="btn">Open a ticket</a>
        <a :href="`mailto:${site.email}`" class="mono mail">{{ site.email }}</a>
      </div>
    </section>
  </main>
</template>
