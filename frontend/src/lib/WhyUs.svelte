<script>
  import { whyUs } from './data.js'
</script>

<section id="why" class="band section">
  <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
    <div data-reveal>
      <h2 class="title">Built to be dependable</h2>
      <p class="lead">The reasons organisations across Kenya trust us with their critical systems.</p>
      <a href="#contact" class="btn btn-primary mt-8">Book a demo <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </div>
    <div class="grid gap-4 sm:grid-cols-2 lg:gap-5" data-reveal>
      {#each whyUs as w}
        <article class="card p-6 lg:p-7">
          <div class="icon-box"><i class="fa-solid {w.icon}" aria-hidden="true"></i></div>
          <h3 class="card-title mt-4">{w.title}</h3>
          <p class="card-copy">{w.desc}</p>
        </article>
      {/each}
    </div>
  </div>
</section>
