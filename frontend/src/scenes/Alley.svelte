<script>
  import { onMount } from 'svelte'
  import { play } from '../lib/sound.js'
  import Runner from './Runner.svelte'
  import { small } from '../lib/phone.js'

  // Brick courses run to the vanishing point at the far end of the alley.
  const VX = 985
  const VY = 520
  const courses = Array.from({ length: 23 }, (_, i) => -160 + i * 56)
  const wall = (edge, far) => courses.map((y) => {
    const t = (far - edge) / (VX - edge)
    return { x1: edge, y1: y, x2: far, y2: y + (VY - y) * t }
  })
  const left = wall(0, 880)
  const right = wall(1440, 1090)
  // Vertical joints get closer together as the wall recedes.
  const joint = (edge, far, t) => {
    const x = edge + (far - edge) * t
    const k = (x - edge) / (VX - edge)
    return { x, top: -160 + (VY + 160) * k, bottom: 1072 + (VY - 1072) * k }
  }
  const depths = [0.1, 0.27, 0.42, 0.55, 0.66, 0.75, 0.83, 0.9, 0.96]
  const joints = [...depths.map((t) => joint(0, 880, t)), ...depths.map((t) => joint(1440, 1090, t))]

  let el
  let lit = false
  // His entrance, each time the top of the page comes into view: he sprints in from the dark, skids, turns to face you, and the lamp comes on.
  let act = 'away' // away, run, skid, stand
  let timers = []
  function enter(quiet) {
    const say = (name) => quiet !== true && play(name)
    timers.forEach(clearTimeout)
    lit = false
    act = 'run'
    say('run')
    timers = [[1650, () => (act = 'skid')], [2020, () => { act = 'stand'; lit = true; say('lights') }], ...(small() ? [[13000, () => enter(true)]] : [])].map(([ms, f]) => setTimeout(f, ms))
  }
  onMount(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (calm) { act = 'stand'; lit = true }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) { timers.forEach(clearTimeout); act = 'away' }
      else if (act === 'away' && entry.intersectionRatio >= 0.4) enter()
    }, { threshold: [0, 0.4] })
    if (!calm) observer.observe(el)
    // The pointer is a torch: move it to look into the dark.
    const host = el.closest('section')
    const move = (e) => {
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
      el.classList.add('torch')
    }
    const leave = () => el.classList.remove('torch')
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    return () => { observer.disconnect(); timers.forEach(clearTimeout); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave) }
  })
</script>

<div class="alley" bind:this={el} aria-hidden="true">
  <!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
  <svg viewBox="0 0 1440 900" class:out={!lit}>
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#070b13" /><stop offset=".6" stop-color="#25364a" /><stop offset="1" stop-color="#3b4c5e" /></linearGradient>
      <linearGradient id="wl"><stop stop-color="#0a0e15" /><stop offset=".6" stop-color="#131a25" /><stop offset="1" stop-color="#2b2a2b" /></linearGradient>
      <linearGradient id="wr" x1="1" x2="0"><stop stop-color="#0d1119" /><stop offset="1" stop-color="#3a2f28" /></linearGradient>
      <linearGradient id="ground" x2="0" y2="1"><stop stop-color="#3a3431" /><stop offset=".45" stop-color="#171b22" /><stop offset="1" stop-color="#080b10" /></linearGradient>
      <linearGradient id="cone" x2="0" y2="1"><stop stop-color="#ffc878" stop-opacity=".62" /><stop offset="1" stop-color="#ff9f3d" stop-opacity=".04" /></linearGradient>
      <radialGradient id="pool"><stop stop-color="#ffb35a" stop-opacity=".6" /><stop offset="1" stop-color="#ffb35a" stop-opacity="0" /></radialGradient>
      <radialGradient id="chase"><stop stop-color="#9db9dc" stop-opacity=".62" /><stop offset=".45" stop-color="#7fa0c8" stop-opacity=".26" /><stop offset="1" stop-color="#7fa0c8" stop-opacity="0" /></radialGradient>
      <radialGradient id="halo"><stop stop-color="#ffe0aa" stop-opacity=".95" /><stop offset=".25" stop-color="#ffb85f" stop-opacity=".4" /><stop offset="1" stop-color="#ffb85f" stop-opacity="0" /></radialGradient>
      <linearGradient id="coat" x2="0" y2="1"><stop stop-color="#33291f" /><stop offset=".35" stop-color="#1a1714" /><stop offset="1" stop-color="#0a0a0c" /></linearGradient>
      <linearGradient id="rim" x2="0" y2="1"><stop stop-color="#ffcf8a" /><stop offset=".7" stop-color="#e58a35" stop-opacity=".45" /><stop offset="1" stop-color="#e58a35" stop-opacity="0" /></linearGradient>
      <linearGradient id="cast" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".85" /><stop offset="1" stop-color="#000" stop-opacity="0" /></linearGradient>
    </defs>

    <rect width="1440" height="900" fill="url(#sky)" />
    <!-- The street beyond -->
    <path d="M870 660V360h34v-46h40v70h26v-96h48v120h30v-60h52v312z" fill="#141d29" />
    <g fill="#ffcf86" opacity=".75"><path d="M912 340h7v10h-7zM926 366h7v10h-7zM980 312h8v11h-8zM1000 312h8v11h-8zM980 346h8v11h-8zM1060 380h8v11h-8zM1078 408h8v11h-8zM884 392h7v10h-7z" /></g>

    <path d="M0 0H700L880 338V640L0 1072z" fill="url(#wl)" />
    <path d="M1440 0H1240L1090 338V640L1440 900z" fill="url(#wr)" />
    <g stroke="#000" stroke-opacity=".42" stroke-width="1.6">
      {#each [...left, ...right] as l}<line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />{/each}
      {#each joints as j}<line x1={j.x} x2={j.x} y1={j.top} y2={j.bottom} stroke-dasharray="14 15" stroke-opacity=".34" />{/each}
    </g>
    <path d="M0 900V1000L880 640H1090L1440 900z" fill="url(#ground)" />
    <path d="M0 900 880 640H1090L1440 900z" fill="url(#ground)" />

    <!-- Fire escape on the left wall -->
    <g fill="none" stroke="#05070b" stroke-width="5"><path d="M560 262 760 372M560 330 760 418M560 262v68M610 290v63M660 317v59M710 345v53M760 372v46M600 344 730 520M622 354 748 524" /></g>
    <!-- Skip -->
    <path d="M668 640 800 610V704L668 760z" fill="#16241f" /><path d="M800 610 838 618V694L800 704z" fill="#0d1613" /><path d="M660 640 800 604 842 614 838 624 800 616 664 652z" fill="#22372f" />

    <!-- Wall sign -->
    <!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
    <g class="neon poke" on:click={() => play('buzz')} transform="translate(1196 292) skewY(-14)"><rect x="-10" y="-46" width="172" height="66" rx="8" fill="#12060a" stroke="#ff4d5e" stroke-width="3" /><text x="76" y="0" text-anchor="middle">OPEN PORT</text></g>
    <!-- Camera -->
    <g transform="translate(1168 470)"><path d="M44 -14 18 -4" stroke="#05070b" stroke-width="7" /><path d="M-24 -6 20 -18 26 0 -18 12z" fill="#0a0d13" stroke="#4d4036" /><circle class="rec" cx="-17" cy="3" r="3.500" /></g>

    <!-- Lamp -->
    <path class="light" d="M1003 236 812 800H1194z" fill="url(#cone)" />
    <ellipse class="light" cx="1003" cy="800" rx="250" ry="58" fill="url(#pool)" />
    <path d="M1128 690V212q0-26-26-26h-70q-29 0-29 24" fill="none" stroke="#06080c" stroke-width="10" />
    <path d="M972 238q31-46 62 0z" fill="#06080c" /><ellipse class="light" cx="1003" cy="239" rx="26" ry="6" fill="#fff1d2" />
    <circle class="glow light" cx="1003" cy="242" r="130" fill="url(#halo)" />

    <!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
    <circle class="poke" cx="1003" cy="240" r="80" fill="transparent" on:click={() => { lit = !lit; play('lights') }} />

    <!-- The man in the coat -->
    {#if act === 'stand'}
      <!-- svelte-ignore a11y-click-events-have-key-events a11y-no-static-element-interactions -->
      <g class="poke" on:click={enter}><g class="turn">
    <g transform="translate(1003 384)">
      <path d="M-58 400 60 400 150 520H-160z" fill="url(#cast)" />
      <path d="M-46 340-42 392-52 404H-8V340zM46 340 42 392 52 404H8V340z" fill="#07080a" />
      <path d="M-30 98C-62 102-78 118-82 148L-98 252C-101 274-84 282-73 272L-66 238-88 352C-62 368-22 370-3 364L0 300 3 364C22 370 62 368 88 352L66 238 73 272C84 282 101 274 98 252L82 148C78 118 62 102 30 98z" fill="url(#coat)" stroke="url(#rim)" stroke-width="2.500" />
      <path d="M-23 44-22 74Q0 104 22 74L23 44z" fill="#0b0a0a" />
      <path d="M-40 112-29 66-7 100 0 116 7 100 29 66 40 112 0 130z" fill="#1d1813" stroke="url(#rim)" stroke-width="2" />
      <path d="M-18 112-30 168 0 218 30 168 18 112 0 134z" fill="#120f0d" stroke="#4a3622" stroke-width="1.500" />
      <path d="M-62 212H62L64 228H-64z" fill="#0c0a09" stroke="#5a3f24" /><rect x="-12" y="209" width="24" height="22" rx="3" fill="none" stroke="#9a6a35" stroke-width="3" />
      <g fill="#6b4a29"><circle cx="-16" cy="186" r="3" /><circle cx="16" cy="186" r="3" /><circle cx="-16" cy="252" r="3" /><circle cx="16" cy="252" r="3" /></g>
      <path d="M-74 262-52 246M74 262 52 246M0 232V300" stroke="#4a3622" stroke-width="2.500" />
      <path d="M-32 40C-32 12-26 0-10 4-3 8 4 7 11 3 26 0 32 14 32 40z" fill="#231b14" stroke="url(#rim)" stroke-width="2.500" /><path d="M-32 28H32V39H-32z" fill="#0a0908" />
      <path d="M-62 46C-46 32 44 30 62 42 48 57-42 60-62 46z" fill="#17120e" stroke="url(#rim)" stroke-width="2.500" />
      <g class="eyes" fill="#ffc06a"><ellipse cx="-9" cy="66" rx="3.200" ry="1.500" /><ellipse cx="9" cy="66" rx="3.200" ry="1.500" /></g>
    </g>
      </g></g>
    {:else if act !== 'away'}
      <g class="dash" class:skid={act === 'skid'}><ellipse cx="-30" cy="-190" rx="330" ry="290" fill="url(#chase)" /><ellipse rx="96" ry="13" fill="#000" opacity=".5" /><g class="stop"><Runner /></g></g>
    {/if}
    {#if act === 'skid' || act === 'stand'}<g class="dust" fill="#b9a68c"><circle cx="1040" cy="784" r="16" /><circle cx="1068" cy="776" r="22" /><circle cx="1098" cy="786" r="14" /><circle cx="976" cy="786" r="13" /></g>{/if}
  </svg>
  <div class="fog"></div>
  <div class="rain"></div>
  <div class="dark" class:lift={act !== 'stand'}></div>
</div>

<style>
  .alley { position: absolute; inset: 0; overflow: hidden; background: #080b11; }
  /* Keep the man at 72% across on wide screens and centred on narrow ones. */
  svg { position: absolute; bottom: 0; left: 50%; height: 100%; aspect-ratio: 1440 / 900; max-width: none; transform: translateX(-69.6%); }
  .neon text { fill: #ff8c97; font: 600 30px 'Oswald Variable', sans-serif; letter-spacing: .06em; }
  .neon { filter: drop-shadow(0 0 9px #ff3347); animation: flicker 5s steps(1) infinite; }
  @keyframes flicker { 0%, 62%, 66%, 71%, 100% { opacity: 1; } 60%, 64%, 69% { opacity: .35; } }
  .poke { cursor: pointer; }
  .dash { transform: translate(1003px, 788px) scale(1.09); animation: dash 1.65s cubic-bezier(.3, .2, .6, 1) both; }
  @keyframes dash { from { transform: translate(120px, 880px) scale(1.6); } }
  /* He digs his heels in: the body tips back and slides the last step. */
  .skid .stop { animation: skid .37s cubic-bezier(.2, .8, .4, 1) both; } .skid :global(.stop *) { animation-play-state: paused; }
  @keyframes skid { from { transform: none; } to { transform: translateX(16px) rotate(-24deg); } }
  .turn { transform-origin: 1003px 788px; animation: turn .34s cubic-bezier(.2, 1.3, .5, 1) both; }
  @keyframes turn { from { transform: scale(.12, 1.03); } }
  .dust circle { transform-box: fill-box; transform-origin: center; animation: dust .8s ease-out both; }
  @keyframes dust { from { opacity: .55; transform: scale(.4); } to { opacity: 0; transform: translate(26px, -26px) scale(2.2); } }
  .light { animation: strike .6s steps(1); } .out .light { opacity: 0; animation: none; }
  @keyframes strike { 0%, 22%, 48% { opacity: 1; } 10%, 34% { opacity: .15; } 60% { opacity: 1; } }
  .rain, .fog, .dark, .alley::after { pointer-events: none; }
  .rec { fill: #ff3b3b; animation: rec 1.4s steps(1) infinite; }
  @keyframes rec { 50% { opacity: .15; } }
  .eyes { animation: eyes 6s infinite; }
  @keyframes eyes { 0%, 46%, 50%, 100% { opacity: .9; } 48% { opacity: 0; } }
  .rain { position: absolute; inset: -20% 0; background: linear-gradient(101deg, transparent 49.4%, rgba(190,210,235,.3) 49.8%, transparent 50.4%) 0 0 / 74px 190px, linear-gradient(101deg, transparent 49.4%, rgba(190,210,235,.17) 49.8%, transparent 50.6%) 30px 60px / 46px 124px; animation: rain .55s linear infinite; }
  @keyframes rain { to { background-position: -37px 190px, 5px 184px; } }
  .fog { position: absolute; inset: auto -20% -4% -20%; height: 42%; background: radial-gradient(ellipse 34% 40% at 32% 72%, rgba(150,170,195,.2), transparent), radial-gradient(ellipse 30% 34% at 68% 62%, rgba(200,170,140,.17), transparent); animation: fog 16s ease-in-out infinite alternate; }
  @keyframes fog { to { transform: translateX(9%); } }
  /* The shade behind the words lifts while he runs through it. */
  .dark { transition: opacity .5s; } .dark.lift { opacity: .3; transition: none; }
  .dark { position: absolute; inset: 0; background: linear-gradient(#080b11, transparent 26%, transparent 82%, #080b11); }
  .alley:global(.torch)::after { content: ''; position: absolute; inset: 0; background: radial-gradient(circle 230px at var(--mx) var(--my), rgba(255,226,176,.17), rgba(255,226,176,.07) 55%, transparent); }
  @media (min-width: 1024px) {
    svg { left: auto; right: 0; width: max(100%, calc(100vh * 1.6)); height: auto; bottom: auto; top: 50%; transform: translateY(-50%); }
    .dark { background: linear-gradient(90deg, rgba(5,8,13,.86), rgba(5,8,13,.6) 38%, transparent 58%), linear-gradient(transparent 84%, #080b11); }
  }
</style>
