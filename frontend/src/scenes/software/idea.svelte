<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#2a2145" /><path d="M-100 540H900V800H-100z" fill="#3b2f5e" /><path d="M560 540h180l30 40H520z" fill="#4a3c75" />
<!-- Whiteboard -->
<rect x="266" y="150" width="506" height="296" rx="8" fill="#f6f3ff" stroke="#8f6fe0" stroke-width="10" /><path d="M330 446 300 560M708 446 738 560M420 460H620" stroke="#8f6fe0" stroke-width="10" stroke-linecap="round" />
<g class="a-gone" class:on={on[0] || on[1]}><text class="t" x="520" y="306" text-anchor="middle" font-size="26" fill="#b7a9dd">What if we could…</text></g>
<!-- 2 Sketch -->
<g data-sound="marker" stroke="#5b3fa0" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">{#each ['M300 184H480V344H300z', 'M300 214H480M314 199h2M328 199h2', 'M316 232H390V292H316zM316 232L390 292M390 232L316 292', 'M406 238H464M406 256H464M406 274H440', 'M316 312H376V330H316z'] as d, i}<path class="a-draw" class:on={on[1]} pathLength="100" {d} style="transition-delay:{i * 90}ms" />{/each}</g>
<path class="a-draw" class:on={on[1]} pathLength="100" d="M492 264H536M524 252l14 12-14 12" stroke="#ff6fae" stroke-width="7" stroke-linecap="round" />
<!-- 3 Prototype -->
<g data-sound="scan" class="a-pop" class:on={on[2]}><rect x="556" y="172" width="104" height="186" rx="16" fill="#1b1629" /><rect x="565" y="188" width="86" height="154" rx="4" fill="#fff" /><rect x="573" y="198" width="70" height="42" rx="5" fill="#ffcf6b" /><path d="M573 254h70M573 268h48" stroke="#c9bde8" stroke-width="7" stroke-linecap="round" /><g class="tap"><rect x="573" y="292" width="70" height="28" rx="8" fill="#5aa62a" /><text class="t" x="608" y="312" text-anchor="middle" font-size="16" fill="#fff">Book</text></g><circle class="ring" cx="626" cy="310" r="18" fill="none" stroke="#ff6fae" stroke-width="5" /></g>
<!-- 4 Versions -->
<g data-sound="data"><path class="a-draw" class:on={on[3]} pathLength="100" d="M300 414H740" stroke="#5b3fa0" stroke-width="7" /><path class="a-draw" class:on={on[3]} pathLength="100" d="M390 414Q414 380 450 380H560Q596 380 620 414" stroke="#ff6fae" stroke-width="7" />
  {#each [[320, 414, 'v1'], [390, 414, 'v2'], [470, 380, ''], [550, 380, ''], [620, 414, 'v3'], [710, 414, 'v4']] as [x, y, v], i}<g class="a-pop" class:on={on[3]} style="transition-delay:{i * 70}ms"><circle cx={x} cy={y} r="12" fill={y < 400 ? '#ff6fae' : '#5b3fa0'} stroke="#f6f3ff" stroke-width="4" />{#if v}<text class="t" x={x} y="440" text-anchor="middle" font-size="15" fill="#5b3fa0">{v}</text>{/if}</g>{/each}</g>
<!-- The bulb -->
<g data-sound="chime"><path d="M520 0V44" stroke="#8f6fe0" stroke-width="5" />{#if done}<circle class="a-pulse" cx="520" cy="86" r="70" fill="#ffcf6b" opacity=".3" /><path class="a-blink" d="M438 86h-24M602 86h24M462 34l-16-16M578 34l16-16M462 138l-14 12M578 138l14 12" stroke="#ffcf6b" stroke-width="7" stroke-linecap="round" />{/if}<path d="M506 44h28v16h-28z" fill="#8f6fe0" /><path d="M508 60c-28 10-32 44-10 60h44c22-16 18-50-10-60z" fill={done ? '#ffe39a' : '#4a3c75'} stroke="#c9bde8" stroke-width="4" /></g>
<!-- 1 Two people talking -->
<g data-sound="pop" transform="translate(96 562)"><Person top="#ffcf6b" legs="#5b3fa0" hair="wrap" hairColor="#ff6fae"><Limb d="M8 -226 48 -198 72 -236" hand={[75, -244]} sleeve="#ffcf6b" /></Person></g>
<g data-sound="marker" transform="translate(240 566)"><Person top="#5aa62a" legs="#1b1629" hair="afro" skin="#6b3f26"><Limb d="M-10 -224-34 -178-12 -150" hand={[-6, -146]} sleeve="#5aa62a" skin="#6b3f26" /><Limb d="M10 -228 50 -218 78 -254" hand={[82, -262]} sleeve="#5aa62a" skin="#6b3f26" /><path d="M82 -264l20 -26" stroke="#ff6fae" stroke-width="9" stroke-linecap="round" /></Person></g>
<g data-sound="pop" class="a-pop" class:on={on[0]}><path d="M36 86H198q12 0 12 12v62q0 12-12 12h-66l-20 30-4-30H36q-12 0-12-12V98q0-12 12-12z" fill="#fff" /><text class="t" x="117" y="122" text-anchor="middle" font-size="17" fill="#2a2145">We book by</text><text class="t" x="117" y="148" text-anchor="middle" font-size="17" fill="#2a2145">phone…</text></g>
<g data-sound="pop" class="a-pop" class:on={on[0]} style="transition-delay:.2s"><path d="M226 44H396q12 0 12 12v44q0 12-12 12H290l-22 90-6-90H226q-12 0-12-12V56q0-12 12-12z" fill="#a6e36b" /><text class="t" x="311" y="84" text-anchor="middle" font-size="17" fill="#15210a">And if it rings?</text></g>

<style>
  .ring { transform-box: fill-box; transform-origin: center; animation: ring 1.2s ease-out infinite; } @keyframes ring { from { transform: scale(.3); } to { transform: scale(1.5); opacity: 0; } }
  .tap { transform-box: fill-box; transform-origin: center; animation: tap 1.2s infinite; } @keyframes tap { 0%, 30%, 100% { transform: none; } 12% { transform: scale(.9); } }
</style>
