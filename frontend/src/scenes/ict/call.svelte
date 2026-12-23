<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#fff1b8" /><path d="M400 0H800V620H400z" fill="#ffe08a" /><path d="M-100 540H900V800H-100z" fill="#e8b93a" /><path d="M400 0V540" stroke="#1d1a10" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round" />
<g data-sound="tick"><circle cx="82" cy="112" r="44" fill="#fff" stroke="#1d1a10" stroke-width="6" /><path d="M82 112L57 113M82 112L64 81" stroke="#1d1a10" stroke-width="6" stroke-linecap="round" /><circle cx="82" cy="112" r="5" fill="#d9421c" /></g>
<!-- Trouble -->
<g data-sound="buzzer"><path d="M172 420H352M190 420V540M336 420V540" stroke="#7a4a12" stroke-width="12" /><path d="M222 412H322L310 338H234z" fill="#3a3f47" stroke="#1d1a10" stroke-width="5" stroke-linejoin="round" /><path d="M250 368l12 12m0-12l-12 12M282 368l12 12m0-12l-12 12M256 398q16-12 32 0" stroke="#ff8a5c" stroke-width="5" stroke-linecap="round" fill="none" /></g>
<g class="a-gone" class:on={done}><g class="a-bob" fill="#6b6455"><circle cx="262" cy="318" r="16" /><circle cx="286" cy="296" r="21" /><circle cx="258" cy="270" r="25" /><circle cx="292" cy="240" r="19" opacity=".7" /></g></g>
<g data-sound="pop" transform="translate(122 552)"><Person top="#2b7de0" legs="#3a2c5a" tie="#d9421c" happy={on[0]} hair="afro"><Limb d="M10 -226 50 -206 34 -262" hand={[31, -270]} sleeve="#2b7de0" /><path d="M22 -296q14 6 14 24" fill="none" stroke="#1d1a10" stroke-width="9" stroke-linecap="round" /><Limb d="M-14 -224-46 -250-24 -300" hand={[-24, -308]} sleeve="#2b7de0" /></Person></g>
<g class="a-gone" class:on={on[0]}><path class="a-bob" d="M178 176h150q12 0 12 12v34q0 12-12 12H214l-26 22 4-22h-14q-12 0-12-12v-34q0-12 12-12z" fill="#fff" stroke="#1d1a10" stroke-width="4" /><text class="t" x="252" y="216" text-anchor="middle" font-size="28" fill="#1d1a10">HELP!!</text></g>

<!-- The support desk -->
<g data-sound="phone" transform="translate(690 552) scale(-1 1)"><Person seated top="#1f9a86" legs="#25303f" hair="bun" hat="headset" skin="#8a5636"><Limb d="M4 -222 50 -178 92 -190" hand={[100, -190]} sleeve="#1f9a86" skin="#8a5636" /></Person></g>
<path d="M524 424H664M540 424V540M650 424V540" stroke="#7a4a12" stroke-width="12" /><g data-sound="phone" class:a-pulse={!on[0]}><path d="M528 412l8-34h50l8 34z" fill="#d9421c" stroke="#1d1a10" stroke-width="4" /><path d="M526 372q36-20 70 0" fill="none" stroke="#1d1a10" stroke-width="11" stroke-linecap="round" /></g>
<g class="a-pop" class:on={on[0]}><path d="M452 136h188q12 0 12 12v58q0 12-12 12h-10l6 26-32-26H452q-12 0-12-12v-58q0-12 12-12z" fill="#fff" stroke="#1d1a10" stroke-width="4" /><text class="t" x="546" y="172" text-anchor="middle" font-size="22" fill="#1d1a10">Good morning,</text><text class="t" x="546" y="200" text-anchor="middle" font-size="22" fill="#1d1a10">let’s fix that.</text></g>

<!-- The ticket -->
<g data-sound="printer" class="a-in" class:on={on[1]} style="--y:-150px"><g transform="rotate(-4 420 330)"><path d="M352 258h148v18a13 13 0 0 0 0 26v84H352v-84a13 13 0 0 0 0-26z" fill="#fff" stroke="#1d1a10" stroke-width="4" /><text class="t" x="426" y="302" text-anchor="middle" font-size="30" fill="#1d1a10">#1048</text><path d="M372 322h108M372 340h76" stroke="#c9b77a" stroke-width="7" stroke-linecap="round" />
  <g class="who a-fade" class:on={on[3]}><rect x="366" y="359" width="120" height="24" rx="4" fill="#1f9a86" /><text class="t" x="426" y="378" text-anchor="middle" font-size="18" fill="#fff">Otieno has it</text></g></g></g>
<g data-sound="stamp" class="stamp" class:on={on[2]}><rect x="376" y="302" width="138" height="42" rx="6" fill="#fff1b8" stroke="#d9421c" stroke-width="6" /><text class="t" x="445" y="334" text-anchor="middle" font-size="29" fill="#d9421c">URGENT</text></g>
<!-- Help on foot -->
<g data-sound="steps" class="a-in" class:on={on[3]} style="--x:460px"><g transform="translate(424 590) scale(-.62 .62)"><Person top="#ff8a5c" legs="#25303f" hat="cap" hatColor="#d9421c"><Limb d="M8 -226 38 -176 58 -132" hand={[60, -122]} sleeve="#ff8a5c" /><path d="M24 -106h78v52H24zM50 -106v-14h26v14" fill="#d9421c" stroke="#1d1a10" stroke-width="4" /></Person></g></g>
{#if done}<g class="tick"><circle cx="336" cy="318" r="0" /><circle cx="272" cy="290" r="34" fill="#1f9a86" stroke="#fff" stroke-width="6" /><path d="M256 291l12 13 22-26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" /></g>{/if}

<style>
  .stamp { opacity: 0; transform-origin: 445px 323px; transform: rotate(-10deg) scale(2.4); transition: transform .2s cubic-bezier(.5, 0, .9, .6), opacity .08s; } .stamp.on { opacity: 1; transform: rotate(-10deg); }
  .tick { animation: a-pulse .5s ease-out; transform-box: fill-box; transform-origin: center; }
</style>
