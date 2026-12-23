<script>
  import { contact, topic } from './data.js'
</script>

<section class="surface-base pb-20 pt-10 lg:pb-28 lg:pt-14" aria-labelledby="custom-title">
  <div class="wrap">
    <div class="panel relative overflow-hidden px-6 py-12 sm:px-12 lg:px-16 lg:py-16" data-reveal>
      <svg class="hexes pointer-events-none absolute" viewBox="0 0 420 360" aria-hidden="true">
        {#each [[120, 60], [224, 60], [328, 60], [172, 150], [276, 150], [380, 150], [224, 240], [328, 240], [276, 330], [380, 330]] as [x, y]}
          <polygon points="{x},{y - 56} {x + 48.5},{y - 28} {x + 48.5},{y + 28} {x},{y + 56} {x - 48.5},{y + 28} {x - 48.5},{y - 28}" />
        {/each}
      </svg>
      <div class="relative max-w-2xl">
        <h2 id="custom-title" class="title">Custom solutions for custom problems</h2>
        <p class="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">We design and build bespoke systems, integrations, dashboards and automations, shaped around exactly how your organisation works.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#contact" class="btn light" on:click={() => topic.set('Custom build')}>Request a custom build <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
          <a href={contact.whatsapp} target="_blank" rel="noreferrer" class="btn outline-light"><i class="fa-brands fa-whatsapp !text-lg" aria-hidden="true"></i> Chat on WhatsApp</a>
        </div>
      </div>
    </div>
  </div>
</section>

<style>
  .panel { border-radius: 28px; background: radial-gradient(50% 90% at 100% 0%, #13a89e, transparent 75%), radial-gradient(55% 100% at 78% 110%, #2f6fe0, transparent 75%), radial-gradient(40% 80% at 40% 120%, #6d4fd0, transparent 75%), #0b2545; color: #fff; box-shadow: var(--lip), 0 30px 60px -30px rgba(11, 37, 69, .6); }
  .hexes { right: -20px; top: 50%; width: 420px; overflow: visible; transform: translateY(-50%); fill: none; stroke: #fff; stroke-width: 1.5; opacity: .22; }
  .light { background: #fff; color: #0b2545; }
  .light:hover { background: #dff3f1; }
  .outline-light { border-color: rgba(255, 255, 255, .35); }
  .outline-light:hover { border-color: #fff; }
  @media (max-width: 1023px) { .hexes { display: none; } }
</style>
