<script>
  // The man in the coat at full sprint, facing right. Feet around 0,0; about 370 tall.
  // His legs and arms are jointed: each part turns around the joint it hangs from.
  const legs = [['far', '#050608', -0.23], ['near', '#101216', 0]]
</script>

<g class="lean">
  <g transform="translate(-4 -236)"><g class="arm" style="animation-delay:-.23s"><path d="M0 0V54" stroke="#120e0b" stroke-width="27" stroke-linecap="round" /><g transform="translate(0 54) rotate(-88)"><path d="M0 0V44" stroke="#120e0b" stroke-width="24" stroke-linecap="round" /><circle cy="54" r="12" fill="#0a0909" /></g></g></g>
  {#each legs as [name, colour, delay]}
    <g transform="translate(-4 -158)" class={name}><g class="thigh" style="animation-delay:{delay}s"><path d="M0 0V74" stroke={colour} stroke-width="32" stroke-linecap="round" /><g transform="translate(0 74)"><g class="shin" style="animation-delay:{delay}s"><path d="M0 0V68" stroke={colour} stroke-width="23" stroke-linecap="round" /><path d="M-13 60H10Q34 64 34 80H-13z" fill={colour} /></g></g></g></g>
  {/each}
  <!-- Coat tails stream out behind -->
  <g transform="translate(-6 -170)"><path class="tail" d="M46 -4C40 30 24 62 6 74L-30 50-64 66-92 40-140 44C-112 20-70 0-46 -6z" fill="url(#coat)" stroke="url(#rim)" stroke-width="2.500" stroke-linejoin="round" /></g>
  <path d="M-28 -264C-54 -252-60 -206-52 -160H42C48 -206 40 -252 20 -264z" fill="url(#coat)" stroke="url(#rim)" stroke-width="2.500" />
  <path d="M-54 -172H44L43 -156H-54z" fill="#0c0a09" stroke="#5a3f24" />
  <path d="M-18 -324H21L22 -308 30 -297 22 -293 21 -280C14 -270-8 -268-17 -278z" fill="#0f0c0a" />
  <path d="M-32 -250-26 -298-2 -272 20 -286 28 -250C10 -240-14 -240-32 -250z" fill="#1d1813" stroke="url(#rim)" stroke-width="2" />
  <path d="M-26 -322C-30 -358-14 -370 2 -360 18 -370 30 -352 28 -322z" fill="#231b14" stroke="url(#rim)" stroke-width="2.500" /><path d="M-46 -319C-22 -332 26 -332 54 -313 30 -307-26 -307-46 -319z" fill="#17120e" stroke="url(#rim)" stroke-width="2.500" />
  <ellipse cx="15" cy="-303" rx="4" ry="2" fill="#ffc06a" />
  <g transform="translate(-4 -236)"><g class="arm"><path d="M0 0V54" stroke="#7d552a" stroke-width="30" stroke-linecap="round" /><g transform="translate(0 54) rotate(-88)"><path d="M0 0V44" stroke="#7d552a" stroke-width="27" stroke-linecap="round" /><path d="M0 0V44" stroke="#211a14" stroke-width="24" stroke-linecap="round" /><circle cy="54" r="12" fill="#0a0909" stroke="#7d552a" /></g><path d="M0 0V54" stroke="#211a14" stroke-width="27" stroke-linecap="round" /></g></g>
</g>

<style>
  .lean { transform: rotate(13deg); }
  .thigh, .shin, .arm { animation: thigh .46s cubic-bezier(.45, .05, .55, .95) infinite; }
  @keyframes thigh { 0%, 100% { transform: rotate(-62deg); } 50% { transform: rotate(26deg); } }
  .shin { animation-name: shin; } @keyframes shin { 0%, 100% { transform: rotate(38deg); } 22% { transform: rotate(8deg); } 50% { transform: rotate(38deg); } 76% { transform: rotate(112deg); } }
  .arm { animation-name: arm; } @keyframes arm { 0%, 100% { transform: rotate(48deg); } 50% { transform: rotate(-52deg); } }
  .tail { animation: tail .23s ease-in-out infinite alternate; } @keyframes tail { from { transform: skewY(-3deg); } to { transform: skewY(7deg) scaleX(1.06); } }
</style>
