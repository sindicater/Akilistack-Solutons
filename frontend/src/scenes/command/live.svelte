<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const sites = [[300, 150], [372, 212], [452, 142], [506, 236], [336, 268], [430, 288]]
  $: red = on[2] && !done
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#040e13" /><path d="M0 470L120 420H680L800 470V620H0z" fill="#0a2029" />
<g class="a-fade" class:on={on[0]}><path d="M230 330H574L700 560H100z" fill="#4fd6e8" opacity=".09" /></g>
<!-- Map screen -->
<g data-sound="boot"><rect x="222" y="64" width="360" height="272" rx="8" fill="#0a1d27" stroke="#3b7186" stroke-width="5" /><g class="a-fade" class:on={on[0]}><path d="M262 128l54-34 68 14 58-22 66 26 40 62-24 58 12 48-66 36-76-12-62 18-54-40 12-62-28-44z" fill="#0f3a49" stroke="#4fd6e8" stroke-width="4" stroke-linejoin="round" /><path d="M300 150L372 212 452 142M372 212L506 236M336 268L372 212 430 288" fill="none" stroke="#4fd6e8" stroke-opacity=".5" stroke-width="3" />
  {#each sites as [x, y], i}<circle class:a-blink={!(i === 3 && red)} style="animation-delay:{i * -0.27}s" cx={x} cy={y} r="9" fill={i === 3 && red ? '#ff6b5e' : '#8ff0b4'} />{/each}{#if red}<circle class="ping" cx="506" cy="236" r="16" fill="none" stroke="#ff6b5e" stroke-width="5" />{/if}</g></g>
<!-- 2 Side charts -->
{#each [[24, 64], [24, 206], [604, 64], [604, 206]] as [x, y], i}<g data-sound="marker"><rect {x} {y} width="174" height="130" rx="8" fill="#0a1d27" stroke="#3b7186" stroke-width="4" />
  <g class="a-fade" class:on={on[1]} style="transition-delay:{i * 70}ms">{#if i === 0}<path d="M{x + 18} {y + 92}l24-22 22 12 28-40 24 20 40-36" fill="none" stroke="#ffc04d" stroke-width="6" stroke-linejoin="round" />{:else if i === 1}{#each [38, 62, 48, 80, 58] as bh, k}<rect class="bar" style="animation-delay:{k * -0.4}s" x={x + 20 + k * 28} y={y + 112 - bh} width="18" height={bh} fill="#4fd6e8" />{/each}{:else if i === 2}<circle cx={x + 87} cy={y + 65} r="40" fill="none" stroke="#1d4150" stroke-width="16" /><circle class="ringy" cx={x + 87} cy={y + 65} r="40" fill="none" stroke="#8ff0b4" stroke-width="16" pathLength="100" stroke-dasharray="72 28" /><text class="t" x={x + 87} y={y + 74} text-anchor="middle" font-size="26" fill="#e8f6fa">72%</text>{:else}{#each [0, 1, 2, 3] as k}<path d="M{x + 18} {y + 28 + k * 25}h138" stroke="#1d4150" stroke-width="12" stroke-linecap="round" /><path class="meter" style="animation-delay:{k * -0.6}s" d="M{x + 18} {y + 28 + k * 25}h{[96, 60, 118, 78][k]}" stroke="#ffc04d" stroke-width="12" stroke-linecap="round" />{/each}{/if}</g></g>{/each}
<!-- 3 Siren -->
<g data-sound="alarm"><path d="M376 64v-10h52v10z" fill="#3b7186" /><path d="M382 54a20 26 0 0 1 40 0z" fill={red ? '#ff6b5e' : done ? '#8ff0b4' : '#1d4150'} />{#if red}<path class="a-blink" d="M362 40l-26-14M442 40l26-14M402 18V0" stroke="#ff6b5e" stroke-width="7" stroke-linecap="round" />{/if}</g>
<!-- 4 Zoomed-in site -->
<g data-sound="sonar" class="a-pop" class:on={on[3]}><path d="M506 236L556 344" stroke="#fff" stroke-width="4" /><rect x="520" y="330" width="232" height="112" rx="10" fill="#e8f6fa" /><text class="t" x="538" y="362" font-size="25" fill="#04161b">Site 4</text><text class="t" x="538" y="392" font-size="21" fill={done ? '#0c6a43' : '#b3261e'}>{done ? 'Generator on' : 'Power is out'}</text><path d="M538 416h196" stroke="#bcd5de" stroke-width="12" stroke-linecap="round" /><path d="M538 416h{done ? 180 : 40}" stroke={done ? '#1f9a5a' : '#ff6b5e'} stroke-width="12" stroke-linecap="round" /></g>
<!-- The room, from behind -->
<path d="M60 500H740L770 548H30z" fill="#143a48" stroke="#3b7186" stroke-width="3" />
{#each [[170, '#4fd6e8', 'bun'], [610, '#8ff0b4', 'round']] as [x, c, h]}<g data-sound="keys"><rect x={x - 52} y="446" width="104" height="58" rx="5" fill="#0a1d27" stroke="#3b7186" stroke-width="3" /><path class="a-blink" d="M{x - 38} 464h52M{x - 38} 478h74" stroke={c} stroke-width="5" /><path d="M{x - 48} 620q0-92 48-92t48 92z" fill="#0c1b22" stroke={c} stroke-opacity=".8" stroke-width="3" /><circle cx={x} cy="502" r="33" fill="#0c1b22" stroke={c} stroke-opacity=".8" stroke-width="3" />{#if h === 'bun'}<circle cx={x} cy="466" r="15" fill="#0c1b22" stroke={c} stroke-opacity=".8" stroke-width="3" />{/if}<path d="M{x - 34} 500a34 34 0 0 1 68 0" fill="none" stroke="#3b7186" stroke-width="7" /></g>{/each}
<!-- Whoever is in charge tonight -->
<g data-sound="steps" transform="translate(372 606)"><Person top="#ffc04d" legs="#1d4150" hair="afro" hat="headset" skin="#6b3f26"><Limb d="M-10 -224-36 -186-12 -156" hand={[-6, -152]} sleeve="#ffc04d" skin="#6b3f26" /><Limb d={on[2] ? 'M12 -228 56 -236 94 -276' : 'M12 -226 42 -186 22 -158'} hand={on[2] ? [100, -282] : [16, -154]} sleeve="#ffc04d" skin="#6b3f26" /></Person></g>

<style>
  .ping { transform-box: fill-box; transform-origin: center; animation: ping 1s ease-out infinite; } @keyframes ping { to { transform: scale(2.8); opacity: 0; } }
  .bar { transform-box: fill-box; transform-origin: 50% 100%; animation: bar 1.4s ease-in-out infinite alternate; } @keyframes bar { to { transform: scaleY(.55); } }
  .meter { animation: meter 2s ease-in-out infinite alternate; } @keyframes meter { to { opacity: .45; } }
  .ringy { transform-box: fill-box; transform-origin: center; transform: rotate(-90deg); }
</style>
