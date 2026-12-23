<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#e4edf6" /><rect x="-100" y="420" width="1000" height="120" fill="#cddbe9" /><path d="M-100 540H900V800H-100z" fill="#7f97af" />
<!-- 1 The bill -->
<g data-sound="printer" class="a-in" class:on={on[0]} style="--x:-140px"><path d="M40 50H206V236l-14-12-14 12-14-12-14 12-13-12-14 12-14-12-14 12-14-12-14 12-13-12-14 12-14-12z" transform="translate(0 0)" fill="#fff" stroke="#2f4a66" stroke-width="5" stroke-linejoin="round" /><text class="t" x="58" y="84" font-size="20" fill="#1c2f42">Invoice 318</text><path d="M58 104H186M58 122H186M58 140H140" stroke="#cddbe9" stroke-width="8" stroke-linecap="round" /><text class="t" x="58" y="182" font-size="15" fill="#5a7085">To pay</text><text class="t" x="58" y="205" font-size="21" fill="#9c2208">KSh 45,000</text></g>
<!-- 2 Three papers that must agree -->
<path d="M288 118H508" stroke="#a9c0d6" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 16" /><path class="a-flow" d="M288 118H508" stroke="#2f4a66" stroke-width="7" opacity={on[1] ? 1 : 0} />
{#each [['Order', 252], ['Delivery', 352], ['Bill', 452]] as [name, x], i}
  <g data-sound="marker" class="a-pop" class:on={on[1]} style="transition-delay:{i * 110}ms"><rect {x} y="58" width="88" height="116" rx="8" fill="#fff" stroke="#2f4a66" stroke-width="4" /><text class="t" x={x + 44} y="82" text-anchor="middle" font-size="16" fill="#1c2f42">{name}</text><path d="M{x + 14} 96h60M{x + 14} 110h44" stroke="#cddbe9" stroke-width="7" stroke-linecap="round" /><circle cx={x + 44} cy="146" r="18" fill="#1f8a4c" /><path d="M{x + 35} 146l7 8 13-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" /></g>
{/each}
<!-- 4 The month on one screen -->
<path d="M664 290v252M620 542h88" stroke="#5a7085" stroke-width="12" stroke-linecap="round" />
<rect x="568" y="52" width="200" height="240" rx="12" fill="#1c2f42" /><rect x="580" y="64" width="176" height="216" rx="5" fill="#fff" />
<g class="a-gone" class:on={on[3]}><text class="t" x="668" y="166" text-anchor="middle" font-size="19" fill="#5a7085">Month end</text><path d="M632 186h72" stroke="#cddbe9" stroke-width="8" stroke-linecap="round" /></g>
<g data-sound="chime"><text class="t a-fade" class:on={on[3]} x="668" y="92" text-anchor="middle" font-size="18" fill="#1c2f42">Books balance</text>{#each [46, 70, 58, 92, 118] as h, i}<rect class="a-grow" class:on={on[3]} style="transition-delay:{i * 70}ms" x={596 + i * 30} y={262 - h} width="21" height={h} rx="3" fill={i === 4 ? '#1f8a4c' : '#a9c0d6'} />{/each}<path class="a-draw" class:on={on[3]} pathLength="100" d="M594 204L638 178 668 188 698 150 742 124" style="stroke:#d2491f;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;transition-delay:.3s" /></g>
<!-- Accountant -->
<g data-sound="steps" transform="translate(196 566)"><Person top="#2f4a66" legs="#1c2430" hair="short" tie="#ffc65c" happy={on[1]}>{#if done}<Limb d="M-8 -224-44 -254-42 -300" hand={[-41, -308]} sleeve="#2f4a66" /><Limb d="M12 -228 52 -254 54 -300" hand={[54, -308]} sleeve="#2f4a66" />{:else}<Limb d="M-8 -224-34 -184-4 -160" hand={[2, -158]} sleeve="#2f4a66" /><Limb d="M12 -228 46 -194 80 -186" hand={[88, -184]} sleeve="#2f4a66" />{/if}</Person></g>
<!-- The desk: a pile of papers becomes one laptop -->
<path d="M250 402H500V422H250zM270 422h14v122h-14zM466 422h14v122h-14z" fill="#8a5a2b" />
<g class="a-gone" class:on={on[1]} data-sound="paper">{#each [0, 1, 2, 3, 4, 5, 6, 7] as i}<rect x={300 + ((i * 7) % 13)} y={390 - i * 11} width="92" height="11" rx="2" fill={i % 3 ? '#fff' : '#ffe08a'} stroke="#2f4a66" stroke-width="2" />{/each}</g>
<g class="a-pop" class:on={on[1]} style="transition-delay:.2s" data-sound="keys"><path d="M300 324q0-8 8-8h96q8 0 8 8v64H300z" fill="#1c2f42" /><rect x="309" y="325" width="94" height="56" fill="#8ff0b4" /><path d="M322 344h40M322 358h62" stroke="#12402a" stroke-width="6" stroke-linecap="round" /><path d="M288 388h136l10 14H278z" fill="#5a7085" /></g>
<!-- 3 The payment -->
<g data-sound="coins" class="a-pop" class:on={on[2]}><rect x="274" y="204" width="232" height="66" rx="33" fill="#1f8a4c" /><circle cx="308" cy="237" r="20" fill="#fff" /><path d="M299 237l7 8 13-15" fill="none" stroke="#1f8a4c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" /><text class="t" x="340" y="232" font-size="18" fill="#fff">Supplier paid</text><text class="t" x="340" y="253" font-size="15" fill="#d5f3d9">KSh 45,000</text></g>
{#each [0, 1, 2, 3] as i}<g class="a-in" class:on={on[2]} style="--y:-90px; transition-delay:{i * 80}ms" data-sound="coins"><ellipse cx="458" cy={394 - i * 11} rx="25" ry="9" fill="#ffc65c" stroke="#8a5a0a" stroke-width="3" /></g>{/each}
<!-- Finance manager -->
<g data-sound="steps" transform="translate(566 572) scale(-.96 .96)"><Person top="#d2491f" legs="#25303f" hair="wrap" hairColor="#1f7a6d" skin="#6b3f26" happy={on[2]}><Limb d="M-8 -224-34 -184-10 -154" hand={[-6, -150]} sleeve="#d2491f" skin="#6b3f26" />{#if on[2]}<Limb d="M12 -228 50 -236 62 -282" hand={[64, -290]} sleeve="#d2491f" skin="#6b3f26" /><path d="M56 -296v-22q0-8 8-8t8 8v22z" fill="#6b3f26" />{:else}<Limb d="M12 -228 40 -190 10 -164" hand={[4, -162]} sleeve="#d2491f" skin="#6b3f26" />{/if}</Person></g>
