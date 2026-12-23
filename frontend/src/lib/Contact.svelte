<script>
  import { contact, services, topic } from './data.js'

  let form = { name: '', email: '', company: '', message: '' }
  let status = 'idle'

  const topics = [...services.map((s) => s.title), 'Custom build', 'Something else']

  const summary = () => [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Organisation: ${form.company || 'Not provided'}`,
    `Interested in: ${$topic || 'Not specified'}`,
    '',
    form.message
  ].join('\n')

  // Both buttons submit the form, so the browser validates it before either route opens.
  function submit(event) {
    if (event.submitter?.value === 'whatsapp') {
      window.open(`${contact.whatsapp}?text=${encodeURIComponent(summary())}`, '_blank', 'noopener')
      return
    }
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`)
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(summary())}`
    status = 'opened'
  }

  const details = [
    { icon: 'fa-brands fa-whatsapp', label: 'WhatsApp', value: contact.phone, href: contact.whatsapp },
    { icon: 'fa-solid fa-phone', label: 'Phone', value: contact.phone, href: contact.tel },
    { icon: 'fa-solid fa-envelope', label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: 'fa-solid fa-location-dot', label: 'Location', value: contact.location, href: null }
  ]
</script>

<section id="contact" class="section contact">
  <div class="wrap grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
    <div data-reveal>
      <h2 class="title">Let's build something secure</h2>
      <p class="lead">Tell us what you need: a demo, a quote or a conversation. We usually reply within one working day.</p>
      <ul class="mt-10 space-y-6">
        {#each details as d}
          <li class="flex items-center gap-4">
            <div class="icon-box"><i class={d.icon} aria-hidden="true"></i></div>
            <div class="min-w-0">
              <p class="muted text-sm">{d.label}</p>
              {#if d.href}<a href={d.href} target={d.href.startsWith('https') ? '_blank' : undefined} rel="noreferrer" class="value font-semibold">{d.value}</a>
              {:else}<p class="font-semibold">{d.value}</p>{/if}
            </div>
          </li>
        {/each}
      </ul>
    </div>

    <div class="card form-card p-6 sm:p-9" data-reveal>
      {#if status === 'opened'}
        <div class="flex h-full flex-col items-center justify-center py-10 text-center" role="status">
          <div class="icon-box !h-14 !w-14 text-2xl"><i class="fa-solid fa-envelope" aria-hidden="true"></i></div>
          <h3 class="mt-5 text-xl font-bold">Your email app is ready</h3>
          <p class="muted mt-2 max-w-sm">Finish sending your message from your email app. If it didn't open, write to {contact.email}.</p>
          <button class="btn btn-ghost mt-6" on:click={() => (status = 'idle')}>Edit message</button>
        </div>
      {:else}
        <form class="space-y-5" on:submit|preventDefault={submit}>
          <div class="grid gap-5 sm:grid-cols-2">
            <div><label class="field-label" for="name">Name</label><input id="name" class="field" autocomplete="name" bind:value={form.name} required maxlength="120" /></div>
            <div><label class="field-label" for="email">Email</label><input id="email" type="email" class="field" autocomplete="email" bind:value={form.email} required maxlength="200" /></div>
            <div><label class="field-label" for="company">Organisation <span class="muted font-normal">(optional)</span></label><input id="company" class="field" autocomplete="organization" bind:value={form.company} maxlength="160" /></div>
            <div><label class="field-label" for="topic">Interested in <span class="muted font-normal">(optional)</span></label>
              <select id="topic" class="field" bind:value={$topic}>
                <option value="">Choose a service</option>
                {#each topics as t}<option value={t}>{t}</option>{/each}
              </select>
            </div>
          </div>
          <div><label class="field-label" for="message">Message</label><textarea id="message" rows="5" class="field resize-y" bind:value={form.message} required maxlength="4000" placeholder="How can we help?"></textarea></div>
          <div class="grid gap-3 sm:grid-cols-2">
            <button type="submit" value="email" class="btn btn-primary"><i class="fa-solid fa-envelope" aria-hidden="true"></i> Continue in email</button>
            <button type="submit" value="whatsapp" class="btn btn-ghost"><i class="fa-brands fa-whatsapp !text-lg" aria-hidden="true"></i> Send on WhatsApp</button>
          </div>
          <p class="muted text-sm">Your app opens with the message ready to send.</p>
        </form>
      {/if}
    </div>
  </div>
</section>

<style>
  .contact { background: var(--bg-alt); border-top: 1px solid var(--line); }
  .form-card { box-shadow: var(--shadow); }
  .value { overflow-wrap: anywhere; transition: color .18s; }
  .value:hover { color: var(--accent); }
  select { height: 3.125rem; }
</style>
