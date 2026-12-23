<script>
  import Man from './Man.svelte'
  import Arm from './Arm.svelte'
  import Dog from './Dog.svelte'
  export let on
  $: count = on.filter(Boolean).length
  $: done = count === 4
</script>

<rect x="-100" y="-100" width="1000" height="900" fill="#141b25" />
<g stroke="#0b1018" stroke-width="3">{#each Array(10) as _, i}<path d="M0 {i * 54}H800" /><path d="M{i % 2 ? 40 : 0} {i * 54 + 27}H800" stroke-width="27" stroke-dasharray="3 87" />{/each}</g>
<g class="flood" class:on={on[3]}><path d="M330 74 -60 620H560z" fill="url(#h-flood)" /></g>
<g data-sound="lights" transform="translate(330 66)"><path d="M0 -30V0" stroke="#5a6a7e" stroke-width="8" /><path d="M-34 0h68l12 22H-46z" fill="#2c394a" stroke="#71859c" stroke-width="2" /><path class="bulb" class:on={on[3]} d="M-40 22h80v6h-80z" /></g>

<!-- Door -->
<rect x="350" y="176" width="190" height="368" fill="#05080c" /><rect x="362" y="188" width="166" height="356" fill="#33465a" stroke="#66809a" stroke-width="3" />
<path d="M380 206h130v130H380zM380 356h130v170H380z" fill="none" stroke="#20303f" stroke-width="5" />
<g data-sound="bar" class="bars" class:on={on[0]}>{#each [232, 312, 478] as y}<rect x="336" {y} width="218" height="26" rx="4" fill="#99a7b5" stroke="#1b242e" stroke-width="3" /><circle cx="350" cy={y + 13} r="5" fill="#33404e" /><circle cx="540" cy={y + 13} r="5" fill="#33404e" />{/each}</g>
<g data-sound="lock" class="padlock" class:on={on[1]}><path class="shackle" d="M418 398v-26a28 28 0 0 1 56 0v26" fill="none" stroke="#dbe2e9" stroke-width="12" /><rect x="402" y="394" width="88" height="70" rx="10" fill="url(#h-brass)" stroke="#3d2407" stroke-width="3" /><circle cx="446" cy="424" r="9" fill="#241504" /><path d="M442 426h8l4 22h-16z" fill="#241504" /></g>
<g class="sign" class:on={on[1]}><rect x="372" y="108" width="146" height="48" rx="6" fill="#0c1713" stroke="var(--c)" stroke-width="3" /><text x="445" y="142" text-anchor="middle">LOCKED</text></g>

<rect x="-100" y="540" width="1000" height="260" fill="#090d13" /><path d="M-100 541H900" stroke="#33445a" stroke-width="2" />

<!-- Somebody else -->
<g data-sound="run" class="thief" class:gone={done} class:scared={on[2]}>
  <path d="M10 545C6 470 4 400 22 372 14 350 22 318 48 318S82 350 74 372C96 396 96 470 92 545z" fill="#030406" stroke="#ff5a4d" stroke-opacity=".6" stroke-width="2.500" />
  <path d="M34 340h28v9H34z" fill="#1a0b0b" /><circle cx="42" cy="345" r="3.600" fill="#ff5a4d" /><circle cx="56" cy="345" r="3.600" fill="#ff5a4d" />
</g>

<g data-sound="bigbark" class="dog" class:on={on[3]}><g transform="translate(292 552) scale(-.92 .92)"><Dog barking={on[3] && !done} /></g></g>
<g data-sound="bark" class="dog" class:on={on[2]}><g transform="translate(196 574) scale(-1.1 1.1)"><Dog barking={on[2]} /></g></g>
{#if on[2]}<text class="woof" x="122" y="296" text-anchor="middle">WOOF!</text>{/if}

<g data-sound="lock" transform="translate(652 556) scale(-1 1)">
  <Man><g class="turn"><Arm d="M-8 -236 56 -190 138 -152" hand={[146, -148]} /><g fill="none" stroke="#ffd58c" stroke-width="6"><circle cx="150" cy="-148" r="10" /><path d="M160 -146h24v11M174 -146v9" /></g></g></Man>
</g>

<style>
  text { fill: var(--c); font: 700 30px 'Oswald Variable', sans-serif; letter-spacing: .06em; }
  .flood, .sign { opacity: 0; transition: opacity .15s; } .flood.on, .sign.on { opacity: 1; }
  .bulb { fill: #46525f; } .bulb.on { fill: #fffbe6; }
  .bars rect, .bars circle { transform: translateX(480px); transition: transform .2s cubic-bezier(.3, 1.2, .5, 1); } .bars.on rect, .bars.on circle { transform: none; }
  .padlock .shackle { transform: translateY(-20px); transition: transform .14s; } .padlock.on .shackle { transform: none; }
  .padlock { opacity: .3; transition: opacity .12s; } .padlock.on { opacity: 1; }
  .dog { opacity: 0; transform: translateX(150px); transition: transform .28s ease-out, opacity .12s; } .dog.on { opacity: 1; transform: none; }
  .thief { transition: transform .45s cubic-bezier(.6, 0, .9, .5); } .scared { transform: translateX(-16px); } .gone { transform: translateX(-260px) skewX(12deg); }
  .woof { font-size: 40px; fill: #fff1cf; animation: woof .42s ease-out infinite; transform-origin: 122px 296px; } @keyframes woof { 0%, 60%, 100% { transform: scale(.92); } 25% { transform: scale(1.1) rotate(-4deg); } }
  .turn { animation: turn 1.6s ease-in-out infinite; } @keyframes turn { 50% { transform: translateY(4px); } }
</style>
