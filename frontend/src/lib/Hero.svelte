<script>
  import { onMount } from 'svelte'
  import { mountKeyboard } from './keyboard.js'
  import { play } from './sound.js'

  let canvas
  onMount(() => mountKeyboard(canvas, {
    calm: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    sound: play,
    open: (slug) => { window.location.href = `/${slug}/` }
  }))
</script>

<section id="home" class="hero relative overflow-hidden pt-24 transition-colors duration-300">
  <div class="hero-glow pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <!-- The services on the top row of keys are also links in the next section. -->
  <canvas class="keyboard" bind:this={canvas} aria-hidden="true"></canvas>

  <div class="classic-section pointer-events-none relative z-10 grid items-center">
    <div class="pointer-events-auto animate-fade-up lg:max-w-[42%]">
      <span class="eyebrow">Software · Cybersecurity · Systems</span>
      <h1 class="hero-heading font-extrabold leading-[1.04] tracking-tight">
        If you can imagine it, <span class="hero-accent">we can build it.</span>
      </h1>
      <p class="hero-tagline mt-4">Smart thinking · Secure solutions</p>
      <p class="hero-copy mt-5 max-w-xl text-lg leading-relaxed">
        Akilistack Solutions builds ready-to-use platforms, cybersecurity and bespoke custom systems —
        custom solutions for custom problems — for organisations across Kenya, from national institutions
        to growing enterprises. See a working solution before you commit.
      </p>
      <div class="mt-8 flex flex-wrap gap-4">
        <a href="#contact" class="classic-btn">Start a project <i class="fa-solid fa-arrow-right"></i></a>
        <a href="#services" class="hero-secondary">Explore services</a>
      </div>
      <div class="hero-proof mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
        <span><i class="fa-solid fa-circle-check"></i> Ready-made products</span>
        <span><i class="fa-solid fa-circle-check"></i> Security-first</span>
        <span><i class="fa-solid fa-circle-check"></i> Nairobi-based</span>
      </div>
    </div>
  </div>
</section>

<style>
  .hero-heading { font-size: clamp(2.4rem, 10vw, 3.4rem); text-wrap: balance; }
  .hero-heading span { display: block; }
  .keyboard { position: absolute; left: 0; bottom: 0; width: 100%; height: 26rem; touch-action: pan-y; }
  .hero { padding-bottom: 26rem; }
  @media (min-width: 1024px) {
    .hero { min-height: min(900px, 100vh); align-items: flex-start; padding-top: 2.75rem; padding-bottom: 4rem; }
    .hero-heading { font-size: clamp(2.7rem, 3.75vw, 3.9rem); }
    .keyboard { left: 40%; width: 60%; height: 100%; }
  }
</style>
