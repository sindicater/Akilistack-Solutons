<script>
  import { onMount, tick } from 'svelte'
  import { autoplay } from './autoplay.js'
  import { play, soundOn, soundReady } from './sound.js'
  import WindowBar from './WindowBar.svelte'
  import CardTable from './CardTable.svelte'
  import { chosen } from './data.js'
  import { whenSmall } from './phone.js'

  export let chapters
  export let scenes // one drawing per chapter, by id
  export let note = ''
  export let cta
  export let heading
  export let intro

  const none = () => [false, false, false, false]

  let root
  let stage
  let inView = false // enough of the picture is on screen to be worth running into
  let table
  let at = 0
  let seen = chapters.map(none) // the cards already drawn in each deck; these drive the scene
  let order = [0, 1, 2, 3]
  let faceUp = false
  let busy = false
  let pending = null // one key press remembered while the cards are moving
  let split = false // the full deck has been split into five piles
  let visible = false
  let calm = false
  let playing = false // the cards turn and change deck by themselves
  let waiting = true // the deck is face down and the scene is being introduced
  let entrance = 0 // raised to send the people in again
  let staged = false // the people are on stage; they leave once the picture is scrolled away
  let hover = false
  let auto
  let player = false // on a phone the story plays like a video: picture, card and buttons on one screen
  let strip // the row of chapter names
  $: clock = player && !calm // the progress line keeps the time there; elsewhere a timer does
  $: rolling = playing && inView && staged
  // Keep the chapter that is playing in the middle of the row.
  $: if (player && strip) centre(at)
  function centre(i) { const p = strip.children[i]; strip.scrollTo({ left: p.offsetLeft - (strip.clientWidth - p.offsetWidth) / 2, behavior: calm ? 'instant' : 'smooth' }) }

  $: if (faceUp) reveal(at, order[0])
  $: chapter = chapters[at]
  $: on = seen[at]
  $: count = on.filter(Boolean).length
  $: if (!busy && pending) { const act = pending; pending = null; setTimeout(act) }

  // If sound is allowed while a card is already showing, let that card be heard.
  $: if ($soundReady && $soundOn) greet()
  function greet() { if (visible && faceUp) play(chapters[at].cues[order[0]]) }

  function reveal(a, i) {
    if (seen[a][i]) return
    seen[a][i] = true
    const { cues } = chapters[a]
    play(cues[i])
    const last = cues[4]
    if (last && seen[a].every(Boolean)) setTimeout(() => { if (at === a && visible) play(last) }, cues[3] === 'bigbark' ? 700 : 450)
  }

  // Open a deck: the scene is set and its people run in, but no card is turned until start().
  function open(i) {
    if (busy) { pending = () => open(i); return }
    table.rest(() => { at = i; seen[i] = none(); waiting = true; arrive() })
  }
  function arrive() { staged = true; entrance += 1; if (visible || inView) play('run') }

  function start(first = 0) {
    if (busy) { pending = () => start(first); return }
    waiting = false
    table.deal([first, ...[0, 1, 2, 3].filter((i) => i !== first)])
  }
  const shuffle = () => (waiting ? start() : table.shuffle({ swap: () => { seen[at] = none() } }))
  const show = (i) => (waiting ? start(i) : table.show(i))

  function next() {
    if (busy) { pending = next; return }
    if (waiting) { start(); return }
    if (count === 4) { open((at + 1) % chapters.length); return }
    // Whatever was picked by hand, the next card is one not drawn yet.
    const [first, ...rest] = order
    order = [first, ...rest.filter((i) => !on[i]), ...rest.filter((i) => on[i])]
    tick().then(table.next)
  }

  function back() {
    if (busy) { pending = back; return }
    if (count > 1) { seen[at][order[0]] = false; table.back() }
    else if (!waiting) open(at)
    else if (at) {
      // The deck before this one comes back with all its cards drawn.
      waiting = false
      table.shuffle({ rounds: 1, settle: [3, 0, 1, 2], swap: () => { at -= 1; seen[at] = [true, true, true, true]; entrance += 1 } })
    }
  }

  // One turn of autoplay. Returns the time to wait after it.
  function step() {
    const wait = count === 4 ? 2600 : count === 3 ? 4400 : 2500
    next()
    return wait
  }
  function toggle() { playing = !playing; auto.hold(playing ? 300 : 0) }
  const hold = () => auto.hold()
  const byHand = (act) => { hold(); act() }

  function key(e) {
    if (!visible || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return
    if (e.key === 'ArrowRight') byHand(next)
    else if (e.key === 'ArrowLeft') byHand(back)
    else if (e.key.toLowerCase() === 's') byHand(shuffle)
    else if (e.key.toLowerCase() === 'p') toggle()
    else if (chapters[e.key - 1]) byHand(() => open(e.key - 1))
  }

  // On a phone, a tap on the picture pauses it like a video, and a swipe moves on or back.
  let from = null
  function press(e) { from = player ? [e.clientX, e.clientY] : null }
  function lift(e) {
    if (!from) return
    const [x, y] = [e.clientX - from[0], e.clientY - from[1]]
    from = null
    if (Math.abs(x) > 36 && Math.abs(x) > Math.abs(y)) byHand(x < 0 ? next : back)
    else if (Math.abs(x) < 10 && Math.abs(y) < 10) toggle()
  }

  // Things in the picture can be poked: they jump and make their noise.
  function poke(e) {
    if (player) return
    const el = e.target.closest('[data-sound]')
    if (!el) return
    hold()
    play(el.dataset.sound)
    if (!calm) el.animate([{ translate: '0 0' }, { translate: '0 -9px' }, { translate: '0 3px' }, { translate: '0 0' }], { duration: 260, easing: 'ease-out' })
  }

  onMount(() => {
    calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const unwatch = whenSmall((yes) => { player = yes; if (yes && !calm) playing = true })
    auto = autoplay(() => !clock && playing && visible && !hover && !busy, step, 0)
    let started = false
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && $chosen !== null) {
        const i = $chosen
        $chosen = null
        if (!started) at = i
        else if (i !== at) byHand(() => open(i))
      }
      if (visible && !started) { started = true; split = true }
      greetStage()
    }, { threshold: 0.35 })
    const stageObserver = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.35
      if (!entry.isIntersecting) staged = false
      // The player has its own sound button, so the floating ones step aside while it is watched.
      document.documentElement.classList.toggle('watching', player && inView)
      greetStage()
    }, { rootMargin: '-72px 0px 0px', threshold: [0, 0.35] }) // the menu bar covers the top 72px
    // A deck that is just being opened sends its own people in.
    function greetStage() { if (inView && started && !staged && !busy && !pending) arrive() }
    observer.observe(root)
    stageObserver.observe(stage)
    return () => { unwatch(); document.documentElement.classList.remove('watching'); auto.stop(); observer.disconnect(); stageObserver.disconnect() }
  })
</script>

<svelte:window on:keydown={key} />

<section id="tools" class="section heist" style="--c:{chapter.c}; --card:{chapter.card}" bind:this={root}>
  <div class="wrap">
    <div class="head"><h2 class="title">{heading}</h2><p class="lead">{intro}</p></div>

    <div class="piles" class:split class:many={chapters.length > 5} bind:this={strip} style="--n:{chapters.length}" role="group" aria-label="Chapters">
      {#each chapters as c, i}
        <button type="button" class="pile" class:now={i === at} aria-pressed={i === at} style="--c:{c.c}; --k:{c.card}; --from:{((chapters.length - 1) / 2 - i) * 100}%; --tilt:{(i - (chapters.length - 1) / 2) * 5}deg" on:click={() => byHand(() => open(i))}>
          <i class="fa-solid {seen[i].every(Boolean) ? 'fa-check' : c.icon}" aria-hidden="true"></i>
          <span>{c.name}</span>
        </button>
      {/each}
    </div>

    <div class="board">
      <div class="stage" bind:this={stage}>
        <WindowBar title={chapter.name} />
        <!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
        <svg viewBox="0 20 800 584" preserveAspectRatio="xMidYMid slice" class:empty={!staged} aria-hidden="true" on:click={poke} on:pointerdown={press} on:pointerup={lift} on:pointercancel={() => (from = null)}>
          <defs>
            <linearGradient id="h-coat" x2="0" y2="1"><stop stop-color="#3a2e23" /><stop offset="1" stop-color="#14110f" /></linearGradient>
            <linearGradient id="h-dog" x2="0" y2="1"><stop stop-color="#352a22" /><stop offset="1" stop-color="#0f0d0c" /></linearGradient>
            <linearGradient id="h-rim" x2="0" y2="1"><stop stop-color="#ffd08c" /><stop offset="1" stop-color="#b87433" stop-opacity=".55" /></linearGradient>
            <linearGradient id="h-brass" x2="1" y2="1"><stop stop-color="#f2c062" /><stop offset=".5" stop-color="#c78a2c" /><stop offset="1" stop-color="#85540f" /></linearGradient>
            <linearGradient id="h-beam"><stop stop-color="#ffe3a6" stop-opacity=".5" /><stop offset="1" stop-color="#ffe3a6" stop-opacity="0" /></linearGradient>
            <linearGradient id="h-flood" x2="0" y2="1"><stop stop-color="#fffbe0" stop-opacity=".6" /><stop offset="1" stop-color="#fffbe0" stop-opacity=".1" /></linearGradient>
            <linearGradient id="h-street" x2="0" y2="1"><stop stop-color="#2a3a50" /><stop offset="1" stop-color="#ffb35a" /></linearGradient>
            <linearGradient id="h-sky" x2="0" y2="1"><stop stop-color="#0b111b" /><stop offset="1" stop-color="#2a3a4d" /></linearGradient>
            <radialGradient id="h-pool"><stop stop-color="#ffb35a" stop-opacity=".38" /><stop offset="1" stop-color="#ffb35a" stop-opacity="0" /></radialGradient>
            <radialGradient id="h-screen"><stop stop-color="#7fe0b0" stop-opacity=".35" /><stop offset="1" stop-color="#7fe0b0" stop-opacity="0" /></radialGradient>
          </defs>
          <rect width="800" height="620" fill="url(#h-sky)" />
          {#key entrance}<g class="scene"><svelte:component this={scenes[chapter.id]} {on} /></g>{/key}
        </svg>
        {#if player}
          <span class="paused" class:on={!playing} aria-hidden="true"><i class="fa-solid fa-play"></i></span>
          <div class="progress" class:rolling aria-hidden="true">
            {#key `${at} ${waiting} ${count}`}
              {#if waiting && clock}<b on:animationend={() => start()}></b>{/if}
              {#each chapter.cards as _, i}<span class:full={i < count - (clock ? 1 : 0)}>{#if clock && !waiting && i === count - 1}<i style="--t:{count === 4 ? 5.2 : 3.6}s" on:animationend={next}></i>{/if}</span>{/each}
            {/key}
          </div>
        {/if}
        <p class="caption" aria-live={playing ? 'off' : 'polite'}>{count === 4 ? chapter.done : chapter.line}</p>
      </div>

      <CardTable fill bind:this={table} cards={chapter.cards} bind:order bind:faceUp bind:busy bind:hover {calm} {playing} {waiting} last={count === 4} {player} onback={() => byHand(back)} onuse={hold} onnext={next} onshuffle={shuffle} ontoggle={toggle}>
        <ul class="names on-table">
          {#each chapter.cards as c, i}
            <li><button type="button" class="chip" class:on={faceUp && order[0] === i} aria-pressed={faceUp && order[0] === i} on:click={() => byHand(() => show(i))}>{c.name}</button></li>
          {/each}
        </ul>
      </CardTable>
    </div>

    <div class="foot">
      <a href="#contact" class="btn btn-primary">{cta}</a>
      <p class="muted">{note} {player ? 'Tap the picture to pause it. Swipe to move on.' : 'Click things in the picture to hear them.'}<slot /></p>
    </div>
  </div>
</section>

<style>
  .heist { overflow: hidden; }

  .piles { display: grid; grid-template-columns: repeat(auto-fit, minmax(5.2rem, 1fr)); gap: .6rem .5rem; margin-top: 2rem; }
  .pile { position: relative; display: flex; flex-direction: column; align-items: center; gap: .4rem; padding: .8rem .2rem; border: 1px solid var(--line-strong); border-radius: 10px; background: var(--surface); color: var(--muted); font-size: .75rem; font-weight: 600; line-height: 1.2; text-align: center; box-shadow: 3px 3px 0 -1px var(--bg), 3px 3px 0 0 var(--line-strong), 6px 6px 0 -1px var(--bg), 6px 6px 0 0 var(--line); transform: translateX(var(--from)) rotate(var(--tilt)); transition: transform .3s cubic-bezier(.3, .8, .3, 1), background-color .12s, color .12s; }
  .pile i { font-size: 1.15rem; color: var(--c); }
  .split .pile { transform: none; }
  .split .pile:not(.now):hover { color: var(--ink); transform: translateY(-3px); }
  .pile.now { border-color: var(--c); background: var(--c); color: #160b06; }
  .pile.now i { color: inherit; }

  .board { display: grid; gap: 1.25rem; margin-top: 1.75rem; }
  .stage { display: flex; flex-direction: column; border: 1px solid var(--line-strong); border-radius: 16px; overflow: hidden; background: var(--surface); box-shadow: var(--shadow); }
  .stage svg { display: block; width: 100%; flex: 1; min-height: 0; }
  /* Until the section is reached, or reached again, nobody is on stage. */
  .empty :global(.actor) { visibility: hidden; }
  .scene { animation: cut .16s ease-out; }
  @keyframes cut { from { opacity: 0; } }
  .caption { padding: .85rem 1.1rem; border-top: 3px solid var(--c); font-family: var(--display); font-size: 1.1rem; line-height: 1.35; min-height: 4.4rem; display: flex; align-items: center; }

  .stage :global([data-sound]) { cursor: pointer; }

  /* Movements shared by the drawings: each waits for its card, then gets the class `on`. */
  .stage :global(.t) { font-family: var(--display); font-weight: 700; }
  .stage :global(.a-pop) { opacity: 0; transform: scale(.5); transform-box: fill-box; transform-origin: center; transition: transform .24s cubic-bezier(.3, 1.6, .6, 1), opacity .1s; }
  .stage :global(.a-fade) { opacity: 0; transition: opacity .22s; }
  .stage :global(.a-in) { opacity: 0; transform: translate(var(--x, 0), var(--y, 0)); transition: transform .34s cubic-bezier(.2, .9, .3, 1), opacity .12s; }
  .stage :global(.a-pop.on), .stage :global(.a-in.on) { opacity: 1; transform: none; }
  .stage :global(.a-fade.on) { opacity: 1; }
  .stage :global(.a-gone) { transition: opacity .15s; } .stage :global(.a-gone.on) { opacity: 0; }
  .stage :global(.a-draw) { fill: none; stroke-dasharray: 100; stroke-dashoffset: 100; opacity: 0; transition: stroke-dashoffset .6s ease-out, opacity .05s; } .stage :global(.a-draw.on) { stroke-dashoffset: 0; opacity: 1; }
  .stage :global(.a-grow) { transform: scaleY(0); transform-box: fill-box; transform-origin: 50% 100%; transition: transform .35s cubic-bezier(.3, 1.3, .6, 1); } .stage :global(.a-grow.on) { transform: none; }
  .stage :global(.a-flow) { fill: none; stroke-dasharray: 3 14; stroke-linecap: round; animation: a-flow .5s linear infinite; }
  .stage :global(.a-spin) { transform-box: fill-box; transform-origin: center; animation: a-spin 3s linear infinite; }
  .stage :global(.a-bob) { animation: a-bob 1.6s ease-in-out infinite alternate; }
  .stage :global(.a-blink) { animation: a-blink .9s steps(2) infinite; }
  .stage :global(.a-pulse) { transform-box: fill-box; transform-origin: center; animation: a-pulse 1s ease-in-out infinite; }
  @keyframes -global-a-flow { to { stroke-dashoffset: -17; } }
  @keyframes -global-a-spin { to { transform: rotate(360deg); } }
  @keyframes -global-a-bob { to { transform: translateY(-7px); } }
  @keyframes -global-a-blink { 50% { opacity: .25; } }
  @keyframes -global-a-pulse { 30% { transform: scale(1.12); } }
  .names { margin-bottom: .6rem; display: flex; flex-wrap: wrap; justify-content: center; gap: .4rem; }

  .foot { display: flex; flex-wrap: wrap; align-items: center; gap: .75rem 1.25rem; margin-top: 1.5rem; }
  .foot .muted { font-size: .9rem; line-height: 1.5; } .foot :global(small a) { text-decoration: underline; }
  /* Leaves the bottom middle free for the sound button */
  @media (min-width: 1024px) { .foot { flex-wrap: nowrap; justify-content: space-between; } .foot .muted { width: calc(50% - 8.5rem); text-align: right; } }

  /* On a phone or tablet: chapters in one row to swipe through, then the player. */
  @media (max-width: 1023px) {
    .head .lead { margin-top: .75rem; font-size: 1rem; }
    .piles { display: flex; gap: .5rem; margin: 1.4rem -1.5rem 0; padding: 0 1.5rem .35rem; overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; }
    .piles::-webkit-scrollbar { display: none; }
    .piles .pile, .piles.many .pile { flex: none; flex-direction: row; gap: .5rem; min-height: 2.75rem; padding: 0 .95rem; border-radius: 99px; font-size: .88rem; box-shadow: none; transform: none; }
    .pile i { font-size: 1rem; }
    .board { gap: 0; margin: 1rem auto 0; max-width: 44rem; }
    .stage { position: relative; border-bottom: 0; border-radius: 20px 20px 0 0; box-shadow: none; }
    .stage svg { touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
    .stage :global([data-sound]) { cursor: default; }
    .caption { border-top: 0; min-height: 3.9rem; padding: .6rem 1rem; font-size: 1rem; }
    .names { display: none; }
  }
  @media (max-width: 639px) { .board { margin-inline: -.75rem; } .head .lead { display: none; } }
  /* Four lengths of line, one for each card, filling as the story plays. */
  .progress { position: relative; display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; padding: 0 1px; }
  .progress span { height: 5px; overflow: hidden; background: color-mix(in srgb, var(--c) 28%, var(--line-strong)); }
  .progress .full { background: var(--c); }
  .progress span i { display: block; height: 100%; background: var(--c); transform-origin: 0 50%; animation: fill var(--t) linear both paused; }
  .progress b { position: absolute; width: 0; animation: fill 1.7s linear both paused; } /* a moment for the scene to set itself */
  .rolling i, .rolling b { animation-play-state: running !important; }
  @keyframes fill { from { transform: scaleX(0); } }
  .paused { position: absolute; left: 50%; top: 50%; display: grid; place-items: center; width: 4.6rem; height: 4.6rem; margin: -3.4rem 0 0 -2.3rem; border-radius: 50%; background: rgba(10, 16, 24, .62); color: #fff; font-size: 1.6rem; opacity: 0; scale: 1.35; transition: opacity .2s, scale .4s var(--spring); pointer-events: none; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
  .paused i { translate: 2px 0; }
  .paused.on { opacity: 1; scale: 1; }
  @media (min-width: 1024px) and (max-width: 1199px) { .piles.many { gap: .7rem; } .piles.many .pile { gap: .4rem; font-size: .82rem; } }
  @media (min-width: 1024px) { .pile { flex-direction: row; justify-content: center; gap: .65rem; font-size: .95rem; } .piles { grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 1rem; } }
  @media (min-width: 1024px) {
    /* Tight enough for the scene, cards and buttons to share one laptop screen. */
    .heist { padding-block: 2.25rem 5rem; }
    .head { display: flex; align-items: center; justify-content: space-between; gap: 3rem; }
    .head .title { white-space: nowrap; } .head .lead { margin: 0; font-size: 1rem; line-height: 1.5; }
    .piles, .foot { margin-top: 1.25rem; }
    .board { grid-template-columns: 1.22fr 1fr; margin-top: 1.4rem; }
    /* Text stops short of the sound button; two lines are always reserved so the picture never jumps. */
    .caption { padding: .4rem 11.5rem .4rem 1.1rem; font-size: 1.15rem; line-height: 1.3; min-height: 3.9rem; }
    /* One row of names on every deck, so the table keeps its height (small tablets may need two) */
    .names { gap: .3rem; } .names :global(.chip) { padding-inline: .6rem; font-size: .8rem; white-space: nowrap; }
    .stage svg { aspect-ratio: 800 / 560; }
  }
  @media (min-width: 1200px) { .names { flex-wrap: nowrap; } }
</style>
