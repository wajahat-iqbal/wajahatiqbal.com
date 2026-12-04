<script setup lang="ts">
// Decorative: tech logos drift in and out of the empty side gutters on wide screens
const logos = [
  'mongodb', 'postgresql', 'mysql', 'elasticsearch', 'go', 'python', 'kotlin', 'jetpackcompose',
  'typescript', 'nuxt', 'vuedotjs', 'nodedotjs', 'googlecloud', 'android', 'postman', 'openjdk', 'git',
]
const CONTENT_WIDTH = 980
const MIN_GUTTER = 140
const SLOTS_PER_SIDE = 4

interface Slot { id: number, gen: number, side: 'left' | 'right', logo: string, x: number, y: number, size: number, duration: number, delay: number, tilt: number }

const slots = ref<Slot[]>([])
const enabled = ref(false)
let gutter = 0

const rand = (min: number, max: number) => min + Math.random() * (max - min)

function freshLogo(exclude: string[]) {
  const pool = logos.filter((l) => !exclude.includes(l))
  return pool[Math.floor(Math.random() * pool.length)]
}

// Spread slots vertically per side so logos don't pile up on each other
function place(slot: Slot, index: number) {
  const band = 84 / SLOTS_PER_SIDE
  const bandIndex = index % SLOTS_PER_SIDE
  slot.y = 8 + bandIndex * band + rand(0, band - 6)
  const size = rand(30, 46)
  slot.size = size
  slot.x = rand(24, Math.max(28, gutter - size - 24))
  slot.tilt = rand(-8, 8)
  slot.duration = rand(9, 14)
}

function measure() {
  gutter = (window.innerWidth - CONTENT_WIDTH) / 2
  enabled.value = gutter >= MIN_GUTTER && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// A finished logo is replaced by a brand-new element, so no animation is ever edited mid-flight
function cycle(i: number) {
  const slot = slots.value[i]
  slot.logo = freshLogo(slots.value.map((s) => s.logo))
  place(slot, i)
  slot.delay = rand(0.3, 1.5)
  slot.gen++
}

onMounted(() => {
  measure()
  for (const l of logos) new Image().src = `/logos/${l}.svg`
  const list: Slot[] = []
  for (let i = 0; i < SLOTS_PER_SIDE * 2; i++) {
    const slot: Slot = { id: i, gen: 0, side: i < SLOTS_PER_SIDE ? 'left' : 'right', logo: '', x: 0, y: 0, size: 36, duration: 12, delay: rand(0, 8), tilt: 0 }
    slot.logo = freshLogo(list.map((s) => s.logo))
    place(slot, i)
    list.push(slot)
  }
  slots.value = list
  window.addEventListener('resize', measure, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('resize', measure))
</script>

<template>
  <div v-if="enabled" class="tech-float" aria-hidden="true">
    <img
      v-for="(s, i) in slots"
      :key="`${s.id}-${s.gen}`"
      :src="`/logos/${s.logo}.svg`"
      alt=""
      class="tech-logo"
      :style="{
        [s.side]: `${s.x}px`,
        top: `${s.y}vh`,
        width: `${s.size}px`,
        height: `${s.size}px`,
        animationDuration: `${s.duration}s`,
        animationDelay: `${s.delay}s`,
        '--tilt': `${s.tilt}deg`,
      }"
      @animationend="cycle(i)"
    >
  </div>
</template>

<style scoped>
.tech-float { position: fixed; inset: 0; pointer-events: none; z-index: 0; overflow: hidden; }
.tech-logo { position: absolute; opacity: 0; will-change: transform, opacity; backface-visibility: hidden; animation-name: drift; animation-timing-function: linear; animation-iteration-count: 1; animation-fill-mode: both; }
/* Constant-speed drift; only opacity eases in and out */
@keyframes drift {
  0% { opacity: 0; transform: translate3d(0, 20px, 0) rotate(calc(var(--tilt) * -1)); }
  20% { opacity: .55; }
  80% { opacity: .55; }
  100% { opacity: 0; transform: translate3d(0, -28px, 0) rotate(var(--tilt)); }
}
</style>
