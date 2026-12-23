<script>
  import { onMount } from 'svelte'
  import { small, calm } from '../lib/phone.js'
  import { play } from '../lib/sound.js'
  import CableRun from './network/CableRun.svelte'
  // Position in % of the sheet; `up` is the device it depends on.
  const nodes = [
    { id: 'net', name: 'Internet', icon: 'fa-cloud', x: 50, y: 9 },
    { id: 'fw', name: 'Firewall', icon: 'fa-shield-halved', x: 50, y: 31, up: 'net' },
    { id: 'core', name: 'Core switch', icon: 'fa-server', x: 50, y: 54, up: 'fw' },
    { id: 'srv', name: 'Servers', icon: 'fa-database', x: 86, y: 42, up: 'core' },
    { id: 'ups', name: 'UPS', icon: 'fa-car-battery', x: 14, y: 42, up: 'core' },
    { id: 'a', name: 'Floor 1', icon: 'fa-network-wired', x: 17, y: 82, up: 'core' },
    { id: 'b', name: 'Floor 2', icon: 'fa-network-wired', x: 50, y: 82, up: 'core' },
    { id: 'c', name: 'Wi-Fi', icon: 'fa-wifi', x: 83, y: 82, up: 'core' }
  ]
  const by = Object.fromEntries(nodes.map((n) => [n.id, n]))
  let failed = null
  let touched = 0
  let plan
  // On a phone the plan shows what it does: a device drops, the alert appears, and it comes back.
  onMount(() => {
    if (!small() || calm()) return
    const order = ['a', 'fw', 'srv', 'c', 'core', 'ups', 'b']
    let turn = 0
    let seen = false
    const watch = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.3 })
    watch.observe(plan)
    const timer = setInterval(() => {
      if (!seen || document.hidden || Date.now() - touched < 9000) return
      failed = failed ? null : order[turn++ % order.length]
    }, 2700)
    return () => { clearInterval(timer); watch.disconnect() }
  })

  const cut = (n, f) => { for (let c = n; c; c = by[c.up]) if (c.id === f) return true; return false }
  $: affected = failed ? nodes.filter((n) => n.id !== failed && cut(n, failed)) : []
  // Links leave the parent vertically, then turn, like a drawn cable run.
  const run = (n) => { const p = by[n.up]; const m = (p.y + n.y) / 2; return p.x === n.x ? `M${p.x} ${p.y}V${n.y}` : `M${p.x} ${p.y}V${m}H${n.x}V${n.y}` }
</script>

<div class="plan">
  <CableRun offline={cut(by.c, failed)} />
  <div class="sheet" bind:this={plan}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {#each nodes.filter((n) => n.up) as n, i}
        <path d={run(n)} class="cable" class:down={cut(n, failed)} />
        {#if !cut(n, failed)}<path d={run(n)} class="packet" pathLength="100" style="animation-delay: {i * -0.37}s" />{/if}
      {/each}
    </svg>
    {#each nodes as n}
      <button type="button" class="node" class:failed={failed === n.id} class:lost={failed && failed !== n.id && cut(n, failed)} style="left:{n.x}%; top:{n.y}%" aria-pressed={failed === n.id} on:click={() => { touched = Date.now(); failed = failed === n.id ? null : n.id; play(failed ? 'down' : 'up') }}>
        <i class="fa-solid {n.icon}" aria-hidden="true"></i><span>{n.name}</span>
      </button>
    {/each}
  </div>
  <div class="status" class:alert={failed} role="status">
    <i class="fa-solid {failed ? 'fa-bell' : 'fa-circle-check'}" aria-hidden="true"></i>
    {#if failed}<span><b>{by[failed].name} offline.</b> {affected.length ? `Also cut off: ${affected.map((n) => n.name).join(', ')}.` : 'Nothing else affected.'} Alert sent.</span>
    {:else}<span><b>All devices online.</b> Pick one to take it down.</span>{/if}
  </div>
</div>

<style>
  /* On one column the router stands between the words and the plan. */
  @media (max-width: 1023px) { .plan { padding-top: 6.5rem; } }
  .sheet { position: relative; aspect-ratio: 1.18; border: 1.5px solid #fff; outline: 1px solid rgba(255,255,255,.5); outline-offset: 6px; background: linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px) 0 0 / 22px 22px, linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px) 0 0 / 22px 22px, #0f387e; }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  path { fill: none; vector-effect: non-scaling-stroke; }
  .cable { stroke: #fff; stroke-width: 1.6; opacity: .75; }
  .cable.down { stroke: #ff9a8f; stroke-dasharray: 5 6; opacity: 1; }
  .packet { stroke: #ffd25e; stroke-width: 5; stroke-linecap: round; stroke-dasharray: 5 95; animation: packet 1.5s linear infinite; vector-effect: none; stroke-width: .9; }
  @keyframes packet { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
  .node { position: absolute; display: grid; justify-items: center; gap: .25rem; width: 5.6rem; margin-left: -2.8rem; padding: .55rem .2rem; border: 1.5px solid #fff; background: #12408f; color: #fff; font-size: .8rem; font-weight: 600; transform: translateY(-50%); transition: background-color .12s, color .12s; }
  .node i { font-size: 1.25rem; }
  .node:hover { background: #fff; color: #12408f; }
  .failed, .failed:hover { border-color: #ffb4aa; background: #b3261e; color: #fff; }
  .lost { border-style: dashed; border-color: #ff9a8f; color: #ffc9c3; }
  .status { display: flex; align-items: center; gap: .8rem; min-height: 4.2rem; margin-top: 1.4rem; padding: .7rem 1rem; border: 1.5px solid #fff; font-size: .95rem; }
  .alert { border-color: #ffb4aa; background: #b3261e; }
  @media (max-width: 480px) { .sheet { aspect-ratio: .86; } .node { width: 4.7rem; margin-left: -2.35rem; font-size: .74rem; } }
</style>
