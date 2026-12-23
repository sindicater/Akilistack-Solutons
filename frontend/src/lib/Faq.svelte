<script>
  import { faqs, contact } from './data.js'
</script>

<section id="faq" class="section">
  <div class="wrap grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
    <div data-reveal>
      <h2 class="title">Common questions</h2>
      <p class="lead">Something else on your mind? <a href={contact.whatsapp} target="_blank" rel="noreferrer" class="accent font-semibold underline underline-offset-4">Ask us on WhatsApp</a>.</p>
    </div>
    <div class="list" data-reveal>
      {#each faqs as f, i}
        <details name="faq" open={i === 0}>
          <summary class="flex items-center justify-between gap-6 py-5 text-[1.05rem] font-semibold">{f.q}<i class="fa-solid fa-plus accent text-sm" aria-hidden="true"></i></summary>
          <p class="muted max-w-[62ch] pb-6 leading-relaxed">{f.a}</p>
        </details>
      {/each}
    </div>
  </div>
</section>

<style>
  /* Opens and closes smoothly where the browser can size it, and at once where it cannot. */
  .list { interpolate-size: allow-keywords; }
  details::details-content { height: 0; overflow: clip; opacity: 0; transition: height .45s var(--smooth), opacity .3s, content-visibility .45s allow-discrete; }
  details[open]::details-content { height: auto; opacity: 1; }
  details { border-bottom: 1px solid var(--line); }
  .list { border: 1px solid var(--line); border-radius: var(--round); background: var(--surface); box-shadow: var(--shadow); padding-inline: 1.4rem; }
  details:last-child { border-bottom: 0; }
  summary { cursor: pointer; list-style: none; transition: color .18s; }
  summary::-webkit-details-marker { display: none; }
  summary:hover { color: var(--accent); }
  summary i { transition: transform .5s var(--spring); }
  details[open] summary i { transform: rotate(45deg); }
</style>
