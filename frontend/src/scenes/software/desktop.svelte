<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#4a2b3f" /><path d="M-100 540H900V800H-100z" fill="#2c1a28" /><rect x="46" y="66" width="128" height="150" rx="6" fill="#7f4a5a" /><path d="M56 76h108v130H56z" fill="#ffb37a" /><circle cx="110" cy="150" r="26" fill="#ffe0a8" /><path d="M110 76v130M56 141h108" stroke="#7f4a5a" stroke-width="7" />
<!-- Desk and monitor -->
<path d="M214 438H790V458H214zM240 458h18v84h-18zM746 458h18v84h-18z" fill="#a8683a" /><path d="M446 392h84l14 46H432z" fill="#aeb6c6" /><rect x="262" y="76" width="452" height="322" rx="14" fill="#151820" stroke="#aeb6c6" stroke-width="5" /><rect x="278" y="92" width="420" height="284" fill="#2b4a7c" />
<!-- 1 The window -->
<g data-sound="boot" class="a-pop" class:on={on[0]}><rect x="300" y="110" width="376" height="240" rx="6" fill="#f7f4ef" /><path d="M300 116q0-6 6-6h364q6 0 6 6v22H300z" fill="#41b05a" /><text class="t" x="314" y="130" font-size="14" fill="#0d2a14">Stock register</text><path d="M630 124h12M650 118l10 12m0-12l-10 12" stroke="#0d2a14" stroke-width="3" /><text x="314" y="157" font-size="13" fill="#4a4250" class="t">File   Edit   Reports   Help</text>
  <path d="M312 166h352v26H312z" fill="#e2d8ca" />{#each ['Item', 'In stock', 'Shelf'] as h, i}<text class="t" x={324 + i * 118} y="184" font-size="14" fill="#3b2f40">{h}</text>{/each}{#each [['Cable', '120', 'A1'], ['Router', '14', 'B3'], ['Printer', '6', 'C2']] as r, j}{#each r as v, i}<text class="t" x={324 + i * 118} y={212 + j * 28} font-size="14" fill="#5b5060">{v}</text>{/each}<path d="M312 {220 + j * 28}h352" stroke="#ddd3c6" stroke-width="2" />{/each}</g>
<!-- 2 Offline, and still saving -->
<g data-sound="disk" class="a-pop" class:on={on[1]}><rect x="312" y="296" width="186" height="40" rx="20" fill="#1f8a4c" /><path d="M330 317l7 7 12-14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" /><text class="t" x="358" y="322" font-size="16" fill="#fff">Saved offline</text></g>
<g class="a-pop" class:on={on[1]}><g transform="translate(-6 0)"><path d="M196 316q-20 0-20-19 0-17 18-18 5-22 27-22 21 0 26 19 21 0 21 20 0 20-20 20z" fill="#cbb7c4" stroke="#fff" stroke-width="3" transform="translate(-6 -10)" /><path d="M186 316l74-66" stroke="#ff6f61" stroke-width="9" stroke-linecap="round" /></g></g>
<!-- 3 The installer -->
<g data-sound="printer" class="a-in" class:on={on[2]} style="--y:-90px"><path d="M640 438v-72l58-18 62 18v72z" fill="#d9a35c" stroke="#5a3a10" stroke-width="4" stroke-linejoin="round" /><path d="M640 366l60 16 60-16M700 382v56" fill="none" stroke="#5a3a10" stroke-width="4" /><circle cx="672" cy="410" r="18" fill="#f3f7ff" stroke="#5a3a10" stroke-width="3" /><circle cx="672" cy="410" r="5" fill="#d9a35c" stroke="#5a3a10" stroke-width="2" /><text class="t" x="730" y="418" text-anchor="middle" font-size="16" fill="#3d2508">Setup</text></g>
<!-- 4 Updates -->
<g data-sound="up" class="a-pop" class:on={on[3]}><rect x="520" y="292" width="140" height="48" rx="24" fill="#ffb37a" stroke="#5a2a08" stroke-width="3" /><g transform="translate(546 316)"><g class="a-spin"><path d="M-10 -4a11 11 0 0 1 20 0M10 4a11 11 0 0 1-20 0" fill="none" stroke="#5a2a08" stroke-width="4" stroke-linecap="round" /><path d="M13 -12v10h-10zM-13 12v-10h10z" fill="#5a2a08" /></g></g><text class="t" x="570" y="322" font-size="17" fill="#3d1a04">Now 2.0</text></g>
<!-- The user -->
<path d="M58 454H140V470H58zM66 470h12v82H66zM122 470h12v82h-12zM56 330h14v130H56z" fill="#a8683a" />
<g data-sound="keys" transform="translate(104 552)"><Person top="#ffb37a" legs="#25304f" hair="short" seated><Limb d="M-6 -222 26 -176 104 -170" hand={[112, -170]} sleeve="#ffb37a" /><Limb d="M12 -228 44 -184 124 -174" hand={[132, -174]} sleeve="#ffb37a" /></Person></g><path d="M224 428h104l8 11H216z" fill="#cbd3e2" />
{#if done}<g class="yes"><path d="M136 92h86q12 0 12 12v34q0 12-12 12h-40l-30 34 4-34h-20q-12 0-12-12v-34q0-12 12-12z" fill="#fff" /><text class="t" x="179" y="128" text-anchor="middle" font-size="20" fill="#4a2b3f">So fast!</text></g>{/if}

<style>
  .yes { animation: yes .3s cubic-bezier(.3, 1.6, .6, 1) both; transform-origin: 152px 184px; } @keyframes yes { from { opacity: 0; transform: scale(.4); } }
</style>
