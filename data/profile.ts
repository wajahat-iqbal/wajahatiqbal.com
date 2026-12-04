export const site = {
  url: 'https://wajahatiqbal.com',
  name: 'Wajahat Iqbal',
  role: 'Software Engineer',
  position: 'Creators Lane Lead',
  company: 'LAAM',
  location: 'Rawalpindi, Pakistan',
  email: 'hello@wajahatiqbal.com',
  // Set to '/portrait.jpg' once the photo is in public/
  portrait: '/portrait.jpg',
  links: {
    linkedin: 'https://www.linkedin.com/in/wajahatiqbalwaji/',
    github: 'https://github.com/wajahat-iqbal',
    medium: 'https://medium.com/@wajahatiqbalwaji',
  },
}

export const intro = {
  tagline: 'Let’s make outcomes real.',
  headline: {
    before: 'I own software ',
    emphasis: 'end to end',
    after: ', from system design and cloud to backend, web, mobile and deployment, and I build it to scale and stay reliable.',
  },
  bio: [
    'I lead the Creators lane at LAAM, where I’m building LAAM Creators (creators.laam.com), a new platform for creators to share LAAM products and earn from the sales they drive. I own it end to end: system design, backend, web and mobile apps, and how it runs in production. Before this, I worked on Octane, the platform behind laam.com, and owned its content management system.',
    'Before LAAM, I spent two and a half years at Markaz (YC W22). I started on the mobile team that shipped the Markaz app with Kotlin Multiplatform, later featured by JetBrains, then moved to lead backend design as the platform grew. I care less about what looks good in a demo and more about what still holds up under real load, years later.',
  ],
}

export const pipeline = [
  { step: 'System design', detail: 'Service boundaries, data models, how things fail' },
  { step: 'Cloud', detail: 'GCP, AWS and Azure infrastructure' },
  { step: 'Backend', detail: 'Go and Python microservices and APIs' },
  { step: 'Data & search', detail: 'PostgreSQL, MongoDB, production Elasticsearch' },
  { step: 'Web & mobile', detail: 'Nuxt SSR, Kotlin Multiplatform apps' },
  { step: 'Deploy & monitor', detail: 'Shipping to production and watching it run' },
]

export const proof = [
  { label: 'Now', value: 'Creators Lane Lead, LAAM' },
  { label: 'Previously', value: 'Markaz (YC W22)' },
  { label: 'Featured by', value: 'JetBrains' },
  { label: 'Experience', value: '5 years' },
]

export const caseStudies = [
  {
    company: 'LAAM',
    title: 'Building LAAM Creators from the ground up',
    body: 'I lead the lane building creators.laam.com, a new platform where creators share LAAM products and earn from what they sell. I own it from the first system design through the backend, the web and mobile apps, and running it in production.',
    result: 'Zero to launch',
  },
  {
    company: 'Markaz',
    title: 'Growing the platform without growing the bill',
    body: 'As Markaz grew, the backend had to carry far more traffic without costs growing with it. I redesigned indexing and data access across core services, which let the platform serve 300% more users while lowering operational cost.',
    result: '+300% capacity',
  },
  {
    company: 'Markaz',
    title: 'Keeping core APIs responsive as load grew',
    body: 'Response times were climbing as the catalogue grew. I reworked the critical paths with preloading strategies and query and database changes, so the APIs stayed responsive under load instead of degrading with scale.',
    result: '>1s → <200ms',
  },
  {
    company: 'Markaz',
    title: 'One codebase for Android and iOS',
    body: 'I was part of the small mobile team that bet on Kotlin Multiplatform in 2022, before it was mainstream. Shared business logic across both platforms meant one source of truth and fewer platform-specific bugs, and JetBrains later featured the Markaz app as a case study.',
    result: 'Featured by JetBrains',
  },
]

export const experience = [
  { company: 'LAAM Technologies', role: 'Creators Lane Lead', period: '2025 – now', note: 'Leading LAAM Creators (creators.laam.com); previously owned the CMS of Octane, the platform behind laam.com' },
  { company: 'Markaz Technologies (YC W22)', role: 'Senior Software Engineer, Backend', period: '2023 – 2025', note: 'Led backend design, performance and mentoring' },
  { company: 'Markaz Technologies (YC W22)', role: 'Software Engineer, Mobile', period: '2022 – 2023', note: 'Kotlin Multiplatform app for Android and iOS' },
  { company: 'Croem Pakistan', role: 'Software Developer', period: '2021 – 2022', note: 'Mi-Wallet and traffic-ticket payment apps for the Government of Panama' },
]

export const stack = [
  'Go', 'Python', 'TypeScript', 'Nuxt', 'Vue', 'Node.js', 'Kotlin', 'Kotlin Multiplatform',
  'PostgreSQL', 'Elasticsearch', 'GCP', 'AWS', 'Azure', 'Microservices', 'Web performance',
]

export const quotes = [
  {
    text: 'His insights into system readiness and performance optimization were instrumental in helping us scale the platform effectively. He consistently demonstrated ownership, particularly of Octane’s Content Management System.',
    name: 'Mahnoor Zaheer',
    role: 'Backend Engineer, worked with Wajahat at LAAM',
  },
  {
    text: 'One of the most diligent and hardworking developers I’ve met. His code is never a quick fix; rather he builds scalable, long-term solutions.',
    name: 'Ayesha Dar',
    role: 'Product Design Engineer, worked with Wajahat at Markaz',
  },
]

export const writing = [
  { title: 'Building a Production-Level Elasticsearch Cluster: A Comprehensive Guide', where: 'Medium', date: 'Dec 2024', url: 'https://medium.com/@wajahatiqbalwaji/creating-production-elasticsearch-3-node-cluster-63d8a01c9f94' },
  { title: 'Kotlin Serialization with Polymorphic Types: A Comprehensive Guide', where: 'Medium', date: 'Sep 2023', url: 'https://medium.com/@wajahatiqbalwaji/dynamic-content-delivery-with-polymorphic-types-a-comprehensive-guide-c519ffaac6be' },
  { title: 'Mastering Null Safety with Kotlin: Cleaner, Safer Code', where: 'Medium', date: 'Apr 2022', url: 'https://medium.com/@wajahatiqbalwaji/null-safety-with-kotlin-5d9515076128' },
  { title: 'Injecting Repository in ViewModel using Hilt', where: 'Medium', date: 'Apr 2022', url: 'https://medium.com/@wajahatiqbalwaji/injecting-repository-in-viewmodel-using-hilt-5a227d772fd4' },
]

export const beyond = [
  { title: 'How I started', body: 'I got into programming out of curiosity about hacking: wanting to know how systems work and how they break. I still design that way, by asking how something will fail before it ships.' },
  { title: 'Teaching others', body: 'At HITEC University, where I studied computer science, I co-founded MoboTech and started HiGeeks, student societies that ran workshops and competitions in mobile, web and game development.' },
  { title: 'Off the keyboard', body: 'Basketball, since my university days, is still how I switch off.' },
]

export const education = { school: 'HITEC University', degree: 'BS Computer Science', period: '2017 – 2021' }
