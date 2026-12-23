<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const bars = [[86, 'Mon'], [118, 'Tue'], [64, 'Wed'], [140, 'Thu'], [96, 'Fri']]
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#dfeaff" /><path d="M-100 540H900V800H-100z" fill="#a9c3f2" />
<rect x="244" y="48" width="532" height="396" rx="10" fill="#c98f4e" stroke="#7a4a12" stroke-width="10" />
<!-- Bars -->
<g data-sound="marker" transform="rotate(-1.5 370 160)"><rect x="268" y="72" width="236" height="188" fill="#fff" /><text class="t" x="284" y="98" font-size="20" fill="#1d1a10">Calls this week</text><path d="M284 236H490" stroke="#1d1a10" stroke-width="4" />
  {#each bars as [h, d], i}<rect class="a-grow" class:on={on[0]} x={292 + i * 39} y={234 - h * 0.86} width="28" height={h * 0.86} fill={i === 3 ? '#d9421c' : '#2b7de0'} style="transition-delay:{i * 50}ms" /><text class="t" x={306 + i * 39} y="254" text-anchor="middle" font-size="13" fill="#1d1a10">{d}</text>{/each}</g>
<!-- The usual suspect -->
<g data-sound="buzzer" transform="rotate(3 640 160)"><rect x="536" y="74" width="212" height="180" fill="#fff" /><path d="M580 130h124v54H580zM598 130V98h88v32M598 170h88v44h-88z" fill="#c9d2dd" stroke="#1d1a10" stroke-width="5" stroke-linejoin="round" /><circle cx="690" cy="146" r="5" fill="#d9421c" /><path d="M610 186h62M610 198h40" stroke="#1d1a10" stroke-width="4" /><text class="t" x="642" y="242" text-anchor="middle" font-size="20" fill="#1d1a10">2nd floor printer</text>
  <ellipse class="a-draw" class:on={on[1]} pathLength="100" cx="642" cy="156" rx="92" ry="72" stroke="#d9421c" stroke-width="8" /><g class="a-pop" class:on={on[1]}><rect x="676" y="62" width="96" height="38" rx="6" fill="#d9421c" /><text class="t" x="724" y="90" text-anchor="middle" font-size="24" fill="#fff">5 times</text></g></g>
<!-- Calendar -->
<g data-sound="paper" class="a-in" class:on={on[2]} style="--y:200px"><g transform="rotate(2 370 350)"><rect x="282" y="280" width="200" height="146" fill="#fff" stroke="#1d1a10" stroke-width="4" /><path d="M282 280h200v34H282z" fill="#1f9a86" /><text class="t" x="382" y="304" text-anchor="middle" font-size="20" fill="#fff">Service day</text>{#each Array(15) as _, i}<rect x={296 + (i % 5) * 36} y={326 + Math.floor(i / 5) * 32} width="26" height="22" fill={i === 7 ? '#ffc933' : '#dfeaff'} />{/each}<path d="M366 368l8 9 16-19" fill="none" stroke="#d9421c" stroke-width="7" stroke-linecap="round" /></g></g>
<!-- Stars -->
<g data-sound="coins" class="a-fade" class:on={on[3]}><rect x="516" y="296" width="238" height="112" rx="8" fill="#fff" stroke="#1d1a10" stroke-width="4" /><text class="t" x="635" y="394" text-anchor="middle" font-size="20" fill="#1d1a10">“That was quick!”</text></g>
{#each Array(5) as _, i}<g class="a-pop" class:on={on[3]} style="transition-delay:{i * 80}ms"><path transform="translate({555 + i * 40} 338)" d="M0 -19 6 -6 20 -5 9 4 13 18 0 10-13 18-9 4-20 -5-6 -6z" fill="#ffc933" stroke="#1d1a10" stroke-width="3" /></g>{/each}

<g data-sound="steps" transform="translate(150 566)"><Person top="#7a3fa0" legs="#25303f" hair="wrap" hairColor="#d9421c" skin="#6b3f26"><Limb d="M-8 -224-30 -176-4 -140" hand={[2, -134]} sleeve="#7a3fa0" skin="#6b3f26" /><Limb d="M12 -228 58 -218 92 -262" hand={[96, -269]} sleeve="#7a3fa0" skin="#6b3f26" /><path d="M98 -272 146 -330" stroke="#7a4a12" stroke-width="7" stroke-linecap="round" /></Person></g>
<g transform="translate(316 606) scale(.6)"><Person top="#2b7de0" legs="#3a2c5a" tie="#d9421c" hair="afro" happy={on[2]}>{#if done}<Limb d="M10 -226 40 -256 60 -300" hand={[63, -308]} sleeve="#2b7de0" /><Limb d="M-14 -226-46 -256-58 -300" hand={[-60, -308]} sleeve="#2b7de0" />{:else}<Limb d="M10 -226 40 -180 24 -146" hand={[22, -138]} sleeve="#2b7de0" />{/if}</Person></g>
<g transform="translate(476 606) scale(-.6 .6)"><Person top="#ff8a5c" legs="#25303f" hat="cap" hatColor="#d9421c">{#if done}<Limb d="M10 -226 40 -256 60 -300" hand={[63, -308]} sleeve="#ff8a5c" /><Limb d="M-14 -226-46 -256-58 -300" hand={[-60, -308]} sleeve="#ff8a5c" />{:else}<Limb d="M10 -226 40 -180 24 -146" hand={[22, -138]} sleeve="#ff8a5c" />{/if}</Person></g>
{#if done}<g data-sound="clap" class="a-bob"><path d="M682 456h70l-8 50q-27 20-54 0z" fill="#ffc933" stroke="#1d1a10" stroke-width="5" /><path d="M682 466h-20q0 28 26 28M752 466h20q0 28-26 28M716 514v24M690 542h54" fill="none" stroke="#1d1a10" stroke-width="6" stroke-linecap="round" /></g>{/if}
