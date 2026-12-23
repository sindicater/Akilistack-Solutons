<script>
  import './themes.css'
  import { onMount } from 'svelte'
  import Navbar from './lib/Navbar.svelte'
  import Chapters from './lib/Chapters.svelte'
  import { stories } from './lib/stories.js'
  import Contact from './lib/Contact.svelte'
  import Footer from './lib/Footer.svelte'
  import SoundButton from './lib/SoundButton.svelte'
  import WhatsAppButton from './lib/WhatsAppButton.svelte'
  import { services, topic } from './lib/data.js'
  import { pages } from './lib/pages.js'
  import Pipelines from './lib/Pipelines.svelte'
  import Alley from './scenes/Alley.svelte'
  import Blueprint from './scenes/Blueprint.svelte'
  import TicketBoard from './scenes/TicketBoard.svelte'
  import FlowBoard from './scenes/FlowBoard.svelte'
  import Editor from './scenes/Editor.svelte'
  import ScreenWall from './scenes/ScreenWall.svelte'

  export let slug

  const scenes = {
    cybersecurity: Alley, network: Blueprint, 'ict-service-management': TicketBoard,
    workflows: FlowBoard, software: Editor, 'command-centre': ScreenWall
  }
  const index = services.findIndex((s) => s.slug === slug)
  const service = services[index]
  const following = services[(index + 1) % services.length]
  const page = pages[slug]
  // These two scenes fill the whole opening screen; the rest sit beside the words.
  const full = slug === 'cybersecurity' || slug === 'command-centre'

  topic.set(service.title)

  onMount(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  })
</script>

<Navbar current={service} />
<main>
  <section class="opening drawing" class:full>
    {#if full}<div class="backdrop"><svelte:component this={scenes[slug]} /></div>{/if}
    <div class="wrap inner">
      <div class="words">
        <p class="accent font-semibold">{service.title}</p>
        <h1 class="hero-title">{page.title}</h1>
        <p class="lead !mt-5">{page.lead}</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#contact" class="btn btn-primary">{page.cta}</a>
          <a href="#tools" class="btn btn-ghost">{page.deckCta ?? 'See how it works'}</a>
        </div>
      </div>
      {#if !full}<svelte:component this={scenes[slug]} />{/if}
    </div>
  </section>

  <section class="section work-band">
    <div class="wrap">
      <h2 class="title">{page.workTitle}</h2>
      {#if slug === 'software'}<Pipelines />{/if}
      <ul class="work">
        {#each page.work as [icon, title, text]}
          <li><i class="fa-solid {icon}" aria-hidden="true"></i><h3>{title}</h3><p>{text}</p></li>
        {/each}
      </ul>
    </div>
  </section>

  <Chapters {...stories[slug]} heading={page.deckTitle} intro={page.deckIntro} note={page.note} cta={page.cta}>
    {#if slug === 'cybersecurity'}<br /><small>Dog recording: <a href="https://commons.wikimedia.org/wiki/File:Perro_labrador_ladrando_01.ogg">Luis Alvaz</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, trimmed.</small>{/if}
  </Chapters>
  <Contact />

  <a class="following" href="/{following.slug}/">
    <span class="wrap flex items-center justify-between gap-6 py-10">
      <span><span class="muted block">Next service</span><span class="title mt-1 block">{following.title}</span></span>
      <i class="fa-solid fa-arrow-right accent text-3xl" aria-hidden="true"></i>
    </span>
  </a>
</main>
<Footer home={false} />
<SoundButton pill />
<WhatsAppButton />

<style>
  .opening { position: relative; overflow: hidden; padding: 7.5rem 0 4rem; }
  .inner { position: relative; z-index: 2; display: grid; gap: 3rem; align-items: center; }
  .hero-title { margin-top: .6rem; font-family: var(--display); font-size: var(--hero-size, clamp(2.3rem, 9.5vw, 3.4rem)); font-weight: 700; line-height: 1.06; letter-spacing: var(--hero-track, -.02em); text-wrap: balance; white-space: pre-line; }
  .work-band { background: var(--bg-alt); }
  .following { display: block; border-top: 1px solid var(--line); background: var(--bg); transition: background-color .15s; }
  .following:hover { background: var(--bg-alt); }
  .following i { transition: transform .15s; }
  .following:hover i { transform: translateX(8px); }
  .backdrop { position: absolute; inset: 0; }
  .full { padding-bottom: 31rem; }
  /* Let clicks through to the scene behind the words. */
  .full .inner { pointer-events: none; } .full .words { pointer-events: auto; }
  .full .backdrop { top: auto; height: 33rem; }

  @media (min-width: 1024px) {
    .opening { display: flex; align-items: center; min-height: min(860px, 100vh); padding-block: 6.5rem 3.5rem; }
    .inner { grid-template-columns: 1fr 1.15fr; gap: 3.5rem; }
    .hero-title { font-size: var(--hero-size, clamp(2.8rem, 4.6vw, 4.3rem)); }
    .full .inner { grid-template-columns: 1fr 1fr; }
    .full .backdrop { inset: 0; height: auto; }
  }
</style>
