import { writable } from 'svelte/store'
// Whether the jump bar is open. Any button can open it; Ctrl K or ⌘K does the same.
export const paletteOpen = writable(false)
