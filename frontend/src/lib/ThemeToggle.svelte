<script>
  import { onMount } from 'svelte'
  import { switchTheme } from './theme.js'

  let dark = false
  onMount(() => {
    const sync = () => (dark = document.documentElement.classList.contains('dark'))
    sync()
    document.addEventListener('themechange', sync)
    return () => document.removeEventListener('themechange', sync)
  })

  function toggle(event) {
    const box = event.currentTarget.getBoundingClientRect()
    switchTheme(box.left + box.width / 2, box.top + box.height / 2)
  }
  $: label = dark ? 'Switch to light mode' : 'Switch to dark mode'
</script>

<!-- Both icons are drawn and CSS shows the right one, so it is correct before any script runs. -->
<button type="button" class="tool" on:click={toggle} aria-label={label} title={label}>
  <i class="fa-solid fa-moon" aria-hidden="true"></i><i class="fa-solid fa-sun" aria-hidden="true"></i>
</button>

<style>
  .tool { font-size: 1.1rem; }
  i { grid-area: 1 / 1; transition: rotate .6s var(--spring), scale .6s var(--spring), opacity .2s; }
  .fa-sun { opacity: 0; scale: .4; rotate: -90deg; }
  :global(.dark) .fa-sun { opacity: 1; scale: 1; rotate: 0deg; }
  :global(.dark) .fa-moon { opacity: 0; scale: .4; rotate: 90deg; }
</style>
