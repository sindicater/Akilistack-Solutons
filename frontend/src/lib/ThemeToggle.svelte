<script>
  import { onMount } from 'svelte'

  let dark = false

  onMount(() => {
    const syncTheme = () => (dark = document.documentElement.classList.contains('dark'))
    syncTheme()
    document.addEventListener('themechange', syncTheme)
    return () => document.removeEventListener('themechange', syncTheme)
  })

  function applyTheme() {
    dark = !dark
    document.documentElement.classList.toggle('dark', dark)
    document.dispatchEvent(new CustomEvent('themechange', { detail: { dark } }))
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch (error) {
      // Theme still changes for this page view when storage is unavailable.
    }
  }

  function toggle(event) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Animated circular reveal from the button, when the browser supports it.
    if (reduceMotion || typeof document.startViewTransition !== 'function') {
      applyTheme()
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    const root = document.documentElement
    root.style.setProperty('--theme-x', `${x}px`)
    root.style.setProperty('--theme-y', `${y}px`)
    root.style.setProperty('--theme-r', `${endRadius}px`)

    document.startViewTransition(applyTheme)
  }
</script>

<button
  type="button"
  on:click={toggle}
  aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
  aria-pressed={dark}
  title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
  class="theme-toggle flex h-10 w-10 items-center justify-center rounded-xl text-current transition hover:bg-current/10 focus:outline-none focus:ring-2 focus:ring-teal"
>
  <i class="fa-solid {dark ? 'fa-sun' : 'fa-moon'} text-lg" aria-hidden="true"></i>
</button>
