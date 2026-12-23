<script>
  import Man from './Man.svelte'
  import Arm from './Arm.svelte'
  export let on
  $: count = on.filter(Boolean).length
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#111722" /><rect x="-100" y="540" width="1000" height="260" fill="#0a0d13" /><path d="M-100 540H900" stroke="#2c394c" stroke-width="3" />
<g fill="none" stroke="#202b3a" stroke-width="3"><path d="M250 90h180v120H250zM340 90v120M250 150h180" /></g>

<!-- Doorway, with the street behind it -->
<path d="M34 540V170h150v370z" fill="#05070b" stroke="#33435a" stroke-width="8" />
<g class="street" class:on={on[0]}><path d="M38 540V174h142v366z" fill="url(#h-street)" /><path d="M38 540h142l190 80H-40z" fill="#ffb35a" opacity=".22" /></g>
<g data-sound="creak" class="leaf" class:on={on[0]}><path d="M38 174h142v366H38z" fill="#2a3547" stroke="#465a75" stroke-width="3" /><circle cx="166" cy="368" r="7" fill="#c9974f" /></g>

<g class="walk" style="--x:{on[0] ? 50 + count * 28 : 0}px"><g transform="translate(108 544)">
    <path class="beam" d="M76 -214 680 -360V20z" fill="url(#h-beam)" />
</g></g>

<!-- Desk -->
<path d="M352 420h150v14H352zM362 434h12v106h-12zM480 434h12v106h-12z" fill="#3a2b20" />
<path d="M420 398h14v22h-14z" fill="#222c3a" /><rect x="368" y="304" width="118" height="94" rx="6" fill="#0a0e15" stroke="#3f5069" stroke-width="4" />
<g data-sound="keys" class="fade" class:on={on[1]}><rect x="374" y="310" width="106" height="82" fill="#7fe0b0" /><text x="427" y="346" text-anchor="middle">Hello,</text><text x="427" y="374" text-anchor="middle">admin</text><circle cx="427" cy="350" r="130" fill="url(#h-screen)" /></g>

<!-- Filing cabinet -->
<rect x="526" y="304" width="96" height="236" fill="#28384b" stroke="#50667f" stroke-width="3" />
{#each [312, 388, 464] as y}<rect x="534" {y} width="80" height="68" fill="#1d2938" stroke="#50667f" stroke-width="2" /><path d="M562 {y + 26}h24" stroke="#94a7bd" stroke-width="5" />{/each}
<g data-sound="drawer" class="drawer" class:on={on[2]}>
  <g fill="#f4ead6"><path class="paper" d="M528 330l12-62 46 9-10 62z" /><path class="paper b" d="M566 334l4-74 46 3-5 72z" /></g>
  <path d="M514 326h108v76H514z" fill="#34485f" stroke="#7c94ae" stroke-width="3" /><path d="M552 356h32" stroke="#c6d4e2" stroke-width="6" />
</g>

<!-- Safe -->
<rect x="644" y="376" width="134" height="164" rx="8" fill="#2d2f36" stroke="#5d626c" stroke-width="4" /><rect x="658" y="392" width="106" height="126" fill="#08090b" />
<g class="fade" class:on={on[3]}><rect x="658" y="392" width="106" height="126" fill="#ffc65c" /><g fill="#a86a12"><path d="M670 486h38v14h-38zM670 468h38v14h-38zM714 486h38v14h-38z" /></g><circle cx="711" cy="450" r="150" fill="url(#h-pool)" /></g>
<g data-sound="safe" class="safedoor" class:on={on[3]}><rect x="658" y="392" width="106" height="126" fill="#3f434c" stroke="#747b87" stroke-width="3" /><circle cx="711" cy="455" r="25" fill="#23262c" stroke="#a7afba" stroke-width="4" /><path d="M711 430v50M686 455h50" stroke="#a7afba" stroke-width="4" /></g>

<g class="walk" style="--x:{on[0] ? 50 + count * 28 : 0}px">
  <g transform="translate(108 544)">
    <Man><Arm d="M-8 -236 14 -200 58 -212" hand={[62, -213]} /><path d="M56 -221h24l12 -5v24l-12 -5H56z" fill="#0d0f13" stroke="#c98b45" stroke-width="2" /></Man>
  </g>
</g>
{#if count === 4}<g class="note"><path d="M560 196h216v112H560z" fill="#fff6e0" /><path d="M560 196h216v26H560z" fill="#f0a048" /><text x="668" y="260" text-anchor="middle">To fix by Friday</text><path d="M590 278h156M590 292h104" stroke="#b9a988" stroke-width="5" /></g>{/if}

<style>
  text { fill: #0b2018; font: 600 24px 'Oswald Variable', sans-serif; }
  .fade, .street { opacity: 0; transition: opacity .2s; } .fade.on, .street.on { opacity: 1; }
  .leaf { transform-origin: 38px 0; transition: transform .25s; } .leaf.on { transform: scaleX(.16) skewY(14deg); }
  .drawer { opacity: 0; transition: opacity .12s; } .drawer.on { opacity: 1; }
  .paper { transform: translateY(60px); transition: transform .25s cubic-bezier(.3, 1.5, .6, 1); } .drawer.on .paper { transform: none; } .paper.b { transition-delay: .06s; }
  .safedoor { transform-origin: 764px 0; transition: transform .28s; } .safedoor.on { transform: scaleX(.14) skewY(-12deg); }
  .walk { transform: translateX(var(--x)); transition: transform .3s ease-out; }
  .beam { transform-origin: 76px -214px; animation: sweep 3s ease-in-out infinite alternate; } @keyframes sweep { from { transform: rotate(-3deg); } to { transform: rotate(7deg); } }
  .note { animation: pin .25s cubic-bezier(.3, 1.5, .6, 1) both; transform-origin: 668px 196px; transform: rotate(-3deg); } @keyframes pin { from { opacity: 0; transform: rotate(9deg) scale(1.3); } }
</style>
