<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const desks = [[500, 238], [650, 238], [500, 388], [650, 388], [650, 538]]
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#0f387e" /><g stroke="#fff" stroke-opacity=".08">{#each Array(28) as _, i}<path d="M{i * 30} 0V620M0 {i * 30}H800" />{/each}</g>
<g fill="none" stroke="#fff" stroke-width="3"><path d="M330 540V96H760V540M330 240H760M330 390H760" fill="#12408f" /><path d="M316 96H774L740 66H350z" fill="#174a9f" /><path d="M-100 541H900" /></g>

<!-- Cables: up the riser and along every floor -->
<g stroke="#ffd25e" stroke-width="5" stroke-linejoin="round">
  {#each ['M398 470V206H520', 'M398 470V206H670', 'M398 470V356H520', 'M398 470V356H670', 'M398 470V506H670'] as d, i}
    <path class="a-draw" class:on={on[0]} pathLength="100" {d} style="transition-delay:{i * 60}ms" />
    {#if on[0] && on[1]}<path class="a-flow" {d} stroke="#fff" stroke-width="5" />{/if}
  {/each}
</g>
{#each desks as [x, y]}
  <g transform="translate({x} {y})"><path d="M-10 0V-28H76V0" fill="none" stroke="#fff" stroke-width="3" /><rect x="4" y="-78" width="58" height="42" rx="3" fill={on[3] && on[0] ? '#8ff0b4' : '#0c2f6c'} stroke="#fff" stroke-width="3" /><path d="M33 -36V-28" stroke="#fff" stroke-width="4" />{#if on[3] && on[0]}<path d="M20 -58l9 9 17 -18" fill="none" stroke="#0f387e" stroke-width="5" />{/if}</g>
{/each}
<!-- Server rack -->
<g data-sound="boot"><rect x="356" y="412" width="84" height="126" fill="#0c2f6c" stroke="#fff" stroke-width="3" />
  {#each [424, 450, 476, 502] as y, i}<rect x="364" {y} width="68" height="19" fill="#174a9f" stroke="#fff" stroke-width="1.500" /><circle class:a-blink={on[3]} style="animation-delay:{i * -0.3}s" cx="374" cy={y + 9.5} r="4" fill={on[3] ? '#8ff0b4' : '#3a68b5'} /><path d="M386 {y + 9.5}h38" stroke="#fff" stroke-opacity=".5" stroke-width="3" />{/each}</g>
<!-- Router on the roof -->
<g data-sound="data" class="a-pop" class:on={on[1]}><path d="M560 66V26M596 66V26" stroke="#fff" stroke-width="4" /><circle cx="560" cy="26" r="5" fill="#ffd25e" /><circle cx="596" cy="26" r="5" fill="#ffd25e" /><rect x="530" y="60" width="96" height="30" rx="5" fill="#ffd25e" stroke="#fff" stroke-width="3" /><path d="M544 75h22M576 75h8M592 75h8" stroke="#12408f" stroke-width="5" /></g>
<!-- Internet and the gate in front of it -->
<path d="M150 100H330" stroke="#fff" stroke-width="3" stroke-dasharray="8 7" />{#if on[2]}<path class="a-flow" d="M150 100H330" stroke="#ffd25e" stroke-width="5" />{/if}
<g transform="translate(0 -18)"><g class="a-bob"><path d="M52 142a30 30 0 0 1 8-58 42 42 0 0 1 78-8 34 34 0 0 1 20 66z" fill="#174a9f" stroke="#fff" stroke-width="3" /><text class="t" x="106" y="122" font-size="22" fill="#fff" text-anchor="middle">internet</text></g></g>
<g data-sound="bar" class="a-in" class:on={on[2]} style="--y:-80px"><path d="M250 44l42 15v32c0 28-18 44-42 54-24-10-42-26-42-54V59z" fill="#ffd25e" stroke="#fff" stroke-width="4" /><path d="M232 92l13 14 24-28" fill="none" stroke="#12408f" stroke-width="8" /></g>
{#if done}<g fill="none" stroke="#8ff0b4" stroke-width="6" stroke-linecap="round" class="a-pulse"><path d="M560 14q18-15 36 0M546 0q32-26 64 0" transform="translate(0 12)" /></g>{/if}

<!-- Technician on the ladder -->
<path d="M196 540 262 262M246 540 304 262M208 492H256M220 440H267M232 388H278M244 336H289" stroke="#fff" stroke-width="6" stroke-linecap="round" />
<g data-sound="cable" transform="translate(190 492)"><Person top="#ff8f3d" legs="#0c2f6c" hat="helmet" line="#fff" rise={48}>
  <Limb d="M-4 -228 38 -196 66 -214" hand={[70, -217]} sleeve="#ff8f3d" line="#fff" /><Limb d="M8 -230 60 -236 104 -262" hand={[110, -266]} sleeve="#ff8f3d" line="#fff" />
  <path d="M-36 -126H36V-112H-36z" fill="#7a4a12" stroke="#fff" stroke-width="2" /><path d="M-24 -112v24h16v-24" fill="#ffd25e" stroke="#fff" stroke-width="2" />
  <g fill="none" stroke="#ffd25e" stroke-width="5"><ellipse cx="116" cy="-262" rx="20" ry="26" /><ellipse cx="116" cy="-262" rx="12" ry="17" /></g></Person></g>
