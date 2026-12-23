// Lets anything marked data-reveal rise into place the first time it is scrolled to. Returns a clean-up.
export function reveal() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return () => {}
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return
      entry.target.classList.add('is-visible')
      observer.unobserve(entry.target)
    })
  }, { threshold: 0.1 })
  document.querySelectorAll('[data-reveal]').forEach((item) => {
    // Whatever is already on screen stays as it was drawn.
    if (item.getBoundingClientRect().top < innerHeight) return
    item.classList.add('reveal')
    observer.observe(item)
  })
  return () => observer.disconnect()
}
