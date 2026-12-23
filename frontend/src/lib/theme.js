// Switches between light and dark, growing out from (x, y) where the browser can animate it.
export function switchTheme(x = innerWidth / 2, y = 0) {
  const root = document.documentElement
  const apply = () => {
    const dark = root.classList.toggle('dark')
    // The colour browsers paint around the page on phones.
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => { m.content = dark ? '#0d1b15' : '#ffffff' })
    document.dispatchEvent(new CustomEvent('themechange', { detail: { dark } }))
    try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { /* still changes for this visit */ }
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !document.startViewTransition) return apply()
  root.style.setProperty('--theme-x', `${x}px`)
  root.style.setProperty('--theme-y', `${y}px`)
  root.style.setProperty('--theme-r', `${Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))}px`)
  root.classList.add('theme-switching')
  const change = document.startViewTransition(apply)
  // Leaving the page halfway cancels the animation. The theme has still changed, so that is fine.
  change.ready.catch(() => {})
  change.finished.catch(() => {}).then(() => root.classList.remove('theme-switching'))
}
