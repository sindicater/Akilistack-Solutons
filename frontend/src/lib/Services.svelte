<script>
  import AppIcon from './AppIcon.svelte'
  import { services } from './data.js'

  const tools = ['Python', 'JavaScript', 'Node.js', 'Svelte', 'Linux', 'Docker', 'PostgreSQL', 'Git', 'Wireshark', 'Metasploit', 'Burp Suite']
  const logo = (name) => `/tool-logos/${name.toLowerCase().replace(/[^a-z]/g, '')}.svg`

  // So the browser's Back button returns to this section instead of the top.
  const remember = () => history.replaceState(null, '', '#services')
</script>

<section id="services" class="section">
  <div class="wrap">
    <div class="intro" data-reveal>
      <h2 class="title">Solutions that work from day one</h2>
      <p class="lead">Six services. Step inside any of them to see how it works.</p>
    </div>
    <div class="mt-9 grid gap-3 sm:mt-12 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3" data-reveal>
      {#each services as s}
        <article class="service-card">
          <div class="service-icon"><AppIcon name={s.slug} icon="fa-solid {s.icon}" /></div>
          <h3><a href="/{s.slug}/" on:click={remember}>{s.title}</a></h3>
          <p>{s.brief}</p>
          <i class="go fa-solid fa-arrow-right" aria-hidden="true"></i>
        </article>
      {/each}
    </div>
    <div class="belt" data-reveal>
    <ul class="tools" aria-label="Tools we work with">
      {#each tools as t}<li><img src={logo(t)} alt={t} title={t} width="32" height="32" loading="lazy" /></li>{/each}
      {#each tools as t}<li class="again" aria-hidden="true"><img src={logo(t)} alt="" width="32" height="32" loading="lazy" /></li>{/each}
    </ul>
    </div>
  </div>
</section>

<style>
  .service-card { position: relative; padding: 1.9rem; border-radius: var(--round); background: var(--bg-alt); transition: background-color .25s, scale .45s var(--spring); }
  .service-card:active { scale: .985; transition-duration: .25s, 70ms; }
  .service-icon { width: 3.25rem; height: 3.25rem; font-size: 1.4rem; }
  .service-icon :global(.app) { box-shadow: inset 0 1px 1px rgba(255, 255, 255, .4); }
  h3 { margin-top: 1.5rem; font-size: 1.2rem; font-weight: 700; line-height: 1.3; letter-spacing: -.018em; }
  .service-card p { margin-top: .5rem; max-width: 30ch; color: var(--muted); line-height: 1.55; text-wrap: pretty; }
  /* The title link covers the whole card, so a click anywhere opens the page. */
  h3 a::after { content: ''; position: absolute; inset: 0; border-radius: var(--round); }
  h3 a:focus-visible { outline: none; }
  h3 a:focus-visible::after { outline: 2px solid var(--accent); outline-offset: 3px; }
  .go { position: absolute; top: 2.2rem; right: 1.9rem; color: var(--muted); transition: translate .45s var(--spring), color .2s; }
  @media (hover: hover) {
    .service-card:hover { background: var(--accent-soft); }
    .service-card:hover .go { translate: 4px 0; color: var(--accent); }
  }
  /* The tools, in grey until pointed at */
  .tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 1.5rem; margin-top: 3.5rem; }
  .tools img { width: 2rem; height: 2rem; object-fit: contain; filter: grayscale(1) contrast(.55) brightness(.72); opacity: .7; transition: filter .25s, opacity .25s; }
  .tools img:hover { filter: none; opacity: 1; }
  .again { display: none; }
  @media (max-width: 639px) {
    .service-card { display: grid; grid-template-columns: 3rem 1fr; column-gap: 1rem; padding: 1.05rem 2.9rem 1.05rem 1.05rem; }
    .service-icon { grid-row: 1 / 3; align-self: center; width: 3rem; height: 3rem; font-size: 1.3rem; }
    h3 { margin: 0; align-self: end; font-size: 1.08rem; } .service-card p { margin-top: .15rem; font-size: .93rem; line-height: 1.45; }
    .go { top: 50%; right: 1.2rem; margin-top: -.5em; font-size: .9rem; }
  }
  /* On a phone the tools glide past in one line, without end. */
  @media (max-width: 639px) and (prefers-reduced-motion: no-preference) {
    .belt { margin-inline: -1.5rem; overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
    .tools { flex-wrap: nowrap; justify-content: flex-start; gap: 0; width: max-content; animation: glide 26s linear infinite; }
    .tools li { flex: none; padding-right: 2.2rem; } .again { display: block; }
  }
  @keyframes glide { to { transform: translateX(-50%); } }
  @media (min-width: 1024px) { .tools { justify-content: space-between; padding-inline: 1.5rem; } }
</style>
