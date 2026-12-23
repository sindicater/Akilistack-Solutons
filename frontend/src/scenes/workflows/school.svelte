<script>
  import Person from '../Person.svelte'
  import Limb from '../Limb.svelte'
  export let on
  $: done = on.every(Boolean)
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#dcebff" /><rect x="-100" y="430" width="1000" height="110" fill="#c3dbfb" /><path d="M-100 540H900V800H-100z" fill="#c79a62" />
<!-- Blackboard -->
<rect x="250" y="56" width="330" height="236" rx="8" fill="#1e4d3b" stroke="#a8763e" stroke-width="12" /><path d="M300 304h230" stroke="#a8763e" stroke-width="10" stroke-linecap="round" />
<g class="a-gone" class:on={on[1]}><text class="t" x="415" y="184" text-anchor="middle" font-size="34" fill="#e9f5ee">Welcome</text></g>
<!-- 2 Timetable -->
<g data-sound="bell" class="a-fade" class:on={on[1]}><text class="t" x="415" y="96" text-anchor="middle" font-size="22" fill="#fff">Class 4 East</text>
  {#each ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as d, i}<text class="t" x={296 + i * 60} y="126" text-anchor="middle" font-size="15" fill="#bfe3cf">{d}</text>{#each ['#ffd25e', '#ff9a8a', '#8fc1ff'] as _, r}<rect class="a-pop" class:on={on[1]} style="transition-delay:{(i + r) * 60}ms" x={270 + i * 60} y={138 + r * 46} width="52" height="38" rx="6" fill={['#ffd25e', '#ff9a8a', '#8fc1ff', '#c8b6ff'][(i * 2 + r) % 4]} />{/each}{/each}</g>
<!-- 1 Admission card -->
<g data-sound="printer" class="a-in" class:on={on[0]} style="--y:-60px"><path d="M126 36V74" stroke="#1f4f9c" stroke-width="7" /><rect x="40" y="70" width="176" height="104" rx="10" fill="#fff" stroke="#1f4f9c" stroke-width="5" /><rect x="54" y="86" width="50" height="60" rx="5" fill="#dcebff" /><circle cx="79" cy="106" r="11" fill="#6b3f26" /><path d="M60 146q2-24 19-24t19 24z" fill="#d2491f" /><text class="t" x="116" y="106" font-size="18" fill="#12315f">Amina</text><text class="t" x="116" y="128" font-size="14" fill="#4a6390">Class 4 East</text><text class="t" x="116" y="147" font-size="14" fill="#4a6390">No. 0412</text></g>
<!-- 4 Report on a parent's phone -->
<g data-sound="phone" class="a-in" class:on={on[3]} style="--x:120px"><rect x="630" y="70" width="136" height="226" rx="20" fill="#16202e" /><rect x="640" y="88" width="116" height="188" rx="8" fill="#fff" /><text class="t" x="698" y="116" text-anchor="middle" font-size="16" fill="#12315f">Report</text>{#each [['Maths', 82], ['English', 74], ['Science', 90]] as [s, v], i}<text class="t" x="650" y={144 + i * 36} font-size="14" fill="#4a6390">{s}</text><rect x="650" y={150 + i * 36} width="96" height="8" rx="4" fill="#dcebff" /><rect x="650" y={150 + i * 36} width={v * 0.96} height="8" rx="4" fill="#1f8a4c" />{/each}<text class="t" x="698" y="262" text-anchor="middle" font-size="15" fill="#1f8a4c">Well done!</text></g>
<!-- Teacher -->
<g data-sound="steps" transform="translate(150 566)"><Person top="#7a3fa0" legs="#25303f" hair="wrap" hairColor="#d2491f" skin="#6b3f26"><Limb d="M-8 -224-38 -184-10 -150" hand={[-6, -146]} sleeve="#7a3fa0" skin="#6b3f26" /><Limb d="M12 -228 52 -236 88 -272" hand={[92, -279]} sleeve="#7a3fa0" skin="#6b3f26" /><path d="M92 -279l26 -28" stroke="#7a4a1a" stroke-width="6" stroke-linecap="round" /></Person></g>
<!-- Pupils -->
{#each [[330, 'afro', '#6b3f26'], [470, 'bun', '#7a4a2e'], [610, 'short', '#5e3820']] as [x, hair, skin], i}
  <g data-sound="pop" transform="translate({x} 586) scale(.68)"><g class="pupil" class:up={done} style="--d:{i * 120}ms"><Person top="#d2491f" legs="#25407a" {hair} {skin} tie="#ffd25e">
    {#if done}<Limb d="M-8 -224-40 -262-34 -306" hand={[-33, -314]} sleeve="#d2491f" {skin} /><Limb d="M12 -228 48 -262 44 -306" hand={[43, -314]} sleeve="#d2491f" {skin} />{:else}<Limb d="M-8 -224-34 -184-16 -146" hand={[-12, -142]} sleeve="#d2491f" {skin} /><Limb d="M12 -228 38 -186 26 -148" hand={[24, -142]} sleeve="#d2491f" {skin} />{/if}</Person></g></g>
  <!-- 3 Marked paper -->
  <g class="a-pop" class:on={on[2]} style="transition-delay:{i * 110}ms" data-sound="marker"><g class="a-gone" class:on={on[3]}><g transform="rotate({i * 6 - 6} {x} 500)"><rect x={x - 30} y="462" width="62" height="78" rx="4" fill="#fff" stroke="#1f4f9c" stroke-width="3" /><path d="M{x - 18} 516h38M{x - 18} 527h26" stroke="#b7cdef" stroke-width="5" /><text class="t" x={x} y="502" text-anchor="middle" font-size="28" fill="#1f8a4c">{['A', 'B+', 'A'][i]}</text></g></g></g>
  {#if done}<g class="cap" style="--d:{i * 120}ms"><path d="M{x - 40} 330l42-18 42 18-42 18z" fill="#12315f" stroke="#fff" stroke-width="2" /><path d="M{x - 18} 340v16q20 12 40 0v-16" fill="#12315f" /><path d="M{x + 40} 331v26" stroke="#ffd25e" stroke-width="4" /></g>{/if}
{/each}

<style>
  .up { animation: a-bob .3s ease-in-out var(--d) 6 alternate; }
  .cap { animation: toss .6s cubic-bezier(.2, .8, .4, 1) var(--d) both; } @keyframes toss { from { opacity: 0; transform: translateY(60px); } }
</style>
