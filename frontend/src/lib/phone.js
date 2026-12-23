// Phones and small tablets, where the page is one column and scenes play by themselves like a video.
const query = '(max-width: 1023px)'
export const small = () => matchMedia(query).matches
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
// Calls back now and whenever the screen crosses the line. Returns a clean-up.
export function whenSmall(tell) {
  const m = matchMedia(query)
  const change = () => tell(m.matches)
  change()
  m.addEventListener('change', change)
  return () => m.removeEventListener('change', change)
}
