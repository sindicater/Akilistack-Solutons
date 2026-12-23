<script>
  import { onMount } from 'svelte'

  const rnd = (a, b) => a + Math.random() * (b - a)
  let bars = [42, 60, 51, 74, 66, 88, 71, 93]
  let line = Array.from({ length: 22 }, (_, i) => 62 + Math.sin(i / 2.2) * 20 - i)
  let gauge = 68
  const dots = [[52, 46], [92, 92], [138, 58], [164, 118], [70, 132], [206, 84], [226, 138], [118, 150]]

  onMount(() => {
    const t = setInterval(() => {
      bars = bars.map((b) => Math.max(24, Math.min(104, b + rnd(-14, 14))))
      line = [...line.slice(1), Math.max(18, Math.min(96, line[line.length - 1] + rnd(-13, 13)))]
      gauge = Math.max(48, Math.min(88, gauge + rnd(-7, 7)))
    }, 900)
    return () => clearInterval(t)
  })
  $: points = line.map((y, i) => `${22 + i * 18.4},${y + 34}`).join(' ')
</script>

<div class="room" aria-hidden="true">
  <svg viewBox="0 0 1440 900">
    <defs>
      <linearGradient id="room" x2="0" y2="1"><stop stop-color="#04101a" /><stop offset=".7" stop-color="#0b2733" /><stop offset="1" stop-color="#030b10" /></linearGradient>
      <radialGradient id="spill"><stop stop-color="#4fd6e8" stop-opacity=".34" /><stop offset="1" stop-color="#4fd6e8" stop-opacity="0" /></radialGradient>
      <linearGradient id="fill" x2="0" y2="1"><stop stop-color="#4fd6e8" stop-opacity=".45" /><stop offset="1" stop-color="#4fd6e8" stop-opacity="0" /></linearGradient>
      <linearGradient id="sweep"><stop stop-color="#4fd6e8" stop-opacity="0" /><stop offset="1" stop-color="#4fd6e8" stop-opacity=".7" /></linearGradient>
    </defs>
    <rect width="1440" height="900" fill="url(#room)" />
    <ellipse cx="1010" cy="400" rx="720" ry="430" fill="url(#spill)" />

    <g class="screens" transform="translate(690 130)">
      <!-- Trend -->
      <g><rect width="430" height="180" /><path d="M0 60H430M0 100H430M0 140H430" class="grid" /><polygon points="22,170 {points} 408,170" fill="url(#fill)" /><polyline {points} class="hot" /></g>
      <!-- Radar -->
      <g transform="translate(442 0)"><rect width="230" height="180" /><g transform="translate(115 90)"><circle r="74" class="grid" /><circle r="48" class="grid" /><circle r="22" class="grid" /><path d="M-74 0H74M0-74V74" class="grid" /><g class="radar"><path d="M0 0 74 0A74 74 0 0 0 52-52z" fill="url(#sweep)" /></g><circle cx="30" cy="-34" r="4" class="amber" /><circle cx="-42" cy="18" r="4" class="amber" /></g></g>
      <!-- Sites -->
      <g transform="translate(0 192)"><rect width="270" height="190" />{#each dots as [x, y], i}{#if i}<path d="M{dots[i - 1][0]} {dots[i - 1][1]} {x} {y}" class="grid" />{/if}{/each}{#each dots as [x, y], i}<circle cx={x} cy={y} r="5.500" class={i === 4 ? 'amber ping' : 'cy'} />{/each}</g>
      <!-- Bars -->
      <g transform="translate(282 192)"><rect width="220" height="190" />{#each bars as b, i}<path class="bar" d="M{24 + i * 23} 168V{168 - b * 1.3}" class:last={i === 7} />{/each}</g>
      <!-- Gauge -->
      <g transform="translate(514 192)"><rect width="158" height="190" /><path d="M29 124A50 50 0 0 1 129 124" class="dial" /><path d="M29 124A50 50 0 0 1 129 124" class="dial on" pathLength="100" stroke-dasharray="{gauge} 100" /><path d="M35 158H123" class="grid" /></g>
    </g>

    <!-- Desk and operators -->
    <path d="M560 742H1440V900H470z" fill="#020709" /><path d="M560 742H1440" stroke="#2b6a7b" stroke-width="3" />
    {#each [[790, 1], [1050, 1.08], [1290, 0.96]] as [x, s], i}
      <g transform="translate({x} 742) scale({s})">
        <path d="M-92 40C-92-46-58-72-26-82L-20-104H20L26-82C58-72 92-46 92 40z" class="person" />
        <path d="M-34-142C-34-172-20-188 0-188S34-172 34-142C34-116 18-96 0-96S-34-116-34-142z" class="person" />
        {#if i !== 1}<path d="M-38-138C-40-206 40-206 38-138" fill="none" stroke="#0d3340" stroke-width="7" /><rect x="-46" y="-152" width="14" height="30" rx="6" fill="#0d3340" /><rect x="32" y="-152" width="14" height="30" rx="6" fill="#0d3340" />{/if}
      </g>
    {/each}
    <g fill="#0a2029" stroke="#2b6a7b" stroke-width="2"><path d="M890 700H956V742H890zM1146 700H1212V742H1146z" /></g>
  </svg>
  <div class="shade"></div>
</div>

<style>
  .room { position: absolute; inset: 0; overflow: hidden; background: #06141b; }
  svg { position: absolute; bottom: 0; left: 50%; height: 100%; aspect-ratio: 1440 / 900; max-width: none; transform: translateX(-71%); }
  .screens rect { fill: #071f2a; stroke: #1d5163; stroke-width: 2; rx: 4; }
  .grid { fill: none; stroke: #1f5263; stroke-width: 1.2; }
  .hot { fill: none; stroke: #7beaf7; stroke-width: 3.5; stroke-linejoin: round; }
  .bar { stroke: #2f9db0; stroke-width: 14; transition: d .3s; }
  .bar.last { stroke: #ffb84d; }
  .dial { fill: none; stroke: #16404f; stroke-width: 15; }
  .dial.on { stroke: #4fd6e8; transition: stroke-dasharray .3s; }
  .amber { fill: #ffb84d; } .cy { fill: #4fd6e8; }
  .ping { animation: ping 1.2s infinite; transform-box: fill-box; transform-origin: center; }
  @keyframes ping { 50% { transform: scale(1.7); opacity: .6; } }
  .radar { animation: radar 3s linear infinite; }
  @keyframes radar { to { transform: rotate(360deg); } }
  .person { fill: #02080b; stroke: #2f7f92; stroke-width: 2.5; stroke-opacity: .7; }
  .shade { position: absolute; inset: 0; background: linear-gradient(#06141b, transparent 22%); }
  @media (min-width: 1024px) {
    svg { left: auto; right: 0; width: max(100%, calc(100vh * 1.6)); height: auto; bottom: auto; top: 50%; transform: translateY(-50%); }
    .shade { background: linear-gradient(90deg, #06141b 30%, rgba(6,20,27,.5) 47%, transparent 56%), linear-gradient(transparent 85%, #06141b); }
  }
</style>
