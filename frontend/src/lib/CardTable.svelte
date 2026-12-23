<script>
  import { onDestroy, tick } from 'svelte'
  import SoundButton from './SoundButton.svelte'
  import { play as sound } from './sound.js'

  // The fanned deck used on every service page. The parent decides what happens around it.
  export let cards
  export let order = cards.map((_, i) => i) // order[0] is the top card
  export let faceUp = false
  export let busy = false
  export let hover = false
  export let calm = false
  export let playing = true
  export let waiting = false // squared up and face down, until somebody starts it
  export let last = false // every card is out, so the next one is a new deck
  export let fill = false // stretch to the height beside it
  export let player = false // on a phone: one wide card at a time, with Back, Pause and Next
  export let onback = () => {}
  export let onuse = () => {} // someone touched the deck
  export let onnext = () => next()
  export let onshuffle = () => shuffle()
  export let ontoggle = () => {}

  let split = false // the two halves of the deck are pulled apart
  let leaving = null
  let dragX = 0
  let side = 1 // which way the last card was thrown
  let dragStart = null
  let speed = 0 // of the finger, in pixels per millisecond
  let lastX = 0
  let lastT = 0
  let homing = false // let go too early, so the card is springing back
  let alive = true
  onDestroy(() => (alive = false))

  $: top = cards[order[0]]
  const wait = (ms) => new Promise((r) => setTimeout(r, ms))
  const lift = (list, id) => (id === undefined ? list : [id, ...list.filter((x) => x !== id)])

  function mixed(list) {
    const a = [...list]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]]
    }
    // Always finish on a different top card, so a shuffle visibly changes something.
    return a[0] === list[0] ? [...a.slice(1), a[0]] : a
  }

  // `pick` puts one card on top, `settle` fixes the whole order, and `swap` runs while
  // the cards are face down, so the parent can change what is printed on them.
  export async function shuffle({ pick, settle, swap, rounds = 1 } = {}) {
    if (busy) return
    busy = true
    dragX = 0
    sound('shuffle')
    const showing = faceUp
    faceUp = false
    if (showing && !calm) await wait(80)
    for (let i = 0; i < (calm ? 1 : rounds) && alive; i++) {
      if (!calm) { split = true; await wait(90) }
      if (i === 0 && swap) { swap(); await tick() }
      order = settle && (calm || i === rounds - 1) ? settle : lift(mixed(order), pick) // cards change depth while apart, then riffle back together
      await tick()
      if (!calm) { split = false; await wait(90) }
    }
    if (!alive) return
    faceUp = true
    busy = false
  }

  // Start a waiting deck at once: the first card turns as it is pressed, and the riffle happens around it.
  export function deal(settle) {
    sound('shuffle')
    order = settle
    faceUp = true
    if (calm) return
    split = true
    setTimeout(() => (split = false), 90)
  }

  // Turn the cards face down and square them up, ready to be started.
  export async function rest(swap) {
    if (busy) return
    busy = true
    dragX = 0
    sound('flip')
    faceUp = false
    if (!calm) await wait(90)
    swap()
    order = cards.map((_, i) => i)
    busy = false
  }

  export async function next() {
    if (busy) return
    sound('flip')
    if (calm) { order = [...order.slice(1), order[0]]; return }
    busy = true
    leaving = { id: order[0], dir: side }
    side = 1
    await wait(player ? 170 : 100)
    order = [...order.slice(1), order[0]]
    leaving = null
    busy = false
  }

  export function back() {
    if (busy) return
    sound('flip')
    order = [order[order.length - 1], ...order.slice(0, -1)]
  }

  export function show(id) {
    if (busy || order[0] === id) return
    sound('flip')
    order = lift(order, id)
  }

  function position(id, order, split, leaving, dragX, waiting, player) {
    const depth = order.indexOf(id)
    if (player) {
      if (leaving?.id === id) return `transform: translateX(${leaving.dir * 112}%) rotate(${leaving.dir * 5}deg); z-index: 50`
      if (split) return `transform: translate(${(depth % 2 ? 1 : -1) * 14}%, ${depth * 3}px); z-index: ${20 - depth}`
      if (depth === 0) return `transform: translateX(${dragX}px) rotate(${dragX / 60}deg); z-index: 20`
      // The next cards wait underneath, like a stack of notifications.
      const d = Math.min(depth, 2)
      return `transform: translateY(${d * 8}px) scale(${1 - d * 0.05}); z-index: ${20 - depth}`
    }
    if (leaving?.id === id) return `transform: translateX(${leaving.dir * 115}%) rotate(${leaving.dir * 14}deg); z-index: 50`
    if (split) {
      const side = depth % 2 ? 1 : -1
      return `transform: translate(${side * 56}%, ${depth * -3}px) rotate(${side * (5 + depth)}deg); z-index: ${20 - depth}; transition-delay: ${depth * 4}ms`
    }
    if (depth === 0) return `transform: translateX(${dragX}px) rotate(${dragX / 22}deg); z-index: 20`
    if (waiting) return `transform: translate(${depth * 3}px, ${depth * 3}px); z-index: ${20 - depth}`
    // The rest of the deck fans out slightly behind the top card.
    const d = Math.min(depth, 4)
    return `transform: translate(${d * 9}px, ${d * -5}px) rotate(${d * 2.6}deg); z-index: ${20 - depth}`
  }

  function down(e) {
    onuse()
    if (busy) return
    dragStart = e.clientX
    lastX = e.clientX
    lastT = e.timeStamp
    speed = 0
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function move(e) {
    if (dragStart === null) return
    dragX = e.clientX - dragStart
    const passed = e.timeStamp - lastT
    if (passed > 0) { speed = speed * 0.4 + ((e.clientX - lastX) / passed) * 0.6; lastX = e.clientX; lastT = e.timeStamp }
  }
  function up(e) {
    if (dragStart === null) return
    dragStart = null
    // A tap or a decent swipe moves on; a small nudge springs back.
    const flick = Math.abs(speed) > 0.45 && e.timeStamp - lastT < 80 && speed * dragX > 0
    side = dragX < -6 || player ? -1 : 1
    if (player && dragX > 6) { if (dragX > 60 || flick) onback(); homing = true; setTimeout(() => (homing = false), 450) }
    else if (Math.abs(dragX) < 6 || Math.abs(dragX) > 60 || flick) onnext()
    else { homing = true; setTimeout(() => (homing = false), 450) }
    dragX = 0
  }
  function cancel() { dragStart = null; dragX = 0 }
</script>

<div class="table" class:fill class:player>
  <slot />
  <!-- svelte-ignore a11y-no-static-element-interactions -->
  <div class="deck" class:dragging={dragStart !== null} class:homing aria-hidden="true" on:pointerenter={(e) => (hover = e.pointerType === 'mouse')} on:pointerleave={() => (hover = false)} on:pointerdown={down} on:pointermove={move} on:pointerup={up} on:pointercancel={cancel}>
    {#each cards as c, id (id)}
      <div class="card3d" style={position(id, order, split, leaving, dragX, waiting, player)}>
        <div class="inner" class:up={faceUp && (order[0] === id || leaving?.id === id)}>
          <div class="face front">
            <span class="corner">{#if c.logo}<img src={c.logo} alt="" draggable="false" />{:else}<i class="fa-solid {c.icon}"></i>{/if}</span>
            <span class="art">{#if c.logo}<img src={c.logo} alt="" draggable="false" />{:else}<i class="fa-solid {c.icon}"></i>{/if}</span>
            <span class="name">{c.name}</span>
            <span class="kind">{c.kind}</span>
            <span class="desc">{c.desc}</span>
          </div>
          <div class="face back"><img src="/logo-mark-white.webp" alt="" draggable="false" /></div>
        </div>
      </div>
    {/each}
  </div>
  <p class="sr-only" aria-live={playing ? 'off' : 'polite'}>{faceUp ? `${top.name}. ${top.kind}. ${top.desc}` : waiting ? 'The deck is ready to start' : 'Shuffling'}</p>
  <div class="controls">
    {#if player}
    <button type="button" class="ctl" on:click={() => { onuse(); onback() }}><i class="fa-solid fa-chevron-left" aria-hidden="true"></i> Back</button>
    <button type="button" class="ctl start" on:click={ontoggle}><i class="fa-solid {playing ? 'fa-pause' : 'fa-play'}" aria-hidden="true"></i> {playing ? 'Pause' : 'Play'}</button>
    <button type="button" class="ctl" on:click={() => { onuse(); onnext() }}>Next <i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
    {:else}
    {#if waiting}<button type="button" class="ctl start" on:click={() => { onuse(); onnext() }}><i class="fa-solid fa-shuffle" aria-hidden="true"></i> Shuffle and start</button>
    {:else}
    <button type="button" class="ctl" on:click={() => { onuse(); onshuffle() }}><i class="fa-solid fa-shuffle" aria-hidden="true"></i> Shuffle</button>
    <button type="button" class="ctl" on:click={() => { onuse(); onnext() }}>Next {last ? 'deck' : 'card'} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
    {/if}
    <button type="button" class="ctl icon" aria-label={playing ? 'Pause the cards' : 'Let the cards play by themselves'} title={playing ? 'Pause (P)' : 'Play by itself (P)'} on:click={ontoggle}><i class="fa-solid {playing ? 'fa-pause' : 'fa-play'}" aria-hidden="true"></i></button>
    {/if}
    <SoundButton />
  </div>
</div>

<style>
  .table { border-radius: 20px; border: 1px solid var(--line); display: flex; flex-direction: column; align-items: center; gap: 1.75rem; padding: 3.75rem 1rem 2rem; overflow: hidden; background: radial-gradient(90% 60% at 50% 0, rgba(255, 255, 255, .07), transparent) var(--panel); }
  .deck { position: relative; width: 210px; height: 300px; perspective: 1100px; touch-action: pan-y; user-select: none; cursor: grab; }
  .deck.dragging { cursor: grabbing; }
  .card3d { position: absolute; inset: 0; transition: transform .13s cubic-bezier(.3, .7, .3, 1); }
  .homing .card3d { transition: transform .45s var(--spring); }
  .dragging .card3d { transition: none; }
  .inner { position: absolute; inset: 0; transform-style: preserve-3d; transform: rotateY(180deg); transition: transform .18s cubic-bezier(.3, .7, .3, 1); }
  .inner.up { transform: none; }
  .face { position: absolute; inset: 0; border-radius: 16px; backface-visibility: hidden; -webkit-backface-visibility: hidden; box-shadow: 0 1px 2px rgba(0, 0, 0, .25), 0 10px 22px -10px rgba(0, 0, 0, .55); }

  /* Card faces stay white in both themes, like real cards, so logos keep their colours. */
  .front { display: flex; flex-direction: column; align-items: center; padding: 1rem 1.1rem 1.2rem; background: linear-gradient(170deg, #fff 55%, #f3f5f8); color: #0b2545; text-align: center; }
  .corner { align-self: flex-start; font-size: 1rem; line-height: 1; color: var(--card); }
  .corner img { width: 1.15rem; height: 1.15rem; object-fit: contain; }
  .art { flex: 1; display: grid; place-items: center; font-size: 3.6rem; color: var(--card); }
  .art img { width: 4.5rem; height: 4.5rem; object-fit: contain; }
  .name { font-size: 1.2rem; font-weight: 700; letter-spacing: -.02em; line-height: 1.2; }
  .kind { margin-top: .2rem; font-size: .82rem; font-weight: 600; color: var(--card); }
  .desc { margin-top: .55rem; min-height: 4.2em; font-size: .84rem; line-height: 1.4; color: #506275; }

  .back { display: grid; place-items: center; transform: rotateY(180deg); border: 7px solid #fff; background: var(--card) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='48.5'%3E%3Cpath d='M14 0v8.1M0 16.2l14-8.1 14 8.1M0 16.2v16.1l14 8.1 14-8.1V16.2M14 40.4v8.1' fill='none' stroke='%23fff' stroke-opacity='.28'/%3E%3C/svg%3E") center; }
  .back img { width: 5rem; }

  .controls { display: flex; flex-wrap: wrap; justify-content: center; gap: .75rem; }
  .table :global(.ctl) { display: inline-flex; align-items: center; gap: .55rem; padding: .65rem 1.1rem; border: 1px solid rgba(255, 255, 255, .35); border-radius: 8px; color: #fff; font-size: .94rem; font-weight: 600; transition: border-color .2s, background-color .2s, scale .45s var(--spring); }
  .table :global(.ctl:active) { scale: .95; transition-duration: .2s, .2s, 70ms; }
  .table :global(.ctl:hover) { border-color: #fff; background: rgba(255, 255, 255, .08); }
  .table .start, .table .start:hover { border-color: #fff; background: #fff; color: #17120d; }
  .table :global(.icon) { width: 2.9rem; justify-content: center; padding-inline: 0; }
  .fill { height: 100%; justify-content: center; }
  .table :focus-visible { outline-color: #fff; }

  /* The phone player: the card lies on its side under the picture, and the buttons say what they do. */
  .player { height: auto; gap: 1.5rem; padding: 1rem .9rem 1rem; border-top: 0; border-radius: 0 0 20px 20px; }
  .player .deck { width: 100%; max-width: 34rem; height: 7.9rem; }
  .player .card3d { transform-origin: 50% 100%; transition: transform .38s cubic-bezier(.3, .8, .3, 1); }
  .player .homing .card3d { transition: transform .45s var(--spring); } .player .dragging .card3d { transition: none; }
  .player .inner { transform: rotateX(180deg); transition: transform .5s cubic-bezier(.3, .8, .3, 1); } .player .inner.up { transform: none; }
  .player .front { display: grid; grid-template-columns: 3.6rem 1fr; grid-template-rows: auto auto auto; align-content: center; column-gap: .95rem; justify-items: start; padding: .7rem 1rem; text-align: left; }
  .player .corner { display: none; }
  .player .art { grid-row: 1 / -1; align-self: center; width: 3.6rem; height: 3.6rem; border-radius: 14px; background: color-mix(in srgb, var(--card) 12%, #fff); font-size: 1.6rem; } .player .art img { width: 2.3rem; height: 2.3rem; }
  .player .name { grid-row: 2; grid-column: 2; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 .5rem; font-size: 1.05rem; }
  .player .kind { grid-row: 1; grid-column: 2; align-self: end; margin: 0; font-size: .75rem; }
  .player .desc { grid-row: 3; grid-column: 2; min-height: 0; margin-top: .15rem; font-size: .86rem; line-height: 1.38; }
  .player .back { transform: rotateX(180deg); border-width: 5px; } .player .back img { width: 3.2rem; }
  .player .controls { display: grid; grid-template-columns: 1fr 1.25fr 1fr 2.9rem; gap: .5rem; width: 100%; max-width: 34rem; }
  .player .controls :global(.ctl) { justify-content: center; min-height: 2.9rem; padding-inline: .4rem; border-radius: 12px; }

  @media (min-width: 1024px) {
    .deck { width: 236px; height: 334px; }
  }
</style>
