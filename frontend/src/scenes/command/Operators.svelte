<svelte:options namespace="svg" />

<script>
  // Three people at the desk, seen from behind. Every few seconds something small happens between them:
  // a look, a nod, a call, or all three at once. Never the same moment twice in a row.
  import { onMount } from 'svelte'

  const seats = [{ x: 790, s: 1, headset: true }, { x: 1050, s: 1.08 }, { x: 1290, s: 0.96, headset: true }]
  // For each person: turn (-1 left, 0 the screens, 1 right), nod (1 is chin down) and call (1 is a hand on the headset).
  let now = seats.map(() => ({ turn: 0, nod: 0, call: 0 }))
  const want = seats.map(() => ({ turn: 0, nod: 0, call: 0 }))
  const speed = seats.map(() => ({ turn: 0, nod: 0, call: 0 }))
  const pull = { turn: 62, nod: 150, call: 70 } // how briskly each movement happens

  // The head as numbers, once from behind and once from the side. Anything between the two is a head part way round.
  const behind = [-22, -92, -23, -104, -31, -113, -33, -126, -36, -144, -36, -160, -28, -174, -20, -185, -10, -188, 0, -188, 10, -188, 20, -185, 28, -174, 33, -167, 35, -158, 35, -150, 35, -143, 34.5, -138, 33, -130, 32, -123, 31, -118, 28, -112, 25, -106, 23, -100, 22, -92]
  const side = [-22, -92, -23, -106, -34, -114, -38, -130, -44, -150, -40, -174, -22, -184, -12, -190, 2, -191, 12, -187, 24, -183, 32, -174, 32, -161, 32, -156, 35, -151, 43, -141, 44, -137, 37, -137, 37, -133, 41, -129, 36, -126, 37, -120, 38, -106, 24, -108, 22, -92]
  const head = (turn) => {
    const t = Math.min(1, Math.abs(turn)), p = behind.map((b, i) => (b + (side[i] - b) * t).toFixed(1))
    let d = `M${p[0]} ${p[1]}`
    for (let i = 2; i < p.length; i += 6) d += `C${p.slice(i, i + 6).join(' ')}`
    return d
  }
  // The headset goes round with the head: one cup comes to the middle and the other passes out of sight.
  const near = (turn) => 39 * Math.cos(Math.min(1, Math.abs(turn)) * 1.4) - 9 * Math.min(1, Math.abs(turn))
  const lean = (p) => `rotate(${(p.nod * 14 * Math.abs(p.turn)).toFixed(2)} 0 -98) translate(0 ${(p.nod * 9 * (1 - Math.abs(p.turn))).toFixed(2)})`
  // One arm, from inside the shoulder to the headset, thinner towards the wrist. Drawn behind the body and head.
  const mix = (a, b, c) => a + (b - a) * c
  const arm = (c) => {
    const shoulder = [-60, 4], elbow = [mix(-66, -112, c), mix(34, -26, c)], wrist = [mix(-58, -56, c), mix(40, -116, c)]
    const edge = (a, b, ra, rb) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = (b[1] - a[1]) / l, y = -(b[0] - a[0]) / l; return [[a[0] + x * ra, a[1] + y * ra], [b[0] + x * rb, b[1] + y * rb], [b[0] - x * rb, b[1] - y * rb], [a[0] - x * ra, a[1] - y * ra]] }
    const f = (p) => p.map((v) => v.toFixed(1)).join(' ')
    const u = edge(shoulder, elbow, 24, 17), w = edge(elbow, wrist, 17, 10)
    return { upper: `M${f(u[0])}L${f(u[1])}L${f(u[2])}L${f(u[3])}z`, lower: `M${f(w[0])}L${f(w[1])}L${f(w[2])}L${f(w[3])}z`, elbow, wrist }
  }

  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0, last = 0, seen = true, gone = false
    const waits = new Set()
    const pause = (ms) => new Promise((done) => { const t = setTimeout(() => { waits.delete(t); done() }, ms); waits.add(t) })
    const some = (a, b) => a + Math.random() * (b - a)

    // Moves everybody towards where they want to be, then stops working until something changes.
    const step = (time) => {
      const dt = Math.min(0.032, Math.max(0, time - last) / 1000 || 0.016)
      last = time
      let busy = false
      now = now.map((p, i) => {
        const q = {}
        for (const k in p) {
          speed[i][k] += ((want[i][k] - p[k]) * pull[k] - speed[i][k] * 2 * Math.sqrt(pull[k]) * 0.92) * dt
          q[k] = p[k] + speed[i][k] * dt
          if (Math.abs(want[i][k] - q[k]) + Math.abs(speed[i][k]) > 0.004) busy = true
          else { q[k] = want[i][k]; speed[i][k] = 0 }
        }
        return q
      })
      frame = busy ? requestAnimationFrame(step) : 0
    }
    const set = (i, change) => { Object.assign(want[i], change); if (!frame) { last = performance.now(); frame = requestAnimationFrame(step) } }
    const look = (i, at) => set(i, { turn: at === null ? 0 : Math.sign(at - i) })
    const nod = async (i, times = 1) => { for (let n = 0; n < times; n++) { set(i, { nod: 1 }); await pause(230); set(i, { nod: 0 }); await pause(270) } }
    const back = async (...who) => { for (const i of who) { look(i, null); await pause(some(90, 320)) } }

    const moments = {
      // Two neighbours catch each other's eye. One nods, the other nods back.
      async pair() {
        const outer = Math.random() < 0.5 ? 0 : 2, [a, b] = Math.random() < 0.5 ? [outer, 1] : [1, outer]
        look(a, b); await pause(some(260, 520)); look(b, a); await pause(some(550, 850))
        await nod(a, Math.random() < 0.4 ? 2 : 1); await pause(120); await nod(b); await pause(some(250, 600)); await back(b, a)
      },
      // The two at the ends look across at each other, behind the one in the middle.
      async across() { look(0, 2); await pause(380); look(2, 0); await pause(700); await nod(2); await nod(0); await pause(350); await back(0, 2) },
      // Somebody looks over for a while before the other one notices.
      async late() {
        const a = Math.random() < 0.5 ? 0 : 2
        look(a, 1); await pause(1500); look(1, a); await pause(500); await nod(1, 2); await back(1, a)
      },
      // The one in the middle checks with both sides, and everybody agrees.
      async all() {
        look(0, 1); await pause(170); look(2, 1); await pause(520)
        look(1, 0); await pause(620); await Promise.all([nod(1), pause(260).then(() => nod(0))])
        look(1, 2); await pause(620); await Promise.all([nod(1), pause(260).then(() => nod(2))])
        look(1, null); await pause(380); await Promise.all([nod(0), nod(1), nod(2)]); await back(2, 0)
      },
      // A call comes in on the headset. The middle one looks over to see if all is well.
      async call() {
        const a = Math.random() < 0.5 ? 0 : 2
        set(a, { call: 1 }); await pause(1000); await nod(a); await pause(500); look(1, a); await pause(500); await nod(a, 2); await pause(300)
        set(a, { call: 0 }); await pause(620); look(a, 1); await pause(560); await nod(a); await nod(1); await back(1, a)
      }
    }
    const direct = async () => {
      let previous = 'none'
      await pause(1300)
      while (!gone) {
        if (seen && !document.hidden) {
          const next = ['pair', 'pair', 'across', 'late', 'all', 'call'].filter((m) => m !== previous)
          previous = previous === 'none' ? 'pair' : next[Math.floor(Math.random() * next.length)]
          await moments[previous]()
        }
        await pause(some(1800, 4200))
      }
    }
    const watch = new IntersectionObserver(([e]) => (seen = e.isIntersecting))
    watch.observe(group)
    direct()
    return () => { gone = true; waits.forEach(clearTimeout); cancelAnimationFrame(frame); watch.disconnect() }
  })
  let group
</script>

<g bind:this={group} class="operators">
  {#each seats as seat, i}
    {@const p = now[i]}
    {@const flip = p.turn < 0 ? -1 : 1}
    {@const cup = near(p.turn)}
    <g transform="translate({seat.x} 742) scale({seat.s})">
      {#if p.call > 0.01}
        {@const a = arm(p.call)}
        <!-- On the side away from the others. The outline goes down first, so the parts join without a seam. -->
        <g transform="scale({i === 0 ? 1 : -1} 1)">
          {#each ['line', 'fill'] as c}
            <g class="arm {c}"><path d={a.upper} /><circle cx={a.elbow[0]} cy={a.elbow[1]} r="17" /><path d={a.lower} /><ellipse cx={a.wrist[0] + 4} cy={a.wrist[1] - 9} rx="12" ry="17" transform="rotate(16 {a.wrist[0]} {a.wrist[1]})" /></g>
          {/each}
        </g>
      {/if}
      <path d="M-92 40C-92-46-58-72-28-82L-24-106H24L28-82C58-72 92-46 92 40z" class="person" />
      <g transform="scale({flip} 1)">
        <g transform={lean(p)}>
          {#if seat.headset}<rect x={-cup - 7} y="-152" width="14" height="30" rx="6" class="set" />{/if}
          <path d={head(p.turn)} class="person" />
          <path d="M-22.500-100H22.500L24-78H-24z" class="neck" />
          {#if seat.headset}
            <path d="M{-cup + 1} -138C{-cup - 1} -206 {cup + 1} -206 {cup - 1} -138" class="band" />
            <rect x={cup - 7 - 3 * Math.abs(p.turn)} y="-152" width={14 + 6 * Math.abs(p.turn)} height="30" rx="6" class="set" />
          {/if}
        </g>
      </g>
    </g>
  {/each}
</g>

<style>
  .person { fill: #02080b; stroke: #2f7f92; stroke-width: 2.5; stroke-opacity: .7; stroke-linejoin: round; }
  .neck { fill: #02080b; }
  .band { fill: none; stroke: #0d3340; stroke-width: 7; }
  .set { fill: #0d3340; }
  .arm { fill: #02080b; }
  .arm.line { stroke: #215c6b; stroke-width: 5; stroke-linejoin: round; }
</style>
