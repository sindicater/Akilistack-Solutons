<script>
  import { onMount } from 'svelte'

  // [text, colour class] pieces, line by line. `step` marks when part of the preview appears.
  const lines = [
    [['page', 'k'], ['(', ''], ["'Book a visit'", 's'], [', () => {', '']],
    [['  heading', 'f'], ['(', ''], ["'Book a visit'", 's'], [')', '']],
    [['  field', 'f'], ['(', ''], ["'Full name'", 's'], [')', '']],
    [['  date', 'f'], ['(', ''], ["'Pick a day'", 's'], [', ', ''], ["'Mon-Fri'", 's'], [')', '']],
    [['  button', 'f'], ['(', ''], ["'Confirm'", 's'], [', () => {', '']],
    [['    save', 'f'], ['(booking)', '']],
    [['    notify', 'f'], ['(', ''], ["'reception'", 's'], [')', '']],
    [['  })', '']],
    [['})', '']]
  ]
  const lengths = lines.map((l) => l.reduce((n, [t]) => n + t.length, 0))
  const total = lengths.reduce((a, b) => a + b, 0)
  const starts = lengths.map((_, i) => lengths.slice(0, i).reduce((a, b) => a + b, 0))
  const after = (i) => starts[i] + lengths[i]

  let typed = 0
  let timer
  function play() {
    clearInterval(timer)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { typed = total; return }
    typed = 0
    timer = setInterval(() => { typed = Math.min(total, typed + 2); if (typed === total) clearInterval(timer) }, 28)
  }
  onMount(() => { play(); return () => clearInterval(timer) })

  function visible(line, i, typed) {
    let left = typed - starts[i]
    return line.map(([t, c]) => { const part = t.slice(0, Math.max(0, left)); left -= t.length; return [part, c] })
  }
</script>

<div>
  <div class="screen" aria-hidden="true">
    <div class="code">
      <p class="tab">booking.js</p>
      <pre>{#each lines as line, i}<span class="line"><span class="n">{i + 1}</span>{#each visible(line, i, typed) as [t, c]}<span class={c}>{t}</span>{/each}{#if typed >= starts[i] && typed < after(i) || (typed === total && i === lines.length - 1)}<span class="caret"></span>{/if}</span>{/each}</pre>
    </div>
    <div class="view">
      <div class="app">
        <h2 class:on={typed >= after(1)}>Book a visit</h2>
        <div class="input" class:on={typed >= after(2)}>Full name</div>
        <div class="days" class:on={typed >= after(3)}>{#each ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] as d, i}<span class:pick={i === 2}>{d}</span>{/each}</div>
        <div class="go" class:on={typed >= after(4)}>Confirm</div>
        <p class:on={typed >= total}><i class="fa-solid fa-circle-check"></i> Reception notified</p>
      </div>
    </div>
  </div>
  <button type="button" class="replay" on:click={play}><i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Build it again</button>
</div>

<style>
  .screen { display: grid; grid-template-columns: 1.45fr 1fr; overflow: hidden; border: 1px solid #54487a; border-radius: 14px; background: #130f1e; box-shadow: 0 30px 60px -28px #000; }
  .code { min-width: 0; padding-bottom: 1.2rem; }
  .tab { display: inline-block; padding: .7rem 1.1rem; border-bottom: 2px solid #a6e36b; font: 500 .82rem 'JetBrains Mono Variable', monospace; }
  pre { margin-top: .8rem; font: 500 .84rem/1.95 'JetBrains Mono Variable', monospace; color: #d9d0ee; }
  .line { display: block; height: 1.95em; white-space: pre; }
  .n { display: inline-block; width: 2.6rem; padding-right: 1rem; color: #7a6da0; text-align: right; }
  .k { color: #ff8ac2; } .f { color: #86c8ff; } .s { color: #a6e36b; }
  .caret { display: inline-block; width: .55em; height: 1.15em; vertical-align: text-bottom; background: #a6e36b; animation: blink 1s steps(1) infinite; }
  @keyframes blink { 50% { opacity: 0; } }
  .view { display: grid; place-items: center; padding: 1.2rem; background: #f4f1fb; }
  .app { width: 100%; color: #1b1629; }
  .app > * { opacity: 0; transform: translateY(10px) scale(.96); transition: opacity .16s, transform .22s cubic-bezier(.2, 1.4, .4, 1); }
  .app > .on { opacity: 1; transform: none; }
  h2 { font-size: 1.15rem; font-weight: 800; }
  .input { margin-top: .9rem; padding: .6rem .8rem; border: 1px solid #b7acd3; border-radius: 8px; color: #6a5f85; font-size: .85rem; }
  .days { display: grid; grid-template-columns: repeat(5, 1fr); gap: .25rem; margin-top: .7rem; font-size: .72rem; font-weight: 600; text-align: center; }
  .days span { padding: .5rem 0; border-radius: 6px; background: #e2dbf3; }
  .days .pick { background: #5b3fa0; color: #fff; }
  .go { margin-top: .8rem; padding: .65rem; border-radius: 8px; background: #1b1629; color: #fff; font-size: .88rem; font-weight: 700; text-align: center; }
  .app p { margin-top: .8rem; font-size: .82rem; font-weight: 600; color: #2c7a35; }
  .replay { margin-top: 1rem; font-weight: 600; color: #a6e36b; }
  .replay:hover { text-decoration: underline; text-underline-offset: 4px; }
  @media (max-width: 640px) { .screen { grid-template-columns: 1fr; } pre { font-size: .76rem; } .n { width: 2rem; padding-right: .7rem; } .view { min-height: 17rem; } }
</style>
