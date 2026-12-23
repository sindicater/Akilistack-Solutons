// Runs a figure in from the edge behind it to its place. Calls `done` once it has arrived.
// `rise` starts it that much lower, for someone who ends up on a ladder.
export function enter(node, { done, rise = 0 }) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return }
  const { a, e } = node.getCTM() // a: scale, negative when facing left. e: where it stands
  const edge = a > 0 ? e : node.ownerSVGElement.clientWidth - e
  const away = edge / Math.abs(a) + 90
  const at = (x, y) => `translate(${x}px, ${y}px)`
  const run = node.animate([{ transform: at(-away, rise) }, { transform: at(0, rise), offset: rise ? 0.8 : 1 }, { transform: at(0, 0) }], { duration: Math.min(1150, Math.max(520, away * 1.7)), easing: 'cubic-bezier(.3, .4, .6, 1)' })
  run.onfinish = done
  return { destroy: () => { run.onfinish = null; run.cancel() } }
}
