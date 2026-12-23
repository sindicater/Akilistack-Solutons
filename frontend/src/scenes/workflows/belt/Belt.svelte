<script>
  // A conveyor belt that takes one file through five departments. FlowBoard shows what each of them recorded.
  import { createEventDispatcher, onMount } from 'svelte'
  import Prop from './Prop.svelte'

  export let line
  export let id // which workflow; a new one starts the belt again
  export let now = -1 // the station at work
  export let past = 0 // how many are finished

  const tell = createEventDispatcher()
  const ACT = 1150
  const beside = (i) => i - (stops[i].prop === 'stamp' ? 0 : 47 / (pitch || 200)) // the file waits next to the machine, not in front of it
  let box, wide = 0, view = 0
  let at = -1.2 // where the file is, counted in stations
  let roll = 0, cam = 0
  let drop = false
  let turn = 0, frame = 0, seen = true, mounted = false, still = false

  $: pitch = wide / 5
  $: x = (at + 0.5) * pitch
  $: stops = line.stops
  // What lies on the file: put there by one station, sometimes taken off by a later one.
  $: load = stops.reduce((got, s, i) => (i < past ? (s.takes ? '' : s.gives || got) : i === now && s.takes ? '' : got), '')

  const follow = (snap) => { const goal = Math.max(0, Math.min(wide - view, x - view / 2)); cam += (goal - cam) * (snap ? 1 : 0.09) }
  // Runs f(0..1) over some time, unless another round has begun. Waits while the belt is out of sight.
  const over = (mine, ms, f) => new Promise((done) => {
    let t = 0, last = 0
    const step = (n) => {
      if (mine !== turn) return
      if (last && seen) t = Math.min(1, t + Math.min(50, Math.max(0, n - last)) / ms)
      last = n
      f?.(t); follow()
      if (t < 1) frame = requestAnimationFrame(step); else done()
    }
    frame = requestAnimationFrame(step)
  })
  const smooth = (t) => t * t * (3 - 2 * t)
  const go = (mine, to, ms, ease = smooth) => { const from = at; let was = x; return over(mine, ms, (t) => { at = from + (to - from) * ease(t); const is = (at + 0.5) * pitch; roll += is - was; was = is }) }

  async function run(quick) {
    cancelAnimationFrame(frame)
    const mine = ++turn, edge = (box.getBoundingClientRect().left + 40) / pitch + 0.5
    now = -1; past = 0
    at = quick ? -0.55 : -edge
    if (quick) { drop = false; cam = 0; requestAnimationFrame(() => (drop = true)) } else drop = false
    for (let i = 0; i < 5; i++) {
      await go(mine, beside(i), i ? 850 : quick ? 420 : 900, i ? smooth : (t) => 1 - (1 - t) ** 2)
      now = i
      await over(mine, ACT)
      now = -1; past = i + 1
    }
    tell('end')
    await over(mine, 700)
    await go(mine, 4.5 + edge, 1000, (t) => t * t)
    await over(mine, 350)
    tell('next')
    run(false)
  }

  let shown = id
  $: if (mounted && id !== shown) { const own = past === 5; shown = id; if (still) past = 5; else if (!own) run(true) }
  /** Start this workflow from the beginning. */
  export function again() { if (mounted && !still) { shown = id; run(true) } }

  onMount(() => {
    still = matchMedia('(prefers-reduced-motion: reduce)').matches
    mounted = true
    if (still) { past = 5; requestAnimationFrame(() => { at = beside(4); requestAnimationFrame(() => follow(true)) }); return }
    const see = new IntersectionObserver(([e]) => (seen = e.isIntersecting))
    see.observe(box)
    requestAnimationFrame(() => run(false))
    return () => { turn++; cancelAnimationFrame(frame); see.disconnect() }
  })
</script>

<div class="belt" bind:this={box} bind:clientWidth={view} aria-hidden="true">
  <div class="track" bind:clientWidth={wide} style="transform: translate3d({-cam}px, 0, 0); --roll: {roll % 28}px">
    <div class="legs"></div>
    {#key id}
      {#each stops as s, i}
        <div class="stop" class:act={i === now} class:done={i < past} style="left: {i * 20 + 10}%; --i: {i}">
          <span class="sign"><i class="fa-solid {i < past ? 'fa-check' : s.icon}"></i>{s.name}</span>
          <Prop stop={s} act={i === now} done={i < past} />
          <span class="counter"></span>
        </div>
      {/each}
    {/key}
    <div class="run"></div>
    <div class="file" class:drop class:hit={now >= 0 && stops[now].prop === 'stamp'} style="transform: translate3d({x}px, 0, 0); opacity: {wide ? 1 : 0}">
      <div class="folder"><i class="fa-solid {line.file}"></i><span class="marks">{#each stops as _, i}<b class:on={i < past}></b>{/each}</span></div>
      {#if load}<span class="load"><i class="fa-solid {load}"></i></span>{/if}
    </div>
  </div>
</div>

<style>
  .belt { position: relative; height: 200px; }
  .track { position: relative; width: max(100%, 760px); height: 100%; will-change: transform; }
  .legs { position: absolute; left: -60vw; right: -60vw; top: 142px; bottom: 0; background: repeating-linear-gradient(90deg, transparent 0 90px, #c9e4e1 90px 98px, transparent 98px 180px); border-bottom: 3px solid #c9e4e1; }
  .run { position: absolute; left: -60vw; right: -60vw; top: 126px; height: 20px; border-radius: 10px; background: repeating-linear-gradient(90deg, rgba(255, 255, 255, .22) 0 3px, transparent 3px 28px) var(--roll) 0 / 28px 4px repeat-x, radial-gradient(circle at 50% 50%, #86b5b0 0 3.5px, #08343a 4px) 0 100% / 28px 16px repeat-x, #08343a; }
  .stop { position: absolute; top: 0; display: flex; flex-direction: column; align-items: center; width: 132px; margin-left: -66px; animation: up .35s calc(var(--i) * 45ms) cubic-bezier(.3, 1.4, .6, 1) both; }
  @keyframes up { from { opacity: 0; transform: translateY(14px); } }
  .sign { display: flex; align-items: center; gap: .4rem; height: 25px; margin-bottom: 7px; padding: 0 .7rem; border: 1px solid var(--line-strong); border-radius: 99px; background: #fff; color: #08343a; font: 700 .84rem/1 var(--display); white-space: nowrap; transition: background-color .2s, border-color .2s, color .2s; }
  .sign i { color: var(--k); font-size: .78rem; transition: color .2s; }
  .act .sign { border-color: var(--k); background: var(--k); color: #fff; } .act .sign i { color: #fff; }
  .done .sign { border-color: var(--k); }
  .counter { position: absolute; top: 116px; width: 124px; height: 12px; border-radius: 6px 6px 0 0; background: #c9e4e1; }
  .file { position: absolute; left: 0; top: 80px; width: 0; }
  .folder { position: absolute; left: -26px; top: 6px; display: grid; place-items: center; width: 52px; height: 40px; padding-bottom: 7px; border: 2px solid #08343a; border-radius: 3px 7px 6px 6px; background: var(--c); color: #08343a; font-size: 1rem; box-shadow: 0 5px 8px -4px rgba(8, 52, 58, .5); }
  .folder::before { content: ''; position: absolute; left: -2px; top: -8px; width: 23px; height: 8px; border: 2px solid #08343a; border-bottom: 0; border-radius: 5px 5px 0 0; background: var(--c); }
  .drop .folder { animation: fall .4s cubic-bezier(.4, 0, .6, 1.3) both; }
  @keyframes fall { from { transform: translateY(-46px) rotate(-8deg); opacity: 0; } }
  .hit .folder { animation: hit .3s .4s; transform-origin: 50% 100%; }
  @keyframes hit { 45% { transform: scaleY(.88); } }
  .marks { position: absolute; bottom: 4px; display: flex; gap: 3px; }
  .marks b { width: 6px; height: 6px; border-radius: 50%; background: rgba(255, 255, 255, .75); transition: background-color .15s, transform .25s cubic-bezier(.3, 1.8, .6, 1); }
  .marks .on { background: var(--k); transform: scale(1.15); }
  .load { position: absolute; left: 4px; top: -13px; display: grid; place-items: center; width: 25px; height: 25px; border: 2px solid #08343a; border-radius: 6px; background: #fff; color: var(--k); font-size: .8rem; animation: land .3s cubic-bezier(.3, 1.5, .6, 1); }
  @keyframes land { from { transform: translateY(-26px); opacity: 0; } }
  @media (min-width: 1024px) and (max-height: 740px) { .belt { height: 188px; } }
</style>
