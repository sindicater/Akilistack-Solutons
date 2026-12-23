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
  $: live = $soundOn && $soundReady
</script>

<svelte:window on:keydown|capture={press} on:pointerdown|capture={press} on:keydown={key} />
{#if pill}
  <button type="button" class="pill" class:live class:waiting={$soundOn && !$soundReady} on:click={toggle}>
    <i class="fa-solid {live ? 'fa-volume-high' : 'fa-volume-xmark'}" aria-hidden="true"></i> Click to turn sound {live ? 'off' : 'on'}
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
  @media (max-width: 639px) { .pill { right: 5.25rem; gap: .45rem; padding: 0 .9rem; font-size: .84rem; } }
  @media (min-width: 640px) { .pill { right: auto; left: 50%; bottom: 1rem; translate: -50% 0; } }
  @keyframes waiting { 50% { transform: scale(1.05); } }
</style>
