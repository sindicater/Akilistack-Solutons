<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const cog = (n, r) => Array.from({ length: n }, (_, i) => (i * 360) / n).map((a) => [a, r])
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#3a2a5c" /><circle cx="650" cy="440" r="190" fill="#ff9ccb" opacity=".25" /><circle cx="650" cy="440" r="110" fill="#ffcf6b" opacity=".45" /><path d="M0 470h60v-60h70v90h90v-120h60v90h120v-60h90v80h120v-50h80v60h110v110H0z" fill="#2a1f47" /><path d="M-100 540H900V800H-100z" fill="#1b1629" />
<!-- Crane -->
<g data-sound="crane"><path d="M690 540V70M730 540V70M690 520L730 470M730 520L690 470M690 440L730 390M730 440L690 390M690 360L730 310M730 360L690 310M690 280L730 230M730 280L690 230M690 200L730 150M730 200L690 150" stroke="#ffcf6b" stroke-width="7" /><path d="M250 70H790V96H250zM700 70l10-46 14 46M710 24L300 70M712 24l70 46" fill="none" stroke="#ffcf6b" stroke-width="7" stroke-linejoin="round" /><rect x="686" y="98" width="50" height="42" rx="5" fill="#ff9ccb" /><rect x="752" y="96" width="36" height="46" fill="#59488a" /></g>
<g class="hook" class:down={on[2]}><path d="M440 96V200" stroke="#fff" stroke-width="4" /><path d="M428 200h24l-6 14h-12z" fill="#ffcf6b" /></g>
<!-- 1 Foundation: where data lives -->
{#each [310, 440, 570] as x, i}<g data-sound="thud" class="a-in" class:on={on[0]} style="--y:-90px;transition-delay:{i * 90}ms"><path d="M{x - 56} 484v44a56 15 0 0 0 112 0v-44z" fill="#4c83c9" /><path d="M{x - 56} 506a56 15 0 0 0 112 0" fill="none" stroke="#a9cdf7" stroke-width="4" /><ellipse cx={x} cy="484" rx="56" ry="15" fill="#8fbcf0" /></g>{/each}
<!-- 2 Engine -->
<g data-sound="gears" class="a-pop" class:on={on[1]}><rect x="258" y="286" width="364" height="184" rx="8" fill="#241b3d" stroke="#8f6fe0" stroke-width="6" />
  {#each [[350, 384, 46, '#ffcf6b', 1], [436, 350, 36, '#a6e36b', -1], [520, 396, 50, '#ff9ccb', 1]] as [x, y, r, f, dir]}<g transform="translate({x} {y}) scale({dir} 1)"><g class="cog">{#each cog(10, r) as [a]}<rect x="-7" y={-r - 9} width="14" height="16" rx="3" fill={f} transform="rotate({a})" />{/each}<circle {r} fill={f} /><circle r={r * 0.4} fill="#241b3d" /></g></g>{/each}</g>
<!-- 3 The front, lowered by the crane -->
<g data-sound="crane" class="front" class:on={on[2]}><rect x="250" y="222" width="380" height="250" rx="12" fill="#f6f3ff" stroke="#8f6fe0" stroke-width="7" /><path d="M250 258v-24q0-12 12-12h356q12 0 12 12v24z" fill="#8f6fe0" /><circle cx="272" cy="240" r="6" fill="#ff6f7e" /><circle cx="292" cy="240" r="6" fill="#ffcf6b" /><circle cx="312" cy="240" r="6" fill="#a6e36b" />
  <rect x="272" y="278" width="152" height="112" rx="8" fill="#ffd9ea" /><path d="M272 372l44-46 34 30 26-22 48 40v8q0 8-8 8H280q-8 0-8-8z" fill="#ff9ccb" /><circle cx="392" cy="306" r="14" fill="#ffcf6b" /><path d="M446 290h160M446 312h160M446 334h110" stroke="#c9bde8" stroke-width="10" stroke-linecap="round" />
  <g class:a-pulse={on[3]}><rect x="446" y="360" width="150" height="44" rx="10" fill={on[3] ? '#5aa62a' : '#c9bde8'} /><text class="t" x="521" y="389" text-anchor="middle" font-size="20" fill="#fff">{on[3] ? 'Booked!' : 'Book'}</text></g><path d="M272 418h324M272 440h230" stroke="#e3daf7" stroke-width="10" stroke-linecap="round" /></g>
<!-- 4 The click -->
<g data-sound="pop" class="a-in" class:on={on[3]} style="--x:90px;--y:60px"><path d="M566 386v52l13-12 10 22 11-5-10-21 18-1z" fill="#1b1629" stroke="#fff" stroke-width="4" stroke-linejoin="round" /></g>
<!-- Builder -->
<g data-sound="steps" transform="translate(128 566)"><Person top="#a6e36b" legs="#5b3fa0" hat="helmet" skin="#6b3f26"><Limb d="M-8 -224-34 -180-4 -152" hand={[2, -148]} sleeve="#a6e36b" skin="#6b3f26" /><Limb d="M12 -228 50 -238 74 -280" hand={[77, -288]} sleeve="#a6e36b" skin="#6b3f26" /><path d="M-2 -168l44 14-8 30-44-14z" fill="#8fbcf0" stroke="#fff" stroke-width="3" /></Person></g>
{#if done}<g class="sign"><path d="M356 222v-30M524 222v-30" stroke="#fff" stroke-width="4" /><rect x="336" y="146" width="208" height="48" rx="8" fill="#a6e36b" /><text class="t" x="440" y="178" text-anchor="middle" font-size="24" fill="#15210a">Open today</text></g>{/if}

<style>
  .cog { animation: a-spin 5s linear infinite; }
  .front { opacity: 0; transform: translateY(-190px); transition: transform .6s cubic-bezier(.4, 0, .3, 1), opacity .1s; } .front.on { opacity: 1; transform: none; }
  .hook { transition: transform .6s cubic-bezier(.4, 0, .3, 1); transform: translateY(-60px); } .hook.down { transform: translateY(6px); }
  .sign { animation: swing .5s cubic-bezier(.3, 1.6, .6, 1) both; transform-origin: 440px 222px; } @keyframes swing { from { opacity: 0; transform: rotate(-14deg) scale(.7); } }
</style>
