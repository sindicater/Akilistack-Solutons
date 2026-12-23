<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#171130" /><g fill="#fff">{#each Array(46) as _, i}<circle class:a-blink={i % 5 === 0} style="animation-delay:{i * -0.21}s" cx={(i * 211) % 800} cy={(i * 127) % 470} r={i % 3 ? 1.6 : 2.8} />{/each}</g>
<circle cx="120" cy="110" r="52" fill="#ff9ccb" /><path d="M46 128Q120 158 196 88" fill="none" stroke="#ffcf6b" stroke-width="8" stroke-linecap="round" />
<path d="M0 540Q400 500 800 540V620H0z" fill="#3b2f5e" />
<!-- 3 Launch tower -->
<g data-sound="lights"><path d="M616 536V150M676 536V150M616 520L676 450M676 520L616 450M616 420L676 350M676 420L616 350M616 320L676 250M676 320L616 250M616 220L676 150M676 220L616 150M606 150H686" stroke="#8f6fe0" stroke-width="7" />{#each [170, 260, 350, 440] as y, i}<circle class:a-blink={on[2]} style="animation-delay:{i * -0.2}s" cx="616" cy={y} r="9" fill={on[2] ? '#ffcf6b' : '#59488a'} /><circle cx="676" cy={y} r="9" fill={on[2] ? '#ffcf6b' : '#59488a'} />{/each}<path d="M646 150V104" stroke="#8f6fe0" stroke-width="6" /><circle cx="646" cy="100" r="9" fill={on[2] ? '#ff6f7e' : '#59488a'} /></g>
<g class="arm" class:done><path d="M616 240H536M616 380H536" stroke="#c9bde8" stroke-width="11" stroke-linecap="round" /></g>
<path d="M370 536h200l26 30H344z" fill="#59488a" /><path d="M392 536v-22M548 536v-22" stroke="#c9bde8" stroke-width="12" />
<!-- Beam of light -->
<g class="a-fade" class:on={on[2]}><path d="M300 560L420 60H520L640 560z" fill="#ffcf6b" opacity=".13" /></g>
<!-- 4 Steam -->
<g class="a-fade" class:on={on[3]} fill="#e6defa">{#each [[372, 530, 26], [420, 548, 32], [470, 554, 34], [522, 548, 32], [570, 530, 26]] as [x, y, r], i}<circle class="puff" cx={x} cy={y} {r} style="animation-delay:{i * -0.35}s" />{/each}</g>
<!-- Rocket -->
<g data-sound="rocket" class="rocket" class:done>
  {#if done}<g class="flame"><path d="M428 474Q470 640 512 474z" fill="#ff6f7e" /><path d="M442 474Q470 590 498 474z" fill="#ffcf6b" /><path d="M456 474Q470 536 484 474z" fill="#fff" /></g>{/if}
  <path d="M416 400L362 470V500L420 474zM524 400l54 70v30l-58-26z" fill="#ff9ccb" /><path d="M470 88C430 130 412 190 412 260V474H528V260C528 190 510 130 470 88z" fill="#f6f3ff" /><path d="M470 88C446 113 430 145 421 182H519C510 145 494 113 470 88z" fill="#8f6fe0" /><path d="M432 474h76l8 18h-92z" fill="#59488a" />
  <circle cx="470" cy="232" r="27" fill="#8fbcf0" stroke="#59488a" stroke-width="8" />
  <rect x="426" y="284" width="88" height="142" rx="7" fill="#d8cdf3" />
  {#each [['#4c9be0', 386], ['#7ab8ee', 342], ['#a9d3f7', 298]] as [f, y], i}<g data-sound="crane" class="a-in" class:on={on[1]} style="--x:-240px;--y:120px;transition-delay:{i * 130}ms"><rect x="434" {y} width="72" height="36" rx="3" fill={f} /><path d="M446 {y}v36M458 {y}v36M470 {y}v36M482 {y}v36M494 {y}v36" stroke="#1b1629" stroke-opacity=".35" stroke-width="3" /></g>{/each}
</g>
<!-- 1 Checklist -->
<g data-sound="scan" class="a-in" class:on={on[0]} style="--x:-120px"><rect x="196" y="176" width="168" height="150" rx="8" fill="#f6f3ff" /><rect x="244" y="164" width="72" height="24" rx="8" fill="#8f6fe0" />{#each ['Logins', 'Payments', 'Phones'] as x, i}<circle class="a-pop" class:on={on[0]} style="transition-delay:{120 + i * 110}ms" cx="218" cy={216 + i * 38} r="13" fill="#5aa62a" /><path d="M212 {217 + i * 38}l5 5 9-10" fill="none" stroke="#fff" stroke-width="4" /><text class="t" x="242" y={223 + i * 38} font-size="18" fill="#2a2145">{x}</text>{/each}</g>
<!-- Mission control -->
<g data-sound="steps" transform="translate(116 578)"><Person top="#ff9ccb" legs="#5b3fa0" hair="bun" hat="headset" skin="#8a5636">{#if done}<Limb d="M12 -228 44 -262 62 -310" hand={[65, -318]} sleeve="#ff9ccb" skin="#8a5636" />{:else}<Limb d="M10 -228 60 -190 104 -186" hand={[112, -185]} sleeve="#ff9ccb" skin="#8a5636" />{/if}</Person></g>
<path d="M190 578V420l84-22V578z" fill="#59488a" /><path d="M186 414l92-24v20l-92 24z" fill="#c9bde8" /><g data-sound="scan" class:a-pulse={on[3] && !done}><ellipse cx="228" cy="396" rx="24" ry="13" fill="#ff6f7e" /><ellipse cx="228" cy="390" rx="24" ry="13" fill="#ff9aa5" /></g>

<style>
  .rocket { transition: transform 1.3s cubic-bezier(.5, 0, .4, 1); } .rocket.done { transform: translateY(-62px); }
  .rocket.done > * { animation: shake .09s linear infinite alternate; } @keyframes shake { to { translate: 2px 1px; } }
  .flame { transform-origin: 470px 474px; }
  .arm { transform-origin: 616px 0; transition: transform .4s; } .arm.done { transform: scaleX(.3); }
  .puff { transform-box: fill-box; transform-origin: center; animation: puff 1.6s ease-in-out infinite alternate; } @keyframes puff { from { transform: scale(.75); } to { transform: scale(1.2) translateY(-8px); } }
</style>
