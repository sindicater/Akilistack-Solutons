<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#ffe9bd" /><circle cx="640" cy="130" r="52" fill="#ffc65c" /><path d="M-100 420L60 300 190 400 330 270 500 410 640 320 900 430V560H-100z" fill="#e9c98c" />
<!-- River and banks -->
<path d="M-100 540H900V800H-100z" fill="#5fb4d4" /><path d="M270 566h60M400 584h70M520 560h50" stroke="#c4e8f4" stroke-width="6" stroke-linecap="round" class="a-bob" /><path d="M-100 440H232L262 620V800H-100zM900 440H640L612 620V800H900z" fill="#9c7a45" /><path d="M-100 440H232l3 18H-100zM900 440H640l-3 18H900z" fill="#5f9148" />
<!-- 2 The bridge as drawn -->
<g data-sound="marker" class="a-in" class:on={on[1]} style="--y:-70px"><rect x="352" y="48" width="236" height="150" rx="6" fill="#1a4fae" stroke="#fff" stroke-width="5" /><path d="M352 86h236M352 124h236M352 162h236M400 48v150M448 48v150M496 48v150M544 48v150" stroke="#fff" stroke-opacity=".16" /><path d="M372 148h196M390 148Q470 40 550 148M430 148v-39M470 148V94M510 148v-39M390 148v30M550 148v30" fill="none" stroke="#fff" stroke-width="4" /><text class="t" x="366" y="74" font-size="15" fill="#ffd25e">Version 3</text></g>
<g class="a-fade" class:on={on[1] && !on[2]}><path d="M232 442H640M270 440Q436 250 602 440" fill="none" stroke="#1a4fae" stroke-width="4" stroke-dasharray="10 9" /></g>
<!-- 3 The bridge as built -->
<g data-sound="crane"><g class="a-grow" class:on={on[2]}><path d="M300 456h26v150h-26zM546 456h26v150h-26z" fill="#8d97a6" /></g>
  <path class="a-draw" class:on={on[2]} pathLength="100" d="M270 440Q436 250 602 440" style="stroke:#d2491f;stroke-width:15" />
  <g class="a-fade" class:on={on[2]} style="transition-delay:.4s"><path d="M330 440v-51M383 440v-80M436 440v-89M489 440v-80M542 440v-51" stroke="#d2491f" stroke-width="6" /></g>
  <g class="a-in" class:on={on[2]} style="--x:-240px"><path d="M226 438H646V460H226z" fill="#4a5363" /><path d="M240 449H640" stroke="#fff" stroke-width="3" stroke-dasharray="18 14" /></g></g>
<!-- 1 The job -->
<g data-sound="paper" class="a-pop" class:on={on[0]}><rect x="40" y="48" width="190" height="112" rx="10" fill="#fff" stroke="#8a5a0a" stroke-width="4" /><rect x="100" y="36" width="70" height="24" rx="7" fill="#8a5a0a" /><text class="t" x="58" y="94" font-size="22" fill="#3d2a08">Job 27</text><text class="t" x="58" y="118" font-size="16" fill="#7a5a20">River bridge</text><text class="t" x="58" y="143" font-size="16" fill="#22683a">Owner: Wanjiru</text></g>
<!-- 4 The signature -->
<g data-sound="stamp" class="a-pop" class:on={on[3]}><g transform="rotate(-8 690 224)"><rect x="616" y="196" width="152" height="54" rx="8" fill="#fff" stroke="#22683a" stroke-width="6" /><text class="t" x="692" y="232" text-anchor="middle" font-size="25" fill="#22683a">SIGNED</text></g></g>
<!-- Truck -->
{#if done}<g class="truck" data-sound="run"><path d="M-70 -62H18V-12H-70z" fill="#f6f3ea" stroke="#3d2a08" stroke-width="4" /><path d="M20 -46h26l18 20v14H20z" fill="#d2491f" stroke="#3d2a08" stroke-width="4" /><path d="M30 -39h13l10 13H30z" fill="#cfeaf5" /><circle cx="-46" cy="-10" r="12" fill="#22252b" /><circle cx="40" cy="-10" r="12" fill="#22252b" /></g>{/if}
<!-- Engineer -->
<g data-sound="steps" transform="translate(112 444) scale(.78)"><Person top="#ff8b3d" legs="#25303f" hat="helmet" hair="bun" happy={on[0]}><path d="M-34 -190H36" stroke="#fff3a8" stroke-width="12" /><Limb d="M-8 -224-40 -186-10 -150" hand={[-6, -146]} sleeve="#ff8b3d" />{#if on[3]}<Limb d="M12 -228 50 -252 62 -300" hand={[64, -308]} sleeve="#ff8b3d" />{:else}<Limb d="M12 -228 46 -196 82 -200" hand={[90, -200]} sleeve="#ff8b3d" /><rect x="80" y="-232" width="26" height="44" rx="5" fill="#22252b" stroke="#fff" stroke-width="2" />{/if}</Person></g>

<style>
  .truck { animation: cross 3s linear both; } @keyframes cross { from { transform: translate(190px, 438px); } to { transform: translate(720px, 438px); } }
</style>
