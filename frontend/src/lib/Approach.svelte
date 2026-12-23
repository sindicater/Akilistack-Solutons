<script>
  const steps = [
    {
      title: 'Imagine',
      desc: 'We listen to the problem — however large or unusual — and define exactly what success looks like for you.'
    },
    {
      title: 'Design',
      desc: 'We architect a secure, practical solution and show you how it will work before a line of code is shipped.'
    },
    {
      title: 'Build',
      desc: 'We build it as a finished, ready-to-use product — tested, integrated with your systems and fully documented.'
    },
    {
      title: 'Launch & support',
      desc: 'We deploy, train your team, and stand behind it with dependable ongoing support and maintenance.'
    }
  ]
</script>

<section id="approach" class="band section">
  <div class="wrap">
    <div data-reveal>
      <h2 class="title">From idea to live system</h2>
      <p class="lead">A clear, well-governed path from the problem in your head to a working, secure solution in production.</p>
    </div>
    <ol class="steps mt-14 grid gap-x-8 lg:grid-cols-4" data-reveal>
      {#each steps as s, i}
        <li class="step" style="--i:{i}">
          <span class="num" aria-hidden="true">{i + 1}</span>
          <div>
            <h3 class="card-title">{s.title}</h3>
            <p class="card-copy">{s.desc}</p>
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>

<style>
  /* Vertical timeline on small screens, horizontal from lg up. */
  .step { position: relative; display: grid; grid-template-columns: 2.75rem 1fr; gap: 1.25rem; padding-bottom: 2.25rem; }
  .step:last-child { padding-bottom: 0; }
  .num { position: relative; z-index: 1; display: grid; place-items: center; width: 2.75rem; height: 2.75rem; border-radius: 999px; background: var(--btn); color: var(--btn-ink); font-weight: 700; }
  .step:not(:last-child)::before { content: ''; position: absolute; top: 2.75rem; bottom: 0; left: calc(1.375rem - 1px); width: 2px; background: var(--line-strong); }
  @media (min-width: 1024px) {
    .step { display: block; padding-bottom: 0; }
    .num { margin-bottom: 1.5rem; }
    .step:not(:last-child)::before { top: calc(1.375rem - 1px); bottom: auto; left: 3.5rem; right: -1.25rem; width: auto; height: 2px; }
  }
  /* The path is drawn from one step to the next as it comes into view. */
  :global(.reveal) .num { scale: .4; opacity: 0; transition: scale .7s var(--spring), opacity .3s; transition-delay: calc(var(--i) * 140ms); }
  :global(.reveal) .step::before { clip-path: inset(0 100% 100% 0); transition: clip-path .5s var(--smooth); transition-delay: calc(var(--i) * 140ms + 120ms); }
  :global(.reveal.is-visible) .num { scale: 1; opacity: 1; }
  :global(.reveal.is-visible) .step::before { clip-path: inset(0); }
</style>
