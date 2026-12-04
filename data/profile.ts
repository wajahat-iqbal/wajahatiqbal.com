export const site = {
  url: 'https://wajahatiqbal.com',
  name: 'Wajahat Iqbal',
  role: 'Software Engineer',
  tagline: 'Software Engineer building fast, scalable products across backend, web and mobile.',
  location: 'Rawalpindi, Pakistan',
  email: 'hello@wajahatiqbal.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/wajahatiqbalwaji/',
    github: 'https://github.com/wajahat-iqbal',
    medium: 'https://medium.com/@wajahatiqbalwaji',
  },
}

export const about = [
  'I’m Wajahat Iqbal, a software engineer from Pakistan with 5 years of experience shipping products used by real customers — e-commerce, fintech and banking apps.',
  'I work across the whole stack: backend services in Go and Python, web front-ends in Nuxt and TypeScript, and mobile apps with Kotlin Multiplatform. I care most about speed — fast APIs, fast pages, and fast delivery from idea to production.',
]

export const impact = [
  { value: '<200ms', label: 'API latency, down from over 1s', where: 'Markaz' },
  { value: '+300%', label: 'user capacity scaled while lowering ops cost', where: 'Markaz' },
  { value: '50%', label: 'less manual work via automated content systems', where: 'Markaz' },
  { value: 'LCP · CLS · TTFB', label: 'Core Web Vitals improved on a high-traffic store', where: 'LAAM' },
]

export const experience = [
  {
    company: 'LAAM Technologies',
    roles: [{ title: 'Software Engineer', period: 'Feb 2025 — Present' }],
    meta: 'Full-time · Remote',
    points: [
      'Owned Octane’s Content Management System and delivered full-stack features across Go, Python and TypeScript with PostgreSQL, Elasticsearch, Nuxt and GCP.',
      'Improved Web Vitals (LCP, CLS, TTFB) through performance work, bundle reduction and edge-side rendering.',
      'Built image delivery pipelines: dynamic resizing, CDN integration, lazy loading and modern formats.',
      'Enhanced SSR performance and cut bundle size for faster page loads and better SEO.',
      'Developed backend microservices, APIs and internal tools in Go and Python for the Octane architecture.',
      'Own work end to end: requirements, design, implementation, deployment and monitoring.',
    ],
    stack: ['Go', 'Python', 'TypeScript', 'Nuxt', 'PostgreSQL', 'Elasticsearch', 'GCP'],
  },
  {
    company: 'Markaz Technologies (YC W22)',
    roles: [
      { title: 'Senior Software Engineer — Backend', period: 'Aug 2023 — Feb 2025' },
      { title: 'Senior Software Engineer — Mobile', period: 'Jun 2023 — Aug 2023' },
      { title: 'Software Engineer — Mobile', period: 'Oct 2022 — Jun 2023' },
    ],
    meta: 'Full-time · Islamabad',
    points: [
      'Led design and development of scalable backend systems with the product team.',
      'Reduced API latency from over 1 second to under 200 ms with preloading strategies and database optimisation.',
      'Built automated content-creation systems that cut manual workload by 50%.',
      'Scaled user capacity by 300% while lowering operational cost through indexing and system design.',
      'Built shared iOS and Android code with Kotlin Multiplatform — part of the mobile team behind the Markaz app featured by JetBrains as a Kotlin Multiplatform case study.',
      'Mentored junior developers and drove knowledge sharing.',
    ],
    stack: ['AWS', 'Microservices', 'Python', 'Kotlin', 'KMM'],
  },
  {
    company: 'Croem Pakistan',
    roles: [
      { title: 'Junior Software Developer', period: 'Jul 2022 — Oct 2022' },
      { title: 'Associate Software Developer', period: 'Dec 2021 — Jul 2022' },
    ],
    meta: 'Full-time · Islamabad',
    points: [
      'Optimised the online traffic-ticket system (ATTT) and payment apps for the Government of Panama.',
      'Developed Mi-Wallet, a microfinance banking app bringing Mi-CedulaD and CedulaD services together.',
    ],
    stack: ['Kotlin', 'KMM', 'Mobile', 'Payments'],
  },
]

export const stack = [
  'Go', 'Python', 'TypeScript', 'Nuxt', 'Vue', 'Node.js', 'Kotlin', 'KMM',
  'PostgreSQL', 'Elasticsearch', 'GCP', 'AWS', 'Azure', 'Microservices', 'SSR', 'Web Vitals',
]

export const education = {
  school: 'HITEC University',
  degree: 'BS Computer Science',
  period: '2017 — 2021',
  notes: [
    'Co-founded MoboTech — a student society running competitions and workshops on mobile, game and web development and IoT.',
    'Started the HiGeeks society.',
    'Event organiser, HITEC Olympiad 2018.',
  ],
}

export const certifications = [
  { name: 'SQL (Basic)', issuer: 'HackerRank', year: '2021' },
  { name: 'Python (Basic)', issuer: 'HackerRank', year: '2021' },
  { name: 'Python for Data Science', issuer: 'IBM', year: '2021' },
  { name: 'Machine Learning with Python', issuer: 'IBM / Cognitive Class', year: '2021' },
  { name: 'Data Science Foundations', issuer: 'IBM', year: '2021' },
  { name: 'Introduction to Data Science', issuer: 'Cognitive Class', year: '2021' },
  { name: 'Problem Solving (Basic)', issuer: 'HackerRank', year: '2020' },
  { name: 'Flutter Development using Dart', issuer: 'The App Brewery', year: '2020' },
]

export const writing = [
  { title: 'Building a Production-Level Elasticsearch Cluster: A Comprehensive Guide', where: 'Medium', date: 'Dec 2024', url: 'https://medium.com/@wajahatiqbalwaji/creating-production-elasticsearch-3-node-cluster-63d8a01c9f94' },
  { title: 'Kotlin Serialization with Polymorphic Types: A Comprehensive Guide', where: 'Medium', date: 'Sep 2023', url: 'https://medium.com/@wajahatiqbalwaji/dynamic-content-delivery-with-polymorphic-types-a-comprehensive-guide-c519ffaac6be' },
  { title: 'Mastering Null Safety with Kotlin: Cleaner, Safer Code', where: 'Medium', date: 'Apr 2022', url: 'https://medium.com/@wajahatiqbalwaji/null-safety-with-kotlin-5d9515076128' },
  { title: 'Injecting Repository in ViewModel using Hilt', where: 'Medium', date: 'Apr 2022', url: 'https://medium.com/@wajahatiqbalwaji/injecting-repository-in-viewmodel-using-hilt-5a227d772fd4' },
]

export const quotes = [
  {
    text: 'His insights into system readiness and performance optimization were instrumental in helping us scale the platform effectively. He consistently demonstrated ownership, particularly of Octane’s Content Management System.',
    name: 'Mahnoor Zaheer',
    role: 'Backend Engineer — worked together at LAAM',
  },
  {
    text: 'One of the most diligent and hardworking developers I’ve met. His code is never a quick fix; rather he builds scalable, long-term solutions.',
    name: 'Ayesha Dar',
    role: 'Product Design Engineer — worked together at Markaz',
  },
]
