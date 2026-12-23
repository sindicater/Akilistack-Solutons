<script>
  import AppIcon from './AppIcon.svelte'
  import { services } from './data.js'

  const tools = [
    { name: 'Python', logo: '/tool-logos/python.svg' },
    { name: 'JavaScript', logo: '/tool-logos/javascript.svg' },
    { name: 'Metasploit', logo: '/tool-logos/metasploit.svg' },
    { name: 'Node.js', logo: '/tool-logos/nodejs.svg' },
    { name: 'Svelte', logo: '/tool-logos/svelte.svg' },
    { name: 'Linux', logo: '/tool-logos/linux.svg' },
    { name: 'Docker', logo: '/tool-logos/docker.svg' },
    { name: 'Nmap', icon: 'fa-network-wired' },
    { name: 'Wireshark', logo: '/tool-logos/wireshark.svg' },
    { name: 'Burp Suite', logo: '/tool-logos/burpsuite.svg' },
    { name: 'PostgreSQL', logo: '/tool-logos/postgresql.svg' },
    { name: 'Git', logo: '/tool-logos/git.svg' }
  ]

  // So the browser's Back button returns to this section instead of the top.
  const remember = () => history.replaceState(null, '', '#services')

  // Where the light sits on the card under the pointer.
  function light(event) {
    const card = event.target.closest('.service-card')
    if (!card) return
    const box = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${event.clientX - box.left}px`)
    card.style.setProperty('--my', `${event.clientY - box.top}px`)
  }
</script>

<div class="surface-base">
<section id="services" class="classic-section surface-base relative isolate overflow-hidden">
  <div class="tool-logo-wall pointer-events-none absolute inset-0 z-0" aria-hidden="true">
    {#each tools as tool}
      <div class="tool-logo-tile" title={tool.name}>
        {#if tool.logo}<img class="tool-logo-mark" src={tool.logo} alt="" />
        {:else}<i class="{tool.brand ? 'fa-brands' : 'fa-solid'} {tool.icon}"></i>{/if}
      </div>
    {/each}
  </div>
  <div class="services-content relative z-10">
  <div class="mx-auto max-w-2xl text-center">
    <span class="eyebrow">What we do</span>
    <h2 class="section-title">Solutions that work from day one</h2>
    <p class="section-copy mt-4">From service management to security, we deliver finished systems — and build custom solutions when you need something made just for you.</p>
  </div>
  <!-- svelte-ignore a11y-no-static-element-interactions -->
  <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" on:pointermove={light}>
    {#each services as s}
      <article class="service-card group relative flex flex-col p-7">
        <div class="service-icon h-16 w-16 text-[1.7rem]"><AppIcon name={s.slug} icon="fa-solid {s.icon}" /></div>
        <h3 class="mt-5 text-xl font-bold"><a class="opener" href="/{s.slug}/" on:click={remember}>{s.title}</a></h3>
        <p class="mt-2 text-sm leading-relaxed">{s.desc}</p>
        <span class="hint mt-auto pt-5 text-sm font-semibold" aria-hidden="true">Step inside <i class="fa-solid fa-arrow-right ml-1.5 text-xs"></i></span>
      </article>
    {/each}
  </div>
  </div>
</section>
</div>

<style>
  /* The title link covers the whole card, so a click anywhere opens the page. */
  .opener::after { content: ''; position: absolute; inset: 0; border-radius: 22px; }
  .opener:focus-visible { outline: none; }
  .opener:focus-visible::after { outline: 2px solid var(--accent); outline-offset: 3px; }
  .hint { color: var(--accent); }
</style>
