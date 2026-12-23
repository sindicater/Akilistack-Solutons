// The opening scene and card chapters for this service. How chapters work: src/stories/README.md
import opening from '../scenes/Alley.svelte'
import scout from '../scenes/heist/scout.svelte'
import pick from '../scenes/heist/pick.svelte'
import inside from '../scenes/heist/inside.svelte'
import guard from '../scenes/heist/guard.svelte'
import trail from '../scenes/heist/trail.svelte'
import { chapters } from '../lib/heist.js'

export default { opening, chapters, scenes: { scout, pick, inside, guard, trail } }
