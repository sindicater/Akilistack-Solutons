<script>
  import Brand from './Brand.svelte'
  import { contact, services, socials } from './data.js'

  export let home = true
  const base = home ? '' : '/'

  const year = new Date().getFullYear()
  const company = [['How we work', '#approach'], ['Why us', '#why'], ['About', '#about'], ['FAQ', '#faq'], ['Contact', '#contact']]
</script>

<footer class="foot" class:light={home}>
  <div class="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1.2fr_.8fr_1.2fr]">
    <div>
      <Brand onDark={!home} {home} />
      <p class="mt-5 max-w-xs text-[.95rem] leading-relaxed">Custom software, cybersecurity and digital systems for organisations across Kenya.</p>
      <p class="mt-4 slogan font-semibold">Smart thinking, secure solutions.</p>
    </div>
    <div>
      <h2>Services</h2>
      <ul>{#each services as s}<li><a href="/{s.slug}/">{s.title}</a></li>{/each}</ul>
    </div>
    <div>
      <h2>Company</h2>
      <ul>{#each company as [label, href]}<li><a href={href.startsWith('/') ? href : base + href}>{label}</a></li>{/each}</ul>
    </div>
    <div>
      <h2>Contact</h2>
      <ul>
        <li><a href={contact.tel}>{contact.phone}</a></li>
        <li><a href={contact.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></li>
        <li><a href="mailto:{contact.email}">{contact.email}</a></li>
        <li>{contact.location}</li>
      </ul>
    </div>
  </div>
  <div class="bottom">
    <div class="wrap flex flex-wrap items-center justify-between gap-4 py-6 text-sm">
      <p>© {year} Akilistack Solutions. All rights reserved.</p>
      {#if socials.length}
        <div class="flex gap-5 text-lg">{#each socials as s}<a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}><i class="fa-brands {s.icon}" aria-hidden="true"></i></a>{/each}</div>
      {/if}
    </div>
  </div>
</footer>

<style>
  .foot { background: var(--foot); color: rgba(255, 255, 255, .72); }
  h2, .slogan { color: #fff; font-weight: 600; }
  ul { margin-top: 1rem; display: grid; gap: .65rem; font-size: .95rem; }
  a { transition: color .18s; }
  ul a:hover { color: #fff; }
  .bottom { border-top: 1px solid rgba(255, 255, 255, .12); }
  .light { background: var(--bg-alt); color: var(--muted); border-top: 1px solid var(--line); }
  .light h2, .light .slogan, .light :global(a[aria-label]), .light ul a:hover { color: var(--ink); }
  .light .bottom { border-color: var(--line); }
</style>
