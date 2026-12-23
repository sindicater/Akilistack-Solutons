<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const team = [[196, '#4fd6e8', 'bun', '#8a5636'], [338, '#ff9c7a', 'wrap', '#6b3f26'], [480, '#c4a6ff', 'short', '#7a4a2e']]
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#0d2a36" /><path d="M0 0H140V440H0z" fill="#123543" /><path d="M20 40H120V300H20z" fill="#f2b97a" /><path d="M20 230l24-40 20 20 26-60 30 50V300H20z" fill="#b5654f" /><path d="M70 40V300M20 170H120" stroke="#123543" stroke-width="7" /><path d="M-100 540H900V800H-100z" fill="#081c25" />
<!-- Screen -->
<rect x="180" y="46" width="410" height="258" rx="10" fill="#f4fbfd" stroke="#3b7186" stroke-width="8" />
<text class="t" x="204" y="84" font-size="24" fill="#0d2a36">Next year</text>
<g data-sound="marker"><path d="M210 274H566" stroke="#0d2a36" stroke-width="4" />{#each [54, 76, 70, 98, 116] as h, i}<rect class="a-grow" class:on={on[0]} style="transition-delay:{i * 60}ms" x={222 + i * 48} y={272 - h} width="32" height={h} fill={i === 4 ? '#1f9a5a' : '#4aa9bd'} />{/each}</g>
<g data-sound="data"><path class="a-draw" class:on={on[1]} pathLength="100" d="M238 200L286 178 334 184 382 156 430 138" stroke="#e07a1f" stroke-width="7" stroke-linejoin="round" />{#if on[1]}<path class="ahead" d="M430 138L486 116 552 86" fill="none" stroke="#e07a1f" stroke-width="6" stroke-dasharray="10 8" /><path class="ahead" d="M552 86l-20 0m20 0l-8 18" stroke="#e07a1f" stroke-width="7" stroke-linecap="round" />{/if}</g>
<!-- Presenter -->
<g data-sound="steps" transform="translate(690 552) scale(-1 1)"><Person top="#1f9a5a" legs="#081c25" tie="#ffc04d" hair="short" skin="#6b3f26"><Limb d="M-8 -224-34 -180-8 -152" hand={[-2, -148]} sleeve="#1f9a5a" skin="#6b3f26" /><Limb d="M12 -228 60 -236 98 -262" hand={[106, -266]} sleeve="#1f9a5a" skin="#6b3f26" /></Person></g>
<!-- The board -->
{#each team as [x, c, h, skin], i}<g data-sound="pop" transform="translate({x} 590)"><Person seated top={c} legs="#081c25" hair={h} {skin} hairColor={h === 'wrap' ? '#ffc04d' : '#17110f'}>{#if done}<Limb d="M14 -226 36 -262 30 -316" hand={[30, -325]} sleeve={c} {skin} />{:else}<Limb d="M10 -224 40 -186 66 -182" hand={[72, -181]} sleeve={c} {skin} />{/if}</Person></g>{/each}
<path d="M86 478H606L640 520H52z" fill="#8a5a34" /><path d="M52 520H640V540H52z" fill="#5f3b20" /><path d="M110 540V610M584 540V610" stroke="#5f3b20" stroke-width="18" />
<!-- 3 Money -->
<g data-sound="coins">{#each [[100, 3], [130, 5], [560, 4], [592, 2]] as [x, n], i}{#each Array(n) as _, k}<g class="a-in" class:on={on[2]} style="--y:-120px;transition-delay:{(i + k) * 35}ms"><ellipse cx={x} cy={500 - k * 9} rx="17" ry="7" fill="#ffc04d" stroke="#a86a12" stroke-width="2.500" /></g>{/each}{/each}</g>
<g class="a-pop" class:on={on[2]}><rect x="608" y="60" width="172" height="104" rx="10" fill="#ffc04d" /><text class="t" x="622" y="92" font-size="22" fill="#3b2505">Planned</text><path d="M622 104H766" stroke="#fff3d6" stroke-width="12" /><path d="M622 104H760" stroke="#a86a12" stroke-width="12" /><text class="t" x="622" y="136" font-size="22" fill="#3b2505">Spent</text><path d="M622 148H766" stroke="#fff3d6" stroke-width="12" /><path d="M622 148H732" stroke="#1f9a5a" stroke-width="12" /></g>
<!-- 4 Pages -->
{#each [226, 366, 506] as x, i}<g data-sound="paper" class="a-in" class:on={on[3]} style="--x:{(620 - x)}px;--y:-60px;transition-delay:{i * 90}ms"><path d="M{x} 484h48l8 28h-60z" fill="#fff" /><path d="M{x + 7} 492h32M{x + 6} 499h38" stroke="#9dbcc7" stroke-width="3" /><path d="M{x + 40} 484h8l2 8h-9z" fill="#d9423a" /></g>{/each}
{#if done}<g data-sound="stamp" class="ok"><rect x="288" y="140" width="216" height="68" rx="10" fill="#f4fbfd" stroke="#1f9a5a" stroke-width="9" /><text class="t" x="396" y="187" text-anchor="middle" font-size="40" fill="#1f9a5a">APPROVED</text></g>{/if}

<style>
  .ahead { animation: ahead .5s ease-out both; } @keyframes ahead { from { opacity: 0; } }
  .ok { transform-origin: 396px 174px; transform: rotate(-8deg); animation: ok .24s .1s cubic-bezier(.5, 0, .9, .6) both; } @keyframes ok { from { opacity: 0; transform: rotate(-8deg) scale(2.6); } }
</style>
