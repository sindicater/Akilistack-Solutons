<script>
  const points = [
    'Systems built around how your people really work, whatever the industry',
    'One organisation-wide licence — no per-user fees',
    'Hosted on your own infrastructure, under your control',
    'Proven on large, mission-critical environments'
  ]
  const audiences = [
    ['fa-building-shield', 'Public sector', 'National and public institutions'],
    ['fa-briefcase', 'Enterprise', 'Established and growing businesses'],
    ['fa-graduation-cap', 'Education', 'Places of learning and training'],
    ['fa-hospital', 'Health', 'Hospitals and clinical teams']
  ]
</script>

<section id="about" class="section">
  <div class="wrap grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
    <div data-reveal>
      <h2 class="title">A Nairobi technology company you can rely on</h2>
      <p class="lead">Akilistack Solutions is a solution builder. We design and deliver software, networks, cybersecurity and workflow systems for businesses, public institutions, schools and hospitals. We think problems through and build securely, so our clients get solutions that are dependable today and ready for tomorrow.</p>
      <ul class="mt-8 space-y-3.5">
        {#each points as point}<li class="flex items-start gap-3 font-medium"><i class="fa-solid fa-check accent mt-1.5 text-sm" aria-hidden="true"></i><span>{point}</span></li>{/each}
      </ul>
    </div>
    <div class="self-center" data-reveal>
      <h3 class="card-title">Who we work with</h3>
      <ul class="group mt-4">
        {#each audiences as [icon, label, desc]}
          <li class="row flex items-center gap-5 py-5">
            <div class="icon-box"><i class="fa-solid {icon}" aria-hidden="true"></i></div>
            <div><p class="font-semibold">{label}</p><p class="muted text-[.95rem]">{desc}</p></div>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  .group { padding-inline: 1.4rem; border: 1px solid var(--line); border-radius: var(--round); background: var(--surface); box-shadow: var(--shadow); }
  .row:not(:first-child) { border-top: 1px solid var(--line); }
</style>
