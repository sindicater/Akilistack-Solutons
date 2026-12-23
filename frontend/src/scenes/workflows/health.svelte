<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#e9f7f5" /><rect x="-100" y="380" width="1000" height="160" fill="#cfebe7" /><path d="M-100 540H900V800H-100z" fill="#a9d6d1" />
<g data-sound="ding"><rect x="60" y="66" width="200" height="104" rx="14" fill="#08343a" /><text class="t" x="160" y="98" text-anchor="middle" font-size="20" fill="#9fdcd6">Now serving</text><text class="t" x="160" y="150" text-anchor="middle" font-size="46" fill={on[1] ? '#8ff0b4' : '#2c5a60'}>{on[1] ? 'A 07' : '- -'}</text></g>
<path d="M300 118h56M328 90v56" stroke="#c42f3f" stroke-width="20" />
<!-- Door to the ward -->
<g data-sound="creak"><rect x="634" y="150" width="130" height="390" rx="8" fill="#0b6e74" /><rect x="644" y="160" width="110" height="380" fill="#fff6d8" /><g class="door" class:done><rect x="644" y="160" width="110" height="380" fill="#6fbfba" /><circle cx="699" cy="256" r="28" fill="#dff4f1" stroke="#0b6e74" stroke-width="5" /><path d="M738 340v44" stroke="#0b6e74" stroke-width="8" stroke-linecap="round" /></g><rect x="654" y="112" width="90" height="32" rx="16" fill={done ? '#1f9a5a' : '#8bb5b1'} /><text class="t" x="699" y="135" text-anchor="middle" font-size="20" fill="#fff">Ward</text></g>
<!-- Reception -->
<g data-sound="keys" transform="translate(556 538) scale(-1 1)"><Person top="#6fbfba" legs="#0b5359" hair="bun" skin="#8a5636" coat><Limb d="M8 -226 50 -190 84 -188" hand={[92, -188]} sleeve="#fff" skin="#8a5636" line="#b9d3d1" /></Person></g>
<path d="M392 390H624V540H392z" fill="#fff" /><path d="M380 378H634V396H380z" fill="#0b6e74" /><path d="M412 416H604V524H412z" fill="none" stroke="#cfebe7" stroke-width="5" />
<g data-sound="keys"><path d="M424 378v-14M402 378h44" stroke="#08343a" stroke-width="8" /><rect x="376" y="298" width="96" height="68" rx="7" fill="#08343a" /><rect x="384" y="306" width="80" height="52" fill={on[0] ? '#8ff0b4' : '#1c4d54'} /></g>
<!-- 1 Card -->
<g data-sound="scan" class="a-in" class:on={on[0]} style="--y:60px"><g transform="translate(0 -104)"><rect x="386" y="178" width="196" height="106" rx="14" fill="#fff" stroke="#0b6e74" stroke-width="5" /><rect x="402" y="196" width="50" height="60" rx="8" fill="#cfebe7" /><circle cx="427" cy="216" r="11" fill="#7a4a2e" /><path d="M408 256q0-24 19-24t19 24z" fill="#c42f3f" /><text class="t" x="466" y="218" font-size="22" fill="#08343a">Grace N.</text><path d="M466 234h98M466 250h70" stroke="#a9d6d1" stroke-width="8" stroke-linecap="round" /></g></g>
<!-- 4 Folder -->
<g data-sound="paper" class="a-in" class:on={on[3]} style="--y:-120px"><g transform="translate(78 -8)"><path d="M300 238V206h36l8 10h40V300H300z" transform="translate(-14 -6)" fill="#ffc45c" /><rect x="296" y="206" width="66" height="76" fill="#fff" transform="rotate(-5 330 240)" /><path d="M306 226h44M306 240h44M306 254h28" stroke="#0b6e74" stroke-width="5" transform="rotate(-5 330 240)" /><path d="M280 232h96l-8 66h-88z" fill="#ffd584" stroke="#c98a1c" stroke-width="3" /><text class="t" x="326" y="274" text-anchor="middle" font-size="19" fill="#6b4407">History</text></g></g>
<!-- The patient and a child -->
<g data-sound="steps" class="walk" class:done><g transform="translate(270 562)"><Person top="#c42f3f" legs="#5a3a70" hair="wrap" hairColor="#ffc45c" happy={on[1]}><Limb d="M-6 -226 24 -186 8 -160" hand={[5, -152]} sleeve="#c42f3f" /><Limb d="M12 -226 44 -190 20 -166" hand={[14, -162]} sleeve="#c42f3f" /></Person></g>
  <g transform="translate(174 566) scale(.58)"><Person top="#ffc45c" legs="#0b6e74" hair="afro"><Limb d="M10 -226 60 -230 100 -262" hand={[108, -268]} sleeve="#ffc45c" /></Person></g></g>
<!-- 3 Vital signs -->
<g data-sound="heart" class="a-pop" class:on={on[2]}><path d="M34 196h166q14 0 14 14v46q0 14-14 14h-4l12 18-40-18H34q-14 0-14-14v-46q0-14 14-14z" fill="#fff" stroke="#c42f3f" stroke-width="4" /><path class="a-pulse" d="M50 246c-20-14-20-32-8-32 6 0 8 6 8 6s2-6 8-6c12 0 12 18-8 32z" fill="#c42f3f" /><text class="t" x="76" y="229" font-size="19" fill="#08343a">Pulse 96</text><text class="t" x="76" y="254" font-size="19" fill="#b06a00">See soon</text></g>

<style>
  .door { transform-origin: 644px 0; transition: transform .45s cubic-bezier(.3, .8, .3, 1); } .door.done { transform: scaleX(.14); }
  .walk { transition: transform .7s ease-in-out; } .walk.done { transform: translateX(26px); }
</style>
