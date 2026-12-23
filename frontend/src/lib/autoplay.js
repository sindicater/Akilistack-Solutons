// Runs `act` again and again while `ready()` is true. `act` returns the milliseconds until its next turn.
// Call hold() when someone takes over, so the cards wait before carrying on by themselves.
export const PAUSE_AFTER_USE = 10000

export function autoplay(ready, act, first) {
  let due = performance.now() + first
  const timer = setInterval(() => {
    const now = performance.now()
    if (document.hidden || !ready()) due = Math.max(due, now + 1200)
    else if (now >= due) due = now + act()
  }, 100)
  return {
    hold: (ms = PAUSE_AFTER_USE) => { due = performance.now() + ms },
    stop: () => clearInterval(timer)
  }
}
