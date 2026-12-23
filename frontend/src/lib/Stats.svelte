<script>
  import { onMount } from 'svelte'
  import { stats } from './data.js'

  const parsed = stats.map(({ value }) => {
    const [, number, suffix] = value.match(/^(\d+)(.*)$/)
    return { number: Number(number), suffix }
  })
  let shown = stats.map(({ value }) => value)
  let section

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    let frame = 0
    // Count up once, the first time the figures come into view.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now) => {
        const t = Math.min((now - start) / 900, 1)
        const eased = 1 - Math.pow(1 - t, 4)
        shown = parsed.map(({ number, suffix }) => `${Math.round(number * eased)}${suffix}`)
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { threshold: 0.4 })
    observer.observe(section)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  })
</script>

<section bind:this={section} aria-label="At a glance">
  <dl class="wrap grid grid-cols-2 gap-x-4 gap-y-9 py-10 text-center lg:grid-cols-4 lg:py-14">
    {#each stats as s, i}
      <div class="flex flex-col-reverse justify-end">
        <dt class="muted mt-2 text-[.95rem]">{s.label}</dt>
        <dd class="text-4xl font-bold tabular-nums tracking-tight sm:text-5xl"><span aria-hidden="true">{shown[i]}</span><span class="sr-only">{s.value}</span></dd>
      </div>
    {/each}
  </dl>
</section>
