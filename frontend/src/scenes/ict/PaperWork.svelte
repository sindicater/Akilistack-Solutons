<script>
  // The old way of asking for help, on its way out. When a ticket is fixed its paper is crumpled and thrown in
  // the bin; now and then one misses. Paper planes come in from all
  // sides, but they all end the same way: over the bin they crumple into a ball and drop in.
  import { onMount } from 'svelte'
  import { play } from '../../lib/sound.js'

  const RIM = 76 // height of the bin, before scaling
  const slots = [[-12, -11], [3, -10], [15, -13], [-8, -29], [9, -30], [-14, -45], [3, -47]] // where papers lie in the bin
  const spots = [0.95, 0.5, 0.08] // where papers come to rest on the floor
  let layer, guide
  let place = null // { x, y, s } is the bin; lo and hi are the ends of the free floor
  let papers = []
  let lean = 0
  let routes = {} // the ways the planes fly: { track, flip, speed }
  let planes = []
  let moves = []
  let frame = 0, last = 0, serial = 0, lastToss = 0
  let seen = true, still = false
  let timers = new Set()

  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn() }, ms); timers.add(t) }
  const ease = (v) => { const t = Math.min(1, Math.max(0, v)); return t * t * (3 - 2 * t) }
  const slotAt = (i) => ({ x: place.x + slots[i][0] * place.s, y: place.y + slots[i][1] * place.s })
  const room = () => (place.beside ? 3 : 2) // how many papers the floor takes before somebody tidies up
  const spotAt = (i) => ({ x: place.lo + (place.hi - place.lo) * spots[i], y: place.y - 11 * place.s })
  const paper = (more) => ({ id: ++serial, x: 0, y: 0, turn: Math.random() * 360, ball: 1, spot: -1, slot: -1, ...more })

  function measure() {
    const inner = layer.parentElement
    const box = inner.getBoundingClientRect(), section = inner.parentElement.getBoundingClientRect()
    const words = inner.querySelector('.words').getBoundingClientRect(), desk = inner.querySelector('.desk').getBoundingClientRect()
    const links = [...inner.querySelectorAll('.words a')].map((a) => a.getBoundingClientRect())
    const X = (v) => v - box.left, Y = (v) => v - box.top
    const beside = desk.left > words.right - 1
    const under = Math.max(...links.map((l) => l.bottom)), over = Math.min(...links.map((l) => l.top))
    const follow = (d, speed, flip) => {
      guide.setAttribute('d', d)
      const total = guide.getTotalLength(), track = []
      for (let at = 0; at <= total; at += 6) { const p = guide.getPointAtLength(at); track.push([p.x, p.y]) }
      return { track, speed, flip }
    }
    const west = X(section.left), east = X(section.right)
    if (beside) {
      // The bin stands at the far right, next to the desk. Stay on the first screen when there is room.
      const fold = section.top + innerHeight, end = desk.bottom + 24 < fold ? Math.min(section.bottom, fold) : section.bottom
      const floor = end - Math.max(6, Math.min(20, end - desk.bottom - 28))
      const margin = section.right - desk.right, s = Math.min(1.2, Math.max(0.7, (margin - 12) / 70))
      const x = Math.max(desk.right + 36 * s + 4, Math.min(section.right - 36 * s - 6, desk.right + margin * 0.6)), hi = x - 52 * s
      place = { x: X(x), y: Y(floor), s, hi: X(hi), lo: X(hi - 210), fromX: X(desk.right), fromY: Y(floor) - (RIM + 74) * s, beside }

      const left = X(desk.left), right = X(desk.right), top = Y(desk.top), tall = desk.height
      const width = words.width, start = X(words.left)
      // The desk is glass, so the planes are seen going behind it on their way to the bin.
      const third = [...inner.querySelectorAll('.desk .col')].map((c) => { const q = c.getBoundingClientRect(); return { x: X(q.left + q.width / 2), y: Y(q.top) + 84 } })[2]
      const bx = X(x), by = Y(floor) - (RIM + 70) * s // just above the bin, where they crumple
      // Over the headline, with a loop
      const gap = words.top - section.top - 74, r1 = Math.max(18, Math.min(52, gap / 2 - 18)), y1 = Y(words.top) - 16, x1 = start + width * 0.6
      // Under the buttons, with a smaller loop, then up behind the desk
      const room = floor - under, r2 = Math.max(14, Math.min(38, room / 2 - 18)), y2 = Y(floor) - 14, x2 = start + width * 0.3
      // In from the right, and out of the desk, over the top and down
      const y3 = top + tall * 0.3, r3 = Math.min(32, margin / 2 - 44), x3 = right + margin * 0.5, r4 = Math.min(44, margin * 0.22), x4 = right + margin * 0.52 - r4
      routes = {
        over: follow(`M${west - 50} ${y1 - r1}C${west + 120} ${y1 - r1 * 2} ${x1 - 190} ${y1} ${x1} ${y1}A${r1} ${r1} 0 1 0 ${x1 - 0.1} ${y1}C${x1 + 150} ${y1} ${left - 20} ${y1 + 10} ${left + desk.width * 0.34} ${top + tall * 0.5}S${bx - 170 * s} ${by - 70} ${bx - 26 * s} ${by}`, 360, 1),
        under: follow(`M${west - 50} ${y2 - r2}C${west + 70} ${y2 - r2 * 1.8} ${x2 - 130} ${y2} ${x2} ${y2}A${r2} ${r2} 0 1 0 ${x2 - 0.1} ${y2}C${x2 + 210} ${y2} ${left - 40} ${top + tall * 0.94} ${left + desk.width * 0.3} ${top + tall * 0.78}S${bx - 130 * s} ${by - 110} ${bx - 22 * s} ${by}`, 320, 1),
        right: follow(r3 > 17
          ? `M${east + 50} ${y3 - 84}C${east - 20} ${y3 - 70} ${x3 + 50} ${y3} ${x3} ${y3}A${r3} ${r3} 0 1 1 ${x3 + 0.1} ${y3}C${x3 - 60} ${y3} ${bx + 10} ${(y3 + by) / 2} ${bx + 16 * s} ${by}`
          : `M${east + 50} ${y3 - 130}C${east - 30} ${y3 - 120} ${bx - 30 * s} ${y3 + 10} ${bx + 4 * s} ${by}`, 230, -1),
        away: follow(`M${third.x - 30} ${third.y + 30}C${third.x - 30} ${third.y + 220} ${x4} ${third.y + 200} ${x4} ${third.y + 10}A${r4} ${r4} 0 0 1 ${x4 + 2 * r4} ${third.y + 10}C${x4 + 2 * r4} ${third.y + 90} ${bx + 12 * s} ${by - 90} ${bx + 10 * s} ${by}`, 270, 1)
      }
    } else {
      const lowest = links.reduce((a, b) => (b.bottom > a.bottom + 4 || (Math.abs(b.bottom - a.bottom) <= 4 && b.right > a.right) ? b : a))
      const left = lowest.right + 18, floor = desk.top, s = Math.min(1, Math.max(0.7, (floor - over) / 110))
      const x = words.right - 44 * s, hi = x - 50 * s
      place = { x: X(x), y: Y(floor), s, hi: X(hi), lo: X(Math.max(left, hi - 170)), fromX: X(Math.max(left + 8, hi - 130)), fromY: Y(floor), beside }
      const bx = X(x), by = Y(floor) - (RIM + 34) * s, l = X(left), high = Y((section.top + 74 + words.top) / 2) + 2, up = Y(over), wide = east - west
      const r = Math.min(16, (by - up) / 2 + 6), at = X(Math.max(...links.map((q) => q.right))) + r + 16
      routes = {
        // In from the right, round, and back to the bin
        right: follow(`M${east + 50} ${up - 14}C${east - 10} ${up - 10} ${at + 50} ${up + 2} ${at} ${up + 2}A${r} ${r} 0 0 0 ${at} ${up + 2 + 2 * r}C${at + 20} ${up + 2 + 2 * r} ${bx - 34 * s} ${by - 22} ${bx - 14 * s} ${by}`, 190, 0),
        // Up from the desk and over
        away: follow(`M${l + 14} ${Y(floor) + 34}C${l + 16} ${by} ${l + 34} ${up + 16} ${(l + bx) / 2 + 8} ${up + 10}S${bx - 20 * s} ${by - 20} ${bx - 12 * s} ${by}`, 180, 1),
        // Across under the menu, out of the picture, and back in beside the bin
        over: follow(`M${west - 50} ${high - 6}C${west + wide * 0.3} ${high - 16} ${west + wide * 0.35} ${high + 12} ${west + wide * 0.6} ${high + 4}S${east - 10} ${high - 8} ${east + 50} ${high + 10}S${east + 80} ${up - 60} ${east + 34} ${up - 20}S${bx + 26 * s} ${by - 40} ${bx + 12 * s} ${by}`, 260, 0)
      }
    }
  }

  // Everything goes to where it was heading, at rest.
  function settle() {
    cancelAnimationFrame(frame)
    frame = 0; moves = []; planes = []; lean = 0
    papers = papers.filter((p) => p.slot >= 0 || p.spot >= 0).map((p) => ({ ...p, ball: 1, ...(p.slot >= 0 ? slotAt(p.slot) : spotAt(p.spot)) }))
  }

  function step(now) {
    const dt = Math.min(0.034, Math.max(0, now - last) / 1000) // the first frame can be stamped before the start
    last = now
    const current = moves
    moves = [] // a move that ends may start the next one
    moves = current.filter((move) => !move(dt)).concat(moves)
    papers = papers
    planes = planes
    frame = moves.length ? requestAnimationFrame(step) : 0
  }
  function run(move) {
    moves.push(move)
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(step) }
  }

  // A throw from where the paper is to a point, going `high` above the higher of the two.
  function arc(p, to, high, done) {
    const g = 1500 * place.s, from = { x: p.x, y: p.y }, top = Math.min(from.y, to.y) - high * place.s
    const up = Math.sqrt((2 * (from.y - top)) / g), time = up + Math.sqrt((2 * (to.y - top)) / g)
    const spin = (to.x > from.x ? 1 : -1) * 420
    let t = 0
    return (dt) => {
      t = Math.min(time, t + dt)
      p.x = from.x + (to.x - from.x) * (1 - (1 - t / time) ** 1.35)
      p.y = top + (g * (t - up) ** 2) / 2
      p.turn += spin * dt
      if (t < time) return false
      done()
      return true
    }
  }
  function wobble(size) {
    let t = 0
    run((dt) => { t += dt; lean = t > 0.6 ? 0 : size * Math.exp(-7 * t) * Math.sin(t * 34); return t > 0.6 })
  }
  function bin(p, high) {
    const inside = papers.filter((q) => q.slot >= 0)
    const slot = inside.length < slots.length ? slots.findIndex((_, i) => !inside.some((q) => q.slot === i)) : 5 + (serial % 2)
    p.spot = -1; p.slot = slot
    run(arc(p, slotAt(slot), high, () => {
      papers = papers.filter((q) => q === p || q.slot !== slot) // a full bin: the new one takes the place of an old one
      wobble(2.6)
    }))
  }
  // Off the rim, down to the floor, two small bounces and a roll.
  function miss(p, spot) {
    p.spot = spot
    run(arc(p, { x: place.x - 34 * place.s, y: place.y - (RIM + 9) * place.s }, 46, () => {
      wobble(-2)
      const from = p.x, to = spotAt(spot), g = 1500 * place.s
      let t = 0, speed = -230 * place.s
      run((dt) => {
        t = Math.min(1.5, t + dt)
        const x = from + (to.x - from) * (1 - (1 - t / 1.5) ** 2.4)
        p.turn += ((x - p.x) / (11 * place.s)) * 57
        p.x = x
        speed += g * dt; p.y += speed * dt
        if (p.y > to.y) { p.y = to.y; speed = speed > 90 ? speed * -0.42 : 0 }
        if (t < 1.5) return false
        p.y = to.y
        return true
      })
    }))
  }

  function toss(asked = false) {
    if (!place) return
    lastToss = performance.now()
    const free = spots.findIndex((_, i) => i < room() && !papers.some((q) => q.spot === i))
    if (still) { const i = slots.findIndex((_, k) => !papers.some((q) => q.slot === k)); if (i >= 0) papers = [...papers, paper({ slot: i, ...slotAt(i) })]; return }
    const p = paper({ ball: 0, turn: place.beside ? 12 : 8, x: place.fromX, y: place.fromY })
    papers = [...papers, p]
    // The sheet slides out from behind the desk, is crumpled, and goes.
    const out = 30 * place.s, slide = asked ? 0.2 : 0.45
    let t = 0
    run((dt) => {
      t += dt
      const o = -46 + (out + 46) * ease(t / slide)
      p.show = Math.min(1, t / (slide * 0.5))
      if (place.beside) p.x = place.fromX + o
      else p.y = place.fromY - o
      p.ball = ease((t - slide) / 0.17)
      if (t < slide + 0.17) return false
      if (free >= 0 && !asked && Math.random() < 0.4) miss(p, free)
      else bin(p, 58)
      return true
    })
  }
  // Picking up after ourselves: the paper that has been on the floor longest hops into the bin.
  function tidy() {
    const p = papers.find((q) => q.spot >= 0 && q.ball === 1)
    if (p && !moves.length) bin(p, 34)
  }

  function fly(name) {
    const { track, flip, speed } = routes[name], pace = speed * (0.92 + Math.random() * 0.2)
    const p = { id: ++serial, name, x: -99, y: -99, turn: 0, flip, size: 0.86 + Math.random() * 0.2, show: 0, ball: 0, trail: ['', '', ''] }
    planes = [...planes, p]
    const line = (from, to) => (to > from ? 'M' + track.slice(from, to + 1).map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') : '')
    let at = 0
    run((dt) => {
      const i = Math.min(track.length - 2, Math.floor(at)), [ax, ay] = track[i], [bx, by] = track[i + 1], part = at - i
      const angle = Math.atan2(by - ay, bx - ax)
      p.x = ax + (bx - ax) * part; p.y = ay + (by - ay) * part; p.turn = (angle * 180) / Math.PI
      if (!flip) p.flip = Math.cos(angle) // it banks as it goes round, so it is never upside down
      p.show = Math.min(1, (at + 1) / 8)
      p.ball = ease((at - track.length + 11) / 10) // crumples on the last bit of the way
      // The dashes stay where they were drawn; only the ends of the trail move.
      const back = (n) => Math.max(0, Math.ceil((i - n) / 2) * 2)
      p.trail = [line(back(18), back(4)), line(back(32), back(18)), line(back(48), back(32))]
      at += (pace * (1 + 0.3 * Math.sin(angle)) * (1 - 0.5 * p.ball) * dt) / 6 // slower going up, faster coming down
      if (at < track.length - 1) return false
      p.gone = true
      const crumpled = paper({ x: p.x, y: p.y, turn: p.turn })
      papers = [...papers, crumpled]
      bin(crumpled, 4)
      const rest = p.trail
      let t = 0
      run((d) => {
        t += d
        p.trail = t < 0.12 ? rest : t < 0.24 ? ['', rest[1], rest[2]] : ['', '', rest[2]]
        if (t < 0.36) return false
        planes = planes.filter((q) => q !== p)
        return true
      })
      return true
    })
  }
  // Which planes are in the air together. Their ways do not cross.
  const groups = { true: [['over', 'right', 'under'], ['under', 'away'], ['over', 'right'], ['over', 'under', 'away'], ['right', 'under']], false: [['right', 'over'], ['away', 'over']] }
  let turn = 0
  function launch() {
    const set = groups[place.beside], group = set[turn++ % set.length]
    if (turn > 1 && Math.random() < 0.3) turn++
    group.forEach((name, i) => later(() => seen && !document.hidden && fly(name), i * (450 + Math.random() * 450)))
  }

  /** The desk calls this when a ticket is fixed. */
  export function fixed() {
    if (still || !seen || document.hidden || performance.now() - lastToss < 4200) return
    if (papers.filter((p) => p.spot >= 0).length >= room()) { lastToss = performance.now(); tidy() } else toss()
  }
  function click() { play('paper'); wobble(3); toss(true) }

  onMount(() => {
    still = matchMedia('(prefers-reduced-motion: reduce)').matches
    measure()
    papers = [0, 1, 2, 3].map((slot) => paper({ slot, ...slotAt(slot) })).concat([0, 1].map((spot) => paper({ spot, ...spotAt(spot) })))
    const round = () => { if (seen && !document.hidden && !planes.length) launch(); later(round, 7500 + Math.random() * 2500) }
    if (!still) later(round, 900)
    const see = new IntersectionObserver(([e]) => (seen = e.isIntersecting))
    see.observe(layer.querySelector('button'))
    see.observe(layer)
    const inner = layer.parentElement, words = inner.querySelector('.words')
    let size = ''
    const fit = new ResizeObserver(() => {
      const now = `${inner.offsetWidth}x${inner.offsetHeight}/${words.offsetWidth}x${words.offsetHeight}/${innerHeight}`
      if (now === size) return
      size = now
      measure()
      settle()
    })
    fit.observe(inner)
    fit.observe(words)
    return () => { cancelAnimationFrame(frame); timers.forEach(clearTimeout); see.disconnect(); fit.disconnect() }
  })
</script>

<div class="layer" class:ready={place} bind:this={layer}>
  <svg aria-hidden="true">
    <path bind:this={guide} class="guide" />
    {#each planes as p (p.id)}
      {#each p.trail as d, i}<path {d} class="trail" style="opacity:{[0.6, 0.38, 0.18][i]}" />{/each}
      {#if !p.gone}
        <g transform="translate({p.x} {p.y}) rotate({p.turn}) scale({p.size * (1 - 0.6 * p.ball)} {p.size * p.flip * (1 - 0.35 * p.ball)})" opacity={p.show * (1 - p.ball ** 3)} class="sheet">
          <path d="M27 0L-15 11L-9 1z" class="dim" /><path d="M27 0L-22-15L-9 1z" /><path d="M27 0L-9 1L-15 11L-12.500 1.500L-22-15z" class="none" />
        </g>
        {#if p.ball > 0}<g transform="translate({p.x} {p.y}) rotate({p.turn}) scale({place.s * (0.5 + p.ball * 0.5)})" opacity={Math.min(1, p.ball * 1.7)} class="sheet"><path d="M-10-4L-6-10L1-11L7-9L11-3L10 4L6 10L-1 11L-8 8L-11 2z" /><path d="M-10-4L-2-3L1-11M-2-3L4 2L11-3M4 2L6 10M4 2L-4 5L-2-3M-4 5L-8 8M-4 5L-11 2" class="crease" /></g>{/if}
      {/if}
    {/each}
    {#if place}
      {#if place.beside}<path class="floor" d="M{place.lo - 14} {place.y}H{place.x + 44 * place.s}" />{/if}
      <g transform="translate({place.x} {place.y}) rotate({lean}) scale({place.s})"><ellipse cy="-76" rx="32" ry="6.500" class="back" /></g>
      {#each papers as p (p.id)}
        <g transform="translate({p.x} {p.y}) rotate({p.turn}) scale({place.s})" opacity={p.show ?? 1} class="sheet">
          {#if p.ball < 1}<g opacity={1 - p.ball * p.ball} transform="scale({1 - p.ball * 0.5} {1 - p.ball * 0.6})"><rect x="-11" y="-14" width="22" height="28" rx="1.500" /><path d="M-6-7H6M-6-1H6M-6 5H2" class="crease" /></g>{/if}
          {#if p.ball > 0}
            <g opacity={Math.min(1, p.ball * 1.6)} transform="scale({0.55 + p.ball * 0.45})">
              <path d="M-10-4L-6-10L1-11L7-9L11-3L10 4L6 10L-1 11L-8 8L-11 2z" /><path d="M-10-4L-2-3L1-11M-2-3L4 2L11-3M4 2L6 10M4 2L-4 5L-2-3M-4 5L-8 8M-4 5L-11 2" class="crease" />
            </g>
          {/if}
        </g>
      {/each}
      <!-- Wire bin, seen through -->
      <g transform="translate({place.x} {place.y}) rotate({lean}) scale({place.s})" class="wire">
        <path d="M-32-76L-24-2Q0 3 24-2L32-76Q0-63-32-76z" class="glass" />
        <path d="M-24-69.500L-18 0M-15-67.500L-11 .5M-5-66.500L-4 1M5-66.500L4 1M15-67.500L11 .5M24-69.500L18 0M-29.500-52Q0-43 29.500-52M-27-28Q0-20 27-28" class="mesh" />
        <path d="M-32-76L-24-2Q0 3 24-2L32-76" /><path d="M-32-76A32 6.500 0 0 0 32-76" class="rim" />
      </g>
    {/if}
  </svg>
  <button type="button" on:click={click} aria-label="Throw a paper in the bin" title="Throw one in"
    style={place ? `left:${place.x - 36 * place.s}px; top:${place.y - 86 * place.s}px; width:${72 * place.s}px; height:${88 * place.s}px` : undefined}></button>
</div>

<style>
  .layer { position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .3s; pointer-events: none; }
  .ready { opacity: 1; }
  svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  path, ellipse { fill: none; stroke-linecap: round; stroke-linejoin: round; }
  .guide { visibility: hidden; }
  button { position: absolute; border-radius: 12px; pointer-events: auto; cursor: pointer; }
  .trail { stroke: #1d1a10; stroke-width: 1.8; stroke-dasharray: 5 7; }
  .floor { stroke: #8a6a00; stroke-width: 1.5; opacity: .45; }
  .sheet path, .sheet rect { fill: #fffdf2; stroke: #1d1a10; stroke-width: 1.5; stroke-linejoin: round; }
  .sheet .dim { fill: #e6d9a4; } .sheet .none { fill: none; }
  .sheet .crease { fill: none; stroke: #b3a26a; stroke-width: 1.1; }
  .back { fill: #8a6a00; fill-opacity: .4; stroke: #1d1a10; stroke-width: 2; }
  .wire { stroke: #1d1a10; stroke-width: 2.4; }
  .glass { fill: #1d1a10; fill-opacity: .14; stroke: none; }
  .mesh { stroke-width: 1.1; opacity: .7; }
  .rim { stroke-width: 3.4; }
</style>
