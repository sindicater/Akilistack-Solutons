<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#dff3f0" /><path d="M300 440v-70h50v-50h60v80h50v-110h54v70h46v-40h60v120z" fill="#bfe0da" /><path d="M-100 440H900V540H-100z" fill="#a9d79a" /><path d="M-100 512H900V800H-100z" fill="#5a6370" /><path d="M-100 566H900" stroke="#fff" stroke-width="6" stroke-dasharray="40 30" />
<!-- Warehouse -->
<path d="M-100 236H232V512H-100z" fill="#f4e6c8" /><path d="M-100 210H250V240H-100z" fill="#22683a" /><text class="t" x="118" y="232" text-anchor="middle" font-size="19" fill="#fff">Warehouse</text>
<path d="M20 330H206M20 404H206M22 262V512M204 262V512" stroke="#8a6a3a" stroke-width="7" />
{#each [[34, 286, 44], [92, 294, 36], [34, 362, 42], [142, 360, 44], [92, 370, 34]] as [x, y, w]}<rect {x} {y} width={w} height={(y < 330 ? 327 : 401) - y} fill="#d9a35c" stroke="#7d5420" stroke-width="3" />{/each}
<!-- 2 The chosen box -->
<g data-sound="thud" class="pickbox" class:out={on[1]} class:gone={on[2]}><rect x="146" y="284" width="46" height="43" fill="#ffc65c" stroke="#7d5420" stroke-width="3" /><g class="a-fade" class:on={on[1]}><rect x="154" y="296" width="30" height="18" fill="#fff" /><path d="M158 300v10M163 300v10M167 300v10M173 300v10M178 300v10" stroke="#222" stroke-width="2" /></g></g>
<!-- House -->
<path d="M622 330H770V512H622z" fill="#fff4dc" /><path d="M600 336L696 252 792 336z" fill="#d2491f" /><rect x="640" y="356" width="40" height="40" fill="#8fd0ff" stroke="#fff" stroke-width="5" /><rect x="706" y="400" width="48" height="112" rx="4" fill="#7a3fa0" /><circle cx="714" cy="458" r="4" fill="#ffc65c" />
<!-- 1 The order -->
<g data-sound="ding" class="a-pop" class:on={on[0]}><rect x="40" y="58" width="196" height="96" rx="14" fill="#fff" stroke="#22683a" stroke-width="5" /><circle cx="78" cy="106" r="22" fill="#d5f3d9" /><path d="M66 114q4-4 4-14 0-10 8-10t8 10q0 10 4 14zM74 120h8" fill="#22683a" stroke="#22683a" stroke-width="2" /><text class="t" x="112" y="100" font-size="19" fill="#173d24">New order</text><text class="t" x="112" y="124" font-size="15" fill="#4c7258">1 box, Karen</text></g>
<!-- 3 The route -->
<g data-sound="data" class="a-pop" class:on={on[2]}><rect x="290" y="52" width="250" height="160" rx="12" fill="#fff" stroke="#22683a" stroke-width="5" /><path d="M300 104h230M300 160h230M360 60v144M440 60v144" stroke="#d5eeda" stroke-width="12" /><path class="a-draw" class:on={on[2]} pathLength="100" d="M318 184V160H360V104H440V82H506" style="stroke:#1f7ae0;stroke-width:9;stroke-linejoin:round" /><circle cx="318" cy="186" r="9" fill="#22683a" /><path d="M506 88q-16-18-16-28a16 16 0 0 1 32 0q0 10-16 28z" fill="#d2491f" /><circle cx="506" cy="60" r="6" fill="#fff" /></g>
<!-- Van -->
<g class="van" class:go={on[2]} data-sound="run"><g class:a-bob={on[2] && !on[3]}><path d="M250 452H362V540H250zM362 474h40l26 32v34h-66z" fill="#fff" stroke="#173d24" stroke-width="5" stroke-linejoin="round" /><path d="M250 500H428V518H250z" fill="#22683a" /><path d="M374 484h22l18 22h-40z" fill="#8fd0ff" /><text class="t" x="306" y="488" text-anchor="middle" font-size="20" fill="#22683a">On its way</text></g><circle cx="286" cy="542" r="19" fill="#22252b" /><circle cx="286" cy="542" r="7" fill="#cfd6df" /><circle cx="392" cy="542" r="19" fill="#22252b" /><circle cx="392" cy="542" r="7" fill="#cfd6df" /></g>
<!-- Packer -->
<g class="a-gone" class:on={on[2]}><g data-sound="steps" transform="translate(196 578) scale(.76)"><Person top="#8fdc9f" legs="#25303f" hat="cap" hatColor="#22683a">{#if on[1]}<Limb d="M-8 -224 20 -186 56 -186" hand={[62, -186]} sleeve="#8fdc9f" /><Limb d="M12 -228 40 -190 72 -192" hand={[80, -192]} sleeve="#8fdc9f" />{:else}<Limb d="M-8 -224-34 -184-14 -148" hand={[-10, -144]} sleeve="#8fdc9f" /><Limb d="M12 -228 40 -190 26 -150" hand={[24, -144]} sleeve="#8fdc9f" />{/if}</Person></g></g>
<!-- Customer -->
<g data-sound="pop" transform="translate(664 590) scale(-.8 .8)"><Person top="#ffb03a" legs="#5b3fa0" hair="wrap" hairColor="#7a3fa0" skin="#6b3f26" happy={on[3]}><Limb d="M-8 -224-34 -184-4 -156" hand={[2, -152]} sleeve="#ffb03a" skin="#6b3f26" /><Limb d="M12 -228 44 -192 68 -206" hand={[76, -208]} sleeve="#ffb03a" skin="#6b3f26" /><g class="a-pop" class:on={on[3]}><rect x="-2" y="-206" width="60" height="54" fill="#ffc65c" stroke="#7d5420" stroke-width="4" /></g></Person></g>
<!-- 4 The signature -->
<g data-sound="marker" class="a-pop" class:on={on[3]}><rect x="574" y="52" width="196" height="146" rx="14" fill="#fff" stroke="#22683a" stroke-width="5" /><text class="t" x="592" y="84" font-size="18" fill="#173d24">Received by</text><path class="a-draw" class:on={on[3]} pathLength="100" d="M594 140q14-44 24-30t-10 34q22-34 32-20t0 18q18-28 28-14t4 14q20-14 48-10" style="stroke:#1f4f9c;stroke-width:5;stroke-linecap:round;transition-duration:.9s" /><path d="M592 156h156" stroke="#c5d8ca" stroke-width="3" /><text class="t" x="592" y="182" font-size="15" fill="#22683a">Signed 2:40 pm</text></g>

<style>
  .pickbox { transition: transform .4s cubic-bezier(.3, 1.2, .6, 1), opacity .15s; } .pickbox.out { transform: translate(94px, 128px); } .pickbox.gone { opacity: 0; }
  .van { transition: transform 1.1s cubic-bezier(.4, 0, .2, 1); } .van.go { transform: translateX(140px); }
</style>
