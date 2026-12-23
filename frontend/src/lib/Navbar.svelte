<script>
  import { onMount } from 'svelte'
  import Brand from './Brand.svelte'
  import Palette from './Palette.svelte'
  import { paletteOpen } from './palette.js'
  import { services } from './data.js'

  export let current = null // the service whose page this is, or null on the home page

  export let base = '' // '/' on other pages that use the home menu
  export let page = '' // the menu entry for this page, if it has one

  let scrolled = false
  let open = false
  let mac = false
  let header

  // The phone menu drops down from the bar and is put away a little faster than it came.
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const drop = (node, { duration }) => ({ duration: still() ? 0 : duration, css: (t) => { const e = 1 - (1 - t) ** 4; return `opacity: ${Math.min(1, t * 1.6)}; transform: translateY(${(e - 1) * 14}px); clip-path: inset(0 0 ${(1 - e) * 100}% 0)` } })
  let active = current ? `/${current.slug}/` : page
  const links = current ? services.map((s) => ({ href: `/${s.slug}/`, label: s.short })) : [
    { href: `${base}#services`, label: 'Services' },
    { href: `${base}#approach`, label: 'How we work' },
    { href: `${base}#why`, label: 'Why us' },
    { href: `${base}#about`, label: 'About' },
    { href: `${base}#faq`, label: 'FAQ' }
  ]

  onMount(() => {
    mac = /Mac|iPhone|iPad/.test(navigator.userAgent)
    const onScroll = () => (scrolled = window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    if (current || page) return () => window.removeEventListener('scroll', onScroll)
    // A thin line across the upper viewport decides which section is current.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) active = `#${e.target.id}` })
    }, { rootMargin: '-30% 0px -69% 0px' })
    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s))
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  })
</script>

<svelte:window on:keydown={(e) => e.key === 'Escape' && (open = false)} on:pointerdown={(e) => open && !header.contains(e.target) && (open = false)} />

<header bind:this={header} class="site-header fixed inset-x-0 top-0 z-50" class:solid={scrolled || open} class:over={!!page} class:flat={!current && !page}>
  <nav class="wrap flex items-center justify-between" aria-label="Main">
    <Brand home={!current && !page} />
    <div class="hidden items-center lg:flex {current ? 'gap-4 xl:gap-7' : 'gap-7'}">
      {#each links as l}
        <a href={l.href} class="nav-link text-[.94rem] font-medium" class:active={active === l.href} aria-current={active === l.href ? (current || page ? 'page' : 'true') : undefined}>{l.label}<span class="line" aria-hidden="true"></span></a>
      {/each}
      <div class="flex items-center gap-1.5">
        <button type="button" class="tool" on:click={() => ($paletteOpen = true)} aria-label="Search and jump to" title="Jump to ({mac ? '⌘K' : 'Ctrl K'})"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></button>
        <a href="#contact" class="btn btn-primary ml-1.5 !px-5 !py-2.5 text-[.94rem]">Get in touch</a>
      </div>
    </div>
    <div class="flex items-center lg:hidden">
      <button type="button" class="tool" on:click={() => { open = false; $paletteOpen = true }} aria-label="Search and jump to"><i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i></button>
      <button type="button" class="tool" on:click={() => (open = !open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">
        <span class="burger" class:open aria-hidden="true"></span>
      </button>
    </div>
  </nav>
  {#if open}
    <div id="mobile-navigation" class="mobile-menu lg:hidden" in:drop={{ duration: 320 }} out:drop={{ duration: 180 }}>
      <div class="wrap flex flex-col pb-6 pt-2">
        {#each links as l}<a href={l.href} class="mobile-link py-3.5 text-lg font-medium" on:click={() => (open = false)}>{l.label}</a>{/each}
        <a href="#contact" class="btn btn-primary mt-5 w-full" on:click={() => (open = false)}>Get in touch</a>
      </div>
    </div>
  {/if}
</header>
<Palette home={!current && !page} />

<style>
  /* Frosted glass: the page shows through, blurred, once it is scrolled beneath the bar. */
  /* A pane of glass floating over the page. The blur is on the bar itself, not a layer inside it: a named transition element hides the page from its own children's blur. */
  .site-header { top: .7rem; width: min(80rem, 100% - 1.4rem); margin-inline: auto; border: 1px solid color-mix(in srgb, var(--ink) 11%, transparent); border-radius: 20px; background-color: color-mix(in srgb, var(--surface) 46%, transparent); backdrop-filter: blur(26px) saturate(1.9); -webkit-backdrop-filter: blur(26px) saturate(1.9); box-shadow: var(--lip), 0 1px 2px rgba(0, 0, 0, .05), 0 10px 30px -16px rgba(0, 0, 0, .3); transition: background-color .3s, box-shadow .3s; }
  .solid { background-color: color-mix(in srgb, var(--surface) 82%, transparent); box-shadow: var(--lip), 0 1px 3px rgba(0, 0, 0, .08), 0 18px 40px -18px rgba(0, 0, 0, .45); }
  @media (max-width: 1023px) { .solid { background-color: var(--surface); } }
  .over { background-color: color-mix(in srgb, var(--surface) 95%, transparent); } /* pages that open on a dark picture */
  /* The home page has a plain bar across the top, with a hairline once the page moves beneath it. */
  .flat { top: 0; width: 100%; border-width: 0 0 1px; border-color: transparent; border-radius: 0; background-color: color-mix(in srgb, var(--surface) 90%, transparent); box-shadow: none; }
  .flat.solid { border-color: var(--line); }
  .site-header nav { height: 3.75rem; padding-inline: 1.15rem .55rem; }
  .site-header.flat nav { height: 3.5rem; padding-inline: 1.5rem; }
  @media (min-width: 1024px) { .site-header.flat nav { padding-inline: 2rem; } }
  .flat nav > div .btn { min-height: 0; padding: .5rem 1rem !important; border-radius: 8px; }
  .flat .mobile-menu { border-radius: 0; }
  .nav-link { position: relative; padding-block: .5rem; color: var(--muted); transition: color .2s; }
  .nav-link:hover, .nav-link.active { color: var(--ink); }
  .line { position: absolute; inset: auto 0 0; height: 2px; border-radius: 2px; background: var(--accent); transform: scaleX(0); transition: transform .45s var(--spring); }
  .active .line { transform: none; }
  .mobile-menu { max-height: calc(100dvh - 6rem); border-radius: 0 0 19px 19px; overflow-y: auto; overscroll-behavior: contain; border-top: 1px solid var(--line); background: var(--surface); }
  .mobile-link { border-bottom: 1px solid var(--line); }
  .mobile-link:active { color: var(--accent); }
  .burger, .burger::before, .burger::after { display: block; width: 20px; height: 2px; border-radius: 2px; background: currentColor; transition: transform .4s var(--spring), background-color .15s; }
  .burger { position: relative; }
  .burger::before, .burger::after { content: ''; position: absolute; }
  .burger::before { transform: translateY(-6px); } .burger::after { transform: translateY(6px); }
  .burger.open { background: transparent; }
  .burger.open::before { background: currentColor; transform: rotate(45deg); } .burger.open::after { background: currentColor; transform: rotate(-45deg); }
</style>
