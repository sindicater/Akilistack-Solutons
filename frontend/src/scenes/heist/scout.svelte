<script>
  import Man from './Man.svelte'
  import Arm from './Arm.svelte'
  export let on
  const cols = [418, 500, 582, 664]
  const rows = [150, 236, 322]
  const people = ['1,1', '3,1', '0,2']
</script>

<circle cx="250" cy="96" r="38" fill="#dfe6ee" opacity=".85" /><circle cx="266" cy="88" r="34" fill="#16202e" />
<path d="M0 540V330h60v-50h70v90h90v-40h60v210z" fill="#0c121c" />

<!-- The forgotten annex -->
<g data-sound="sonar" class="annex" class:on={on[1]}>
  <path d="M262 540V318h118v222z" fill="#1a2431" stroke="var(--c)" stroke-width="3" stroke-dasharray="10 7" />
  <rect x="284" y="396" width="30" height="40" fill="var(--c)" opacity=".7" /><rect x="330" y="396" width="30" height="40" fill="var(--c)" opacity=".35" />
  <text x="321" y="366" text-anchor="middle">old-mail</text>
</g>

<path d="M380 540V116h360v424z" fill="#1b2533" /><path d="M368 116h384v-18H368z" fill="#263446" />
{#each rows as y, r}{#each cols as x, c}
  <rect {x} {y} width="48" height="58" fill="#0a0f17" stroke="#34455b" stroke-width="2" />
  {#if people.includes(`${c},${r}`)}
    <g data-sound="camera" class="fade" class:on={on[2]}><rect {x} {y} width="48" height="58" fill="#ffc873" /><circle cx={x + 24} cy={y + 24} r="10" fill="#1d1510" /><path d="M{x + 7} {y + 58}q2 -23 17 -23t17 23z" fill="#1d1510" /></g>
  {/if}
{/each}{/each}
<g class="look"><path d="M168 236 780 96V520z" fill="url(#h-beam)" /></g>
<g class="fade" class:on={on[2]}><path d="M556 206h132v32H556z" fill="#ffc873" /><text class="ink" x="622" y="229" text-anchor="middle">jane@you</text></g>
<g data-sound="glass" class="fade" class:on={on[3]}>
  <rect x="418" y="150" width="48" height="58" fill="#4a1215" stroke="var(--c)" stroke-width="3" /><path d="M442 150l-6 22 14 8-10 28M436 172l-18 6M450 180l16-6" fill="none" stroke="#ffd9d2" stroke-width="2.500" />
  <path d="M474 160h152v32H474z" fill="var(--c)" /><text class="ink" x="550" y="183" text-anchor="middle">out of date</text>
</g>
{#each [['22', 418], ['80', 536], ['443', 654]] as [port, x], i}
  <rect {x} y="420" width="60" height="120" fill="#0b1018" stroke="#34455b" stroke-width="3" />
  <g data-sound="knock" class="port" class:on={on[0]} style="transition-delay:{i * 70}ms"><rect {x} y="420" width="60" height="120" fill="#ffbe63" /><path d="M{x} 420l18 14v106h-18z" fill="#5b3a17" /><text class="ink" x={x + 38} y="490" text-anchor="middle">{port}</text></g>
{/each}

<rect x="-100" y="540" width="1000" height="260" fill="#0c1016" /><path d="M-100 541H900" stroke="#3a4a5e" stroke-width="2" />
<g data-sound="steps" transform="translate(124 542)">
  <Man><Arm d="M-6 -236 36 -222 40 -286" hand={[40, -290]} /><path d="M20 -314h34v-5h14v26H54v-5H20z" fill="#0a0b0e" stroke="#c98b45" stroke-width="2" /></Man>
</g>
<path d="M0 620V210h70v410z" fill="#070a10" /><path d="M70 210v410" stroke="#a8743a" stroke-opacity=".6" stroke-width="2" />

<style>
  text { fill: #ffe4dc; font: 600 23px 'Oswald Variable', sans-serif; }
  .ink { fill: #1a0f08; }
  .annex { opacity: 0; transition: opacity .25s; }
  .fade, .port { opacity: 0; transition: opacity .18s; }
  .on { opacity: 1; }
  .look { transform-origin: 168px 236px; animation: look 5s ease-in-out infinite alternate; }
  @keyframes look { from { transform: rotate(-4deg); } to { transform: rotate(5deg); } }
</style>
