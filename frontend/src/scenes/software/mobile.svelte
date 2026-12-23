<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#1d2b4d" /><circle cx="400" cy="300" r="270" fill="#8fd0ff" opacity=".08" /><circle cx="400" cy="300" r="180" fill="#8fd0ff" opacity=".08" /><path d="M-100 540H900V800H-100z" fill="#131d38" />
<!-- The one code sheet -->
<g data-sound="keys"><rect x="318" y="46" width="164" height="104" rx="10" fill="#0d1428" stroke="#8fd0ff" stroke-width="4" /><path d="M336 74h54M336 94h96M352 114h74M336 132h40" stroke-width="8" stroke-linecap="round" stroke="#8fd0ff" /><path d="M400 74h40M438 114h22" stroke-width="8" stroke-linecap="round" stroke="#ff9ccb" /></g>
<!-- 1 One code, two phones -->
<g class="a-fade" class:on={on[0]}><path class="a-flow" d="M360 150V186H290V212M440 150V186H510V212" stroke="#a6e36b" stroke-width="7" /></g>
{#each [[290, 'Android', 14], [510, 'iPhone', 30]] as [x, label, r], i}
  <g data-sound="scan" class="a-in" class:on={on[0]} style="--y:80px;transition-delay:{i * 120}ms"><rect x={x - 76} y="214" width="152" height="290" rx={r} fill="#0a0f1d" stroke="#dbe6fa" stroke-width="4" /><rect x={x - 66} y="232" width="132" height="254" rx={r / 2} fill="#f3f7ff" />{#if i}<rect x={x - 24} y="236" width="48" height="12" rx="6" fill="#0a0f1d" />{:else}<circle cx={x} cy="242" r="5" fill="#0a0f1d" />{/if}
    <rect x={x - 54} y="258" width="108" height="58" rx="8" fill="#8fd0ff" /><path d="M{x - 54} 306l26-26 20 18 18-16 44 26q0 8-8 8h-92q-8 0-8-8z" fill="#3b8fd0" /><path d="M{x - 54} 334h108M{x - 54} 350h76" stroke="#c4d4ee" stroke-width="8" stroke-linecap="round" />
    <rect x={x - 54} y="446" width="108" height="30" rx="8" fill="#0f5a94" /><text class="t" {x} y="467" text-anchor="middle" font-size="15" fill="#fff">Order</text><text class="t" {x} y="528" text-anchor="middle" font-size="18" fill="#dbe6fa">{label}</text></g>
{/each}
<!-- 2 Native features -->
{#each [[-34, '#a6e36b', 'M-11 -6h5l3-5h6l3 5h5v14h-22z'], [0, '#ffcf6b', 'M0 12q-10-12-10-18a10 10 0 0 1 20 0q0 6-10 18z'], [34, '#ff9ccb', 'M-8 8v-6a8 8 0 0 1 16 0v8M-3 10v-8a3 3 0 0 1 6 0v9']] as [dx, f, d], i}<g data-sound="boot" class="a-pop" class:on={on[1]} style="transition-delay:{i * 90}ms"><circle cx={290 + dx} cy="396" r="16" fill={f} /><g transform="translate({290 + dx} 396) scale(.82)"><path {d} fill="none" stroke="#131d38" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" /></g></g>{/each}
<!-- 3 Tested -->
{#each [290, 510] as x, i}<g data-sound="tick" class="a-pop" class:on={on[2]} style="transition-delay:{i * 130}ms"><circle cx={x + 66} cy="226" r="27" fill="#2f9e5b" stroke="#fff" stroke-width="4" /><path d="M{x + 54} 227l9 9 16-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /></g>{/each}
<!-- 4 In the store -->
<g data-sound="ding" class="a-in" class:on={on[3]} style="--x:130px"><rect x="608" y="60" width="168" height="126" rx="14" fill="#fff" /><rect x="622" y="76" width="44" height="44" rx="11" fill="#0f5a94" /><path d="M634 98l8 8 13-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" /><text class="t" x="676" y="96" font-size="17" fill="#131d38">Your app</text><text class="t" x="676" y="115" font-size="14" fill="#54658c">Free</text><rect x="622" y="136" width="140" height="36" rx="18" fill="#2f9e5b" /><text class="t" x="692" y="160" text-anchor="middle" font-size="18" fill="#fff">{done ? 'Installed' : 'Install'}</text></g>
<!-- People with phones -->
<g data-sound="steps" transform="translate(104 566)"><Person top="#ff9ccb" legs="#5b3fa0" hair="afro" skin="#6b3f26"><Limb d="M-8 -224-36 -184-6 -152" hand={[0, -148]} sleeve="#ff9ccb" skin="#6b3f26" /><Limb d="M12 -228 38 -190 64 -212" hand={[70, -216]} sleeve="#ff9ccb" skin="#6b3f26" /><rect x="60" y="-252" width="24" height="42" rx="5" fill={done ? '#a6e36b' : '#dbe6fa'} stroke="#0a0f1d" stroke-width="3" /></Person></g>
<g data-sound="steps" transform="translate(700 566) scale(-1 1)"><Person top="#ffcf6b" legs="#2f4a86" hat="cap" hatColor="#d2491f"><Limb d="M-8 -224-36 -184-6 -152" hand={[0, -148]} sleeve="#ffcf6b" /><Limb d="M12 -228 38 -190 64 -212" hand={[70, -216]} sleeve="#ffcf6b" /><rect x="60" y="-252" width="24" height="42" rx="5" fill={done ? '#a6e36b' : '#dbe6fa'} stroke="#0a0f1d" stroke-width="3" /></Person></g>
