// The light-up keyboard on the home page, drawn on one canvas with its own small 3D camera.
// The keys sit in half circles around one big Enter key, rising towards the outside like seats in a stadium.
// Positions are in key widths from the middle of the front edge: x runs right, y towards the viewer, z up.

// The top row is the six services. `words` are what a visitor may type to open the page.
export const topKeys = [
  { slug: 'ict-service-management', label: 'Support', icon: '\uf590', c: [255, 206, 61], ink: '#8a5a00', line: 'Every request gets an owner', words: 'support ict helpdesk help desk ticket tickets it' },
  { slug: 'cybersecurity', label: 'Security', icon: '\uf3ed', c: [255, 122, 92], ink: '#bb3a17', line: 'We find the gap before they do', words: 'security cyber cybersecurity hacker hack firewall' },
  { slug: 'workflows', label: 'Workflows', icon: '\uf542', c: [255, 140, 198], ink: '#a82a72', line: 'Your steps, in one system', words: 'workflows workflow system systems health school engineering delivery' },
  { slug: 'network', label: 'Networks', icon: '\uf6ff', c: [96, 165, 255], ink: '#1d5fd0', line: 'Seen before the phone rings', words: 'networks network wifi internet cabling server servers' },
  { slug: 'software', label: 'Software', icon: '\uf121', c: [150, 226, 96], ink: '#2f7a12', line: 'Web, mobile and desktop apps', words: 'software app apps web website mobile desktop code' },
  { slug: 'command-centre', label: 'Reports', icon: '\uf201', c: [72, 217, 235], ink: '#04738a', line: 'The whole picture in one room', words: 'reports report dashboard dashboards data command' }
]
const TEAL = [19, 200, 186]
const BLUE = [62, 126, 255]

const rows = [
  [...topKeys.map((service) => ({ w: 2.5, service }))],
  [...'`1234567890-='.split('').map((k) => ({ k })), { k: 'Backspace', t: 'delete', w: 2 }],
  [{ k: 'Tab', t: 'tab', w: 1.5 }, ...'qwertyuiop[]'.split('').map((k) => ({ k })), { k: '\\', w: 1.5 }],
  [{ k: 'CapsLock', t: 'caps', w: 1.6 }, ...'asdfghjkl;\''.split('').map((k) => ({ k }))],
  [{ k: 'Shift', t: 'shift', w: 2.25 }, ...'zxcvbnm,./'.split('').map((k) => ({ k })), { k: 'ShiftRight', t: 'shift', w: 2.25 }],
  [{ k: 'Control', t: 'ctrl', w: 1.25 }, { k: 'Meta', t: 'fn', w: 1.25 }, { k: 'Alt', t: 'alt', w: 1.25 }, { k: ' ', t: 'akilistack solutions', w: 6.25 }, { k: 'AltGraph', t: 'alt', w: 1.25 }, { k: 'ArrowLeft', t: '‹', w: 1.25 }, { k: 'ArrowRight', t: '›', w: 1.25 }]
]
// Inner and outer edge of each half circle, in the same order as the rows.
const rings = [[8.2, 10.4], [7.1, 8.15], [6.05, 7.1], [5, 6.05], [3.95, 5], [2.8, 3.95]]
const CORE = 2.65, RIM = 10.65
const rise = (r) => Math.max(0, r - CORE) * 0.2
const at = (r, a) => [r * Math.cos(a), -r * Math.sin(a)]

// The outline of a key, clockwise from its far left corner. `inset` narrows it for the top of the cap.
function outline({ r0, r1, a0, a1 }, side, back, front) {
  const steps = Math.max(1, Math.ceil((a0 - a1) / 0.17)), far = [], near = []
  for (let i = 0; i <= steps; i++) {
    const turn = (r) => a0 - side / r - ((a0 - a1 - (2 * side) / r) * i) / steps
    far.push(at(r1 - back, turn(r1)))
    if (r0) near.unshift(at(r0 + front, turn(r0)))
  }
  return [...far, ...near]
}

function makeKeys() {
  const keys = []
  const add = (key) => {
    const a = (key.a0 + key.a1) / 2, r = key.r0 ? (key.r0 + key.r1) / 2 : CORE * 0.46
    const [cx, cy] = at(r, a)
    const base = outline(key, 0.05, 0.05, 0.05), top = outline(key, 0.17, 0.12, 0.2)
    if (!key.r0) for (const p of top) p[1] -= 0.14
    // Sides that face the viewer are lighter.
    const shades = base.map((p, i) => { const q = base[(i + 1) % base.length], x = q[0] - p[0], y = q[1] - p[1]; return 0.47 - (0.12 * x + 0.06 * y) / (Math.hypot(x, y) || 1) })
    keys.push({ ...key, r, a, cx, cy, base, top, shades, ground: rise(key.r0), turn: (Math.PI / 2 - a) * (key.service ? 0.42 : 0.62), z: 0, p: 0, down: 0, seed: Math.random(), seed2: Math.random() })
  }
  rows.forEach((row, n) => {
    const total = row.reduce((sum, { w = 1 }) => sum + w, 0)
    let a = Math.PI
    for (const { w = 1, ...key } of row) {
      const next = a - (Math.PI * w) / total
      add({ ...key, a0: a, a1: next, r0: rings[n][0], r1: rings[n][1] })
      a = next
    }
  })
  add({ k: 'Enter', t: 'enter', core: true, a0: Math.PI, a1: 0, r0: 0, r1: CORE })
  return keys
}

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`
const clamp = (v) => Math.max(0, Math.min(1, v))
const settle = (t) => { const u = clamp(t); return 1 + 2.1 * (u - 1) ** 3 + 1.1 * (u - 1) ** 2 } // lands with a small overshoot

export function mountKeyboard(canvas, { calm, sound, open }) {
  const ctx = canvas.getContext('2d')
  const keys = makeKeys()
  const find = (k) => keys.find((q) => q.k === k)
  const icons = document.createElement('i')
  icons.className = 'fa-solid'; icons.style.cssText = 'position:absolute;visibility:hidden'
  document.body.append(icons)
  const iconFont = getComputedStyle(icons).fontFamily
  icons.remove()

  let W = 0, H = 0, dpr = 1, wide = true, S = 50, ox = 0, oy = 0
  let word = { x: 0, y: 0, max: 0, size: 0 }
  let yaw = -0.05, tilt = 0.95, aimX = 0, aimY = 0, leanX = 0, leanY = 0
  let dark = false
  let born = 0, now = 0, last = 0, frame = 0, seen = false, slow = 0, level = 0
  let ripples = [], bits = [], letters = []
  let colour = TEAL, ink = '#0c7c75', line = '', lineAt = 0
  let hover = null, scatter = 0, shake = 0
  let cam = {}, rest = 0

  function resize() {
    const r = canvas.getBoundingClientRect()
    W = r.width; H = r.height
    dpr = Math.min(window.devicePixelRatio || 1, [2, 1, 0.75, 0.75][level])
    canvas.width = W * dpr; canvas.height = H * dpr
    wide = window.innerWidth >= 1024
    const page = wide ? W / 0.6 : W // on wide screens the canvas covers the right 60% of the page
    S = (wide ? Math.min(page * 0.51, H * 0.98, 1060) : Math.min(W * 0.91, 760)) / 23
    ox = page * (wide ? 0.324 : 0.5); oy = H * (wide ? 0.575 : 0.6)
    word = wide ? { x: page * 0.335, y: H * 0.185, max: page * 0.44, size: Math.min(92, page * 0.058) } : { x: W / 2, y: H * 0.12, max: W * 0.9, size: Math.min(64, W * 0.135) }
    wake()
  }

  function aimCamera() {
    const a = yaw + leanX * 0.13, e = tilt - leanY * 0.1
    cam = { ca: Math.cos(a), sa: Math.sin(a), ce: Math.cos(e), se: Math.sin(e) }
  }
  function project(x, y, z) {
    const u = x, v = y + 5
    const X = u * cam.ca - v * cam.sa, Y = u * cam.sa + v * cam.ca
    const f = 36 / (36 - (Y * cam.ce + z * cam.se))
    return [ox + X * S * f, oy + (Y * cam.se - z * cam.ce) * S * f, f]
  }
  const shape = (pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath() }
  // Filling and stroking in one colour with round joins gives soft corners.
  const solid = (pts, fill, round) => { shape(pts); ctx.fillStyle = ctx.strokeStyle = fill; ctx.lineWidth = round; ctx.fill(); ctx.stroke() }
  const facing = (p) => { let s = 0; for (let i = 0; i < 4; i++) { const q = p[(i + 1) % 4]; s += p[i][0] * q[1] - q[0] * p[i][1] } return s > 0 }

  // ---- What happens when a key goes down
  function ripple(x, y, c, power = 1) { ripples.push({ x, y, c, power, t: now }); if (ripples.length > 14) ripples.shift() }
  function hit(key, ms = 95) {
    if (!key) return
    key.down = now + ms / 1000
    key.flash = now; key.tint = key.service?.c ?? colour
    ripple(key.cx, key.cy, key.tint, key.k === 'Enter' ? 1 : 0.45)
    wake()
  }
  function addLetter(ch) {
    const key = find(ch.toLowerCase()) ?? find(' ')
    const [x, y] = project(key.cx, key.cy, key.ground + 1)
    letters.push({ ch: ch.toUpperCase(), x, y, s: calm ? 1 : 0.35, a: 0, r: calm ? 0 : (Math.random() - 0.5) * 2 })
  }
  function burst() {
    if (!calm) for (const l of letters) if (l.ch !== ' ') bits.push({ ...l, vx: (Math.random() - 0.5) * 460, vy: -120 - Math.random() * 300, vr: (Math.random() - 0.5) * 9, a: 1, size: fit(), ink: dark ? rgb(colour) : ink })
    letters = []; line = ''
  }
  function theme(service) { colour = service?.c ?? TEAL; ink = service?.ink ?? '#0c7c75' }
  const text = () => letters.map((l) => l.ch).join('').toLowerCase().trim()
  const match = (t) => topKeys.find((s) => t && (s.words.split(' ').includes(t) || s.label.toLowerCase() === t))
  function say(t) { line = t; lineAt = now }
  function fanfare() {
    ripple(0, 0, colour, 2.6); shake = 1
    if (!calm) for (let i = 0; i < 34; i++) { const [x, y] = project(...at(2 + Math.random() * 8, Math.random() * Math.PI), 1.5); bits.push({ x, y, vx: (Math.random() - 0.5) * 200, vy: -260 - Math.random() * 420, r: 0, vr: 0, a: 1, dot: 1.5 + Math.random() * 3, ink: rgb(mix(colour, BLUE, Math.random() * 0.5)) }) }
  }

  // ---- The keyboard types by itself until somebody takes over
  let show = 0, stage = 'wait', due = 1.35, taken = false, leaving = false
  function demo() {
    if (taken) { if (now < due) return; taken = false; burst(); stage = 'wait'; due = now + 0.5; return }
    if (now < due) return
    const s = topKeys[show]
    const full = s.label
    if (stage === 'wait') { theme(s); stage = 'type' }
    if (stage === 'type') {
      const ch = full[letters.length]
      if (ch) { addLetter(ch); hit(find(ch.toLowerCase())); due = now + 0.085 + Math.random() * 0.06; return }
      stage = 'enter'; due = now + 0.22
    } else if (stage === 'enter') { hit(find('Enter')); hit(keys[show], 420); fanfare(); say(s.line); stage = 'hold'; due = now + 2.6 }
    else { burst(); show = (show + 1) % topKeys.length; stage = 'wait'; due = now + 0.4 }
  }
  function takeOver() {
    if (!taken) { burst(); theme(null) }
    taken = true; due = now + 9
  }
  function go(service) {
    if (leaving) return
    leaving = true
    theme(service); fanfare(); say(service.line)
    setTimeout(() => open(service.slug), calm ? 0 : 480)
  }
  // Returns true when the key was used here, so the page should not also act on it.
  function type(k) {
    if (leaving) return false
    now = performance.now() / 1000 - born
    const key = find(k.length === 1 ? k.toLowerCase() : k)
    if (!key) return false
    if (k.length === 1 && !(k === ' ' && !(taken && letters.length))) {
      takeOver(); sound('key')
      if (letters.length < 20) addLetter(k)
      const s = match(text()); theme(s)
      if (s) say(`Press Enter to open ${s.label}`); else line = ''
      hit(key); return true
    }
    if (k === 'Backspace' && taken) { due = now + 9; sound('key'); hit(key); letters.pop(); const s = match(text()); theme(s); if (s) say(`Press Enter to open ${s.label}`); else line = ''; return true }
    if (k === 'Enter' && taken && text()) {
      due = now + 6; sound('enter'); hit(key)
      const s = match(text())
      if (s) go(s); else { fanfare(); say('If you can imagine it, we can build it.') }
      return true
    }
    if (k !== ' ' && k !== 'Enter') hit(key)
    return false
  }

  // ---- Drawing
  const fit = () => {
    ctx.font = `800 ${word.size}px "Inter Variable", Inter, sans-serif`
    const w = letters.reduce((n, l) => n + ctx.measureText(l.ch).width, 0)
    return w > word.max ? (word.size * word.max) / w : word.size
  }

  const arc = (r, z) => Array.from({ length: 29 }, (_, i) => project(...at(r, Math.PI * (1 - i / 28)), z))
  function drawBoard() {
    const lift = scatter * -1.5, high = rise(RIM) - 0.05 + lift, low = lift - 0.85, edge = 0.28
    const rim = arc(RIM, high), foot = arc(RIM, low)
    const lip = [[RIM, high], [CORE, lift - 0.05], [-CORE, lift - 0.05], [-RIM, high]].map(([x, z]) => project(x, edge, z))
    const sole = [project(-RIM, edge, low), project(RIM, edge, low)]
    const [gx, gy] = project(0, -4, -1)
    // Coloured light spilling onto the desk
    ctx.save(); ctx.translate(gx, gy + S * 1.2); ctx.scale(1, 0.6)
    const g = ctx.createRadialGradient(0, 0, S * 3, 0, 0, S * 13.5)
    g.addColorStop(0, rgb(glow, dark ? 0.5 : 0.42)); g.addColorStop(0.6, rgb(glow, dark ? 0.18 : 0.15)); g.addColorStop(1, rgb(glow, 0))
    ctx.fillStyle = g; ctx.fillRect(-S * 13.5, -S * 13.5, S * 27, S * 27); ctx.restore()
    const wall = dark ? '#0d2119' : '#0c274d'
    for (let i = 0; i < 28; i++) { const q = [foot[i], foot[i + 1], rim[i + 1], rim[i]]; if (facing(q)) solid(q, wall, S * 0.1) }
    solid([...rim, ...lip], dark ? '#0a1a14' : '#0a2143', S * 0.3)
    solid([...lip, ...sole], wall, S * 0.3)
    // Strips of light around the outside and along the front
    if (dark) ctx.globalCompositeOperation = 'lighter'
    ctx.lineCap = 'round'
    const front = [project(-RIM + 0.4, edge, low + 0.32), project(RIM - 0.4, edge, low + 0.32)]
    for (const path of [rim, front]) for (const [a, w] of [[0.22, 0.42], [1, 0.09]]) {
      ctx.strokeStyle = rgb(mix(glow, [255, 255, 255], a === 1 ? 0.25 : 0), a); ctx.lineWidth = S * w
      ctx.beginPath(); path.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke()
    }
    ctx.globalCompositeOperation = 'source-over'
  }

  function lightKeys(dt) {
    ripples = ripples.filter((r) => now - r.t < 1.5)
    for (const k of keys) {
      const w = 0.5 + 0.5 * Math.sin(now * 2 - k.r * 0.75 + k.a)
      let c = mix(TEAL, BLUE, 0.5 + 0.5 * Math.sin(now * 0.8 + k.a * 1.6)), l = 0.2 + 0.4 * w, up = 0
      for (const r of ripples) {
        const age = now - r.t, d = Math.hypot(k.cx - r.x, (k.cy - r.y) * 1.1) - age * 13
        const h = Math.exp(-d * d * 0.7) * Math.max(0, 1 - age / 1.5) * r.power
        if (h > 0.02) { c = mix(c, r.c, clamp(h * 1.6)); l += h; up += h * 0.32 }
      }
      const flash = k.flash === undefined ? 0 : Math.max(0, 1 - (now - k.flash) / 0.6)
      if (flash) { c = mix(c, k.tint, flash); l += flash }
      if (k === hover) { l = 1; up += 0.14 }
      k.c = c; k.l = Math.min(1, l); k.flashNow = flash
      k.p += ((k.down > now || k.held ? 1 : 0) - k.p) * Math.min(1, dt * 34)
      const came = calm ? 1 : settle((now - 0.08 - (Math.PI - k.a) * 0.13 - (k.r / RIM) * 0.12 - k.seed * 0.12) / 0.5)
      k.in = clamp(came * 1.6)
      k.z = (1 - came) * 9 + (calm ? 0 : up) - k.p * 0.3 + scatter * (1.5 + k.seed * 8)
      k.dx = scatter * (k.seed2 - 0.5) * 7; k.dy = scatter * (k.seed - 0.5) * 4
    }
  }

  // Each key's lettering is drawn once and reused, because slanted text is slow to draw.
  const legends = new Map()
  function legend(k) {
    if (legends.has(k)) return legends.get(k)
    const w = k.k === ' ' ? 340 : k.t || k.service ? 260 : 80, tall = k.service ? 150 : 70, art = document.createElement('canvas'), g = art.getContext('2d')
    art.width = w * 2; art.height = tall * 2; g.scale(2, 2); g.translate(w / 2, tall / 2)
    g.textAlign = 'center'; g.textBaseline = 'middle'
    if (k.service) {
      g.fillStyle = '#0a1a2c'
      g.font = `900 58px ${iconFont}`; g.fillText(k.service.icon, 0, -26)
      g.font = '800 37px "Inter Variable", sans-serif'; g.fillText(k.service.label, 0, 38)
    } else {
      const s = k.t ?? k.k.toUpperCase()
      g.fillStyle = k.core ? '#06202a' : '#e6f6ff'
      g.font = `${k.t && !k.core ? 600 : 800} ${k.core ? 62 : k.t && k.t.length > 1 ? 30 : 50}px "Inter Variable", sans-serif`; g.fillText(s, 0, 2)
    }
    legends.set(k, { art, w, tall })
    return legends.get(k)
  }

  function drawKey(k) {
    if (k.in <= 0) return
    ctx.globalAlpha = k.in * (1 - scatter * 0.75)
    const { dx, dy } = k
    const h = 0.52 + k.z + k.ground, foot = Math.max(0, k.z) + k.ground
    const b = k.base.map(([x, y]) => project(x + dx, y + dy, foot)), t = k.top.map(([x, y]) => project(x + dx, y + dy, h))
    const own = k.service?.c ?? (k.core ? glow : null)
    const cap = dark ? [30, 56, 46] : [27, 58, 104]
    const face = own ? mix(own, [255, 255, 255], k === hover ? 0.35 : k.l * 0.12) : mix(cap, k.c, k.l * 0.1 + k.flashNow * 0.5)
    // Light leaking out from under the cap
    ctx.globalCompositeOperation = 'lighter'
    shape(b); ctx.lineWidth = S * 0.2; ctx.strokeStyle = rgb(k.c, 0.12 + k.l * 0.7); ctx.stroke()
    ctx.globalCompositeOperation = 'source-over'
    for (let i = 0; i < b.length; i++) { const j = (i + 1) % b.length, q = [b[i], b[j], t[j], t[i]]; if (facing(q)) { shape(q); ctx.fillStyle = rgb(mix([0, 0, 0], face, k.shades[i])); ctx.fill() } }
    // The rim is stroked first and the face laid over it, which rounds the corners as well.
    shape(t); ctx.lineWidth = S * 0.13; ctx.strokeStyle = rgb(own ? mix(face, [255, 255, 255], 0.4) : mix(face, k.c, 0.2 + k.l * 0.5)); ctx.stroke()
    ctx.lineWidth = S * 0.08; ctx.fillStyle = ctx.strokeStyle = rgb(face); ctx.fill(); ctx.stroke()

    // The legend lies flat on the cap: x and y of the text follow the cap's own directions.
    const mx = k.cx + dx, my = k.cy - 0.05 + dy, c = Math.cos(k.turn), n = Math.sin(k.turn)
    const o = project(mx, my, h), u = project(mx + c, my + n, h), v = project(mx - n, my + c, h)
    ctx.save()
    ctx.transform((u[0] - o[0]) / 100, (u[1] - o[1]) / 100, (v[0] - o[0]) / 100, (v[1] - o[1]) / 100, o[0], o[1])
    const { art, w, tall } = legend(k)
    if (!own) ctx.globalAlpha *= 0.62 + k.l * 0.3 + k.flashNow * 0.2
    ctx.drawImage(art, -w / 2, -tall / 2, w, tall)
    ctx.restore()

    // A beam shoots up from a key as it is struck.
    if (k.flashNow > 0.05 && !calm) {
      const west = t.reduce((m, p) => (p[0] < m[0] ? p : m)), east = t.reduce((m, p) => (p[0] > m[0] ? p : m)), up = S * 4 * k.flashNow
      const g = ctx.createLinearGradient(0, Math.max(west[1], east[1]), 0, Math.min(west[1], east[1]) - up)
      g.addColorStop(0, rgb(k.tint, 0.55 * k.flashNow)); g.addColorStop(1, rgb(k.tint, 0))
      if (dark) ctx.globalCompositeOperation = 'lighter'
      shape([west, east, [east[0], east[1] - up], [west[0], west[1] - up]]); ctx.fillStyle = g; ctx.fill()
      ctx.globalCompositeOperation = 'source-over'
    }
    ctx.globalAlpha = 1
  }

  function drawWord(dt) {
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'
    const size = fit(), fade = 1 - scatter
    ctx.font = `800 ${size}px "Inter Variable", Inter, sans-serif`
    const widths = letters.map((l) => ctx.measureText(l.ch).width), total = widths.reduce((a, b) => a + b, 0)
    let x = word.x - total / 2
    const pull = calm ? 1 : 1 - Math.exp(-dt * 13)
    const fill = dark ? rgb(mix(colour, [255, 255, 255], 0.12)) : ink
    letters.forEach((l, i) => {
      l.x += (x + widths[i] / 2 - l.x) * pull; l.y += (word.y - l.y) * pull
      l.s += (1 - l.s) * pull; l.r += (0 - l.r) * pull; l.a = calm ? 1 : Math.min(1, l.a + dt * 9)
      x += widths[i]
      ctx.save(); ctx.globalAlpha = l.a * fade; ctx.translate(l.x, l.y); ctx.rotate(l.r); ctx.scale(l.s, l.s)
      if (dark && level < 2) { ctx.shadowColor = rgb(colour, 0.8); ctx.shadowBlur = 26 * dpr }
      ctx.fillStyle = fill; ctx.fillText(l.ch, 0, 0); ctx.restore()
    })
    if (letters.length || taken) { ctx.globalAlpha = (now * 1.8) % 1 < 0.55 ? fade : 0; ctx.fillStyle = fill; ctx.fillRect(word.x + total / 2 + size * 0.09, word.y - size * 0.38, size * 0.07, size * 0.72) }
    if (line) {
      const a = calm ? 1 : clamp((now - lineAt) / 0.18)
      ctx.globalAlpha = a * fade; ctx.fillStyle = dark ? '#dcebe3' : '#33475e'
      const f = wide ? 21 : 17
      ctx.font = `600 ${f}px "Inter Variable", Inter, sans-serif`
      ctx.fillText(line, word.x, word.y + word.size * 0.72 + (1 - a) * 14)
    }
    ctx.globalAlpha = 1
    bits = bits.filter((b) => b.a > 0)
    for (const b of bits) {
      b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt; b.a -= dt * (b.dot ? 1.15 : 1.7)
      ctx.globalAlpha = Math.max(0, b.a) * fade; ctx.fillStyle = b.ink
      if (b.dot) { ctx.beginPath(); ctx.arc(b.x, b.y, b.dot, 0, 7); ctx.fill() }
      else { ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.font = `800 ${b.size}px "Inter Variable", Inter, sans-serif`; ctx.fillText(b.ch, 0, 0); ctx.restore() }
    }
    ctx.globalAlpha = 1
  }

  let glow = TEAL, order = keys
  function draw(ms) {
    frame = 0
    if (!seen || document.hidden) return
    const t = ms / 1000
    if (!born) { born = t; last = t }
    const raw = t - last, dt = Math.min(0.05, raw)
    last = t; now = t - born
    // A computer that cannot keep up gets a slightly softer picture instead of a jerky one.
    if (level < 3 && raw < 0.3) { slow = Math.max(0, slow + (raw > 0.027 ? 1 : -0.5)); if (slow >= 25) { slow = 0; level = Math.max(level + 1, (window.devicePixelRatio || 1) > 1 ? 1 : 2); resize() } }
    dark = document.documentElement.classList.contains('dark')
    if (!calm) {
      demo()
      leanX += (aimX - leanX) * Math.min(1, dt * 5); leanY += (aimY - leanY) * Math.min(1, dt * 5)
      scatter = clamp((window.scrollY / Math.max(400, H)) * 1.25 - 0.12) * (wide ? 1 : 0)
    }
    glow = mix(glow, letters.length ? colour : mix(TEAL, BLUE, 0.5 + 0.5 * Math.sin(now * 0.7)), Math.min(1, dt * 6))
    aimCamera(); lightKeys(dt)
    shake = Math.max(0, shake - dt * 3.2)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.lineJoin = 'round'
    ctx.save()
    if (!calm) ctx.translate(Math.sin(now * 80) * shake * 3, Math.sin(now * 1.1) * 5 + Math.cos(now * 70) * shake * 4)
    ctx.globalAlpha = (calm ? 1 : clamp(now * 4)) * (1 - scatter); drawBoard(); ctx.globalAlpha = 1
    order = [...keys].sort((a, b) => (a.cx * cam.sa + a.cy * cam.ca) - (b.cx * cam.sa + b.cy * cam.ca))
    order.forEach(drawKey)
    ctx.restore()
    drawWord(dt)
    // The last resort on a very weak computer: rest between frames, so the page itself stays quick.
    if (level === 3) rest = setTimeout(wake, 60)
    else if (!calm || now < 0.1 || ripples.length) wake()
  }
  function wake() { if (!frame && seen) frame = requestAnimationFrame(draw) }

  // ---- Pointer and page
  function under(e) {
    const r = canvas.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    for (let i = order.length - 1; i >= 0; i--) {
      const k = order[i]
      shape(k.top.map(([x, y]) => project(x, y, k.ground + 0.45 + Math.min(0.2, k.z))))
      ctx.lineWidth = S * 0.25
      if (ctx.isPointInPath(px * dpr, py * dpr) || ctx.isPointInStroke(px * dpr, py * dpr)) return k
    }
    return null
  }
  function move(e) {
    aimX = (e.clientX / window.innerWidth) * 2 - 1; aimY = (e.clientY / window.innerHeight) * 2 - 1
    hover = e.target === canvas && e.pointerType === 'mouse' ? under(e) : null
    canvas.style.cursor = hover ? 'pointer' : ''
    if (calm) wake()
  }
  function click(e) {
    const k = under(e)
    if (!k) return
    if (k.service) { takeOver(); sound('enter'); hit(k, 300); for (const ch of k.service.label) addLetter(ch); go(k.service) }
    else type(k.k)
    if (calm) wake()
  }
  function keydown(e) {
    if (!seen || e.ctrlKey || e.metaKey || e.altKey || (e.repeat && e.key !== 'Backspace')) return
    if (e.target.closest?.('input, textarea, select, [contenteditable]')) return
    if ((e.key === 'Enter' || e.key === ' ') && e.target.closest?.('a, button, summary')) return
    if (type(e.key)) e.preventDefault()
    const k = find(e.key.length === 1 ? e.key.toLowerCase() : e.key)
    if (k) k.held = true
  }
  function keyup() { for (const k of keys) k.held = false; if (calm) wake() }
  const wakeUp = () => { last = performance.now() / 1000; wake() }
  function back() { leaving = false; if (taken) { burst(); taken = false; stage = 'wait'; due = now + 0.6 } wakeUp() } // returning with the browser's Back button

  const watch = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wakeUp() })
  const fitting = new ResizeObserver(resize)
  watch.observe(canvas); fitting.observe(canvas)
  if (calm) { for (const ch of topKeys[4].label) letters.push({ ch: ch.toUpperCase(), x: 0, y: 0, s: 1, a: 1, r: 0 }); theme(topKeys[4]); line = topKeys[4].line }
  // Draw again once the lettering has loaded.
  Promise.all([document.fonts.load(`900 20px ${iconFont}`, topKeys[0].icon), document.fonts.load('800 20px "Inter Variable"')]).then(() => { legends.clear(); wake() })
  const on = [[window, 'pointermove', move], [canvas, 'click', click], [window, 'keydown', keydown], [window, 'keyup', keyup], [window, 'blur', keyup], [document, 'visibilitychange', wakeUp], [window, 'pageshow', back]]
  on.forEach(([n, e, f]) => n.addEventListener(e, f))
  return () => { cancelAnimationFrame(frame); clearTimeout(rest); watch.disconnect(); fitting.disconnect(); on.forEach(([n, e, f]) => n.removeEventListener(e, f)) }
}
