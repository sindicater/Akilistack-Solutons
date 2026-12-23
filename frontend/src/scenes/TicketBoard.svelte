<script>
  import WindowBar from '../lib/WindowBar.svelte'
  import PaperWork from './ict/PaperWork.svelte'
  import { onMount } from 'svelte'
  import { play } from '../lib/sound.js'
  import { flip } from 'svelte/animate'
  import { crossfade } from 'svelte/transition'

  const [send, receive] = crossfade({ duration: 260, fallback: () => ({ duration: 160, css: (t) => `opacity:${t}; transform: scale(${0.9 + t * 0.1})` }) })
  const jobs = [['Printer jammed', 'fa-print'], ['Password reset', 'fa-key'], ['Wi-Fi slow upstairs', 'fa-wifi'], ['New staff laptop', 'fa-laptop'], ['Email not syncing', 'fa-envelope'], ['Projector fault', 'fa-video'], ['Shared folder access', 'fa-folder-open'], ['Phone line dead', 'fa-phone']]
  const people = ['Amina', 'Otieno', 'Wanjiru']
  const columns = ['New', 'In progress', 'Done']

  let count = 0
  let ringing = false
  let paperwork
  const make = (stage) => { const [name, icon] = jobs[count % jobs.length]; count += 1; return { id: count, no: 1040 + count, name, icon, who: people[count % 3], stage } }
  let tickets = [make(2), make(1), make(1), make(0), make(0)]

  const waiting = () => tickets.filter((t) => t.stage === 0).length // three fit in the column without being cut off
  const arrive = () => { tickets = [make(0), ...tickets.filter((t) => t.stage < 2 || t.id > count - 7)].slice(0, 9) }
  function ring() {
    play('bell')
    ringing = false
    requestAnimationFrame(() => (ringing = true))
    arrive()
  }

  onMount(() => {
    // Move the oldest open ticket along; when the desk is clear, new work arrives.
    const timer = setInterval(() => {
      const open = [...tickets].reverse().filter((t) => t.stage < 2)
      const pick = open.find((t) => t.stage === 1 && open.filter((o) => o.stage === 1).length > 1) || open.find((t) => t.stage === 0) || open[0]
      const done = tickets.filter((t) => t.stage === 2)
      tickets = tickets.map((t) => (t === pick ? { ...t, stage: t.stage + 1 } : t)).filter((t) => !(done.length > 2 && t === done[done.length - 1]))
      if (pick?.stage === 1) paperwork?.fixed()
      if (open.length < 4 && waiting() < 3) tickets = [make(0), ...tickets]
    }, 1500)
    return () => clearInterval(timer)
  })
</script>

<PaperWork bind:this={paperwork} />
<div class="desk">
  <WindowBar title="Support desk" />
  <div class="inside">
  <div class="bar">
    <p class="font-bold">Today <span class="muted font-medium">(demo)</span></p>
    <button type="button" class="bell" on:click={ring}><i class="fa-solid fa-bell" class:ringing aria-hidden="true"></i> Ring the bell</button>
  </div>
  <div class="cols">
    {#each columns as title, stage}
      <div class="col">
        <h2>{title} <span>{tickets.filter((t) => t.stage === stage).length}</span></h2>
        {#each tickets.filter((t) => t.stage === stage).slice(0, 4) as t (t.id)}
          <div class="ticket s{stage}" animate:flip={{ duration: 220 }} in:receive={{ key: t.id }} out:send={{ key: t.id }}>
            <span class="no">#{t.no}</span>
            <strong><i class="fa-solid {t.icon}" aria-hidden="true"></i> {t.name}</strong>
            <span class="who">{stage === 0 ? 'Unassigned' : stage === 1 ? `With ${t.who}` : `Fixed by ${t.who}`}</span>
          </div>
        {/each}
      </div>
    {/each}
  </div>
  </div>
</div>

<style>
  /* Clear glass: the planes and papers show through. The title bar keeps its dark colour. */
  .desk { overflow: hidden; border-radius: var(--round); background: linear-gradient(160deg, rgba(255, 253, 242, .5), rgba(255, 253, 242, .24) 55%, rgba(255, 253, 242, .34)); color: #1d1a10; box-shadow: inset 0 0 0 1px rgba(255, 253, 242, .75), 0 0 0 1px rgba(138, 106, 0, .35), 0 2px 4px rgba(29, 26, 16, .12), 0 30px 50px -30px rgba(29, 26, 16, .55); }
  .desk :global(.window-bar) { --surface: #1d1a10; --ink: #fff; --muted: #cdc3a0; }
  .inside { padding: 1rem; }
  .bar { display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: .2rem .4rem 1rem; }
  .bar .muted { color: #4b4324; }
  .bell { display: flex; align-items: center; gap: .6rem; padding: .65rem 1.1rem; border-radius: 999px; background: #1d1a10; color: #fff; font-weight: 700; white-space: nowrap; transition: background-color .12s; }
  .bell:hover { background: #3a3420; }
  .bell i { color: #ffd43b; }
  .ringing { animation: ring .45s; transform-origin: 50% 0; }
  @keyframes ring { 20% { transform: rotate(24deg); } 45% { transform: rotate(-20deg); } 70% { transform: rotate(12deg); } }
  .cols { display: grid; grid-template-columns: repeat(3, 1fr); gap: .6rem; height: 24rem; overflow: hidden; }
  .col { min-width: 0; padding: .7rem .6rem; border-radius: 12px; background: rgba(138, 106, 0, .09); box-shadow: inset 0 0 0 1px rgba(138, 106, 0, .16); }
  h2 { display: flex; justify-content: space-between; margin-bottom: .6rem; font-size: .9rem; font-weight: 700; }
  h2 span { color: #9c2208; }
  .ticket { position: relative; display: grid; gap: .2rem; margin-bottom: .55rem; padding: .7rem .75rem .7rem .9rem; border-left: 6px solid #c23a16; border-radius: 6px; background: #fffdf2; color: #1d1a10; font-size: .82rem; line-height: 1.3; box-shadow: 0 1px 2px rgba(29, 26, 16, .16), 0 6px 14px -8px rgba(29, 26, 16, .4); }
  .ticket.s1 { border-color: #e39a00; }
  .ticket.s2 { border-color: #2b8a4b; }
  .no, .who { color: #5d5433; font-size: .76rem; }
  @media (min-width: 1024px) { .desk { margin-right: max(0px, 78px - (100vw - 76rem) / 2); } } /* room for the bin beside it */
  @media (max-width: 480px) { .inside { padding: .7rem; } .cols { gap: .35rem; height: 25rem; } .col { padding: .5rem .35rem; } .ticket { padding: .5rem; border-left-width: 4px; font-size: .74rem; } .ticket strong i { display: none; } }
</style>
