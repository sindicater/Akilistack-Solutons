<script>
  // A network cable that crawls in like a snake, plugs into a router and brings the Wi-Fi up.
  // It sits behind the opening words and the drawing, and finds its own way through the space between them.
  import { onMount } from 'svelte'
  import { play } from '../../lib/sound.js'

  export let offline = false // the plan above says the Wi-Fi is cut off

  const STEP = 8 // distance between points along the cable
  const PLUG = 40 // length of the connector
  let layer, guide, body, shade, data, plug, button
  let place = null // where the router stands: { x, y, s }
  let phase = 0 // 0 unplugged, 1 plugged in, 2 Wi-Fi on
  let track = []
  let head = 0
  let frame = 0
  let timers = []
  let busy = false
  $: on = phase === 2 && !offline

  const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t) }

  function measure() {
    const inner = layer.parentElement.closest('.inner')
    const box = inner.getBoundingClientRect()
    const section = inner.parentElement.getBoundingClientRect()
    const words = inner.querySelector('.words').getBoundingClientRect()
    const sheet = inner.querySelector('.sheet').getBoundingClientRect()
    const X = (v) => v - box.left, Y = (v) => v - box.top
    const beside = sheet.left > words.right - 1
    const fold = section.top + innerHeight // on short screens, stay on the first screen if there is room
    const floor = fold - words.bottom > 105 ? Math.min(fold, section.bottom) : section.bottom
    const top = Y(words.bottom), bottom = beside ? Y(floor) : Y(sheet.top) - 12
    const s = Math.min(1.12, Math.max(0.6, (bottom - top - 26) / 132), beside ? words.width / 560 : (box.width - 48) / 430)
    place = { x: X(words.left), y: top + (bottom - top + 126 * s) / 2, s }
    const portX = place.x + 324 * s, portY = place.y - 20 * s
    let d
    if (beside) {
      const lane = X((words.right + sheet.left) / 2) - 5
      const high = Y((section.top + 74 + words.top) / 2)
      const r = Math.min(64, (portY - high) / 3, (lane - portX) / 2)
      d = `M${X(section.left) - 70} ${high}H${lane - r}Q${lane} ${high} ${lane} ${high + r}V${portY - r}Q${lane} ${portY} ${lane - r} ${portY}H${portX}`
    } else {
      const edge = X(section.right) + 70
      d = `M${edge} ${portY - 34 * s}C${edge - 90} ${portY - 34 * s} ${portX + 90} ${portY} ${portX} ${portY}`
    }
    guide.setAttribute('d', d)
    const total = guide.getTotalLength()
    const room = beside ? Math.max(6, Math.min(24, (words.top - section.top - 74) / 4)) : 9
    track = []
    for (let at = 0; ; at = Math.min(total, at + STEP)) {
      const p = guide.getPointAtLength(at), a = guide.getPointAtLength(Math.max(0, at - 2)), b = guide.getPointAtLength(Math.min(total, at + 2))
      const l = Math.hypot(b.x - a.x, b.y - a.y) || 1
      const across = Math.abs(b.x - a.x) / l // wide bends along the page, small ones in the narrow lane
      const wide = b.x > a.x || !beside ? room : 9 // coming back to the router it stays above the floor
      track.push({ at, x: p.x, y: p.y, nx: -(b.y - a.y) / l, ny: (b.x - a.x) / l, bend: (7 + (wide - 7) * across) * (1 - 1.7 * across * Math.abs(b.y - a.y) / l) * smooth(0, 90, total - at - 12) })
      if (at >= total) break
    }
    // Ease from one size of bend to the next.
    const bends = track.map((p) => p.bend)
    track.forEach((p, i) => { const near = bends.slice(Math.max(0, i - 7), i + 8); p.bend = near.reduce((a, b) => a + b, 0) / near.length * smooth(0, 60, total - p.at) })
    track.total = total
  }

  // The cable's shape with its tip `reach` along the track. `life` is how much it still wriggles.
  function draw(reach, time, life) {
    const spot = (at) => {
      const i = Math.min(track.length - 1, Math.max(0, Math.floor(at / STEP)))
      const a = track[i], b = track[Math.min(track.length - 1, i + 1)]
      const f = b.at > a.at ? Math.min(1, Math.max(0, (at - a.at) / (b.at - a.at))) : 0
      const bend = a.bend + (b.bend - a.bend) * f
      const off = bend * (Math.sin(at / 25) + 0.42 * life * Math.sin(at / 17 - time / 130))
      return [a.x + (b.x - a.x) * f + a.nx * off, a.y + (b.y - a.y) * f + a.ny * off]
    }
    const long = PLUG * place.s
    const end = Math.max(0, reach - long)
    let d = ''
    for (let at = 0; at < end; at += STEP) { const [x, y] = spot(at); d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}` }
    const neck = spot(end), tip = spot(reach)
    d += `${d ? 'L' : 'M'}${neck[0].toFixed(1)} ${neck[1].toFixed(1)}`
    for (const p of [body, shade, data]) p.setAttribute('d', d)
    const turn = Math.atan2(tip[1] - neck[1], tip[0] - neck[0]) * 180 / Math.PI
    plug.setAttribute('transform', `translate(${tip[0].toFixed(1)} ${tip[1].toFixed(1)}) rotate(${turn.toFixed(1)}) scale(${place.s})`)
    head = reach
  }

  const later = (fn, ms) => timers.push(setTimeout(fn, ms))
  const rest = () => { cancelAnimationFrame(frame); timers.forEach(clearTimeout); timers = [] }

  function crawl(from = 0) {
    const { total } = track
    const wait = Math.max(from, total - 48 * place.s) // stops just short of the socket, then strikes
    const travel = Math.min(4200, Math.max(1100, (wait - from) * 2.7))
    let began = 0
    const move = (now) => {
      began ||= now
      const t = now - began
      if (t < travel) {
        const u = t / travel
        draw(from + (wait - from) * (u + 0.016 * Math.sin(u * Math.PI * 10)), now, 1)
      } else if (t < travel + 380) draw(wait - 7 * Math.sin((t - travel) / 380 * Math.PI), now, 1)
      else if (t < travel + 500) { const u = (t - travel - 380) / 120; draw(wait + (total - wait) * u * u, now, 1 - u) }
      else {
        draw(total, now, 0)
        busy = false
        phase = 1
        play('cable')
        later(() => { phase = 2; if (!offline) play('up') }, 750)
        return
      }
      frame = requestAnimationFrame(move)
    }
    frame = requestAnimationFrame(move)
  }

  // Pulls the cable out and lets it find its way back.
  function again() {
    if (busy) return
    busy = true
    rest()
    phase = 0
    play('down')
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { later(() => { phase = 2; busy = false }, 500); return }
    const { total } = track, back = Math.max(total * 0.45, total - 520)
    let began = 0
    const pull = (now) => {
      began ||= now
      const u = Math.min(1, (now - began) / 520)
      draw(total + (back - total) * (1 - (1 - u) ** 3), now, u)
      if (u < 1) frame = requestAnimationFrame(pull); else crawl(back)
    }
    frame = requestAnimationFrame(pull)
  }

  onMount(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let started = false
    measure()
    draw(still ? track.total : 0, 0, 0)
    if (still) { phase = 2; started = true }

    const see = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return
      started = busy = true
      later(() => crawl(), 500)
    }, { threshold: 0.3 })
    // Beside the plan the cable comes in at the top; on a phone, wait until the router is in sight.
    see.observe(innerWidth < 1024 ? button : layer)

    // Fonts loading or the window changing size moves everything, so the way through is worked out again.
    let size = ''
    const fit = new ResizeObserver(() => {
      const inner = layer.parentElement.closest('.inner')
      const now = [inner, inner.querySelector('.words')].map((e) => `${e.offsetWidth}x${e.offsetHeight}`).join()
      if (now === size) return
      const part = track.total ? head / track.total : 0
      size = now
      measure()
      draw(part * track.total, 0, 0)
      if (busy && started && head > 0) { rest(); crawl(head) }
    })
    const inner = layer.parentElement.closest('.inner')
    fit.observe(inner)
    fit.observe(inner.querySelector('.words'))
    return () => { rest(); see.disconnect(); fit.disconnect() }
  })
</script>

<div class="layer" class:ready={place} bind:this={layer}>
  <svg aria-hidden="true">
    <path bind:this={guide} class="guide" />
    <g transform={place ? `translate(${place.x} ${place.y}) scale(${place.s})` : undefined} class="kit" class:plugged={phase > 0} class:on class:cut={phase === 2 && offline}>
      {#if on}{#each [0, 1, 2] as i}<circle class="ring" cx="255" cy="-62" r="400" style="animation-delay: {i * 0.7}s" />{/each}{/if}
      <path class="ground" d="M-6 0H330" />
      <!-- Laptop, phone and tablet -->
      <g class="device" style="--d:.25s"><rect class="screen" x="9" y="-43" width="50" height="33" rx="3" /><path d="M0-8H68L63-2H5z" /><path class="signal" d="M27-24a10 10 0 0 1 14 0M30.500-20.500a5 5 0 0 1 7 0M34-17v.1" /></g>
      <g class="device" style="--d:.5s"><rect class="screen" x="88" y="-45" width="25" height="43" rx="5" /><path class="signal" d="M93.500-25a10 10 0 0 1 14 0M97-21.500a5 5 0 0 1 7 0M100.500-18v.1" /></g>
      <g class="device" style="--d:.75s"><rect class="screen" x="131" y="-51" width="38" height="49" rx="5" /><path class="signal" d="M143-28a10 10 0 0 1 14 0M146.500-24.500a5 5 0 0 1 7 0M150-21v.1" /></g>
      <!-- Router -->
      <g class="router">
        <path class="antenna" d="M208-38L199-84M255-38V-90M302-38L311-84" />
        <rect x="190" y="-40" width="130" height="34" rx="7" /><path d="M204-6V0M306-6V0" />
        <rect class="socket" x="312" y="-31" width="12" height="22" rx="2" />
        {#each [0, 1, 2, 3] as i}<circle class="led" cx={208 + i * 14} cy="-23" r="3.500" style="--i:{i}" />{/each}
        <path d="M268-27H298M268-19H298" class="vent" />
      </g>
      <g class="waves">{#each [13, 23, 33] as r, i}<path style="--i:{i}" d="M{255 - r * 0.75} {-93 - r * 0.66}A{r} {r} 0 0 1 {255 + r * 0.75} {-93 - r * 0.66}" />{/each}</g>
    </g>
    <path bind:this={shade} class="shade" style="stroke-width: {11 * (place?.s ?? 1)}" />
    <path bind:this={body} class="cable" style="stroke-width: {7 * (place?.s ?? 1)}" />
    <path bind:this={data} class="data" class:on />
    <!-- RJ45 connector; its tip is at 0,0 and it points right -->
    <g bind:this={plug} class="plug">
      <path class="boot" d="M-46-4.500L-28-8V8L-46 4.500z" />
      <path class="clip" d="M-26-9L-9-13.500L-6-9" />
      <rect class="shell" x="-29" y="-9.500" width="29" height="19" rx="2" />
      <path class="pins" d="M-10-6.500H-1M-10-2.200H-1M-10 2.200H-1M-10 6.500H-1" />
    </g>
  </svg>
  <button type="button" bind:this={button} on:click={again} aria-label="Unplug the router and watch the cable plug itself back in" title="Unplug it"
    style={place ? `left:${place.x + 184 * place.s}px; top:${place.y - 92 * place.s}px; width:${146 * place.s}px; height:${96 * place.s}px` : undefined}></button>
</div>

<style>
  .layer { position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .4s; pointer-events: none; }
  .ready { opacity: 1; }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  path, rect, circle { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .guide { visibility: hidden; }
  button { position: absolute; border-radius: 12px; pointer-events: auto; cursor: pointer; }

  .shade { stroke: #0b2a62; }
  .cable { stroke: #ffd25e; }
  .data { stroke: #fff; stroke-width: 2.5; stroke-dasharray: 10 150; opacity: 0; transition: opacity .4s; }
  .data.on { opacity: 1; animation: flow 1.6s linear infinite; }
  @keyframes flow { to { stroke-dashoffset: -160; } }

  .boot { fill: #ffd25e; stroke: #0b2a62; stroke-width: 1.5; }
  .shell { fill: #dbe8fc; stroke: #0b2a62; stroke-width: 1.5; }
  .clip { fill: #a9c4ee; stroke: #0b2a62; stroke-width: 1.5; }
  .pins { stroke: #c78a12; stroke-width: 2; stroke-linecap: butt; }

  .kit { stroke: #fff; stroke-width: 1.8; }
  .ground { opacity: .35; }
  .router rect { fill: #0f387e; } .router .socket { fill: #0b2a62; }
  .vent { opacity: .45; }
  .antenna { stroke-width: 4; }
  .led { fill: #0b2a62; stroke-width: 1; transition: fill .15s; transition-delay: calc(var(--i) * 150ms); }
  .plugged .led { fill: #8ff0b4; }
  .plugged.on .led:nth-of-type(3) { animation: blink .5s steps(1) infinite; } .plugged.on .led:nth-of-type(4) { animation: blink .8s steps(1) .2s infinite; }
  @keyframes blink { 50% { fill: #1f5a4a; } }
  .cut .led { fill: #ff9a8f; }

  .waves path { stroke: #ffd25e; stroke-width: 3.5; opacity: 0; transition: opacity .3s; }
  .on .waves path { opacity: 1; animation: wave 1.8s infinite; animation-delay: calc(var(--i) * .2s); }
  @keyframes wave { 0%, 100% { opacity: 1; } 55% { opacity: .22; } }
  /* The signal spreads over the page a few times when it comes on, then leaves the page calm. */
  .ring { stroke: #ffd25e; stroke-width: 1.5; vector-effect: non-scaling-stroke; opacity: 0; transform-box: fill-box; transform-origin: center; animation: ring 3.2s cubic-bezier(.2, .5, .5, 1) 2; }
  @keyframes ring { from { transform: scale(.05); opacity: .75; } to { transform: scale(1.7); opacity: 0; } }

  .device { opacity: .6; transition: opacity .35s; }
  .screen { fill: #0f387e; transition: fill .35s; }
  .signal { stroke: #12408f; stroke-width: 2.4; opacity: 0; transition: opacity .25s; }
  .on .device { opacity: 1; transition-delay: var(--d); }
  .on .screen { fill: #ffd25e; transition-delay: var(--d); }
  .on .signal { opacity: 1; transition-delay: var(--d); }
</style>
