<script>
  import WindowBar from '../lib/WindowBar.svelte'
  import { onMount } from 'svelte'
  import { chosen } from '../lib/data.js'
  import { play } from '../lib/sound.js'

  // Shows the same workflows as the decks below. It moves on by itself until somebody picks one.
  export let flows
  let at = 0
  let step = 0 // the step being worked on; 4 means finished
  let picked = false
  $: flow = flows[at]

  function pick(i) { at = i; step = 0; picked = true; $chosen = i; play('pop') }

  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { step = 4; picked = true; return }
    const t = setInterval(() => {
      if (step < 5) step += 1 // one extra beat to read the ending
      else { step = 0; if (!picked) at = (at + 1) % flows.length }
    }, 1000)
    return () => clearInterval(t)
  })
</script>

<div class="flow" style="--c:{flow.c}; --k:{flow.card}">
  <WindowBar title={flow.name} />
  <div class="inside">
  <div class="tabs" role="group" aria-label="Choose a workflow">
    {#each flows as f, i}<button type="button" class:on={i === at} aria-pressed={i === at} on:click={() => pick(i)}>{f.name}</button>{/each}
  </div>
  <ol>
    {#each flow.cards as c, i (flow.id + i)}
      <li class:now={i === step} class:past={i < step}>
        <span class="dot"><i class="fa-solid {i < step ? 'fa-check' : c.icon}" aria-hidden="true"></i></span>
        <span><b>{c.name}</b><small>{c.kind}</small></span>
      </li>
    {/each}
  </ol>
  <p class="end" class:show={step >= 4}><i class="fa-solid fa-circle-check" aria-hidden="true"></i> {flow.done}</p>
  <a href="#tools" on:click={() => ($chosen = at)}>Watch the {flow.name.toLowerCase()} story <i class="fa-solid fa-arrow-down" aria-hidden="true"></i></a>
  </div>
</div>

<style>
  .inside { padding: 1.3rem 1.4rem 1.4rem; }
  .flow { overflow: hidden; border-radius: var(--round); background: #fff; box-shadow: 0 0 0 1px var(--line), 0 30px 50px -26px rgba(8,52,58,.55); }
  .tabs { display: flex; flex-wrap: wrap; gap: .45rem; }
  .tabs button { display: flex; align-items: center; gap: .5rem; min-height: 2.6rem; padding: 0 .9rem; border: 1px solid var(--line-strong); border-radius: 99px; font-size: .92rem; font-weight: 600; color: var(--ink); transition: background-color .15s; }
  .tabs button:hover { background: var(--bg-alt); }
  .tabs .on, .tabs .on:hover { border-color: var(--k); background: var(--k); color: #fff; }
  ol { margin-top: 1.4rem; }
  li { position: relative; display: flex; align-items: center; gap: 1.1rem; padding: .55rem .8rem; border-radius: 18px; transition: background-color .25s; }
  /* The pipe between two steps fills once the work has moved on. */
  li + li { margin-top: .8rem; }
  li:not(:last-child)::after { content: ''; position: absolute; left: 2.2rem; top: calc(100% - .55rem); width: 4px; height: 1.9rem; border-radius: 2px; background: linear-gradient(var(--k) 50%, var(--line) 50%) 0 100% / 100% 200%; transition: background-position .45s; }
  li.past::after { background-position: 0 0; }
  li.now { background: color-mix(in srgb, var(--c) 32%, #fff); }
  .dot { position: relative; z-index: 1; flex: none; display: grid; place-items: center; width: 3.1rem; height: 3.1rem; border-radius: 50%; border: 3px solid var(--line); background: #fff; color: var(--muted); font-size: 1.15rem; transition: background-color .25s, color .25s, transform .25s cubic-bezier(.3, 1.6, .6, 1); }
  .now .dot { border-color: var(--k); background: var(--c); color: #10262a; transform: scale(1.1); }
  .past .dot { border-color: var(--k); background: var(--k); color: #fff; }
  b { display: block; font: 700 1.2rem/1.25 var(--display); }
  small { font-size: .9rem; color: var(--muted); }
  .end { margin-top: 1rem; padding: .7rem 1rem; border-radius: 14px; background: var(--bg-alt); font-weight: 600; opacity: 0; transform: translateY(8px); transition: opacity .2s, transform .25s; }
  .end.show { opacity: 1; transform: none; }
  .end i { color: var(--k); }
  a { display: inline-block; margin-top: 1rem; font-weight: 700; color: var(--k); }
  a:hover { text-decoration: underline; text-underline-offset: 4px; }
</style>
