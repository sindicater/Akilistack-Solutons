<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#efe9ff" /><rect x="-100" y="400" width="1000" height="140" fill="#dfd4fb" /><path d="M-100 540H900V800H-100z" fill="#a58fd6" />
<!-- The three desks a request must pass -->
<path d="M196 236H604" stroke="#c2b0ee" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 18" /><path class="a-flow" d="M196 236H604" stroke="#5b3fa0" stroke-width="8" opacity={on[0] ? 1 : 0} />
<!-- 1 Request -->
<g data-sound="pop" class="a-pop" class:on={on[0]}><rect x="44" y="60" width="196" height="116" rx="14" fill="#fff" stroke="#5b3fa0" stroke-width="5" /><path d="M118 174l-4 34 34-34z" fill="#fff" stroke="#5b3fa0" stroke-width="5" /><path d="M116 172h34" stroke="#fff" stroke-width="8" /><rect x="62" y="82" width="56" height="40" rx="5" fill="#25303f" /><path d="M54 126h72l6 12H48z" fill="#5a6577" /><text class="t" x="140" y="104" font-size="19" fill="#2d1f57">1 laptop</text><text class="t" x="140" y="128" font-size="15" fill="#6a5a94">for Brian</text></g>
<!-- 2 Budget -->
<g data-sound="coins" class="a-pop" class:on={on[1]}><rect x="306" y="48" width="190" height="140" rx="12" fill="#fff" stroke="#5b3fa0" stroke-width="5" /><text class="t" x="401" y="78" text-anchor="middle" font-size="18" fill="#2d1f57">Budget left</text><path d="M340 156a61 61 0 0 1 122 0" fill="none" stroke="#dfd4fb" stroke-width="20" /><path class="a-draw" class:on={on[1]} pathLength="100" d="M340 156a61 61 0 0 1 96 -50" style="stroke:#1f8a4c;stroke-width:20" /><path d="M401 156l28 -34" stroke="#2d1f57" stroke-width="6" stroke-linecap="round" /><circle cx="401" cy="156" r="8" fill="#2d1f57" /></g>
<!-- 3 Approval -->
<g data-sound="stamp" class="a-pop" class:on={on[2]}><rect x="562" y="48" width="190" height="140" rx="12" fill="#fff" stroke="#5b3fa0" stroke-width="5" /><path d="M582 78h100M582 98h146" stroke="#dfd4fb" stroke-width="9" stroke-linecap="round" /><g transform="rotate(-7 657 140)"><rect x="580" y="116" width="154" height="46" rx="7" fill="#fff" stroke="#1f8a4c" stroke-width="6" /><text class="t" x="657" y="148" text-anchor="middle" font-size="23" fill="#1f8a4c">APPROVED</text></g></g>
<!-- Desk with the broken computer -->
<g data-sound="buzzer"><path d="M170 420H380V438H170zM186 438h14v104h-14zM350 438h14v104h-14z" fill="#8a5a2b" />
  <g class="a-gone" class:on={on[3]}><g transform="rotate(5 280 380)"><rect x="232" y="312" width="104" height="82" rx="6" fill="#e6dcc4" stroke="#7d7258" stroke-width="4" /><rect x="244" y="324" width="80" height="54" fill="#23303f" /><path d="M262 336l14 14m0 -14l-14 14M294 336l14 14m0 -14l-14 14M268 368q17 -12 34 0" fill="none" stroke="#ff9a8a" stroke-width="5" stroke-linecap="round" /><path d="M262 396h44l8 22h-60z" fill="#cfc3a4" /></g><g class="a-bob"><circle cx="318" cy="292" r="11" fill="#8f8aa0" opacity=".7" /><circle cx="332" cy="270" r="15" fill="#8f8aa0" opacity=".5" /></g></g>
  <g class="a-pop" class:on={on[3]} style="transition-delay:.35s"><path d="M238 334q0-8 8-8h88q8 0 8 8v66H238z" fill="#23303f" /><rect x="247" y="335" width="86" height="58" fill="#8ff0b4" /><path d="M274 352v8M306 352v8M270 370q20 16 40 0" fill="none" stroke="#12402a" stroke-width="5" stroke-linecap="round" /><path d="M226 400h128l10 20H216z" fill="#5a6577" /></g></g>
<!-- 4 The box arrives -->
<g data-sound="thud" class="a-in" class:on={on[3]} style="--x:300px"><path d="M486 540v-86h112v86z" fill="#d9a35c" stroke="#7d5420" stroke-width="4" /><path d="M486 454l-34-26M598 454l34-26" stroke="#7d5420" stroke-width="12" stroke-linecap="round" /><path d="M530 454h24v30h-24z" fill="#f1d3a0" /><text class="t" x="542" y="516" text-anchor="middle" font-size="14" fill="#5a3a10">Matches order</text></g>
<!-- Brian -->
<g data-sound="steps" transform="translate(104 566)"><Person top="#2b7de0" legs="#25303f" hair="short" tie="#ffc65c" happy={done}>{#if done}<Limb d="M-8 -224-44 -254-42 -300" hand={[-41, -308]} sleeve="#2b7de0" /><Limb d="M12 -228 52 -254 54 -300" hand={[54, -308]} sleeve="#2b7de0" />{:else}<Limb d="M-8 -224-36 -182-8 -150" hand={[-4, -146]} sleeve="#2b7de0" /><Limb d="M12 -228 48 -216 64 -250" hand={[66, -258]} sleeve="#2b7de0" />{/if}</Person></g>
<!-- Manager -->
<g data-sound="steps" transform="translate(702 566) scale(-1 1)"><Person top="#c2413a" legs="#2d1f57" hair="bun" skin="#6b3f26">{#if on[2]}<Limb d="M-8 -224-36 -182-8 -150" hand={[-4, -146]} sleeve="#c2413a" skin="#6b3f26" /><Limb d="M12 -228 50 -240 64 -286" hand={[66, -294]} sleeve="#c2413a" skin="#6b3f26" /><path d="M58 -300v-22q0-8 8-8t8 8v22z" fill="#6b3f26" />{:else}<Limb d="M-8 -224-34 -184 10 -176" hand={[18, -176]} sleeve="#c2413a" skin="#6b3f26" /><Limb d="M12 -228 40 -190 4 -166" hand={[-2, -164]} sleeve="#c2413a" skin="#6b3f26" />{/if}</Person></g>
