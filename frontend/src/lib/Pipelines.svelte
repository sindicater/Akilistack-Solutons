<script>
  import { chosen } from './data.js'

  const logo = (n) => `/tool-logos/${n}.svg`
  // `deck` is the position of the matching deck in src/stories/software.js.
  const lanes = [
    { deck: 1, icon: 'fa-window-maximize', c: '#a6e36b', name: 'Web', text: 'Portals, booking systems and internal tools that run in any browser.', tools: [['Svelte', 'svelte'], ['Python', 'python'], ['Node.js', 'nodejs']], test: 'Every browser', out: 'Your own domain' },
    { deck: 2, icon: 'fa-mobile-screen-button', c: '#8fd0ff', name: 'Mobile', text: 'Apps for Android and iPhone, from one code base or fully native.', tools: [['Flutter', 'flutter'], ['Kotlin', 'kotlin']], test: 'Real phones', out: 'App stores' },
    { deck: 3, icon: 'fa-desktop', c: '#ffb37a', name: 'Desktop', text: 'Fast programs for Windows and Linux that keep working offline.', tools: [['PyQt', 'qt'], ['Flutter', 'flutter']], test: 'Old and new PCs', out: 'One installer' }
  ]
</script>

<div class="lanes">
  {#each lanes as l, n}
    <article style="--c:{l.c}; --n:{n}">
      <div class="about">
        <h3><i class="fa-solid {l.icon}" aria-hidden="true"></i> {l.name} pipeline</h3>
        <p>{l.text}</p>
        <a href="#tools" on:click={() => ($chosen = l.deck)}>Watch it run <i class="fa-solid fa-arrow-down" aria-hidden="true"></i></a>
      </div>
      <div class="pipe">
        <span class="track" aria-hidden="true"><i></i><i></i><i></i></span>
        <ol>
          <li><span class="stop"><i class="fa-solid fa-pencil" aria-hidden="true"></i></span><b>Design</b><small>Drawn with you</small></li>
          <li><span class="stop wide">{#each l.tools as [, file]}<img src={logo(file)} alt="" />{/each}</span><b>Build</b><small>{l.tools.map(([t]) => t).join(', ')}</small></li>
          <li><span class="stop"><i class="fa-solid fa-vial-circle-check" aria-hidden="true"></i></span><b>Test</b><small>{l.test}</small></li>
          <li><span class="stop last"><i class="fa-solid fa-rocket" aria-hidden="true"></i></span><b>Release</b><small>{l.out}</small></li>
        </ol>
      </div>
    </article>
  {/each}
</div>

<style>
  .lanes { display: grid; gap: 1rem; margin-top: 2.5rem; }
  article { display: grid; gap: 1.6rem; padding: 1.5rem; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); }
  h3 { font: 700 1.2rem/1.3 var(--display); letter-spacing: -.03em; }
  h3 i, a, .stop > i { color: var(--c); }
  h3 i { margin-right: .4rem; }
  .about p { margin-top: .5rem; color: var(--muted); line-height: 1.55; }
  a { display: inline-block; margin-top: .7rem; font-weight: 600; }
  a:hover { text-decoration: underline; text-underline-offset: 4px; }
  .pipe { position: relative; align-self: center; }
  ol { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); text-align: center; }
  /* The pipe runs behind the four stops, from the middle of the first to the middle of the last. */
  .track { position: absolute; top: 1.35rem; left: 12.5%; right: 12.5%; height: 8px; border-radius: 4px; background: var(--line-strong); overflow: hidden; }
  .track i { position: absolute; inset: 0; animation: along 3.6s linear infinite; animation-delay: calc(var(--n) * -.4s); }
  .track i:nth-child(2) { animation-delay: calc(var(--n) * -.4s - 1.2s); } .track i:nth-child(3) { animation-delay: calc(var(--n) * -.4s - 2.4s); }
  .track i::after { content: ''; position: absolute; left: 0; width: 2.4rem; height: 100%; border-radius: 4px; background: var(--c); }
  @keyframes along { from { transform: translateX(-2.6rem); } to { transform: translateX(100%); } }
  .stop { display: inline-flex; align-items: center; justify-content: center; gap: .45rem; min-width: 3.2rem; height: 3.2rem; padding: 0 .6rem; border: 2px solid var(--c); border-radius: 12px; background: var(--panel); font-size: 1.15rem; }
  .wide { background: #fff; } .wide img { width: 1.6rem; height: 1.6rem; object-fit: contain; }
  .last { background: var(--c); } .last > i { color: #15101f; }
  b { display: block; margin-top: .6rem; font-size: .98rem; }
  small { display: block; margin: .1rem auto 0; padding: 0 .2rem; font-size: .85rem; line-height: 1.35; color: var(--muted); }
  @media (max-width: 639px) { article { padding: 1.2rem .9rem; } .stop { min-width: 2.7rem; padding: 0 .35rem; gap: .2rem; } .wide { padding: 0 .2rem; gap: .12rem; } .wide img { width: 1rem; height: 1rem; } b { font-size: .88rem; } small { font-size: .76rem; } }
  @media (min-width: 1024px) { article { grid-template-columns: 19rem 1fr; gap: 2.5rem; } }
</style>
