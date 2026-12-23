<script>
  import Man from './Man.svelte'
  import Arm from './Arm.svelte'
  export let on
  $: count = on.filter(Boolean).length
  $: open = count === 4
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#1a1512" />
<g stroke="#0b0807" stroke-width="5">{#each [110, 220, 330, 440, 550, 660, 770] as x}<path d="M{x} 0V540" />{/each}</g>
<g fill="#2a2523" stroke="#080606" stroke-width="3"><path d="M0 92H800v54H0zM0 440H800v54H0z" /></g>
<g fill="#5b514b">{#each [40, 165, 275, 385, 715] as x}<circle cx={x} cy="119" r="7" /><circle cx={x} cy="467" r="7" />{/each}</g>
<circle cx="540" cy="330" r="420" fill="url(#h-pool)" />

<!-- Chain -->
<g data-sound="unlock" class="chain" class:open fill="none" stroke="#7f8791" stroke-width="11">
  {#each Array(5) as _, i}<ellipse cx={696 + i * 34} cy={214 - i * 16} rx="24" ry="13" transform="rotate({i % 2 ? -50 : 0} {696 + i * 34} {214 - i * 16})" />{/each}
  {#each Array(9) as _, i}<ellipse cx={424 - i * 48} cy={206 - i * 14} rx="31" ry="14" transform="rotate({i % 2 ? 40 : 6} {424 - i * 48} {206 - i * 14})" />{/each}
</g>

<g data-sound="pin" class="lock" class:open class:working={count > 0 && !open}>
  <g class="shackle"><path d="M468 306V226a82 82 0 0 1 164 0v80" fill="none" stroke="#2b3036" stroke-width="42" /><path d="M468 306V226a82 82 0 0 1 164 0v80" fill="none" stroke="#aab3bd" stroke-width="32" /><path d="M461 300V226a89 89 0 0 1 89 -89" fill="none" stroke="#eef2f6" stroke-width="5" /></g>
  <rect x="412" y="290" width="276" height="234" rx="26" fill="url(#h-brass)" stroke="#3d2407" stroke-width="4" />
  <!-- Cutaway: four spring-loaded pins, one per card -->
  <rect x="434" y="312" width="232" height="122" rx="10" fill="#120c07" stroke="#5e3a10" stroke-width="3" />
  <path d="M438 380H662" stroke="#ffdf9e" stroke-opacity=".55" stroke-width="2" stroke-dasharray="6 5" />
  {#each on as set, i}
    <g transform="translate({464 + i * 57} 0)">
      <path d="M-9 316 9 321-9 326 9 331-9 336 9 341" fill="none" stroke="#8c949d" stroke-width="3" />
      <g class="pin" class:set><rect x="-12" y="342" width="24" height="62" rx="4" fill="#cbd2d9" /><rect class="key" x="-12" y="406" width="24" height="24" rx="4" /></g>
      <rect x="-20" y="450" width="40" height="52" rx="6" fill="#1a1007" /><text class:set y="488" text-anchor="middle">{set ? i + 1 : '•'}</text>
    </g>
  {/each}
</g>

<rect x="-100" y="540" width="1000" height="260" fill="#0a0807" />
<g data-sound="steps" transform="translate(206 548)">
  <g class="pickhand" class:open style="--x:{count * 9}px"><path d="M150 -211H238l10 -9M150 -198H226v-10" fill="none" stroke="#e4e9ee" stroke-width="4" /></g>
  <Man kneel>
    <Arm d="M-10 -230 56 -226 128 -276" hand={[136, -283]} />
    <Arm d="M-18 -224 34 -190 134 -288" hand={[148, -296]} />
  </Man>
</g>
{#if open}<g class="pop" stroke="#ffd58c" stroke-width="6" stroke-linecap="round"><path d="M400 262l-34 -22M388 304h-42M700 262l34 -22M712 304h42" /></g>{/if}

<style>
  text { fill: #8d6c3e; font: 700 34px 'Oswald Variable', sans-serif; } text.set { fill: #ffd073; }
  .pin { transition: transform .16s cubic-bezier(.3, 1.6, .6, 1); } .pin.set { transform: translateY(-25px); }
  .key { fill: var(--c); } .set .key { fill: #ffc04d; }
  .shackle { transform-origin: 632px 300px; transition: transform .22s cubic-bezier(.3, 1.7, .6, 1); } .open .shackle { transform: translateY(-46px) rotate(9deg); }
  .working { transform-origin: 550px 150px; animation: rattle .9s ease-in-out infinite; }
  @keyframes rattle { 0%, 100% { transform: rotate(-.5deg); } 50% { transform: rotate(.7deg); } }
  .chain { transition: transform .45s cubic-bezier(.5, 0, .9, .6), opacity .45s; } .chain.open { transform: translateY(330px); opacity: 0; }
  .pickhand { transform: translateX(var(--x)); transition: transform .15s; } .pickhand path { animation: jiggle .28s linear infinite alternate; } .pickhand.open { opacity: 0; }
  @keyframes jiggle { to { transform: translate(2px, -4px); } }
  .pop { animation: pop .4s ease-out both; } @keyframes pop { from { opacity: 0; } }
</style>
