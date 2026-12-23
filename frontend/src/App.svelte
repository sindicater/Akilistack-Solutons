<script>
  import './classic.css'
  import { onMount } from 'svelte'
  import Navbar from './lib/Navbar.svelte'
  import Hero from './lib/Hero.svelte'
  import Stats from './lib/Stats.svelte'
  import Services from './lib/Services.svelte'
  import CustomCTA from './lib/CustomCTA.svelte'
  import Approach from './lib/Approach.svelte'
  import About from './lib/About.svelte'
  import WhyUs from './lib/WhyUs.svelte'
  import Faq from './lib/Faq.svelte'
  import Contact from './lib/Contact.svelte'
  import Footer from './lib/Footer.svelte'
  import SoundButton from './lib/SoundButton.svelte'
  import WhatsAppButton from './lib/WhatsAppButton.svelte'

  onMount(() => {
    // Scroll restoration is disabled pre-paint in index.html; open at the top
    // unless the visitor arrived via an in-page link (#services, #contact, …).
    const target = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, left: 0, behavior: 'auto' })

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('[data-reveal]').forEach((item) => {
      item.classList.add('reveal')
      observer.observe(item)
    })

    // The services section replays its entrance (cards slide, logos roll) on every visit.
    const replay = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.classList.toggle('motion-visible', entry.isIntersecting))
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    document.querySelectorAll('#services, .service-card').forEach((item, index) => {
      item.classList.add('motion-reveal')
      if (item.matches('.service-card')) item.classList.add(index % 2 ? 'motion-from-right' : 'motion-from-left')
      item.style.setProperty('--motion-delay', `${(index % 4) * 25}ms`)
      replay.observe(item)
    })

    return () => { observer.disconnect(); replay.disconnect() }
  })
</script>

<a href="#main" class="skip btn btn-primary">Skip to content</a>
<Navbar />
<main id="main">
  <Hero />
  <Stats />
  <Services />
  <CustomCTA />
  <Approach />
  <About />
  <WhyUs />
  <Faq />
  <Contact />
</main>
<Footer />
<!-- M types a letter here, so it does not switch the sound. -->
<SoundButton pill shortcut={false} />
<WhatsAppButton />

<style>
  .skip { position: fixed; top: .75rem; left: .75rem; z-index: 100; transform: translateY(-200%); }
  .skip:focus { transform: none; }
</style>
