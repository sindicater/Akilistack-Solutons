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
        <details open={i === 0}>
          <summary class="flex items-center justify-between gap-6 py-5 text-[1.05rem] font-semibold">{f.q}<i class="fa-solid fa-plus accent text-sm" aria-hidden="true"></i></summary>
          <p class="muted max-w-[62ch] pb-6 leading-relaxed">{f.a}</p>
        </details>
      {/each}
    </div>
  </div>
</section>

<style>
  details { border-bottom: 1px solid var(--line); }
  .list { border-top: 1px solid var(--line); }
  summary { cursor: pointer; list-style: none; transition: color .18s; }
  summary::-webkit-details-marker { display: none; }
  summary:hover { color: var(--accent); }
  summary i { transition: transform .25s; }
  details[open] summary i { transform: rotate(45deg); }
</style>
