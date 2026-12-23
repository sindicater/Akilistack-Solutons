<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
  const places = [['Clinic', 'M20 44V18L46 0 72 18V44zM46 14v18M37 23h18', 70], ['Shop', 'M16 44V16H76V44zM10 16l8-14h56l8 14z', 180], ['Depot', 'M8 36V8H52V36zM52 16H70L82 26V36H52zM22 38a7 7 0 1 0 .1 0M66 38a7 7 0 1 0 .1 0', 290], ['Office', 'M24 44V0H68V44zM34 10h8M50 10h8M34 22h8M50 22h8M34 34h8M50 34h8', 400]]
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#071a23" /><g stroke="#4fd6e8" stroke-opacity=".07">{#each Array(20) as _, i}<path d="M{i * 42} 0V540M0 {i * 42}H800" />{/each}</g><path d="M-100 540H900V800H-100z" fill="#0d2a36" /><path d="M-100 541H900" stroke="#2b6a7d" stroke-width="3" />
{#each places as [name, d, y], i}
  <path d="M150 {y + 26}H220Q250 {y + 26} 262 {y + (290 - y) * 0.4}T350 300" fill="none" stroke="#1d4150" stroke-width="8" />{#if on[0]}<path class="a-flow" d="M150 {y + 26}H220Q250 {y + 26} 262 {y + (290 - y) * 0.4}T350 300" stroke="#4fd6e8" stroke-width="7" />{/if}
  <g data-sound="data" transform="translate(24 {y})"><rect x="-6" y="-16" width="134" height="86" rx="9" fill="#0f2833" stroke={on[0] ? '#4fd6e8' : '#2b6a7d'} stroke-width="3" /><g transform="translate(16 -9)"><path {d} fill="none" stroke={on[0] ? '#4fd6e8' : '#9dbcc7'} stroke-width="4" stroke-linejoin="round" stroke-linecap="round" /></g><text class="t" x="61" y="62" text-anchor="middle" font-size="19" fill="#e8f6fa">{name}</text></g>
{/each}
<!-- Machine -->
<g data-sound="gears"><path d="M330 230H440L420 290H350z" fill="#1d4150" stroke="#4fd6e8" stroke-width="4" /><rect x="320" y="290" width="150" height="150" rx="12" fill="#123543" stroke="#4fd6e8" stroke-width="5" /><path d="M340 440V540M450 440V540" stroke="#2b6a7d" stroke-width="12" /><circle cx="395" cy="362" r="46" fill="#071a23" />
  <g class="cog" class:go={on[2]}><g transform="translate(395 362)">{#each Array(8) as _, i}<rect x="-6" y="-38" width="12" height="14" rx="3" fill={on[2] ? '#ffc04d' : '#3b7186'} transform="rotate({i * 45})" />{/each}<circle r="27" fill={on[2] ? '#ffc04d' : '#3b7186'} /><circle r="10" fill="#071a23" /></g></g><circle class:a-blink={on[2]} cx="342" cy="310" r="7" fill={on[2] ? '#8ff0b4' : '#3b7186'} /><circle cx="362" cy="310" r="7" fill={on[2] ? '#ffc04d' : '#3b7186'} /></g>
<!-- 2 Sheets falling in -->
{#each [[352, -14], [382, 9], [412, -5]] as [x, r], i}<g data-sound="paper" class="a-in" class:on={on[1]} style="--y:-170px;transition-delay:{i * 90}ms"><g class="a-bob" style="animation-delay:{i * -0.5}s"><g transform="rotate({r} {x} 190)"><rect x={x - 26} y="150" width="54" height="70" rx="3" fill="#fff" /><path d="M{x - 26} 150h54v14h-54z" fill="#1f8f4e" /><path d="M{x - 18} 176h38M{x - 18} 188h38M{x - 18} 200h24M{x} 168v44" stroke="#9db8a8" stroke-width="3" /></g></g></g>{/each}
<!-- Analyst -->
<g data-sound="keys" transform="translate(556 566)"><Person top="#ffc04d" legs="#1d4150" hair="short" tie="#0d6474"><Limb d="M-8 -224-30 -176 2 -156" hand={[8, -154]} sleeve="#ffc04d" /><Limb d="M12 -226 42 -186 24 -160" hand={[20, -156]} sleeve="#ffc04d" /><path d="M-12 -186H44V-146H-12z" fill="#0f2833" stroke="#4fd6e8" stroke-width="3" /></Person></g>
<!-- Clean rows coming out -->
<path d="M470 400H640" stroke="#2b6a7d" stroke-width="12" />{#if on[2]}{#each [0, 1, 2] as i}<g class="row" style="animation-delay:{i * -0.7}s"><rect x="470" y="366" width="44" height="28" rx="4" fill="#8ff0b4" /><path d="M477 376h30M477 385h30" stroke="#0c4a35" stroke-width="3" /></g>{/each}{/if}
<!-- 4 Store -->
<g data-sound="thud" class="a-in" class:on={on[3]} style="--y:-200px">{#each [472, 412, 352] as y, i}<path d="M640 {y}v44a62 17 0 0 0 124 0v-44z" fill={['#0d6474', '#12808f', '#1a9fb0'][i]} /><ellipse cx="702" cy={y} rx="62" ry="17" fill="#4fd6e8" /><circle class="a-blink" style="animation-delay:{i * -0.3}s" cx="662" cy={y + 34} r="5" fill="#8ff0b4" />{/each}</g>
{#if done}<g class="show"><path d="M520 96H752q12 0 12 12v78q0 12-12 12H586l-24 36 0-36h-42q-12 0-12-12v-78q0-12 12-12z" fill="#8ff0b4" /><text class="t" x="636" y="138" text-anchor="middle" font-size="30" fill="#04161b">1,284 visits.</text><text class="t" x="636" y="174" text-anchor="middle" font-size="24" fill="#04161b">Everyone agrees.</text></g>{:else}<g data-sound="buzzer"><path d="M530 110H742q12 0 12 12v58q0 12-12 12H586l-24 38 0-38h-32q-12 0-12-12v-58q0-12 12-12z" fill="#0f2833" stroke="#4fd6e8" stroke-width="3" /><text class="t" x="636" y="160" text-anchor="middle" font-size="25" fill="#e8f6fa">1,190? 1,302?</text></g>{/if}

<style>
  .cog.go { animation: a-spin 2.4s linear infinite; transform-origin: 395px 362px; }
  .row { animation: row 2.1s linear infinite; } @keyframes row { from { transform: none; opacity: 0; } 12%, 85% { opacity: 1; } to { transform: translateX(130px); opacity: 0; } }
  .show { animation: show .3s cubic-bezier(.3, 1.6, .6, 1) both; transform-origin: 562px 220px; } @keyframes show { from { opacity: 0; transform: scale(.6); } }
</style>
