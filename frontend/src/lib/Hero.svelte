<script>
  import { onMount } from 'svelte'

  const photo = '/tech-workspace.webp'
  const desktopSize = { width: 760, height: 700, tip: 35, radius: 40 }
  const mobileSize = { width: 380, height: 560, tip: 72, radius: 28 }

  function makeTriangleCells({ width, height, tip, radius }) {
    const halfWidth = Math.sqrt(3) * radius / 2
    const horizontalStep = Math.sqrt(3) * radius
    const rowStep = radius * 1.5
    const leftEdge = (y) => tip + (width - tip) * Math.abs(y - height / 2) / (height / 2)
    const cells = []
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
        cells.push([Number(x.toFixed(2)), Number(y.toFixed(2))])
      }
      row += 1
    }
    return cells
  }

  const desktopCells = makeTriangleCells(desktopSize)
  const mobileCells = makeTriangleCells(mobileSize)
  const cellPoints = ([x, y], radius) => {
    const halfWidth = Math.sqrt(3) * radius / 2
    return `${x},${y - radius} ${x + halfWidth},${y - radius / 2} ${x + halfWidth},${y + radius / 2} ${x},${y + radius} ${x - halfWidth},${y + radius / 2} ${x - halfWidth},${y - radius / 2}`
  }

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

<section id="home" bind:this={hero} class="hero relative overflow-hidden pt-32 pb-24 transition-colors duration-300 lg:pt-40">
  <div class="hero-glow pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <svg class="hero-image-panel hero-panel-desktop pointer-events-none absolute" viewBox="0 0 760 700" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
    <defs>
      <clipPath id="park-photo-cells">
        {#each desktopCells as cell}<polygon points={cellPoints(cell, desktopSize.radius)} />{/each}
      </clipPath>
    </defs>
    {#each desktopCells as cell}<polygon class="park-cell-base" points={cellPoints(cell, desktopSize.radius)} />{/each}
    <g clip-path="url(#park-photo-cells)"><image class="park-photo depth" href={photo} x="0" y="0" width="760" height="700" preserveAspectRatio="xMidYMid slice" /></g>
    {#each desktopCells as cell}<polygon class="park-hex-grid" points={cellPoints(cell, desktopSize.radius)} />{/each}
  </svg>
  <svg class="hero-image-panel hero-panel-mobile pointer-events-none absolute" viewBox="0 0 380 560" preserveAspectRatio="xMaxYMin meet" aria-hidden="true">
    <defs>
      <clipPath id="park-photo-cells-mobile">
        {#each mobileCells as cell}<polygon points={cellPoints(cell, mobileSize.radius)} />{/each}
      </clipPath>
    </defs>
    {#each mobileCells as cell}<polygon class="park-cell-base" points={cellPoints(cell, mobileSize.radius)} />{/each}
    <image class="park-photo" href={photo} x="0" y="0" width="380" height="560" preserveAspectRatio="xMidYMid slice" clip-path="url(#park-photo-cells-mobile)" />
    {#each mobileCells as cell}<polygon class="park-hex-grid" points={cellPoints(cell, mobileSize.radius)} />{/each}
  </svg>
  <div class="hero-copy-wash pointer-events-none absolute inset-0" aria-hidden="true"></div>
  <svg class="hero-left-patches pointer-events-none absolute" viewBox="0 0 250 760" aria-hidden="true">
    <defs><clipPath id="left-photo-cells">
        <polygon points="35,5 69.64,25 69.64,65 35,85 .36,65 .36,25" />
        <polygon points="69.64,65 104.28,85 104.28,125 69.64,145 35,125 35,85" />
        <polygon points="104.28,125 138.92,145 138.92,185 104.28,205 69.64,185 69.64,145" />
        <polygon points="69.64,555 104.28,575 104.28,615 69.64,635 35,615 35,575" />
        <polygon points="35,615 69.64,635 69.64,675 35,695 .36,675 .36,635" />
        <polygon points="104.28,615 138.92,635 138.92,675 104.28,695 69.64,675 69.64,635" />
    </clipPath></defs>
    <g clip-path="url(#left-photo-cells)"><image class="left-photo depth" href={photo} x="0" y="0" width="250" height="760" preserveAspectRatio="xMidYMid slice" /></g>
    <polygon class="left-hex-outline teal" points="35,5 69.64,25 69.64,65 35,85 .36,65 .36,25" />
    <polygon class="left-hex-outline blue" points="69.64,65 104.28,85 104.28,125 69.64,145 35,125 35,85" />
    <polygon class="left-hex-outline teal" points="104.28,125 138.92,145 138.92,185 104.28,205 69.64,185 69.64,145" />
    <polygon class="left-hex-outline blue" points="69.64,555 104.28,575 104.28,615 69.64,635 35,615 35,575" />
    <polygon class="left-hex-outline teal" points="35,615 69.64,635 69.64,675 35,695 .36,675 .36,635" />
    <polygon class="left-hex-outline blue" points="104.28,615 138.92,635 138.92,675 104.28,695 69.64,675 69.64,635" />
  </svg>

  <div class="classic-section relative z-10 grid items-center">
    <div class="hero-words">
      <span class="eyebrow">Custom software · Cybersecurity · Digital systems</span>
      <h1 class="hero-title" style="--i:1">
        If you can imagine it,<br /><span class="hero-accent">we can build it.</span>
      </h1>
      <p class="hero-tagline mt-4" style="--i:2">Smart thinking · Secure solutions</p>
      <p class="hero-copy mt-5 text-lg leading-relaxed" style="--i:3">
        Akilistack Solutions builds ready-to-use platforms, cybersecurity and bespoke custom systems —
        custom solutions for custom problems — for organisations across Kenya, from national institutions
        to growing enterprises. See a working solution before you commit.
      </p>
      <div class="mt-8 flex flex-wrap gap-4" style="--i:4">
        <a href="#contact" class="classic-btn">Start a project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
        <a href="#services" class="hero-secondary">Explore services</a>
      </div>
      <div class="hero-proof mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm" style="--i:5">
        <span><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Ready-made products</span>
        <span><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Security-first</span>
        <span><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Nairobi-based</span>
      </div>
    </div>

  </div>

</section>
