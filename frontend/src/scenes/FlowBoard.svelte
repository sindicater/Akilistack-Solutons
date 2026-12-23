<script>
  import WindowBar from '../lib/WindowBar.svelte'
  import Belt from './workflows/belt/Belt.svelte'
  import lines from './workflows/belt/lines.js'
  import { chosen } from '../lib/data.js'
  import { play } from '../lib/sound.js'

  // The belt carries one file through five departments, and this card fills itself in as each of them finishes.
  // It goes on to the next workflow by itself until somebody picks one.
  export let flows
  let at = Math.max(0, flows.findIndex((f) => f.id === 'health'))
  let now = -1 // the department at work
  let past = 0 // how many have finished
  let picked = false
  let belt
  $: flow = flows[at]
  $: line = lines[flow.id]

  function pick(i) { const same = i === at; at = i; now = -1; past = 0; picked = true; $chosen = i; play('pop'); if (same) belt.again() }
  function next() { if (!picked) at = (at + 1) % flows.length }
</script>

<div class="flow" style="--c:{flow.c}; --k:{flow.card}">
  <WindowBar title={flow.name} />
  <div class="inside">
  <div class="tabs" role="group" aria-label="Choose a workflow">
    {#each flows as f, i}<button type="button" class:on={i === at} aria-pressed={i === at} on:click={() => pick(i)}>{f.name}</button>{/each}
  </div>
  <ol>
    {#each line.stops as s, i (flow.id + i)}
      <li class:now={i === now} class:past={i < past}>
        <span class="dot"><i class="fa-solid {i < past ? 'fa-check' : s.icon}" aria-hidden="true"></i></span>
        <b>{s.name}</b><small>{i < past ? s.says : i === now ? 'Working…' : 'Waiting'}</small>
      </li>
    {/each}
  </ol>
  <div class="foot">
    <a href="#tools" on:click={() => ($chosen = at)}>Watch the {flow.name === 'HR' ? 'HR' : flow.name.toLowerCase()} story <i class="fa-solid fa-arrow-down" aria-hidden="true"></i></a>
    <p class="end" class:show={past === 5}><i class="fa-solid fa-circle-check" aria-hidden="true"></i> {line.end}</p>
  </div>
  </div>
</div>
<div class="floor" style="--c:{flow.c}; --k:{flow.card}"><Belt bind:this={belt} {line} id={flow.id} bind:now bind:past on:next={next} /></div>

<style>
  .inside { padding: 1.1rem 1.3rem 1.1rem; }
  .flow { overflow: hidden; border-radius: var(--round); background: #fff; box-shadow: 0 0 0 1px var(--line), 0 30px 50px -26px rgba(8,52,58,.55); }
  .tabs { display: flex; flex-wrap: wrap; gap: .4rem .25rem; }
  .tabs button { display: flex; align-items: center; gap: .5rem; min-height: 2.6rem; padding: 0 .56rem; border: 1px solid var(--line-strong); border-radius: 99px; font-size: .84rem; font-weight: 600; color: var(--ink); transition: background-color .15s; }
  .tabs button:hover { background: var(--bg-alt); }
  .tabs .on, .tabs .on:hover { border-color: var(--k); background: var(--k); color: #fff; }
  ol { margin-top: 1rem; }
  li { position: relative; display: flex; align-items: center; gap: .9rem; padding: .22rem .9rem .22rem .5rem; border-radius: 14px; transition: background-color .2s; }
  /* The pipe between two departments fills once the file has moved on. */
  li + li { margin-top: .35rem; }
  li:not(:last-child)::after { content: ''; position: absolute; left: 1.72rem; top: calc(100% - .3rem); width: 4px; height: 1rem; border-radius: 2px; background: linear-gradient(var(--k) 50%, var(--line) 50%) 0 100% / 100% 200%; transition: background-position .35s; }
  li.past::after { background-position: 0 0; }
  li.now { background: color-mix(in srgb, var(--c) 32%, #fff); }
  .dot { position: relative; z-index: 1; flex: none; display: grid; place-items: center; width: 2.6rem; height: 2.6rem; border-radius: 50%; border: 3px solid var(--line); background: #fff; color: var(--muted); font-size: 1rem; transition: background-color .2s, color .2s, transform .25s cubic-bezier(.3, 1.6, .6, 1); }
  .now .dot { border-color: var(--k); background: var(--c); color: #10262a; transform: scale(1.06); }
  .past .dot { border-color: var(--k); background: var(--k); color: #fff; }
  b { font: 700 1.1rem/1.25 var(--display); }
  small { margin-left: auto; font-size: .9rem; color: var(--muted); text-align: right; }
  .past small { font-weight: 700; color: var(--k); }
  .foot { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .3rem 1rem; margin-top: .9rem; }
  .end { font-size: .95rem; font-weight: 600; opacity: 0; transform: translateY(6px); transition: opacity .2s, transform .25s; }
  .end.show { opacity: 1; transform: none; }
  .end i { color: var(--k); }
  a { font-weight: 700; color: var(--k); }
  a:hover { text-decoration: underline; text-underline-offset: 4px; }
  /* On a phone the belt comes between the words and the card; on a computer it stands on the bottom edge. */
  .floor { order: -1; min-width: 0; margin-top: -1rem; }
  :global(html.theme-flow section.opening.drawing .words) { order: -2; }
  /* One row of names to swipe through on a phone */
  @media (max-width: 639px) { .tabs { flex-wrap: nowrap; margin-inline: -1.3rem; padding-inline: 1.3rem; overflow-x: auto; scrollbar-width: none; } .tabs::-webkit-scrollbar { display: none; } .tabs button { flex: none; } }
  @media (min-width: 1024px) {
    .floor { order: 0; grid-column: 1 / -1; margin-top: 0; }
    :global(html.theme-flow section.opening.drawing) { align-items: stretch; padding: 5.8rem 0 0; }
    :global(html.theme-flow section.opening.drawing .inner) { grid-template-rows: 1fr auto; row-gap: 1.4rem; }
    :global(html.theme-flow section.opening.drawing .words) { order: 0; }
  }
  @media (min-width: 1024px) and (max-height: 740px) {
    :global(html.theme-flow section.opening.drawing) { padding-top: 5.3rem; }
    :global(html.theme-flow section.opening.drawing .inner) { row-gap: 1.1rem; }
    .inside { padding: .8rem 1.1rem .75rem; } .tabs button { min-height: 2.35rem; } ol { margin-top: .6rem; } li + li { margin-top: .15rem; } li { padding-block: .12rem; }
    .dot { width: 2.2rem; height: 2.2rem; font-size: .88rem; border-width: 2px; } li:not(:last-child)::after { left: 1.5rem; } .foot { margin-top: .5rem; }
  }
</style>
