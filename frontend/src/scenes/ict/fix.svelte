<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const bits = Array.from({ length: 26 }, (_, i) => [(i * 173) % 760 + 20, (i * 97) % 300 + 40, ['#d9421c', '#1f9a86', '#2b7de0', '#ffc933'][i % 4], i * 40])
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#d9f3ec" /><path d="M-100 540H900V800H-100z" fill="#9fd4c7" />
<!-- Tool wall -->
<g data-sound="lock"><rect x="40" y="60" width="180" height="120" rx="8" fill="#b7e2d7" stroke="#17665b" stroke-width="4" /><g fill="none" stroke="#17665b" stroke-width="9" stroke-linecap="round"><path d="M72 84v62M108 84v34M100 118h16v32M150 84v64M138 84h24M194 90a12 12 0 1 0 0 1M194 104v42" /></g></g>
<path d="M230 452H790M260 452V540M760 452V540" stroke="#7a4a12" stroke-width="18" />
<!-- The patient -->
<g data-sound="buzzer" class:a-pulse={done}><rect x="380" y="196" width="286" height="196" rx="14" fill="#3a3f47" stroke="#1d1a10" stroke-width="6" /><rect x="398" y="214" width="250" height="160" rx="4" fill={done ? '#8ff0b4' : '#2b3a4a'} /><path d="M352 438H694L668 396H378z" fill="#59616c" stroke="#1d1a10" stroke-width="6" stroke-linejoin="round" /><path d="M396 410H650M388 424H658" stroke="#2b3037" stroke-width="7" stroke-dasharray="16 6" />
  <g fill="none" stroke={done ? '#0c4a35' : '#ff8a5c'} stroke-width="10" stroke-linecap="round">{#if done}<path d="M470 268v14M576 268v14M476 316q47 40 94 0" />{:else}<path d="M458 262l24 24m0-24l-24 24M564 262l24 24m0-24l-24 24M484 332q39-28 78 0" />{/if}</g></g>
<!-- 1 Asset tag -->
<g data-sound="scan" class="a-in" class:on={on[0]} style="--x:120px"><rect x="640" y="136" width="142" height="92" rx="8" fill="#fff" stroke="#1d1a10" stroke-width="4" /><path d="M656 154v26M664 154v26M674 154v26M680 154v26M692 154v26M698 154v26M708 154v26M720 154v26M728 154v26M740 154v26M750 154v26M764 154v26" stroke="#1d1a10" stroke-width="4" /><path class="beam" d="M648 154H774" stroke="#d9421c" stroke-width="4" /><text class="t" x="711" y="212" text-anchor="middle" font-size="22" fill="#1d1a10">Laptop 214</text></g>
<!-- 2 The book -->
<g data-sound="paper" class="a-in" class:on={on[1]} style="--y:-120px"><path d="M236 436q36-22 64 0 28-22 64 0V372q-36-22-64 0-28-22-64 0z" fill="#fff" stroke="#1d1a10" stroke-width="5" stroke-linejoin="round" /><path d="M300 372v64M250 388q18-8 36 0M250 404q18-8 36 0M314 388q18-8 36 0M314 404q18-8 36 0" fill="none" stroke="#17665b" stroke-width="4" /><path d="M262 330h76q8 0 8 8v14q0 8-8 8h-76q-8 0-8-8v-14q0-8 8-8z" fill="#ffc933" stroke="#1d1a10" stroke-width="3" /><text class="t" x="300" y="352" text-anchor="middle" font-size="18" fill="#1d1a10">Step 4</text></g>
<!-- 3 Remote hands -->
<g class="a-fade" class:on={on[2]}><rect x="424" y="346" width="198" height="16" rx="8" fill="#0d1620" /><rect class="bar" class:go={on[2]} x="424" y="346" width="198" height="16" rx="8" fill="#ffc933" /><g data-sound="keys" class="cursor"><path d="M596 286l0 44 11-10 8 18 9-4-8-17 15-1z" fill="#fff" stroke="#1d1a10" stroke-width="4" stroke-linejoin="round" /></g></g>
<!-- 4 The clock -->
<g data-sound="tick" class="a-pop" class:on={on[3]}><circle cx="306" cy="128" r="56" fill="#fff" stroke="#1d1a10" stroke-width="7" /><path d="M306 60V46M290 44h32M350 84l10-10" stroke="#1d1a10" stroke-width="9" stroke-linecap="round" /><path d="M306 128V84A44 44 0 0 1 344 150z" fill="#7fd6c4" /><g class="a-spin" style="transform-box:view-box;transform-origin:306px 128px"><path d="M306 128V88" stroke="#d9421c" stroke-width="6" stroke-linecap="round" /></g><rect x="250" y="192" width="112" height="32" rx="6" fill="#1f9a86" /><text class="t" x="306" y="215" text-anchor="middle" font-size="21" fill="#fff">on time</text></g>
<!-- Technician behind the bench -->
<g data-sound="steps" transform="translate(140 552)"><Person top="#ff8a5c" legs="#25303f" hat="cap" hatColor="#d9421c"><Limb d="M-10 -224 18 -172 74 -150" hand={[82, -147]} sleeve="#ff8a5c" /><Limb d="M12 -228 60 -214 88 -254" hand={[92, -262]} sleeve="#ff8a5c" /><path d="M96 -268l26 -26" stroke="#ffc933" stroke-width="11" stroke-linecap="round" /><path d="M121 -293l20 -20" stroke="#59616c" stroke-width="6" stroke-linecap="round" /></Person></g>
{#if done}{#each bits as [x, y, c, d]}<rect class="bit" {x} {y} width="13" height="9" fill={c} style="animation-delay:{d}ms" />{/each}{/if}

<style>
  .beam { animation: beam .8s ease-in-out infinite alternate; } @keyframes beam { to { transform: translateY(26px); } }
  .bar { transform: scaleX(0); transform-origin: 424px 0; } .bar.go { transform: none; transition: transform 1.4s ease-in-out; }
  .cursor { animation: cursor 2.4s ease-in-out infinite; } @keyframes cursor { 0%, 100% { transform: translate(0, 0); } 35% { transform: translate(-130px, -46px); } 70% { transform: translate(-60px, 30px); } }
  .bit { animation: bit 1.6s ease-in infinite both; } @keyframes bit { from { opacity: 1; transform: translateY(-160px) rotate(0); } to { opacity: 0; transform: translateY(260px) rotate(400deg); } }
</style>
