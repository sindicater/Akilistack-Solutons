<script>
  // What stands at a station. `act` plays its one movement; `done` is how it looks afterwards.
  export let stop
  export let act = false
  export let done = false
</script>

<svg viewBox="0 0 110 86" class="prop {stop.prop}" class:act class:done aria-hidden="true">
  {#if stop.prop === 'stamp'}
    <path d="M20 86V12H62" class="frame" /><circle cx="20" cy="12" r="5" class="solid" />
    <g class="head"><path d="M55 4V34" class="frame" /><path d="M48 34H62L65 46H45z" class="tint" /><rect x="41" y="46" width="28" height="8" rx="2" class="solid" /></g>
  {:else if stop.prop === 'person'}
    <g class="body">
      <path d="M27 86C27 62 38 53 55 53S83 62 83 86z" class="tint" />
      {#if stop.doctor}<path d="M44 54L55 70L66 54" class="paper" /><path d="M46 55C44 70 50 74 50 78M64 55C67 66 63 70 63 73" class="thin" /><circle cx="63" cy="76" r="3" class="paper" />{:else}<path d="M48 53L55 62L62 53" class="paper" />{/if}
      <g class="face"><circle cx="55" cy="35" r="15" class="skin" /><path d="M40 34C38 14 72 14 70 34C66 26 58 24 50 26C45 27 42 30 40 34z" class="solid" /></g>
    </g>
    <g class="pop"><path d="M78 2H102A5 5 0 0 1 107 7V21A5 5 0 0 1 102 26H88L80 33V26H78A5 5 0 0 1 73 21V7A5 5 0 0 1 78 2z" class="fill" /><path d="M83 14L88 19L97 9" class="tick" /></g>
  {:else if stop.prop === 'flask'}
    <path d="M22 86V30H34M88 86V30H76" class="frame" />
    <clipPath id="flask-inside"><path d="M48 14V36L31 72A6 6 0 0 0 36 80H74A6 6 0 0 0 79 72L62 36V14z" /></clipPath>
    <path d="M48 14V36L31 72A6 6 0 0 0 36 80H74A6 6 0 0 0 79 72L62 36V14z" class="paper" />
    <g clip-path="url(#flask-inside)"><rect x="25" y="46" width="60" height="40" class="liquid" /><circle cx="48" cy="74" r="3.500" class="bubble" /><circle cx="58" cy="76" r="2.500" class="bubble" style="--d:.2s" /><circle cx="65" cy="73" r="3" class="bubble" style="--d:.4s" /></g>
    <path d="M48 14V36L31 72A6 6 0 0 0 36 80H74A6 6 0 0 0 79 72L62 36V14M44 14H66" class="edge" />
  {:else if stop.prop === 'shelf'}
    <path d="M14 86V8M96 86V8M14 38H96M14 68H96" class="frame" />
    {#each [[20, 18], [40, 18], [70, 18], [24, 48], [66, 48]] as [x, y], i}<rect {x} {y} width="18" height="18" rx="2.500" class={i % 2 ? 'tint' : 'paper'} /><path d="M{x + 9} {y}V{y + 6}" class="thin" />{/each}
    <g class="taken" class:arrives={stop.count[1] > stop.count[0]}><rect x="46" y="48" width="18" height="18" rx="2.500" class="tint" /><path d="M55 48V54" class="thin" /></g>
    <g class="count"><rect x="76" y="-2" width="32" height="20" rx="10" class="fill" /><text x="92" y="12.500">{done || act ? stop.count[1] : stop.count[0]}</text></g>
  {:else if stop.prop === 'printer'}
    <path d="M36 34V12H74V34" class="paper" />
    <g class="slip"><path d="M38 52H72V84L66.300 80L60.700 84L55 80L49.300 84L43.700 80L38 84z" class="paper" /><path d="M44 60H66M44 66H60" class="thin" /><path d="M58 73L61 76L67 69" class="tick small" /></g>
    <path d="M22 34H88A6 6 0 0 1 94 40V54H16V40A6 6 0 0 1 22 34z" class="tint" /><path d="M32 54H78" class="slot" /><circle cx="84" cy="43" r="2.600" class="lamp" />
  {:else if stop.prop === 'screen'}
    <path d="M55 66V84M38 85H72" class="frame" /><rect x="14" y="6" width="82" height="60" rx="6" class="solid" /><rect x="19" y="11" width="72" height="50" rx="3" class="paper" />
    {#each [16, 22, 19, 30, 40] as h, i}<rect x={26 + i * 12.500} y={57 - h} width="8" height={h} rx="1.500" class="bar" class:last={i === 4} style="--i:{i}" />{/each}
  {:else if stop.prop === 'phone'}
    <rect x="36" y="4" width="40" height="80" rx="8" class="solid" /><rect x="40" y="11" width="32" height="62" rx="3" class="paper" />
    <g class="pop low"><path d="M45 18H92A5 5 0 0 1 97 23V39A5 5 0 0 1 92 44H58L50 51V44H45A5 5 0 0 1 40 39V23A5 5 0 0 1 45 18z" class="fill" /><path d="M48 27H70M48 34H64" class="light" /><path d="M78 31L82 35L90 26" class="tick" /></g>
  {:else if stop.prop === 'crane'}
    <path d="M24 86V8M36 86V8M24 20L36 32M36 32L24 44M24 44L36 56M36 56L24 68M24 68L36 80" class="thin" /><path d="M10 12H102M30 2L10 12M30 2L84 12" class="frame" /><rect x="8" y="12" width="12" height="11" class="solid" />
    <rect x="50" y="68" width="20" height="16" rx="2" class="paper" /><rect x="72" y="68" width="20" height="16" rx="2" class="paper" />
    <path d="M71 12V32" class="thin rope" /><g class="hook"><rect x="61" y="32" width="20" height="16" rx="2" class="tint" /></g>
  {:else if stop.prop === 'truck'}
    <g class="van"><rect x="4" y="30" width="62" height="42" rx="4" class="paper" /><path d="M66 42H84L98 56V72H66z" class="tint" /><path d="M73 48H82L89 56H73z" class="paper" /><circle cx="22" cy="74" r="9" class="solid" /><circle cx="22" cy="74" r="3" class="paper" /><circle cx="80" cy="74" r="9" class="solid" /><circle cx="80" cy="74" r="3" class="paper" /><path d="M24 50L31 57L45 42" class="tick big" /></g>
  {/if}
</svg>

<style>
  svg { display: block; width: 110px; height: 86px; overflow: visible; }
  path, rect, circle, g { stroke-linecap: round; stroke-linejoin: round; transform-box: fill-box; }
  .frame { fill: none; stroke: #86b5b0; stroke-width: 5; }
  .thin { fill: none; stroke: #08343a; stroke-width: 1.8; opacity: .6; }
  .solid { fill: #08343a; }
  .paper { fill: #fff; stroke: #08343a; stroke-width: 2; }
  .tint { fill: var(--c); stroke: #08343a; stroke-width: 2; }
  .fill { fill: var(--k); }
  .edge { fill: none; stroke: #08343a; stroke-width: 2.4; }
  .skin { fill: #8a5a3c; stroke: #08343a; stroke-width: 2; }
  .slot { stroke: #08343a; stroke-width: 4; }
  .light { fill: none; stroke: #fff; stroke-width: 2.4; opacity: .8; }
  .tick { fill: none; stroke: #fff; stroke-width: 3; }
  .tick.small, .tick.big { stroke: var(--k); stroke-width: 2.4; } .tick.big { stroke-width: 5; opacity: 0; transition: opacity .2s; }
  text { fill: #fff; font: 800 13px/1 var(--display); text-anchor: middle; }

  .act .head { animation: press .75s .1s cubic-bezier(.5, 0, .3, 1); }
  @keyframes press { 40%, 55% { transform: translateY(33px); } }

  .act .face { animation: nod .5s .15s 2; transform-origin: 50% 100%; }
  @keyframes nod { 45% { transform: translateY(4px) scaleY(.95); } }
  .pop { opacity: 0; transform: scale(.4); transform-origin: 0 100%; transition: transform .3s cubic-bezier(.3, 1.6, .6, 1), opacity .15s; }
  .act .pop { opacity: 1; transform: none; transition-delay: .4s; } .done .pop { opacity: 1; transform: none; }

  .liquid { fill: var(--c); transform: translateY(24px); transition: transform .9s cubic-bezier(.4, 0, .2, 1), fill .4s .6s; }
  .act .liquid, .done .liquid { transform: none; fill: var(--k); }
  .bubble { fill: #fff; opacity: 0; } .act .bubble { animation: rise .6s var(--d, 0s) 2; }
  @keyframes rise { 20% { opacity: .9; } 100% { opacity: 0; transform: translateY(-26px); } }

  .act .taken { animation: take .8s .1s cubic-bezier(.5, 0, .7, 1) both; } .done .taken { opacity: 0; }
  @keyframes take { 25% { transform: translateY(-5px); } 70% { opacity: 1; } 100% { transform: translate(-44px, 12px); opacity: 0; } }
  .taken.arrives { opacity: 0; } .act .taken.arrives { animation: take .8s .1s reverse both; } .done .taken.arrives { opacity: 1; }
  .act .count { animation: bump .35s .3s; transform-origin: center; }
  @keyframes bump { 50% { transform: scale(1.25); } }

  .slip { clip-path: inset(0 -4px 100% -4px); transform: translateY(-30px); }
  .act .slip { animation: print .9s .1s steps(9) both; } .done .slip { clip-path: inset(0 -4px -4px -4px); transform: none; }
  @keyframes print { to { clip-path: inset(0 -4px -4px -4px); transform: none; } }
  .lamp { fill: #fff; } .act .lamp { animation: blink .3s 3; } .done .lamp { fill: #5fd38a; }
  @keyframes blink { 50% { fill: #5fd38a; } }

  .bar { fill: #c9e4e1; transform: scaleY(.45); transform-origin: 50% 100%; transition: transform .5s cubic-bezier(.3, 1.4, .6, 1) calc(var(--i) * 90ms); }
  .bar.last { fill: var(--k); } .act .bar, .done .bar { transform: none; }

  .hook { transition: transform .3s; } .act .hook { animation: lower 1.1s cubic-bezier(.4, 0, .4, 1) both; } .done .hook { transform: translateY(19px); }
  .rope { transform-origin: 50% 0; } .act .rope { animation: reach 1.1s cubic-bezier(.4, 0, .4, 1) both; } .done .rope { transform: scaleY(1.95); }
  @keyframes reach { 70% { transform: scaleY(2.05); } 100% { transform: scaleY(1.95); } }
  @keyframes lower { 70% { transform: translateY(21px); } 100% { transform: translateY(19px); } }

  .act .tick.big, .done .tick.big { opacity: 1; }
  .act .van { animation: leave 1.15s cubic-bezier(.6, 0, .9, .5) both; } .done .van { opacity: 0; transform: translateX(120px); }
  @keyframes leave { 35% { transform: translateX(-4px); opacity: 1; } 85% { opacity: 1; } 100% { transform: translateX(120px); opacity: 0; } }
</style>
