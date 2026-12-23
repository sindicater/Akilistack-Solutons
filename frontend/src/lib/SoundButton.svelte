<script>
  // The small speaker on each card table, or with `pill` the button that is always on screen.
  export let pill = false
  import { soundOn, soundReady, play } from './sound.js'
  // Any click lets the browser play sound, so while it is still blocked this click should not mute it.
  let blocked = false
  const press = () => (blocked = $soundOn && !$soundReady)
  function toggle() {
    if (blocked) { blocked = false; return }
    $soundOn = !$soundOn
    play('flip')
  }
  function key(e) {
    if (!pill || e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return
    if (e.key.toLowerCase() === 'm') toggle()
  }
  // On a phone the label folds away after the first scroll, leaving a round button that covers nothing.
  let y = 0
  $: folded = y > 260
  $: live = $soundOn && $soundReady
</script>

<svelte:window bind:scrollY={y} on:keydown|capture={press} on:pointerdown|capture={press} on:keydown={key} />
{#if pill}
  <button type="button" class="pill" class:folded class:live class:waiting={$soundOn && !$soundReady} on:click={toggle}>
    <i class="fa-solid {live ? 'fa-volume-high' : 'fa-volume-xmark'}" aria-hidden="true"></i> <span><b class="mouse">Click</b><b class="finger">Tap</b> to turn sound {live ? 'off' : 'on'}</span>
  </button>
{:else}
  <button type="button" class="ctl icon" aria-label={live ? 'Turn sound off' : 'Turn sound on'} title={live ? 'Sound off (M)' : 'Sound on (M)'} on:click={toggle}><i class="fa-solid {live ? 'fa-volume-high' : 'fa-volume-xmark'}" aria-hidden="true"></i></button>
{/if}

<style>
  .pill { position: fixed; z-index: 45; right: 5.9rem; bottom: 1.6rem; display: flex; align-items: center; gap: .6rem; min-height: 2.9rem; padding: 0 1.15rem; border: 2px solid var(--btn-ink); border-radius: 99px; background: var(--btn); color: var(--btn-ink); font-size: .94rem; font-weight: 600; white-space: nowrap; box-shadow: 0 2px 5px rgba(0, 0, 0, .18), 0 14px 30px -8px rgba(0, 0, 0, .45); transition: background-color .25s, border-color .25s, color .25s, filter .2s, scale .45s var(--spring); }
  .pill:active { scale: .95; transition-duration: .25s, .25s, .25s, .2s, 70ms; }
  .pill i { width: 1.2em; }
  .live { border-color: var(--line-strong); background: var(--surface); color: var(--ink); }
  .pill:hover { filter: brightness(1.1); }
  .waiting { animation: waiting 1.4s ease-in-out infinite; }
  b { font-weight: inherit; } .finger { display: none; }
  @media (hover: none) { .mouse { display: none; } .finger { display: inline; } }
  @media (max-width: 639px) {
    .pill { right: auto; left: 1.25rem; bottom: 1.25rem; gap: 0; height: 3.5rem; padding: 0 1.05rem; font-size: .9rem; transition: background-color .25s, border-color .25s, color .25s, opacity .2s, translate .5s var(--spring), scale .45s var(--spring); }
    .pill span { max-width: 12rem; margin-left: .55rem; overflow: hidden; opacity: 1; transition: max-width .45s var(--smooth), margin .45s var(--smooth), opacity .2s; }
    .folded span { max-width: 0; margin-left: 0; opacity: 0; }
    .pill i { font-size: 1.15rem; }
  }
  /* The story player has its own sound button. */
  @media (max-width: 1023px) { :global(html.watching) .pill { opacity: 0; translate: 0 150%; pointer-events: none; } }
  @media (min-width: 640px) { .pill { right: auto; left: 50%; bottom: 1rem; translate: -50% 0; } }
  @keyframes waiting { 50% { transform: scale(1.05); } }
</style>
