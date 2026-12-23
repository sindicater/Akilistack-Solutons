<script>
  import { onMount } from 'svelte'

  const photo = '/tech-workspace.webp'
  const size = { width: 760, height: 700, tip: 35, radius: 40 }

  function makeTriangleCells({ width, height, tip, radius }) {
    const halfWidth = Math.sqrt(3) * radius / 2
    const horizontalStep = Math.sqrt(3) * radius
    const rowStep = radius * 1.5
    const leftEdge = (y) => tip + (width - tip) * Math.abs(y - height / 2) / (height / 2)
    const found = []
    let row = 0

    for (let y = radius; y <= height - radius; y += rowStep) {
      // Let the complete hex tiles form a soft stepped triangle instead of
      // clipping their edges to a mathematically sharp boundary.
      const minCenterX = Math.max(leftEdge(y) + halfWidth * 0.55, halfWidth)
      // Alternate full and edge-touching cells along the right edge while
      // keeping the original triangular inner boundary unchanged.
      const maxCenterX = width
      const rowStart = row % 2 === 0 ? maxCenterX - halfWidth : maxCenterX
      for (let x = rowStart; x >= minCenterX; x -= horizontalStep) {
        found.push([Number(x.toFixed(2)), Number(y.toFixed(2))])
      }
      row += 1
    }
    return found
  }

  const cells = makeTriangleCells(size)
  const cellPoints = ([x, y], radius) => {
    const halfWidth = Math.sqrt(3) * radius / 2
    return `${x},${y - radius} ${x + halfWidth},${y - radius / 2} ${x + halfWidth},${y + radius / 2} ${x},${y + radius} ${x - halfWidth},${y + radius / 2} ${x - halfWidth},${y - radius / 2}`
  }

  // The rest of the same photo, in the two left corners: [name, viewBox, hexagon centres]
  const corners = [
    ['top', '0 3 141 204', [[35, 45], [69.64, 105], [104.28, 165]]],
    ['bottom', '0 553 141 144', [[69.64, 595], [35, 655], [104.28, 655]]]
  ]

  let hero
  onMount(() => {
    if (!matchMedia('(hover: hover) and (min-width: 768px) and (prefers-reduced-motion: no-preference)').matches) return
    let x = 0, y = 0, toX = 0, toY = 0, frame = 0
    // Eases towards the pointer and stops working once it gets there.
    const drift = () => {
      x += (toX - x) * 0.07
      y += (toY - y) * 0.07
      hero.style.setProperty('--px', x.toFixed(3))
      hero.style.setProperty('--py', y.toFixed(3))
      frame = Math.abs(toX - x) + Math.abs(toY - y) > 0.004 ? requestAnimationFrame(drift) : 0
    }
    const aim = (a, b) => { toX = a; toY = b; if (!frame) frame = requestAnimationFrame(drift) }
    const move = (e) => aim((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1)
    const leave = () => aim(0, 0)
    hero.addEventListener('pointermove', move, { passive: true })
    hero.addEventListener('pointerleave', leave)
    return () => { cancelAnimationFrame(frame); hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', leave) }
  })
</script>

<section id="home" bind:this={hero} class="hero">
  <svg class="photo" viewBox="0 0 760 700" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <defs>
      <clipPath id="photo-cells">
        {#each cells as cell}<polygon points={cellPoints(cell, size.radius)} />{/each}
      </clipPath>
    </defs>
    {#each cells as cell}<polygon class="cell" points={cellPoints(cell, size.radius)} />{/each}
    <g clip-path="url(#photo-cells)"><image class="depth" href={photo} x="0" y="0" width="760" height="700" preserveAspectRatio="xMidYMid slice" /></g>
    {#each cells as cell}<polygon class="grid-line" points={cellPoints(cell, size.radius)} />{/each}
  </svg>
  {#each corners as [name, box, spots]}
    <svg class="corner {name}" viewBox={box} aria-hidden="true">
      <clipPath id="photo-{name}">{#each spots as c}<polygon points={cellPoints(c, size.radius)} />{/each}</clipPath>
      <g clip-path="url(#photo-{name})"><image class="depth" href={photo} x="0" y="0" width="250" height="760" preserveAspectRatio="xMidYMid slice" /></g>
      {#each spots as c}<polygon class="grid-line" points={cellPoints(c, size.radius)} />{/each}
    </svg>
  {/each}

  <div class="wrap">
    <div class="words">
      <h1>If you can imagine it,<br /><span class="accent">we can build it.</span></h1>
      <p style="--i:1">Ready-made platforms and custom systems for organisations across Kenya. See it working before you commit.</p>
      <div class="flex flex-wrap gap-3" style="--i:2">
        <a href="#contact" class="btn btn-primary">Start a project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        <a href="#services" class="btn btn-ghost">Explore services</a>
      </div>
    </div>
  </div>
</section>

<style>
  .hero { position: relative; overflow: hidden; background: var(--bg); padding-top: 7.5rem; }
  h1 { font-size: min(calc((100vw - 3rem) / 9.9), 3.4rem); font-weight: 800; line-height: 1.05; letter-spacing: -.036em; }
  p { max-width: 30rem; margin-block: 1.35rem 2rem; color: var(--muted); font-size: 1.125rem; line-height: 1.6; text-wrap: pretty; }
  .words > * { animation: rise .8s var(--smooth) both; animation-delay: calc(var(--i, 0) * 60ms); }
  @keyframes rise { from { opacity: 0; transform: translateY(16px); } }

  /* On a phone the photo follows the words; from tablets up it stands beside them. */
  .hero { display: flex; flex-direction: column-reverse; }
  .photo { display: block; width: 112%; margin: 1rem 0 0 -12%; animation: slide .9s var(--smooth) both; }
  @keyframes slide { from { opacity: 0; transform: translateX(48px); } }
  .corner { display: none; }
  @keyframes slide-left { from { opacity: 0; transform: translateX(-36px); } }
  .cell { fill: var(--cell); }
  .grid-line { fill: none; stroke: #fff; stroke-width: 2.5; vector-effect: non-scaling-stroke; }
  /* The photo drifts a little behind its hexagons as the pointer moves, like looking through windows. */
  .depth { scale: 1.022; transform-origin: 50% 50%; transform-box: fill-box; translate: calc(var(--px, 0) * -7px) calc(var(--py, 0) * -5px); }

  /* With no pointer to follow, the photo drifts by itself. */
  @media (max-width: 767px) { .depth { scale: 1.05; animation: drift 8s ease-in-out infinite alternate; } }
  @keyframes drift { from { translate: -11px -6px; } to { translate: 11px 6px; } }

  @media (min-width: 768px) {
    .hero { display: grid; align-items: center; min-height: min(46rem, 100svh); padding-block: 5rem 3rem; }
    .photo { position: absolute; top: 3.5rem; right: 0; width: min(56vw, 900px); height: calc(100% - 3.5rem); margin: 0; }
    /* Sized by the room above and below the words, so they never meet. */
    .corner { --half: min(50svh, 23rem); position: absolute; left: 0; display: block; width: auto; animation: slide-left .9s var(--smooth) .06s both; }
    .top { top: 3.9rem; height: clamp(4rem, var(--half) - 15.9rem, 12.75rem); }
    .bottom { bottom: 1rem; height: clamp(4.5rem, var(--half) - 15.5rem, 9rem); }
    .wrap { position: relative; }
    h1 { font-size: clamp(2.2rem, 4.15vw, 3.75rem); }
    p { max-width: min(30rem, 38vw); }
  }
  @media (min-width: 1024px) { .corner { --half: min(50svh, 38rem); } .hero { min-height: min(76rem, 100svh); padding-block: 3.5rem 5rem; } }
  @media (min-width: 1441px) { h1 { font-size: min(calc((50vw - 172px) / 9.7), 5rem); white-space: nowrap; } p { font-size: 1.22rem; } }
</style>
