<script>
  import Man from './Man.svelte'
  import Arm from './Arm.svelte'
  import Dog from './Dog.svelte'
  export let on
  $: count = on.filter(Boolean).length
  $: done = count === 4
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#131a24" />
<g stroke="#0b1018" stroke-width="3">{#each Array(10) as _, i}<path d="M0 {i * 50}H800" />{/each}</g>
<path d="M0 500H800V620H0z" fill="#0e141c" /><path d="M0 501H800" stroke="#33445a" stroke-width="3" />
<circle cx="250" cy="330" r="380" fill="url(#h-pool)" opacity=".7" />

<!-- Poster -->
<g data-sound="stamp" class="poster" class:on={on[3]}>
  <path d="M420 82h164v220H420z" fill="#ecdcb8" /><text class="ink" x="502" y="118" text-anchor="middle">KNOWN THREAT</text>
  <path d="M440 132h124v116H440z" fill="#bda878" /><path d="M462 248c0-42 14-50 24-54-14-20-6-46 16-46s30 26 16 46c10 4 24 12 24 54z" fill="#15100c" /><path d="M488 172h28v8h-28z" fill="#ecdcb8" />
  <path d="M446 264h112M446 280h76" stroke="#8d7b52" stroke-width="6" /><g class="stamp"><rect x="430" y="196" width="146" height="50" rx="6" fill="#ecdcb8" stroke="#c22a1b" stroke-width="6" /><text class="red" x="503" y="233" text-anchor="middle">MATCH</text></g>
</g>

<!-- Footprints -->
{#each Array(9) as _, i}
  <g class="print" class:on={on[0]} style="transition-delay:{i * 30}ms" transform="translate({236 + i * 52} {i % 2 ? 590 : 562}) rotate(4)"><ellipse rx="17" ry="8" /><ellipse cx="-24" rx="7" ry="6" /></g>
{/each}

<!-- Dropped drive -->
<g data-sound="disk" class="drive" class:on={on[1]}><path d="M508 486h96l12 40H496z" fill="#8795a5" stroke="#dfe7ee" stroke-width="3" /><circle cx="546" cy="505" r="13" fill="#3a4653" /><path d="M578 497h18M580 508h20" stroke="#3a4653" stroke-width="4" /><path d="M556 478v-34" stroke="var(--c)" stroke-width="3" /><rect x="482" y="404" width="148" height="40" rx="6" fill="var(--c)" /><text class="ink" x="556" y="432" text-anchor="middle">deleted files</text></g>

<!-- What the memory still shows -->
<g data-sound="ghost" class="ghost" class:on={on[2]} class:done>
  <path d="M660 545C654 470 652 400 672 372 662 348 672 312 702 312S742 348 732 372C752 400 750 470 744 545z" /><path class="slit" d="M686 336h32v9h-32z" />
</g>
{#if done}<g data-sound="cage" class="cage"><path d="M636 288h132M636 548h132M650 288v260M676 288v260M702 288v260M728 288v260M754 288v260" /></g>{/if}

<g class="walk" style="--x:{count * 16}px">
  <g data-sound="bark" transform="translate(318 560)"><Dog sniff /></g>
  <g data-sound="steps" transform="translate(118 566)">
    <Man><Arm d="M-8 -236 34 -186 84 -204" hand={[90, -206]} /><path d="M94 -210 112 -228" stroke="#c98b45" stroke-width="9" stroke-linecap="round" /><circle cx="137" cy="-254" r="35" fill="#cfe9ff" fill-opacity=".2" stroke="#d9a15c" stroke-width="7" /><path d="M118 -266q8 -14 24 -14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" /></Man>
  </g>
</g>

<style>
  text { font: 700 23px 'Oswald Variable', sans-serif; } .ink { fill: #12100c; } .red { fill: #c22a1b; font-size: 36px; }
  .print { fill: var(--c); opacity: .07; transition: opacity .15s; } .print.on { opacity: .95; }
  .poster, .drive, .ghost { opacity: 0; transition: opacity .15s; } .poster.on, .drive.on { opacity: 1; }
  .poster .stamp { transform-origin: 503px 221px; transform: rotate(-10deg) scale(2.2); transition: transform .2s .08s cubic-bezier(.5, 0, .9, .6); } .poster.on .stamp { transform: rotate(-10deg); }
  .ghost { fill: rgba(120,200,255,.16); stroke: #8fd3ff; stroke-width: 3; stroke-dasharray: 9 6; } .ghost.on { opacity: 1; animation: ghost 1.5s steps(2) infinite; } .ghost.done { fill: #07090c; stroke: #ff5a4d; stroke-dasharray: none; animation: none; } .slit { fill: #ff5a4d; stroke: none; }
  @keyframes ghost { 50% { opacity: .55; } }
  .cage { fill: none; stroke: #c3ccd6; stroke-width: 8; animation: drop .25s cubic-bezier(.4, 1.3, .6, 1) both; } @keyframes drop { from { transform: translateY(-560px); } }
  .walk { transform: translateX(var(--x)); transition: transform .25s ease-out; }
</style>
