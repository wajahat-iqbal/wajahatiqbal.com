export const site = {
  url: 'https://wajahatiqbal.com',
  name: 'Wajahat Iqbal',
  role: 'Software Engineer',
  company: 'LAAM',
  location: 'Rawalpindi, Pakistan',
  email: 'hello@wajahatiqbal.com',
  portrait: '/portrait.jpg',
  status: 'Available for select projects',
  links: {
    linkedin: 'https://www.linkedin.com/in/wajahatiqbalwaji/',
    github: 'https://github.com/wajahat-iqbal',
    medium: 'https://medium.com/@wajahatiqbalwaji',
  },
}

export const intro = {
  tagline: 'Let’s make outcomes real.',
  lines: [
    'I design, build and run backend systems that hold up in production, and the web and mobile apps on top of them.',
    'Right now I’m a software engineer at LAAM, working on LAAM Creators. Before that: Octane at LAAM, Markaz (YC W22), and apps for the Government of Panama.',
  ],
}

// Months in production per company, oldest first (drives the uptime bars)
export const uptime = [
  { company: 'Croem', from: '2021-12', to: '2022-09' },
  { company: 'Markaz', from: '2022-10', to: '2025-01' },
  { company: 'LAAM', from: '2025-02', to: 'now' },
]

export const help = [
  {
    problem: 'Your backend slows down as you grow',
    how: 'I find the hot paths, fix queries and indexes, and add preloading and caching where it matters.',
    proof: 'Took core APIs at Markaz from over 1s to under 200 ms.',
  },
  {
    problem: 'You need a platform built right from day one',
    how: 'System design, Go or Python services, PostgreSQL and Elasticsearch, deployed on GCP or AWS, with monitoring.',
    proof: 'Scaled user capacity at Markaz by 300% while lowering cost.',
  },
  {
    problem: 'Your online store is slow or ranks poorly',
    how: 'Core Web Vitals work, server-side rendering, image pipelines and smaller bundles, usually in Nuxt or Vue.',
    proof: 'Improved LCP, CLS and TTFB on laam.com.',
  },
  {
    problem: 'You want one app for Android and iOS',
    how: 'Kotlin Multiplatform with shared business logic, so both apps behave the same and ship together.',
    proof: 'Part of the team behind the Markaz app, featured by JetBrains.',
  },
]

export const postmortems = [
  {
    id: 'PM-01',
    title: 'Core APIs took over a second to respond',
    where: 'Markaz',
    impact: 'The app felt slow, and it got worse as the catalogue grew.',
    cause: 'Hot paths did too much work on every request.',
    fix: 'Preloaded what could be preloaded, reworked the heaviest queries and fixed indexing.',
    outcome: 'Responses under 200 ms.',
  },
  {
    id: 'PM-02',
    title: 'More users meant a bigger bill',
    where: 'Markaz',
    impact: 'Infrastructure cost was growing with traffic.',
    cause: 'Data access and indexes weren’t designed for the load the business was heading to.',
    fix: 'Redesigned indexing and applied system-design changes across core services.',
    outcome: 'User capacity up 300%, operational cost down.',
  },
  {
    id: 'PM-03',
    title: 'Two platforms, one small team',
    where: 'Markaz',
    impact: 'Building Android and iOS separately would have doubled the work.',
    cause: 'No shared code between the two apps.',
    fix: 'Moved business logic into a shared Kotlin Multiplatform module, back in 2022.',
    outcome: 'One source of truth. JetBrains later featured the app as a case study.',
  },
  {
    id: 'PM-04',
    title: 'A high-traffic store that loaded too slowly',
    where: 'LAAM',
    impact: 'Slow pages cost conversions and search ranking on laam.com.',
    cause: 'Heavy images, large bundles and slow server rendering.',
    fix: 'Built an image pipeline (resizing, CDN, modern formats), cut bundle size and sped up SSR.',
    outcome: 'Better LCP, CLS and TTFB across the storefront.',
  },
]

export const changelog = [
  { version: 'v4', period: '2025 – now', title: 'Software Engineer, LAAM Technologies', notes: ['Working on LAAM Creators', 'Owned the CMS of Octane, the platform behind laam.com', 'Storefront performance and image delivery'] },
  { version: 'v3', period: '2023 – 2025', title: 'Senior Software Engineer, Backend, Markaz (YC W22)', notes: ['Led backend design and performance', 'Automated content systems: 50% less manual work', 'Mentored junior engineers'] },
  { version: 'v2', period: '2022 – 2023', title: 'Software Engineer, Mobile, Markaz (YC W22)', notes: ['Kotlin Multiplatform app for Android and iOS'] },
  { version: 'v1', period: '2021 – 2022', title: 'Software Developer, Croem Pakistan', notes: ['Mi-Wallet microfinance app and traffic-ticket payments for the Government of Panama'] },
  { version: 'v0', period: '2017 – 2021', title: 'BS Computer Science, HITEC University', notes: ['Co-founded MoboTech and started HiGeeks, student societies for mobile, web and game dev'] },
]

export const stack = [
  'Go', 'Python', 'TypeScript', 'Nuxt', 'Vue', 'Node.js', 'Kotlin', 'Kotlin Multiplatform',
  'PostgreSQL', 'MongoDB', 'Elasticsearch', 'GCP', 'AWS', 'Azure', 'System design',
]

export const quotes = [
  {
    text: 'His insights into system readiness and performance optimization were instrumental in helping us scale the platform effectively.',
    name: 'Mahnoor Zaheer',
    role: 'Backend Engineer, LAAM',
  },
  {
    text: 'His code is never a quick fix; rather he builds scalable, long-term solutions.',
    name: 'Ayesha Dar',
    role: 'Product Design Engineer, Markaz',
  },
]

export const writing = [
  { title: 'Building a Production-Level Elasticsearch Cluster: A Comprehensive Guide', where: 'Medium', date: 'Dec 2024', url: 'https://medium.com/@wajahatiqbalwaji/creating-production-elasticsearch-3-node-cluster-63d8a01c9f94' },
  { title: 'Kotlin Serialization with Polymorphic Types: A Comprehensive Guide', where: 'Medium', date: 'Sep 2023', url: 'https://medium.com/@wajahatiqbalwaji/dynamic-content-delivery-with-polymorphic-types-a-comprehensive-guide-c519ffaac6be' },
  { title: 'Mastering Null Safety with Kotlin: Cleaner, Safer Code', where: 'Medium', date: 'Apr 2022', url: 'https://medium.com/@wajahatiqbalwaji/null-safety-with-kotlin-5d9515076128' },
  { title: 'Injecting Repository in ViewModel using Hilt', where: 'Medium', date: 'Apr 2022', url: 'https://medium.com/@wajahatiqbalwaji/injecting-repository-in-viewmodel-using-hilt-5a227d772fd4' },
]

export const offDuty = 'Got into programming trying to hack things. Still curious how systems break. Plays basketball. Speaks English, Urdu and some Pashto.'

export const education = { school: 'HITEC University', degree: 'BS Computer Science', period: '2017 – 2021' }
