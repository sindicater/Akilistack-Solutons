<script>
  import { onMount } from 'svelte'
  import Brand from './Brand.svelte'
  import ThemeToggle from './ThemeToggle.svelte'

  import { services } from './data.js'

  export let current = null // the service whose page this is, or null on the home page

  let scrolled = false
  let open = false
  let active = current ? `/${current.slug}/` : ''
  const links = current ? services.map((s) => ({ href: `/${s.slug}/`, label: s.short })) : [
    { href: '#services', label: 'Services' },
    { href: '#approach', label: 'How we work' },
    { href: '#about', label: 'About' },
    { href: '#why', label: 'Why us' },
    { href: '#faq', label: 'FAQ' }
  ]

  onMount(() => {
    const onScroll = () => (scrolled = window.scrollY > 12)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    if (current) return () => window.removeEventListener('scroll', onScroll)
    // A thin line across the upper viewport decides which section is current.
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) active = `#${e.target.id}` })
    }, { rootMargin: '-30% 0px -69% 0px' })
    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s))
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  })
</script>

<svelte:window on:keydown={(e) => e.key === 'Escape' && (open = false)} />

<header class="site-header fixed inset-x-0 top-0 z-50" class:solid={scrolled || open}>
  <nav class="wrap flex h-[4.5rem] items-center justify-between" aria-label="Main">
    <Brand home={!current} />
    <div class="hidden items-center lg:flex {current ? 'gap-4 xl:gap-7' : 'gap-7'}">
      {#each links as l}
        <a href={l.href} class="nav-link text-[.94rem] font-medium" class:active={active === l.href} aria-current={active === l.href ? (current ? 'page' : 'true') : undefined}>{l.label}</a>
      {/each}
      <div class="flex items-center gap-2">
        {#if !current}<ThemeToggle />{/if}
        <a href="#contact" class="btn btn-primary !px-5 !py-2.5 text-[.94rem]">Get in touch</a>
      </div>
    </div>
    <div class="-mr-2 flex items-center lg:hidden">
      {#if !current}<ThemeToggle />{/if}
      <button type="button" class="grid h-11 w-11 place-items-center text-xl" on:click={() => (open = !open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">
        <i class="fa-solid {open ? 'fa-xmark' : 'fa-bars'}" aria-hidden="true"></i>
      </button>
    </div>
  </nav>
  {#if open}
    <div id="mobile-navigation" class="mobile-menu lg:hidden">
      <div class="wrap flex flex-col pb-6 pt-2">
        {#each links as l}<a href={l.href} class="mobile-link py-3.5 text-lg font-medium" on:click={() => (open = false)}>{l.label}</a>{/each}
        <a href="#contact" class="btn btn-primary mt-5 w-full" on:click={() => (open = false)}>Get in touch</a>
      </div>
    </div>
  {/if}
</header>

<style>
  .site-header { border-bottom: 1px solid transparent; transition: background-color .25s, border-color .25s; }
  .solid { background: color-mix(in srgb, var(--bg) 92%, transparent); border-color: var(--line); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); }
  .nav-link { position: relative; padding-block: .5rem; color: var(--muted); transition: color .18s; }
  .nav-link:hover, .nav-link.active { color: var(--ink); }
  .nav-link::after { content: ''; position: absolute; inset: auto 0 0; height: 2px; background: var(--accent); transform: scaleX(0); transition: transform .25s; }
  .nav-link.active::after { transform: scaleX(1); }
  .mobile-link { border-bottom: 1px solid var(--line); }
</style>
