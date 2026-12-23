<script>
  // A guard dog facing right, paws at 0,0. `sniff` puts its nose to the ground.
  export let sniff = false
  export let barking = false
</script>

{#if sniff}
  <path class="tail" d="M-70 -84Q-100 -100-104 -132" fill="none" stroke="#2a211a" stroke-width="10" stroke-linecap="round" />
  <path d="M-24 -50-14 -2H-2L-8 -50zM22 -50 34 -2H46L40 -52z" fill="#0c0b0b" />
  <path d="M-74 -86C-50 -98 6 -96 34 -92 54 -86 66 -66 78 -52L104 -24C108 -14 102 -8 92 -10L70 -22C58 -26 52 -36 44 -44L38 0H20L16 -48C-4 -40-24 -46-40 -52L-52 -34-46 0H-64L-72 -36C-84 -54-84 -74-74 -86z" fill="url(#h-dog)" stroke="url(#h-rim)" stroke-width="2.500" />
  <path d="M58 -66 50 -92 76 -62z" fill="#17120f" stroke="url(#h-rim)" stroke-width="2" />
  <path d="M38 -88 54 -46" stroke="var(--c)" stroke-width="7" /><circle cx="80" cy="-40" r="3" fill="#ffc06a" />
{:else}
  <path class="tail" d="M-46 -8Q-84 -6-92 -40" fill="none" stroke="#2a211a" stroke-width="11" stroke-linecap="round" />
  <g class:barking>
    <path class="jaw" d="M20 -134 56 -128 52 -118 22 -116z" fill="#17120f" stroke="url(#h-rim)" stroke-width="1.500" />
    <path d="M-52 0C-66 -34-54 -74-30 -98-20 -112-18 -126-18 -142L-20 -186-2 -164 10 -188 18 -160C28 -156 38 -150 58 -148L62 -138 56 -132 24 -126C26 -112 30 -100 28 -84L26 -14 40 -8V0H8L4 -52C-2 -38-4 -18 0 -10L6 0z" fill="url(#h-dog)" stroke="url(#h-rim)" stroke-width="2.500" />
    <path d="M-21 -118 25 -112" stroke="var(--c)" stroke-width="9" /><circle cx="4" cy="-106" r="6" fill="#ffd58c" /><circle cx="20" cy="-148" r="3.600" fill="#ffc06a" />
  </g>
{/if}

<style>
  .tail { transform-box: fill-box; transform-origin: 100% 100%; animation: wag .5s ease-in-out infinite alternate; }
  @keyframes wag { to { transform: rotate(13deg); } }
  .barking { transform-box: fill-box; transform-origin: 30% 100%; animation: lunge .42s ease-out infinite; }
  .barking .jaw { transform-box: fill-box; transform-origin: 0 0; animation: jaw .42s ease-out infinite; }
  @keyframes lunge { 0%, 60%, 100% { transform: none; } 25% { transform: rotate(3deg) translateY(-3px); } }
  @keyframes jaw { 0%, 65%, 100% { transform: rotate(4deg); } 25% { transform: rotate(26deg); } }
</style>
