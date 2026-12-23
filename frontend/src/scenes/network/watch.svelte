<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const boxes = [['Router', 330], ['Switch', 440], ['Server', 550], ['UPS', 660]]
  $: hot = on[3] && !done
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#0f387e" /><g stroke="#fff" stroke-opacity=".08">{#each Array(28) as _, i}<path d="M{i * 30} 0V620M0 {i * 30}H800" />{/each}</g>
<path d="M-100 541H900" stroke="#fff" stroke-width="3" />
<!-- The big screen -->
<g data-sound="marker"><rect x="306" y="62" width="462" height="268" rx="8" fill="#0a2757" stroke="#fff" stroke-width="4" /><path d="M536 330v26" stroke="#fff" stroke-width="10" /></g>
<g class="a-fade" class:on={on[1]}><g data-sound="gears" fill="none" stroke-width="14"><path d="M336 210a62 62 0 0 1 124 0" stroke="#3a68b5" /><path d="M336 210a62 62 0 0 1 98-51" stroke="#8ff0b4" /><path d="M434 159a62 62 0 0 1 26 51" stroke="#ff8f84" /></g>
  <g class="needle" class:hot><path d="M398 210V164" stroke="#fff" stroke-width="6" stroke-linecap="round" /></g><circle cx="398" cy="210" r="9" fill="#fff" /><text class="t" x="398" y="252" text-anchor="middle" font-size="24" fill="#fff">{hot ? '71°' : '24°'}</text>
  {#each [0, 1, 2] as i}<rect x="336" y={272 + i * 14} width="124" height="7" fill="#3a68b5" /><rect class="meter" x="336" y={272 + i * 14} width={[96, 62, 84][i]} height="7" fill="#ffd25e" />{/each}</g>
<g><path class="a-draw" class:on={on[2]} pathLength="100" d="M494 280 524 250 550 262 584 206 612 222 644 160 676 184 706 128 744 142" stroke="#ffd25e" stroke-width="7" stroke-linejoin="round" />
  <g class="a-fade" class:on={on[2]}><path d="M490 96V292H748" fill="none" stroke="#fff" stroke-width="3" /><path d="M490 240H748M490 190H748M490 140H748" stroke="#fff" stroke-opacity=".2" /><path d="M494 290V280L524 250 550 262 584 206 612 222 644 160 676 184 706 128 744 142V290z" fill="#ffd25e" opacity=".2" /></g></g>
<g class="a-gone" class:on={on[0] || on[1] || on[2]}><text class="t" x="536" y="204" text-anchor="middle" font-size="28" fill="#7fa3dc">no signal</text></g>

<!-- Devices reporting in -->
{#each boxes as [name, x], i}
  {#if on[0]}<path class="a-flow" d="M{x + 45} 440V340" stroke={hot && i === 1 ? '#ff8f84' : '#8ff0b4'} stroke-width="6" />{/if}
  <g data-sound="data" class:a-pulse={hot && i === 1}><rect {x} y="446" width="90" height="92" rx="5" fill={hot && i === 1 ? '#b3261e' : '#174a9f'} stroke="#fff" stroke-width="3" />
    <circle class:a-blink={on[0]} cx={x + 18} cy="466" r="6" fill={on[0] ? '#8ff0b4' : '#3a68b5'} /><path d="M{x + 34} 466h40" stroke="#fff" stroke-width="4" stroke-opacity=".6" /><text class="t" x={x + 45} y="514" text-anchor="middle" font-size="20" fill="#fff">{name}</text></g>
{/each}
<g data-sound="alarm" class="a-pop" class:on={on[3]}><g class:a-bob={hot}><path d="M200 118h84q12 0 12 12v44q0 12-12 12h-26l-20 24-2-24h-36q-12 0-12-12v-44q0-12 12-12z" fill={done ? '#8ff0b4' : '#ff8f84'} stroke="#fff" stroke-width="3" /><text class="t" x="242" y="160" text-anchor="middle" font-size="21" fill="#0a2757">{done ? 'All cool' : 'Switch hot'}</text></g></g>

<!-- Technician at the desk -->
<path d="M76 540V400q0-14 14-14h8M52 464H140M96 464V540" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" />
<path d="M186 420H298M206 420V540M284 420V540" stroke="#fff" stroke-width="7" /><path d="M210 412h66l10 8H200z" fill="#ffd25e" stroke="#fff" stroke-width="2" />
<g data-sound="keys" transform="translate(106 540)"><Person seated top="#ff8f3d" legs="#0c2f6c" hair="bun" hat="headset" line="#fff"><Limb d="M4 -222 44 -176 92 -182" hand={[100, -182]} sleeve="#ff8f3d" line="#fff" /></Person></g>
<g data-sound="pop"><path d="M280 386h22v26h-22zM302 392q12 0 12 8t-12 8" fill="#fff" stroke="#fff" stroke-width="2" /><path class="a-bob" d="M286 378q-6-8 0-14M296 378q-6-8 0-14" fill="none" stroke="#fff" stroke-width="3" /></g>

<style>
  .needle { transform-origin: 398px 210px; transform: rotate(-38deg); transition: transform .5s cubic-bezier(.3, 1.6, .6, 1); } .needle.hot { transform: rotate(68deg); }
</style>
