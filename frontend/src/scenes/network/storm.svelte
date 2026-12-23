<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const windows = (x) => [0, 1, 2, 3].flatMap((r) => [0, 1, 2].map((c) => [x + c * 46, 262 + r * 62]))
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#0a2352" /><g stroke="#fff" stroke-opacity=".06">{#each Array(28) as _, i}<path d="M{i * 30} 0V620M0 {i * 30}H800" />{/each}</g>
<g class="flash">{#if !done}<rect x="-100" y="-100" width="1000" height="900" fill="#dfe9ff" />{/if}</g>
<g data-sound="thunder" fill="#24477f" stroke="#fff" stroke-width="3"><path d="M210 120a34 34 0 0 1 8-66 50 50 0 0 1 92-10 40 40 0 0 1 66 20 30 30 0 0 1 4 56z" /><path d="M470 104a28 28 0 0 1 8-54 42 42 0 0 1 78-8 34 34 0 0 1 22 62z" /></g>
{#if !done}<path class="bolt" data-sound="thunder" transform="translate(96 0)" d="M412 60 368 158H400L372 244 446 132H410L440 60z" fill="#ffd25e" stroke="#fff" stroke-width="2" />
<g class="rain" stroke="#a9c4f0" stroke-width="2.500" stroke-linecap="round">{#each Array(26) as _, i}<path d="M{(i * 137) % 800} {(i * 89) % 420 + 120}l-9 26" />{/each}</g>{/if}
<path d="M-100 540H900V800H-100z" fill="#0c2f6c" /><path d="M-100 541H900" stroke="#fff" stroke-width="3" />

{#each [[44, 'Head office'], [604, 'Branch']] as [x, name], b}
  <path d="M{x} 540V238H{x + 154}V540z" fill="#12408f" stroke="#fff" stroke-width="3" />
  {#each windows(x + 14) as [wx, wy], i}<rect x={wx} y={wy} width="34" height="42" fill={on[0] ? '#ffd25e' : '#081c42'} stroke="#fff" stroke-width="2" style="transition:fill .1s {i * 25}ms" />{/each}
  <text class="t" x={x + 77} y="528" text-anchor="middle" font-size="22" fill="#fff">{name}</text>
  <g data-sound="boot" class="a-pop" class:on={on[0]}><rect x={x + 102} y="556" width="60" height="32" rx="5" fill="#8ff0b4" stroke="#fff" stroke-width="3" /><rect x={x + 162} y="565" width="7" height="14" fill="#fff" /><path d="M{x + 134} 560l-10 14h9l-3 11 12-15h-9z" fill="#0a2352" /></g>
{/each}
<!-- Overhead line -->
<g stroke="#fff" stroke-width="8" stroke-linecap="round"><path d="M262 540V262M238 282H286M540 540V262M516 282H564" /></g>
<g fill="none" stroke-width="5" stroke-linecap="round" stroke={done ? '#8ff0b4' : '#fff'}><path d="M198 262Q230 296 262 284M540 284Q572 296 604 262" />
  {#if done}<path d="M262 284Q400 340 540 284" />{:else}<path d="M262 284Q330 322 352 420M540 284Q470 318 446 396" />{/if}</g>
{#if !done}<g class="a-blink" data-sound="spark" stroke="#ffd25e" stroke-width="5" stroke-linecap="round"><path d="M352 432l-14 14M356 434l4 20M362 428l16 10M444 408l-14 10M450 410l2 20M456 404l16 8" /></g>{/if}
<!-- Magnifier on the break -->
<g data-sound="sonar" class="a-pop" class:on={on[2]}><circle cx="446" cy="398" r="46" fill="#8fd3ff" fill-opacity=".2" stroke="#ffd25e" stroke-width="8" /><path d="M480 431l32 34" stroke="#ffd25e" stroke-width="13" stroke-linecap="round" /><rect x="454" y="466" width="132" height="34" rx="5" fill="#ffd25e" /><text class="t" x="520" y="491" text-anchor="middle" font-size="21" fill="#0a2352">{done ? 'repaired' : 'break here'}</text></g>
<!-- Radio path over the top -->
{#each [[150, 1], [650, -1]] as [x, s]}<g data-sound="data" class="a-in" class:on={on[3]} style="--y:40px"><g transform="translate({x} 236) scale({s} 1)"><path d="M0 0V-34M-14 0H14" stroke="#fff" stroke-width="6" /><path d="M-10 -58Q16 -52 14 -18Q-16 -26-10 -58z" fill="#8ff0b4" stroke="#fff" stroke-width="3" /></g></g>{/each}
{#if on[3]}<path class="a-flow" d="M168 196Q400 60 632 196" stroke="#8ff0b4" stroke-width="7" />{/if}
<!-- Technician with a phone -->
<g data-sound="steps" transform="translate(372 562)"><Person top="#ffd25e" legs="#0c2f6c" hat="helmet" hatColor="#ff8f3d" line="#fff" happy={done || on[3]} skin="#8a5636"><Limb d="M-6 -226-34 -180-62 -206" hand={[-66, -211]} sleeve="#ffd25e" skin="#8a5636" line="#fff" /></Person></g>
<g data-sound="phone" class:a-pulse={on[1] && !done}><rect x="292" y="322" width="28" height="48" rx="5" fill={on[1] ? '#fff' : '#0a2352'} stroke="#fff" stroke-width="3" /></g>
<g class="a-pop" class:on={on[1]}><path d="M214 398h118q10 0 10 10v42q0 10-10 10H214q-10 0-10-10v-42q0-10 10-10zM290 400l10-20 12 20z" fill="#fff" /><text class="t" x="273" y="437" text-anchor="middle" font-size="21" fill="#0a2352">{done ? 'Link is up' : 'Link down'}</text></g>

<style>
  .flash { animation: flash 5s infinite; opacity: 0; } @keyframes flash { 0%, 92%, 95%, 100% { opacity: 0; } 93% { opacity: .35; } 96% { opacity: .2; } }
  .bolt { animation: bolt 5s infinite; } @keyframes bolt { 0%, 90%, 100% { opacity: .5; } 92%, 97% { opacity: 1; } }
  .rain { animation: fall .5s linear infinite; } @keyframes fall { from { transform: translate(6px, -16px); } to { transform: translate(-6px, 18px); } }
</style>
