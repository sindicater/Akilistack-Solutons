<script>
  // The man in the coat, side on, facing right. Feet at 0,0. Arms go in the slot.
  // He runs into every scene, then takes up his pose.
  import Runner from '../Runner.svelte'
  import { enter } from '../enter.js'
  export let kneel = false
  let running = true
</script>

<g class="actor" use:enter={{ done: () => (running = false) }}>
{#if running}<Runner />{:else}
{#if kneel}
  <path d="M-52 -92 -92 -8C-60 4 0 4 26 -2L38 -82z" fill="url(#h-coat)" stroke="url(#h-rim)" stroke-width="2.500" />
  <path d="M8 -66 64 -70 62 -14" fill="none" stroke="#15120f" stroke-width="32" stroke-linejoin="round" />
  <path d="M46 -16H78C92 -14 98 -8 98 0H46z" fill="#060709" />
{:else}
  <path d="M-38 -80-34 -10H-12L-6 -80zM8 -80 10 -10H32L36 -80z" fill="#090a0d" />
  <path d="M-36 -14H-12C0 -12 6 -6 6 0H-36zM8 -14H34C46 -12 52 -6 52 0H8z" fill="#050608" />
  <path d="M-50 -166-76 -58C-40 -44 22 -44 52 -56L40 -166z" fill="url(#h-coat)" stroke="url(#h-rim)" stroke-width="2.500" />
  <path d="M-14 -150-26 -52" stroke="#4a3622" stroke-width="2" />
{/if}
<g transform="translate(0 {kneel ? 86 : 0})">
  <path d="M-28 -264C-54 -252-60 -206-52 -160H42C48 -206 40 -252 20 -264z" fill="url(#h-coat)" stroke="url(#h-rim)" stroke-width="2.500" />
  <path d="M-54 -172H44L43 -156H-54z" fill="#0c0a09" stroke="#5a3f24" /><rect x="16" y="-175" width="18" height="22" rx="3" fill="none" stroke="#a8743a" stroke-width="3" />
  <path d="M-18 -324H21L22 -308 30 -297 22 -293 21 -280C14 -270-8 -268-17 -278z" fill="#19130f" stroke="url(#h-rim)" stroke-width="1.500" />
  <path d="M-32 -250-26 -298-2 -272 20 -286 28 -250C10 -240-14 -240-32 -250z" fill="#241c15" stroke="url(#h-rim)" stroke-width="2" />
  <path d="M-26 -322C-30 -358-14 -370 2 -360 18 -370 30 -352 28 -322z" fill="#2a2018" stroke="url(#h-rim)" stroke-width="2.500" /><path d="M-26 -333H28V-321H-26z" fill="#0a0908" />
  <path d="M-46 -319C-22 -332 26 -332 54 -313 30 -307-26 -307-46 -319z" fill="#1c150f" stroke="url(#h-rim)" stroke-width="2.500" />
  <ellipse class="eye" cx="15" cy="-303" rx="3.600" ry="2" />
  <slot />
</g>
{/if}
</g>

<style>
  .eye { fill: #ffc06a; animation: blink 5s infinite; }
  @keyframes blink { 0%, 60%, 64%, 100% { opacity: 1; } 62% { opacity: 0; } }
</style>
