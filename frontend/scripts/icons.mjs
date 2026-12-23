// Builds a small Font Awesome with only the icons this site uses. Runs before `dev` and `build`.
// To use a new icon, write its class name (fa-something) anywhere in src and restart.
import { readFile, readdir, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import subsetFont from 'subset-font'

const fa = 'node_modules/@fortawesome/fontawesome-free'
const out = 'src/icons'

const files = (await readdir('src', { recursive: true })).filter((f) => /\.(svelte|js)$/.test(f))
const source = (await Promise.all(files.map((f) => readFile(join('src', f), 'utf8')))).join('\n')
const used = new Set(source.match(/\bfa-[a-z0-9-]+/g))
for (const style of ['fa-solid', 'fa-brands']) used.delete(style)

const glyphs = async (sheet) => {
  const css = await readFile(`${fa}/css/${sheet}.css`, 'utf8')
  const map = new Map()
  for (const [, names, code] of css.matchAll(/([^{}]+)\{\s*--fa:\s*"\\([0-9a-f]+)";?\s*\}/g)) {
    for (const name of names.split(',')) map.set(name.trim().slice(1), code)
  }
  return map
}
const brands = await glyphs('brands')
const all = await glyphs('fontawesome')

const sets = { brands: [], solid: [] }
const missing = []
for (const name of [...used].sort()) {
  if (brands.has(name)) sets.brands.push([name, brands.get(name)])
  else if (all.has(name)) sets.solid.push([name, all.get(name)])
  else missing.push(name)
}
if (missing.length) throw new Error(`Not in Font Awesome Free: ${missing.join(', ')}`)

await mkdir(out, { recursive: true })
const faces = [['solid', 'fa-solid-900', 900], ['brands', 'fa-brands-400', 400]]
let css = '/* Made by scripts/icons.mjs. Do not edit. Font Awesome Free 6 by @fontawesome, https://fontawesome.com/license/free */\n'
for (const [set, file, weight] of faces) {
  const text = sets[set].map(([, code]) => String.fromCodePoint(parseInt(code, 16))).join('')
  await writeFile(`${out}/${set}.woff2`, await subsetFont(await readFile(`${fa}/webfonts/${file}.ttf`), text, { targetFormat: 'woff2' }))
  css += `@font-face { font-family: "Icons ${set}"; font-weight: ${weight}; font-display: block; src: url("./${set}.woff2") format("woff2"); }\n`
  css += `.fa-${set} { font-family: "Icons ${set}"; font-weight: ${weight}; }\n`
}
css += '.fa-solid, .fa-brands { display: inline-block; font-style: normal; font-variant: normal; line-height: 1; text-rendering: auto; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }\n'
for (const [name, code] of [...sets.solid, ...sets.brands]) css += `.${name}::before { content: "\\${code}"; }\n`
await writeFile(`${out}/icons.css`, css)
console.log(`Icons: ${sets.solid.length} solid, ${sets.brands.length} brand`)
