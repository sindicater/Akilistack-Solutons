<script>
  import { onMount } from 'svelte'
  import WindowBar from '../lib/WindowBar.svelte'
  import { play as sound } from '../lib/sound.js'
  import { small } from '../lib/phone.js'

  // [text, colour class] pieces, line by line. `step` marks when part of the preview appears.
  const lines = [
    [['page', 'k'], ['(', ''], ["'Book a visit'", 's'], [', () => {', '']],
    [['  heading', 'f'], ['(', ''], ["'Book a visit'", 's'], [')', '']],
    [['  field', 'f'], ['(', ''], ["'Full name'", 's'], [')', '']],
    [['  date', 'f'], ['(', ''], ["'Pick a day'", 's'], [', ', ''], ["'Mon-Fri'", 's'], [')', '']],
    [['  button', 'f'], ['(', ''], ["'Confirm'", 's'], [', () => {', '']],
    [['    save', 'f'], ['(booking)', '']],
    [['    notify', 'f'], ['(', ''], ["'reception'", 's'], [')', '']],
    [['  })', '']],
    [['})', '']]
  ]
  const lengths = lines.map((l) => l.reduce((n, [t]) => n + t.length, 0))
  const total = lengths.reduce((a, b) => a + b, 0)
  const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0))
  const after = (i) => starts[i] + lengths[i]

  const text = lines.flatMap((l) => l.flatMap(([t]) => [...t.toLowerCase()]))
  // The keys, row by row. A wide key is written [name, width].
  const rows = [
    [...'`1234567890-=', ['', 1.6]],
    [['', 1.6], ...'qwertyuiop[]\\'],
    [['', 1.9], ..."asdfghjkl;'", ['', 1.7]],
    [['', 2.4], ...'zxcvbnm,./', ['', 2.2]],
    ['', '', '', ['', 1.25], [' ', 5.2], ['', 1.25], '', '', '']
  ].map((r) => r.map((k) => (Array.isArray(k) ? k : [k, 1])))
  // Characters typed with shift share a key with these.
  const shifted = { '(': '9', ')': '0', '{': '[', '}': ']', '>': '.', '<': ',' }

  let typed = 0
  let stage = 'shut' // then turn, open, boot and work
  let el
  let timers = []
  let typing
  let rounds = 0 // the first is heard; on a phone the rest follow quietly, over and over
  let onScreen = true
  const play = (name) => rounds < 2 && sound(name)
  $: pressed = stage === 'work' && typed && typed < total ? text.slice(typed - 2, typed).map((c) => shifted[c] ?? c) : []

  const stop = () => { timers.forEach(clearTimeout); clearInterval(typing); timers = [] }
  const at = (ms, fn) => timers.push(setTimeout(fn, ms))
  function show(wait) {
    rounds += 1
    at(wait, () => (stage = 'turn'))
    at(wait + 800, () => (stage = 'open')) // the lid lifts while the last of the turn slows down
    at(wait + 1500, () => { stage = 'boot'; play('boot') })
    at(wait + 2750, () => (stage = 'work'))
    at(wait + 3150, () => {
      typing = setInterval(() => {
        typed = Math.min(total, typed + 2)
        if (typed === total) { clearInterval(typing); play('ding'); if (small()) loop() }
      }, 32)
    })
  }
  function loop() { at(6000, () => (onScreen && !document.hidden ? again() : loop())) }
  // Shuts the lid, turns the laptop away and starts over.
  function again() {
    stop()
    typed = 0
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { stage = 'work'; at(300, () => (typed = total)); return }
    stage = 'shut'
    show(900)
  }
  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { stage = 'work'; typed = total; return }
    // On a phone the laptop is further down, so it waits to be seen.
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); show(450) } }, { threshold: 0.35 })
    seen.observe(el)
    const watch = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting))
    watch.observe(el)
    return () => { seen.disconnect(); watch.disconnect(); stop() }
  })

  function visible(line, i, typed) {
    let left = typed - starts[i]
    return line.map(([t, c]) => { const part = t.slice(0, Math.max(0, left)); left -= t.length; return [part, c] })
  }
</script>

<div class="scene" bind:this={el}>
  <div class="laptop is-{stage}" aria-hidden="true">
    <div class="turn">
    <div class="lid">
      <div class="back"><img src="/logo-mark-white.webp" alt="" /></div>
      <div class="front">
        <div class="screen">
          <div class="window">
            <WindowBar title="booking.js" />
            <div class="panes">
              <pre>{#each lines as line, i}<span class="line"><span class="n">{i + 1}</span>{#each visible(line, i, typed) as [t, c]}<span class={c}>{t}</span>{/each}{#if typed >= starts[i] && typed < after(i) || (typed === total && i === lines.length - 1)}<span class="caret"></span>{/if}</span>{/each}</pre>
              <div class="view">
                <div class="booking">
                  <h2 class:on={typed >= after(1)}>Book a visit</h2>
                  <div class="input" class:on={typed >= after(2)}>Full name</div>
                  <div class="days" class:on={typed >= after(3)}>{#each ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as d, i}<span class:pick={i === 2}>{d}</span>{/each}</div>
                  <div class="go" class:on={typed >= after(4)}>Confirm</div>
                  <p class:on={typed >= total}><i class="fa-solid fa-circle-check"></i> Reception notified</p>
                </div>
              </div>
            </div>
          </div>
          <div class="start"><img src="/logo-mark-white.webp" alt="" /><span class="load"><i></i></span></div>
        </div>
      </div>
    </div>
    <div class="base">
      {#each [2, 4, 6, 8, 10, 12] as z}<div class="slab" style="transform: translateZ(-{z}px)"></div>{/each}
      <div class="keys">{#each rows as row}<div>{#each row as [k, w]}<span style="flex-grow:{w}" class:down={k && pressed.includes(k)}></span>{/each}</div>{/each}</div>
      <div class="pad"></div>
      <div class="edge"></div>
    </div>
    </div>
    <div class="floor"></div>
  </div>
  <button type="button" class="replay" on:click={() => { rounds = 0; again() }}><i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Build it again</button>
</div>

<style>
  /* A laptop in real perspective: the lid turns on its hinge and the keyboard lies flat in front of it. */
  .laptop { --w: 84cqw; --lift: -26.5%; --tilt: 73deg; container-type: inline-size; position: relative; pointer-events: none; perspective: 2100px; perspective-origin: 50% 20%; }
  /* The whole laptop turns about an upright line through the middle of its keyboard, as if on a turntable. */
  .turn { --deep: calc(var(--w) / 1.52); display: flow-root; transform-style: preserve-3d; transform-origin: 50% calc(var(--deep) * 1.146) calc(var(--deep) * .478); transform: rotate3d(0, -.956, .292, 0deg); transition: transform 1.7s cubic-bezier(.3, .3, .1, 1); }
  .is-shut .turn { transform: rotate3d(0, -.956, .292, 205deg); transition: transform .85s cubic-bezier(.5, 0, .4, 1); }
  .lid, .base { position: relative; width: var(--w); margin-inline: auto; aspect-ratio: 1.52; transform-style: preserve-3d; }
  .lid { z-index: 1; transform-origin: 50% 100%; transition: transform 1.25s cubic-bezier(.3, .05, .15, 1); }
  .is-shut .lid, .is-turn .lid { transform: rotateX(-106.5deg); transition: transform .7s cubic-bezier(.5, 0, .5, 1); }
  .front, .back { position: absolute; inset: 0; border-radius: 3.2% / 4.8%; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
  .back { display: grid; place-items: center; background: linear-gradient(200deg, #8d879c, #c9c5d5 55%, #a29cb1); transform: rotateX(180deg) translateZ(1px); }
  .back img { width: 17%; }
  .front { container-type: inline-size; padding: 2.5%; background: linear-gradient(#d6d2df, #b7b2c4); box-shadow: inset 0 0 0 1px #e4e1ec, inset 0 -2px 3px rgba(60, 50, 90, .3); transform: translateZ(1px); /* without its own 3D transform, Firefox shows this side through the shut lid */ }
  .front::before { content: ''; position: absolute; z-index: 3; left: 50%; top: 1.35%; width: .9%; aspect-ratio: 1; border-radius: 50%; background: #3a3350; translate: -50% 0; }

  .screen { position: relative; height: 100%; overflow: hidden; border-radius: 1.4cqw; box-shadow: 0 0 0 .45cqw #15111f; background: radial-gradient(70% 90% at 15% 0, #6a4bc0, transparent 70%), radial-gradient(70% 90% at 100% 100%, #3d7a52, transparent 65%), #2a2145; }
  .screen::after { content: ''; position: absolute; z-index: 4; inset: 0; background: #07050c; opacity: 0; transition: opacity .35s; pointer-events: none; }
  .is-shut .screen::after, .is-turn .screen::after, .is-open .screen::after { opacity: 1; }
  .start { position: absolute; z-index: 2; inset: 0; display: grid; align-content: center; justify-items: center; gap: 5cqw; background: #0c0915; transition: opacity .35s; }
  .start img { width: 17cqw; }
  .load { width: 26cqw; height: .9cqw; overflow: hidden; border-radius: 9px; background: #342b4d; }
  .load i { display: block; height: 100%; border-radius: inherit; background: #fff; transform: scaleX(0); transform-origin: 0 50%; }
  .is-boot .load i { transform: none; transition: transform 1s cubic-bezier(.5, 0, .3, 1) .15s; }
  .is-work .start { opacity: 0; }

  .window { position: absolute; inset: 2.4cqw; display: flex; flex-direction: column; overflow: hidden; border: 1px solid #54487a; border-radius: 1.9cqw; background: #130f1e; box-shadow: 0 3cqw 6cqw -2cqw #000; opacity: 0; transform: translateY(8cqw) scale(.7); }
  .is-work .window { opacity: 1; transform: none; transition: opacity .2s .1s, transform .6s var(--spring) .1s; }
  .window :global(.window-bar) { height: 5.6cqw; padding: 0 2cqw; } .window :global(.lights) { gap: 1.1cqw; } .window :global(.lights i) { width: 1.9cqw; height: 1.9cqw; } .window :global(.window-title) { font-size: 2.1cqw; }
  .panes { display: grid; flex: 1; grid-template-columns: 1.5fr 1fr; min-height: 0; }
  pre { align-self: center; margin: 0; font: 500 2.5cqw/2.05 'JetBrains Mono Variable', monospace; color: #d9d0ee; }
  .line { display: block; height: 2.05em; white-space: pre; }
  .n { display: inline-block; width: 5.6cqw; padding-right: 1.9cqw; color: #7a6da0; text-align: right; }
  .k { color: #ff8ac2; } .f { color: #86c8ff; } .s { color: #a6e36b; }
  .caret { display: inline-block; width: .55em; height: 1.15em; vertical-align: text-bottom; background: #a6e36b; animation: blink 1s steps(1) infinite; }
  @keyframes blink { 50% { opacity: 0; } }
  .view { display: grid; place-items: center; padding: 3cqw; background: #f4f1fb; }
  .booking { width: 100%; color: #1b1629; }
  .booking > * { opacity: 0; transform: translateY(10px) scale(.96); transition: opacity .16s, transform .22s cubic-bezier(.2, 1.4, .4, 1); }
  .booking > .on { opacity: 1; transform: none; }
  h2 { font-size: 3.5cqw; font-weight: 800; }
  .input { margin-top: 2.4cqw; padding: 1.6cqw 2.1cqw; border: 1px solid #b7acd3; border-radius: 1.4cqw; color: #6a5f85; font-size: 2.4cqw; }
  .days { display: grid; grid-template-columns: repeat(5, 1fr); gap: .8cqw; margin-top: 1.9cqw; font-size: 1.95cqw; font-weight: 600; text-align: center; }
  .days span { padding: 1.4cqw 0; border-radius: 1cqw; background: #e2dbf3; }
  .days .pick { background: #5b3fa0; color: #fff; }
  .go { margin-top: 2.2cqw; padding: 1.8cqw; border-radius: 1.4cqw; background: #1b1629; color: #fff; font-size: 2.5cqw; font-weight: 700; text-align: center; }
  .booking p { margin-top: 2.2cqw; font-size: 2.3cqw; font-weight: 600; color: #2c7a35; white-space: nowrap; }

  .base { margin-bottom: var(--lift); /* lying flat it takes up less height */ padding: 3% 4% 2.4%; border-radius: 1.2% 1.2% 3.6% 3.6% / 1.8% 1.8% 5.4% 5.4%; background: linear-gradient(#9d97ab, #cfcbd9 60%, #b7b2c4); transform: rotateX(var(--tilt)); transform-origin: 50% 0; }
  /* Thin plates stacked under the keyboard give the sides and back their thickness. */
  .slab { position: absolute; inset: 0; border-radius: inherit; background: #a7a1b5; }
  .keys { display: grid; gap: 1.4% 0; height: 58%; grid-template-rows: repeat(5, 1fr); padding: 1.2%; border-radius: 10px; background: #0f0c18; }
  .keys div { display: flex; gap: .9%; }
  .keys span { flex: 1 1 0; border-radius: 4px; background: #2a2439; box-shadow: inset 0 -2px 0 #191425; transition: background-color .3s, box-shadow .3s; }
  .keys .down { background: #a6e36b; box-shadow: 0 0 14px #a6e36b; transition-duration: 0s; }
  .pad { width: 38%; height: 32%; margin: 3% auto 0; border-radius: 10px; background: linear-gradient(#b3adc0, #c4bfd0); box-shadow: inset 0 0 0 1.5px #9992aa; }
  .edge { position: absolute; left: .8%; right: .8%; top: 100%; height: 13px; border-radius: 0 0 14px 14px; background: linear-gradient(#e4e1ec, #8b859b); transform: rotateX(-90deg); transform-origin: 50% 0; }
  /* The screen lights the keys in front of it. */
  .base::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(rgba(190, 170, 255, .34), transparent 55%); opacity: 0; transition: opacity .5s; pointer-events: none; }
  .is-boot .base::after, .is-work .base::after { opacity: 1; }
  .floor { position: absolute; z-index: -1; left: 2%; right: 2%; bottom: -4%; height: 11%; border-radius: 50%; background: radial-gradient(closest-side, rgba(0, 0, 0, .7), transparent); }

  .replay { display: block; margin: 1.7rem auto 0; font-weight: 600; color: #a6e36b; transition: opacity .25s; }
  /* The turning laptop sweeps over this button, so it steps aside. */
  .is-shut ~ .replay, .is-turn ~ .replay { opacity: 0; }
  .replay:hover { text-decoration: underline; text-underline-offset: 4px; }
  @media (max-width: 640px) { .laptop { --w: 88cqw; --lift: -31%; } }
  @media (min-width: 1024px) { .laptop { max-width: max(26rem, (100vh - 14.5rem) * 1.2); margin-inline: auto; } }
</style>
