<script>
  import { whyUs } from './data.js'
</script>

<section id="why" class="section">
  <div class="wrap">
    <div class="intro" data-reveal><h2 class="title">Built to be dependable</h2></div>
    <div class="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
      {#each whyUs as w}
        <article>
          <i class="fa-solid {w.icon} accent text-2xl" aria-hidden="true"></i>
          <h3 class="card-title mt-4">{w.title}</h3>
          <p class="card-copy">{w.desc}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .section { background: var(--bg-alt); }
</style>
