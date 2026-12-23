<script>
  import Brand from './lib/Brand.svelte'
  import { services } from './lib/data.js'
</script>

<header class="wrap py-6"><Brand home={false} /></header>
<main class="wrap grid flex-1 content-center gap-12 pb-24 pt-8 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
  <div>
    <p class="accent font-semibold">Error 404</p>
    <h1 class="title mt-3">This page isn't here</h1>
    <p class="lead">The link may be old or mistyped. Everything we do is one step away.</p>
    <a href="/" class="btn btn-primary mt-8">Go to the home page</a>
  </div>
  <nav aria-label="Services">
    <ul>
      {#each services as s}
        <li><a href="/{s.slug}/"><span class="icon-box"><i class="fa-solid {s.icon}" aria-hidden="true"></i></span><span class="flex-1 font-semibold">{s.title}</span><i class="go fa-solid fa-arrow-right" aria-hidden="true"></i></a></li>
      {/each}
    </ul>
  </nav>
</main>

<style>
  :global(body #app) { min-height: 100svh; display: flex; flex-direction: column; }
  li { border-top: 1px solid var(--line); }
  li:last-child { border-bottom: 1px solid var(--line); }
  a:not(.btn) { display: flex; align-items: center; gap: 1rem; padding: .8rem 0; }
  .go { color: var(--accent); opacity: 0; transform: translateX(-8px); transition: opacity .2s, transform .35s var(--spring); }
  a:hover .go, a:focus-visible .go { opacity: 1; transform: none; }
</style>
