<script>
  const audiences = [
    ['fa-building-shield', 'Public sector', 'National and public institutions'],
    ['fa-briefcase', 'Enterprise', 'Established and growing businesses'],
    ['fa-graduation-cap', 'Education', 'Places of learning and training'],
    ['fa-hospital', 'Health', 'Hospitals and clinical teams']
  ]
</script>

<section id="about" class="section">
  <div class="wrap grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
    <div data-reveal>
      <h2 class="title">A Nairobi technology company you can rely on</h2>
      <p class="lead">We build software, networks, security and workflow systems that are dependable today and ready for tomorrow. They run on your own infrastructure, under your control.</p>
    </div>
    <div data-reveal>
      <h3 class="sr-only">Who we work with</h3>
      <ul>
        {#each audiences as [icon, label, desc]}
          <li class="flex items-center gap-5 py-5">
            <i class="fa-solid {icon} accent w-7 text-center text-xl" aria-hidden="true"></i>
            <div><p class="font-semibold">{label}</p><p class="muted text-[.95rem]">{desc}</p></div>
          </li>
        {/each}
      </ul>
    </div>
  </div>
</section>

<style>
  li:not(:first-child) { border-top: 1px solid var(--line); }
</style>
