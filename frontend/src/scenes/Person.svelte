<script>
  // A friendly figure facing right, about 325 tall, feet at 0,0. Arms (Limb) and props go in the slot;
  // when seated, the slot moves down with the shoulders. Everyone runs in first, then takes up their pose.
  import { enter } from './enter.js'
  export let top = '#2b5fb3'
  export let legs = '#25303f'
  export let skin = '#7a4a2e'
  export let hairColor = '#17110f'
  export let hair = 'short' // short, bun, afro, wrap, bald
  export let hat = '' // helmet, cap, headset
  export let hatColor = '#ffc933'
  export let coat = false
  export let tie = ''
  export let seated = false
  export let happy = true
  export let line = 'none'
  export let rise = 0

  let running = true
  $: sits = seated && !running
</script>

<g class="actor" use:enter={{ rise, done: () => (running = false) }}><g class:lean={running}>

{#if running}
  <g transform="translate(-2 -228)"><g class="arm far"><path d="M0 0V44" stroke={top} stroke-width="20" /><g transform="translate(0 44) rotate(-85)"><path d="M0 0V38" stroke={top} stroke-width="19" /><circle cy="46" r="10" fill={skin} /></g></g></g>
  {#each ['far', 'near'] as side}<g transform="translate(0 -134)"><g class="thigh {side}"><path d="M0 0V60" stroke={legs} stroke-width="27" /><g transform="translate(0 60)"><g class="shin {side}"><path d="M0 0V58" stroke={legs} stroke-width="21" /><path d="M-11 54H10Q30 58 30 70H-11z" fill="#16181d" /></g></g></g></g>{/each}
{/if}
<g stroke={line} stroke-width="2" stroke-linejoin="round">
  {#if running}<path d="M-32 -124H32V-112H-32z" fill={legs} stroke="none" />
  {:else if sits}
    <path d="M-12 -80H50V-14" fill="none" stroke={line === 'none' ? legs : line} stroke-width="32" /><path d="M-12 -80H50V-14" fill="none" stroke={legs} stroke-width="28" />
    <path d="M36 -14H62Q80 -12 80 0H36z" fill="#16181d" />
  {:else}
    <path d="M-28 -134H-1L-4 -10H-26zM1 -134H28L26 -10H4z" fill={legs} />
    <path d="M-27 -12H-3Q10 -10 10 0H-27zM3 -12H27Q41 -10 41 0H3z" fill="#16181d" />
  {/if}
</g>
<g transform="translate(0 {sits ? 48 : 0})">
  <g stroke={line} stroke-width="2" stroke-linejoin="round">
    {#if hair === 'afro'}<circle cx="-2" cy="-302" r="41" fill={hairColor} />{/if}
    {#if hair === 'bun'}<circle cx="-27" cy="-322" r="14" fill={hairColor} />{/if}
    <path d="M-10 -266H12V-236H-10z" fill={skin} />
    <path d="M-20 -248H22Q38 -246 39 -228L34 -116H-34L-38 -228Q-37 -246-20 -248z" fill={top} />
    {#if coat}<path d="M-20 -248-6 -246 2 -206 10 -246 22 -248Q38 -246 39 -228L40 -70H4L2 -200 0 -70H-40L-38 -228Q-37 -246-20 -248z" fill="#ffffff" stroke={line === 'none' ? '#b9d3d1' : line} />{/if}
    {#if tie}<path d="M-2 -246H8L6 -236 11 -190 3 -178-5 -190 0 -236z" fill={tie} />{/if}
    <ellipse cx="3" cy="-290" rx="29" ry="32" fill={skin} />
    <circle cx="-22" cy="-287" r="7" fill={skin} />
    {#if hair === 'short' || hair === 'bun'}<path d="M-27 -290C-33 -334 32 -340 33 -300 20 -314-4 -314-13 -304L-17 -290z" fill={hairColor} />{/if}
    {#if hair === 'afro'}<path d="M-26 -296C-24 -330 28 -332 32 -302 16 -312-8 -312-26 -296z" fill={hairColor} />{/if}
    {#if hair === 'wrap'}<path d="M-30 -278C-40 -344 38 -348 34 -300 12 -316-10 -312-18 -298L-20 -272z" fill={hairColor} /><circle cx="-26" cy="-324" r="13" fill={hairColor} />{/if}
    {#if hat === 'helmet'}<path d="M-31 -302C-32 -344 36 -346 36 -304L48 -300V-294H-31z" fill={hatColor} /><path d="M-4 -334V-306M10 -335V-306" stroke="#0003" stroke-width="4" />{/if}
    {#if hat === 'cap'}<path d="M-30 -300C-32 -338 34 -342 34 -304L58 -300Q58 -294 34 -294H-30z" fill={hatColor} />{/if}
    {#if hat === 'headset'}<path d="M-20 -290C-28 -340 28 -342 30 -306" fill="none" stroke="#222831" stroke-width="6" /><rect x="-31" y="-302" width="17" height="27" rx="7" fill="#222831" /><path d="M-22 -276Q-14 -258 16 -266" fill="none" stroke="#222831" stroke-width="4" /><circle cx="18" cy="-266" r="5" fill="#222831" />{/if}
  </g>
  <g class="face"><circle cx="10" cy="-291" r="3.200" fill="#140d0a" /><circle cx="24" cy="-291" r="3.200" fill="#140d0a" /></g>
  <path d={happy ? 'M8 -277Q17 -268 25 -277' : 'M9 -271Q17 -279 25 -271'} fill="none" stroke="#140d0a" stroke-width="3" stroke-linecap="round" />
  {#if !running}<slot />{/if}
</g>
{#if running}<g transform="translate(-2 -228)"><g class="arm"><path d="M0 0V44" stroke="#00000038" stroke-width="24" /><path d="M0 0V44" stroke={top} stroke-width="20" /><g transform="translate(0 44) rotate(-85)"><path d="M0 0V38" stroke={top} stroke-width="19" /><circle cy="46" r="10" fill={skin} /></g></g></g>{/if}
</g></g>

<style>
  .lean { transform: rotate(9deg); }
  .arm, .thigh, .shin { stroke-linecap: round; animation: thigh .4s ease-in-out infinite; }
  .far { animation-delay: -.2s; }
  @keyframes thigh { 0%, 100% { transform: rotate(-56deg); } 50% { transform: rotate(28deg); } }
  .shin { animation-name: shin; } @keyframes shin { 0%, 50%, 100% { transform: rotate(32deg); } 22% { transform: rotate(8deg); } 76% { transform: rotate(104deg); } }
  .arm { animation-name: arm; } @keyframes arm { 0%, 100% { transform: rotate(46deg); } 50% { transform: rotate(-50deg); } }
  .face { transform-box: fill-box; transform-origin: center; animation: blink 4.5s infinite; }
  @keyframes blink { 0%, 94%, 100% { transform: none; } 97% { transform: scaleY(.1); } }
</style>
