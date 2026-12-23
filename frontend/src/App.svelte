<script>
  import './home.css'
  import { onMount } from 'svelte'
  import Navbar from './lib/Navbar.svelte'
  import Hero from './lib/Hero.svelte'
  import Stats from './lib/Stats.svelte'
  import Services from './lib/Services.svelte'
  import { reveal } from './lib/reveal.js'
  import CustomCTA from './lib/CustomCTA.svelte'
  import Approach from './lib/Approach.svelte'
  import About from './lib/About.svelte'
  import WhyUs from './lib/WhyUs.svelte'
  import Faq from './lib/Faq.svelte'
  import Contact from './lib/Contact.svelte'
  import Footer from './lib/Footer.svelte'
  import Dock from './lib/Dock.svelte'
  import WhatsAppButton from './lib/WhatsAppButton.svelte'

  onMount(() => {
    // Scroll restoration is disabled pre-paint in index.html; open at the top
    // unless the visitor arrived via an in-page link (#services, #contact, …).
    const target = window.location.hash.length > 1 && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' })

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) return reveal()
  })
</script>

<a href="#main" class="skip btn btn-primary">Skip to content</a>
<Navbar />
<main id="main">
  <Hero />
  <Stats />
  <Services />
  <Approach />
  <WhyUs />
  <About />
  <CustomCTA />
  <Faq />
  <Contact />
</main>
<Footer />
<Dock />
<WhatsAppButton />

<style>
  .skip { position: fixed; top: .75rem; left: .75rem; z-index: 100; transform: translateY(-200%); }
  .skip:focus { transform: none; }
</style>
