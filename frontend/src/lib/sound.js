import { writable } from 'svelte/store'

// Sound effects. Everything is generated here except the dog, which is a real recording.
// Browsers only allow sound after the first click, tap or key press on a page.
let ctx
let master
const LOUD = 1.5 // the limiter below keeps this from distorting
const clips = {}

let saved = null
try { saved = sessionStorage.getItem('sound') } catch { /* storage may be blocked */ }
export const soundOn = writable(saved !== 'off')
// False until the browser lets this page make noise.
export const soundReady = writable(false)
let on = saved !== 'off'
soundOn.subscribe((v) => {
  on = v
  try { sessionStorage.setItem('sound', v ? 'on' : 'off') } catch { /* fine without */ }
  if (master) master.gain.setTargetAtTime(v ? LOUD : 0, ctx.currentTime, 0.02)
})

let hiss // two seconds of white noise, shared by every noisy sound
function noise(c) {
  if (hiss?.sampleRate === c.sampleRate) return hiss
  hiss = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)
  const d = hiss.getChannelData(0)
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  return hiss
}

// A burst of filtered noise: clicks, scrapes, steps. `to` slides the filter.
function puff(c, out, t, { f, to = f, q = 1, len, vol, type = 'bandpass', attack = 0.002 }) {
  const s = c.createBufferSource(); const b = c.createBiquadFilter(); const g = c.createGain()
  s.buffer = noise(c); s.loop = true
  b.type = type; b.Q.value = q
  b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(to, t + len)
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0008, t + len)
  s.connect(b).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + len)
}
// A single note. `to` slides the pitch.
function note(c, out, t, { f, to = f, len, vol, type = 'sine', attack = 0.004 }) {
  const o = c.createOscillator(); const g = c.createGain()
  o.type = type
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len)
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0008, t + len)
  o.connect(g).connect(out); o.start(t); o.stop(t + len)
}
// Struck metal: several notes that do not quite agree.
const metal = (c, o, t, f, len, vol) => [1, 1.51, 2.27, 2.94, 4.16].forEach((m, i) => note(c, o, t, { f: f * m, len: len / (1 + i * 0.35), vol: vol / (1 + i * 0.6) }))
const step = (c, o, t, vol = 0.5) => { note(c, o, t, { f: 105, to: 52, len: 0.09, vol }); puff(c, o, t, { f: 900, to: 380, len: 0.07, vol: vol * 0.7 }) }
const clip = (name, rate) => (c, o, t) => {
  if (!clips[name]) return
  const s = c.createBufferSource(); s.buffer = clips[name]; s.playbackRate.value = rate; s.connect(o); s.start(t)
}

export const sounds = {
  flip: (c, o, t) => { puff(c, o, t, { f: 1800, to: 4200, len: 0.07, vol: 0.35, attack: 0.02 }); puff(c, o, t + 0.06, { f: 1300, len: 0.03, vol: 0.4 }) },
  shuffle: (c, o, t) => { for (let i = 0; i < 13; i++) puff(c, o, t + i * 0.024, { f: 2300 + Math.random() * 1700, q: 1.6, len: 0.028, vol: 0.3 + Math.random() * 0.2 }) },

  knock: (c, o, t) => [0, 0.17, 0.34].forEach((d) => { note(c, o, t + d, { f: 190, to: 95, len: 0.12, vol: 0.7 }); puff(c, o, t + d, { f: 620, len: 0.05, vol: 0.6 }) }),
  sonar: (c, o, t) => { note(c, o, t, { f: 920, to: 880, len: 0.9, vol: 0.32 }); note(c, o, t + 0.34, { f: 920, to: 880, len: 0.6, vol: 0.1 }) },
  camera: (c, o, t) => { puff(c, o, t, { f: 3200, len: 0.03, vol: 0.7 }); puff(c, o, t + 0.09, { f: 2100, len: 0.05, vol: 0.6 }); puff(c, o, t + 0.14, { f: 1500, to: 2600, len: 0.18, vol: 0.14 }) },
  glass: (c, o, t) => { puff(c, o, t, { f: 5200, type: 'highpass', len: 0.16, vol: 0.5 }); for (let i = 0; i < 9; i++) note(c, o, t + 0.02 + Math.random() * 0.3, { f: 2400 + Math.random() * 4200, len: 0.13, vol: 0.1 }) },

  // The pick scratches about, then the pin sets with a solid clack.
  pin: (c, o, t) => {
    for (let i = 0; i < 6; i++) puff(c, o, t + i * 0.055 + Math.random() * 0.02, { f: 2200 + Math.random() * 1500, q: 2, len: 0.045, vol: 0.9 })
    const k = t + 0.38
    puff(c, o, k, { f: 1900, q: 0.8, len: 0.06, vol: 1.6 }); note(c, o, k, { f: 420, to: 210, len: 0.11, vol: 0.9, type: 'triangle' }); metal(c, o, k, 980, 0.32, 0.32)
  },
  // Bolt, spring, shackle, then the chain running to the floor.
  unlock: (c, o, t) => {
    const k = t + 0.5
    puff(c, o, k, { f: 1300, q: 0.7, len: 0.09, vol: 1.8 }); note(c, o, k, { f: 230, to: 95, len: 0.2, vol: 1.1 }); metal(c, o, k + 0.02, 520, 0.8, 0.5)
    puff(c, o, k + 0.14, { f: 1700, q: 0.8, len: 0.07, vol: 1.4 }); metal(c, o, k + 0.14, 760, 0.6, 0.4)
    for (let i = 0; i < 18; i++) { const d = k + 0.35 + i * 0.05 + Math.random() * 0.025; metal(c, o, d, 850 + Math.random() * 1000, 0.16, 0.22); puff(c, o, d, { f: 2600, len: 0.035, vol: 0.5 }) }
    note(c, o, k + 1.28, { f: 120, to: 50, len: 0.25, vol: 1 }); metal(c, o, k + 1.28, 260, 0.5, 0.4)
  },

  creak: (c, o, t) => { for (let i = 0; i < 24; i++) { const x = i / 24; note(c, o, t + 0.75 * x ** 0.8, { f: 260 + 190 * Math.sin(x * 3) + Math.random() * 30, len: 0.045, vol: 0.2, type: 'sawtooth' }) } puff(c, o, t + 0.05, { f: 700, to: 1200, q: 6, len: 0.7, vol: 0.25, attack: 0.1 }) },
  keys: (c, o, t) => { for (let i = 0; i < 7; i++) puff(c, o, t + i * 0.075 + Math.random() * 0.025, { f: 2100 + Math.random() * 1300, q: 1.4, len: 0.028, vol: 0.55 }); note(c, o, t + 0.64, { f: 660, len: 0.12, vol: 0.2 }); note(c, o, t + 0.75, { f: 990, len: 0.22, vol: 0.2 }) },
  key: (c, o, t) => { const k = 0.9 + Math.random() * 0.2; puff(c, o, t, { f: 3100 * k, q: 1.1, len: 0.022, vol: 0.8 }); note(c, o, t, { f: 210 * k, to: 95, len: 0.055, vol: 0.5 }); puff(c, o, t + 0.07, { f: 2200 * k, q: 1.4, len: 0.018, vol: 0.3 }) },
  enter: (c, o, t) => { puff(c, o, t, { f: 1900, q: 0.9, len: 0.035, vol: 0.9 }); note(c, o, t, { f: 130, to: 48, len: 0.3, vol: 0.8 }); [392, 587, 784].forEach((f, i) => note(c, o, t + 0.05 + i * 0.05, { f, len: 0.5, vol: 0.2, type: 'triangle' })) },
  drawer: (c, o, t) => { puff(c, o, t, { f: 380, to: 1100, len: 0.34, vol: 0.55, attack: 0.08 }); metal(c, o, t + 0.31, 210, 0.3, 0.28); puff(c, o, t + 0.31, { f: 900, len: 0.06, vol: 0.7 }) },
  safe: (c, o, t) => { for (let i = 0; i < 8; i++) puff(c, o, t + i * 0.045, { f: 3600, q: 4, len: 0.02, vol: 0.5 }); note(c, o, t + 0.44, { f: 120, to: 55, len: 0.3, vol: 0.9 }); metal(c, o, t + 0.44, 155, 0.7, 0.25) },

  bar: (c, o, t) => [0, 0.13, 0.26].forEach((d) => { metal(c, o, t + d, 180 + d * 160, 0.5, 0.26); puff(c, o, t + d, { f: 1000, len: 0.06, vol: 0.7 }); note(c, o, t + d, { f: 110, to: 60, len: 0.12, vol: 0.5 }) }),
  lock: (c, o, t) => { for (let i = 0; i < 4; i++) puff(c, o, t + i * 0.05, { f: 2700, q: 2, len: 0.04, vol: 0.8 }); const k = t + 0.3; puff(c, o, k, { f: 1400, q: 0.7, len: 0.08, vol: 1.7 }); note(c, o, k, { f: 260, to: 110, len: 0.18, vol: 1.1 }); metal(c, o, k, 640, 0.6, 0.45) },
  bark: clip('bark-1', 1),
  bigbark: clip('bark-2', 0.84),
  lights: (c, o, t) => { puff(c, o, t, { f: 1700, len: 0.05, vol: 1 }); note(c, o, t, { f: 130, to: 70, len: 0.14, vol: 0.7 }); note(c, o, t + 0.04, { f: 100, len: 0.7, vol: 0.12, type: 'sawtooth', attack: 0.05 }) },
  run: (c, o, t) => { for (let i = 0; i < 9; i++) step(c, o, t + i * 0.105, 0.5 * (1 - i / 11)) },

  steps: (c, o, t) => [0, 0.3, 0.6, 0.9].forEach((d) => step(c, o, t + d, 0.6)),
  disk: (c, o, t) => { note(c, o, t, { f: 70, to: 240, len: 0.8, vol: 0.14, type: 'sawtooth', attack: 0.2 }); for (let i = 0; i < 6; i++) puff(c, o, t + 0.25 + i * 0.07 + Math.random() * 0.03, { f: 1300, q: 5, len: 0.03, vol: 0.6 }) },
  ghost: (c, o, t) => [[330, 520, 0], [334, 526, 0], [520, 300, 0.45], [525, 303, 0.45]].forEach(([f, to, d]) => note(c, o, t + d, { f, to, len: 0.6, vol: 0.14, attack: 0.18 })),
  stamp: (c, o, t) => { note(c, o, t + 0.2, { f: 150, to: 50, len: 0.2, vol: 1 }); puff(c, o, t + 0.2, { f: 700, len: 0.08, vol: 0.9 }) },
  cage: (c, o, t) => { puff(c, o, t + 0.25, { f: 500, to: 1500, len: 0.2, vol: 0.3, attack: 0.1 }); [0.46, 0.53].forEach((d) => { metal(c, o, t + d, 140, 1, 0.3); puff(c, o, t + d, { f: 900, len: 0.08, vol: 0.8 }) }) },

  // Everyday sounds for the other service pages.
  pop: (c, o, t) => { note(c, o, t, { f: 320, to: 760, len: 0.1, vol: 0.7 }); puff(c, o, t, { f: 1500, len: 0.03, vol: 0.4 }) },
  paper: (c, o, t) => { puff(c, o, t, { f: 2600, to: 5200, q: 0.7, len: 0.2, vol: 0.6, attack: 0.05 }); puff(c, o, t + 0.16, { f: 1800, to: 3600, q: 0.7, len: 0.14, vol: 0.5, attack: 0.03 }) },
  phone: (c, o, t) => [0, 0.42].forEach((d) => { for (let i = 0; i < 8; i++) note(c, o, t + d + i * 0.04, { f: i % 2 ? 1180 : 940, len: 0.06, vol: 0.35, type: 'triangle' }) }),
  buzzer: (c, o, t) => [0, 0.3].forEach((d) => { note(c, o, t + d, { f: 160, len: 0.2, vol: 0.5, type: 'square' }); puff(c, o, t + d, { f: 400, len: 0.18, vol: 0.4 }) }),
  printer: (c, o, t) => { for (let i = 0; i < 9; i++) { puff(c, o, t + i * 0.07, { f: 1100 + (i % 3) * 420, q: 2.5, len: 0.055, vol: 0.7 }); note(c, o, t + i * 0.07, { f: 210 + (i % 3) * 60, len: 0.05, vol: 0.18, type: 'square' }) } puff(c, o, t + 0.68, { f: 2600, len: 0.09, vol: 0.8 }) },
  scan: (c, o, t) => { note(c, o, t, { f: 1900, len: 0.13, vol: 0.4, type: 'square' }) },
  tick: (c, o, t) => { for (let i = 0; i < 5; i++) { puff(c, o, t + i * 0.17, { f: i % 2 ? 2500 : 3300, q: 5, len: 0.03, vol: 1.2 }) } note(c, o, t + 0.86, { f: 1560, len: 0.7, vol: 0.45 }) },
  chime: (c, o, t) => [523, 659, 784, 1047].forEach((f, i) => note(c, o, t + i * 0.09, { f, len: 0.5, vol: 0.4, type: 'triangle' })),
  boot: (c, o, t) => { note(c, o, t, { f: 90, to: 330, len: 0.5, vol: 0.3, type: 'sawtooth', attack: 0.15 }); [440, 660].forEach((f, i) => note(c, o, t + 0.42 + i * 0.1, { f, len: 0.35, vol: 0.4 })) },
  cable: (c, o, t) => { puff(c, o, t, { f: 600, to: 3200, q: 2, len: 0.5, vol: 0.7, attack: 0.08 }); puff(c, o, t + 0.5, { f: 2400, len: 0.04, vol: 1.2 }); note(c, o, t + 0.5, { f: 520, to: 300, len: 0.07, vol: 0.6 }) },
  data: (c, o, t) => { for (let i = 0; i < 9; i++) note(c, o, t + i * 0.06, { f: 700 + Math.random() * 1300, len: 0.055, vol: 0.25, type: 'triangle' }) },
  thunder: (c, o, t) => { puff(c, o, t, { f: 3000, to: 400, q: 0.4, len: 0.25, vol: 1.4 }); puff(c, o, t + 0.1, { f: 220, to: 60, q: 0.5, type: 'lowpass', len: 1.6, vol: 1.8, attack: 0.05 }) },
  spark: (c, o, t) => { for (let i = 0; i < 7; i++) puff(c, o, t + i * 0.05 + Math.random() * 0.04, { f: 4500, q: 0.6, len: 0.03, vol: 0.9 }) },
  alarm: (c, o, t) => [0, 0.28, 0.56].forEach((d) => { note(c, o, t + d, { f: 880, len: 0.14, vol: 0.32, type: 'square' }); note(c, o, t + d + 0.14, { f: 660, len: 0.14, vol: 0.32, type: 'square' }) }),
  heart: (c, o, t) => [0, 0.62].forEach((d) => { note(c, o, t + d, { f: 980, len: 0.12, vol: 0.35 }); note(c, o, t + d, { f: 70, to: 48, len: 0.14, vol: 1 }); note(c, o, t + d + 0.19, { f: 62, to: 42, len: 0.14, vol: 0.8 }) }),
  ding: (c, o, t) => { note(c, o, t, { f: 830, len: 0.5, vol: 0.45 }); note(c, o, t + 0.22, { f: 622, len: 0.8, vol: 0.45 }) },
  gears: (c, o, t) => { for (let i = 0; i < 10; i++) { puff(c, o, t + i * 0.075, { f: 1300 + (i % 2) * 500, q: 3, len: 0.04, vol: 0.9 }); note(c, o, t + i * 0.075, { f: 130 + (i % 2) * 30, len: 0.05, vol: 0.4 }) } },
  crane: (c, o, t) => { note(c, o, t, { f: 75, to: 120, len: 0.7, vol: 0.4, type: 'sawtooth', attack: 0.12 }); puff(c, o, t, { f: 500, to: 900, q: 3, len: 0.65, vol: 0.4, attack: 0.1 }); note(c, o, t + 0.62, { f: 120, to: 50, len: 0.25, vol: 1.2 }); metal(c, o, t + 0.62, 240, 0.5, 0.3) },
  thud: (c, o, t) => [0, 0.14, 0.28].forEach((d) => { note(c, o, t + d, { f: 130, to: 50, len: 0.18, vol: 1.1 }); puff(c, o, t + d, { f: 500, len: 0.06, vol: 0.8 }) }),
  rocket: (c, o, t) => { puff(c, o, t, { f: 180, to: 900, q: 0.4, len: 1.9, vol: 1.8, attack: 0.25 }); note(c, o, t, { f: 45, to: 95, len: 1.8, vol: 0.8, type: 'sawtooth', attack: 0.2 }) },
  steam: (c, o, t) => puff(c, o, t, { f: 3200, to: 6000, q: 0.5, len: 0.8, vol: 0.8, attack: 0.05 }),
  marker: (c, o, t) => [0, 0.16, 0.3, 0.46].forEach((d, i) => puff(c, o, t + d, { f: 2600 + i * 250, to: 3500, q: 4, len: 0.13, vol: 0.8, attack: 0.02 })),
  coins: (c, o, t) => { for (let i = 0; i < 6; i++) metal(c, o, t + i * 0.08 + Math.random() * 0.02, 2100 + Math.random() * 500, 0.2, 0.22) },
  clap: (c, o, t) => { for (let i = 0; i < 46; i++) puff(c, o, t + Math.random() * 1.2, { f: 1000 + Math.random() * 1100, q: 1.2, len: 0.035, vol: 0.6 * (0.5 + Math.random() / 2) }) },

  buzz: (c, o, t) => [0, 0.14, 0.2].forEach((d) => { note(c, o, t + d, { f: 118, len: 0.11, vol: 0.22, type: 'sawtooth' }); puff(c, o, t + d, { f: 5000, len: 0.05, vol: 0.35 }) }),
  bell: (c, o, t) => [1, 2.76, 5.4].forEach((m, i) => note(c, o, t, { f: 1480 * m, len: 1.3 / (1 + i), vol: 0.4 / (1 + i * 1.5) })),
  down: (c, o, t) => [0, 0.2, 0.4].forEach((d) => note(c, o, t + d, { f: 520 - d * 500, len: 0.17, vol: 0.16, type: 'square' })),
  up: (c, o, t) => [0, 0.1, 0.2].forEach((d, i) => note(c, o, t + d, { f: [523, 659, 784][i], len: 0.24, vol: 0.28 }))
}

// Light, short sounds measure much quieter than the heavy ones, so they are lifted to match.
const boost = { flip: 1.6, shuffle: 1.8, camera: 4, creak: 4, keys: 2.8, disk: 3.4, buzz: 3.5, drawer: 1.4, glass: 1.5, run: 1.6, steps: 1.4, paper: 2, phone: 2.2, printer: 3, data: 3.2, gears: 2, spark: 2.8, marker: 3.4, clap: 4, coins: 1.8, alarm: 1.7, scan: 1.4, pop: 1.3, down: 2.4, up: 1.8 }

export function play(name) {
  if (!on || !ctx || document.hidden || (ctx.state !== 'running' && !navigator.userActivation?.hasBeenActive)) return
  let out = master
  if (boost[name]) { out = ctx.createGain(); out.gain.value = boost[name]; out.connect(master) }
  sounds[name](ctx, out, ctx.currentTime + 0.005)
}

function unlock() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    master = ctx.createGain(); master.gain.value = on ? LOUD : 0
    const limit = ctx.createDynamicsCompressor()
    limit.threshold.value = -10; limit.ratio.value = 14; limit.attack.value = 0.002; limit.release.value = 0.12
    ctx.onstatechange = () => soundReady.set(ctx.state === 'running')
    soundReady.set(ctx.state === 'running')
    // Rounds off sharp peaks the limiter is too slow for, so loud clacks never crackle.
    const soft = ctx.createWaveShaper()
    soft.curve = Float32Array.from({ length: 2049 }, (_, i) => 0.95 * Math.tanh((i / 1024 - 1) * 2.2) / Math.tanh(2.2))
    const trim = ctx.createGain(); trim.gain.value = 0.42
    master.connect(limit).connect(trim).connect(soft).connect(ctx.destination)
    if (document.documentElement.dataset.service === 'cybersecurity') {
      for (const name of ['bark-1', 'bark-2']) {
        fetch(`/sounds/${name}.mp3`).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b)).then((d) => { clips[name] = d }).catch(() => {})
      }
    }
  }
  if (ctx.state !== 'running') ctx.resume()
}
if (typeof window !== 'undefined') {
  for (const e of ['pointerdown', 'pointerup', 'keydown']) window.addEventListener(e, unlock, { capture: true, passive: true })
  // After a click on another page of this site, some browsers allow sound straight away.
  unlock()
  // Silence everything while the tab is in the background.
  document.addEventListener('visibilitychange', () => { if (ctx) document.hidden ? ctx.suspend() : ctx.resume() })
}
