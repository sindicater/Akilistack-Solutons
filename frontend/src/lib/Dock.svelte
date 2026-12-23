<script>
  import { onMount } from 'svelte'
  import AppIcon from './AppIcon.svelte'
  import { contact, services } from './data.js'
  import { paletteOpen } from './palette.js'

  // The bar of apps at the bottom of the home page. Icons grow as the pointer nears them.
  let dock
  let away = false // out of the way once the contact form or footer is on screen
  let near = false

  const REACH = 150 // pixels either side of the pointer that react
  function swell(e) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    near = true
    for (const item of dock.querySelectorAll('.item')) {
      const box = item.getBoundingClientRect()
      const d = Math.min(1, Math.abs(e.clientX - box.left - box.width / 2) / REACH)
      item.style.setProperty('--grow', (Math.cos(d * Math.PI) + 1) / 2)
    }
  }
  function settle() {
    near = false
    dock.querySelectorAll('.item').forEach((item) => item.style.setProperty('--grow', 0))
  }

  onMount(() => {
    const seen = new Set()
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)))
      away = seen.size > 0
    }, { rootMargin: '0px 0px -90px 0px' })
    document.querySelectorAll('#contact, footer').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  })
</script>

<nav class="dock" class:away class:near bind:this={dock} on:pointermove={swell} on:pointerleave={settle} inert={away || undefined} aria-label="Dock">
  {#each services as s}
    <a class="item" href="/{s.slug}/"><AppIcon name={s.slug} icon="fa-solid {s.icon}" /><span class="tip">{s.title}</span></a>
  {/each}
  <span class="gap" aria-hidden="true"></span>
  <button type="button" class="item" on:click={() => ($paletteOpen = true)}><AppIcon name="search" icon="fa-solid fa-magnifying-glass" /><span class="tip">Search</span></button>
  <a class="item" href={contact.whatsapp} target="_blank" rel="noreferrer"><AppIcon name="whatsapp" icon="fa-brands fa-whatsapp" /><span class="tip">WhatsApp</span></a>
</nav>

<style>
  .dock { position: fixed; z-index: 40; left: 50%; bottom: .7rem; display: none; align-items: flex-end; gap: .55rem; height: 4.3rem; padding: .5rem .65rem; border: 1px solid color-mix(in srgb, var(--ink) 13%, transparent); border-radius: 24px; background: color-mix(in srgb, var(--surface) 52%, transparent); backdrop-filter: blur(28px) saturate(1.9); -webkit-backdrop-filter: blur(28px) saturate(1.9); box-shadow: var(--lip), 0 2px 6px rgba(0, 0, 0, .1), 0 24px 50px -14px rgba(0, 0, 0, .42); translate: -50% 0; transition: translate .55s var(--smooth), opacity .3s; animation: dock-in .9s var(--spring) .35s both; }
  @keyframes dock-in { from { transform: translateY(130%); } }
  .away { translate: -50% 135%; opacity: 0; }
  .item { --grow: 0; --size: calc(3.2rem + var(--grow) * 1.75rem); position: relative; display: block; width: var(--size); height: var(--size); font-size: calc(var(--size) * .44); transition: width .4s var(--spring), height .4s var(--spring), font-size .4s var(--spring); }
  /* Follows the pointer closely while it is inside, and springs back when it leaves. */
  .near .item { transition-duration: .09s; transition-timing-function: ease-out; }
  .item:active :global(.app) { filter: brightness(.72); }
  .item:focus-visible { outline-offset: 4px; border-radius: 26%; }
  .gap { align-self: stretch; width: 1px; margin: .35rem .15rem; background: color-mix(in srgb, var(--ink) 20%, transparent); }
  .tip { position: absolute; left: 50%; bottom: calc(100% + .7rem); padding: .32rem .75rem; border: 1px solid color-mix(in srgb, var(--ink) 13%, transparent); border-radius: 8px; background: var(--surface); color: var(--ink); font-size: .84rem; font-weight: 500; white-space: nowrap; box-shadow: 0 8px 22px -8px rgba(0, 0, 0, .4); opacity: 0; translate: -50% 4px; transition: opacity .12s, translate .3s var(--spring); pointer-events: none; }
  .item:hover .tip, .item:focus-visible .tip { opacity: 1; translate: -50% 0; }
  @media (min-width: 1024px) and (min-height: 600px) { .dock { display: flex; } }
</style>
