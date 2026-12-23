<script>
  import { onMount, tick } from 'svelte'
  import { contact, services } from './data.js'
  import { paletteOpen } from './palette.js'
  import { switchTheme } from './theme.js'

  // Jump anywhere on the site from the keyboard: Ctrl K, or ⌘K on a Mac.
  export let home = true
  export let themed = home // pages that come in light and dark
  const base = home ? '' : '/'

  let dialog
  let input
  let query = ''
  let at = 0
  let copied = false

  const items = [
    ...services.map((s) => ({ group: 'Services', icon: `fa-solid ${s.icon}`, label: s.title, words: `${s.short} ${s.desc}`, href: `/${s.slug}/` })),
    ...(home ? [] : [{ group: 'Company', icon: 'fa-solid fa-house', label: 'Home page', words: 'start main akilistack', href: '/' }]),
    { group: 'Company', icon: 'fa-solid fa-route', label: 'How we work', words: 'process approach steps', href: `${base}#approach` },
    { group: 'Company', icon: 'fa-solid fa-building', label: 'About Akilistack', words: 'company who nairobi', href: `${base}#about` },
    { group: 'Company', icon: 'fa-solid fa-star', label: 'Why us', words: 'reasons dependable support', href: `${base}#why` },
    { group: 'Company', icon: 'fa-solid fa-circle-question', label: 'Common questions', words: 'faq price licence hosting timeline', href: `${base}#faq` },
    { group: 'Actions', icon: 'fa-solid fa-paper-plane', label: 'Start a project', words: 'contact form quote demo message', href: '#contact' },
    { group: 'Actions', icon: 'fa-brands fa-whatsapp', label: 'Chat on WhatsApp', words: `message ${contact.phone}`, href: contact.whatsapp, away: true },
    { group: 'Actions', icon: 'fa-solid fa-phone', label: 'Call us', hint: contact.phone, words: 'phone telephone', href: contact.tel },
    { group: 'Actions', icon: 'fa-solid fa-copy', label: 'Copy email address', hint: contact.email, words: 'mail', act: copy },
    ...(themed ? [{ group: 'Actions', icon: 'fa-solid fa-circle-half-stroke', label: 'Switch light or dark', words: 'theme mode night colour', act: () => { close(); switchTheme() } }] : [])
  ]

  // Every word typed must be found; names that start with it come first.
  function search(text) {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean)
    if (!words.length) return items
    const score = (it) => {
      const name = it.label.toLowerCase()
      const all = `${name} ${it.words.toLowerCase()}`
      let sum = 0
      for (const w of words) {
        if (!all.includes(w)) return -1
        sum += name.startsWith(w) ? 3 : name.includes(` ${w}`) ? 2 : name.includes(w) ? 1 : 0
      }
      return sum
    }
    return items.map((it) => [score(it), it]).filter(([n]) => n >= 0).sort((a, b) => b[0] - a[0]).map(([, it]) => it)
  }
  $: found = search(query)
  $: query, (at = 0)
  $: titled = !query.trim()

  $: if (dialog) $paletteOpen ? open() : dialog.open && dialog.close()
  function open() {
    if (dialog.open) return
    query = ''
    at = 0
    copied = false
    dialog.showModal()
    input.focus()
  }
  const close = () => ($paletteOpen = false)

  async function copy() {
    try { await navigator.clipboard.writeText(contact.email); copied = true; setTimeout(close, 700) }
    catch { close(); location.href = `mailto:${contact.email}` }
  }
  function choose(item) {
    if (item.act) return item.act()
    close()
    if (item.away) window.open(item.href, '_blank', 'noopener')
    else location.href = item.href
  }
  async function move(to) {
    at = (to + found.length) % found.length
    await tick()
    dialog.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  }
  function key(e) {
    if (!found.length) return
    if (e.key === 'ArrowDown') move(at + 1)
    else if (e.key === 'ArrowUp') move(at - 1)
    else if (e.key === 'Enter') choose(found[at])
    else return
    e.preventDefault()
  }
  function shortcut(e) {
    if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return
    e.preventDefault()
    $paletteOpen = !$paletteOpen
  }
  onMount(() => close) // never left open behind a page change
</script>

<svelte:window on:keydown={shortcut} />

<!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-interactions -->
<dialog bind:this={dialog} class="palette" aria-label="Jump to" on:close={close} on:click={(e) => e.target === dialog && close()}>
  <div class="box">
    <div class="search">
      <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
      <input bind:this={input} bind:value={query} on:keydown={key} type="text" role="combobox" aria-expanded="true" aria-controls="palette-list" aria-activedescendant={found.length ? `palette-${at}` : undefined} aria-label="Search services and actions" placeholder="Where to?" autocomplete="off" autocapitalize="off" spellcheck="false" />
      <button type="button" class="esc" on:click={close}>esc</button>
    </div>
    <ul id="palette-list" role="listbox" aria-label="Results">
      {#each found as item, i (item.label)}
        {#if titled && item.group !== found[i - 1]?.group}<li class="group" role="presentation">{item.group}</li>{/if}
        <!-- svelte-ignore a11y-click-events-have-key-events a11y-no-noninteractive-element-to-interactive-role -->
        <li id="palette-{i}" class="item" role="option" aria-selected={i === at} on:pointermove={() => (at = i)} on:click={() => choose(item)}>
          <i class={item.icon} aria-hidden="true"></i><span class="label">{item.label}</span>
          <span class="hint">{copied && item.act === copy ? 'Copied' : item.hint ?? ''}</span>
          <span class="enter" aria-hidden="true">↵</span>
        </li>
      {:else}
        <li class="none" role="presentation">Nothing matches “{query}”. Try “security” or “quote”.</li>
      {/each}
    </ul>
  </div>
  <p class="sr-only" role="status">{copied ? 'Email address copied' : ''}</p>
</dialog>

<style>
  .palette { position: fixed; inset: 0; margin: min(16vh, 9rem) auto auto; width: min(38rem, calc(100vw - 2rem)); max-width: none; max-height: none; padding: 0; border: 0; background: none; color: var(--ink); opacity: 0; transform: translateY(-10px) scale(.97); transition: opacity .14s ease-out, transform .16s ease-out, overlay .16s allow-discrete, display .16s allow-discrete; }
  .palette[open] { opacity: 1; transform: none; transition: opacity .16s ease-out, transform .42s var(--spring), overlay .42s allow-discrete, display .42s allow-discrete; }
  @starting-style { .palette[open] { opacity: 0; transform: translateY(-14px) scale(.96); } }
  .palette::backdrop { background: rgba(4, 12, 20, .38); opacity: 0; transition: opacity .2s, overlay .2s allow-discrete, display .2s allow-discrete; }
  .palette[open]::backdrop { opacity: 1; }
  @starting-style { .palette[open]::backdrop { opacity: 0; } }

  .box { overflow: hidden; border: 1px solid color-mix(in srgb, var(--ink) 14%, transparent); border-radius: 18px; background: color-mix(in srgb, var(--surface) 82%, transparent); backdrop-filter: blur(32px) saturate(1.8); -webkit-backdrop-filter: blur(32px) saturate(1.8); box-shadow: var(--lip), 0 2px 6px rgba(0, 0, 0, .12), 0 40px 90px -20px rgba(0, 0, 0, .5); }
  .search { display: flex; align-items: center; gap: .9rem; padding: 0 1.1rem 0 1.25rem; border-bottom: 1px solid color-mix(in srgb, var(--ink) 11%, transparent); }
  .search i { color: var(--muted); }
  input { flex: 1; min-width: 0; height: 3.75rem; border: 0; background: none; color: var(--ink); font-size: 1.15rem; letter-spacing: -.012em; outline: none; }
  input::placeholder { color: var(--muted); }
  .esc { padding: .2rem .5rem; border: 1px solid color-mix(in srgb, var(--ink) 18%, transparent); border-radius: 6px; color: var(--muted); font-size: .75rem; font-weight: 500; }
  .esc:hover { color: var(--ink); }
  ul { max-height: min(24rem, 52vh); overflow-y: auto; overscroll-behavior: contain; padding: .5rem; scroll-padding: .5rem; }
  .group { padding: .7rem .75rem .35rem; color: var(--muted); font-size: .78rem; font-weight: 600; }
  .item { display: flex; align-items: center; gap: .85rem; min-height: 2.75rem; padding: 0 .75rem; border-radius: 10px; cursor: pointer; font-size: .98rem; font-weight: 500; }
  .item i { width: 1.4rem; text-align: center; color: var(--accent); }
  .label { flex: 1; }
  .hint { color: var(--muted); font-size: .85rem; font-weight: 400; }
  .enter { opacity: 0; }
  .item[aria-selected='true'] { background: var(--btn); color: var(--btn-ink); }
  .item[aria-selected='true'] :is(i, .hint, .enter) { color: inherit; opacity: 1; }
  .none { padding: 2rem 1rem; text-align: center; color: var(--muted); }
  @media (max-width: 639px) { .palette { margin-top: 1rem; } .item { min-height: 3rem; } .enter { display: none; } }
</style>
