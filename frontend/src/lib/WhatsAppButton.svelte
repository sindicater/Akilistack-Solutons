<script>
  import { onMount } from 'svelte'
  import { contact } from './data.js'

  // Hidden while the contact section is on screen: WhatsApp is already offered there.
  export let docked = false // the Dock has WhatsApp in it on larger screens
  let show = false
  onMount(() => {
    const target = document.querySelector('#contact')
    let atContact = false
    const update = () => (show = window.scrollY > 500 && !atContact)
    const observer = new IntersectionObserver(([e]) => { atContact = e.isIntersecting; update() })
    observer.observe(target)
    window.addEventListener('scroll', update, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', update) }
  })
</script>

<a href={contact.whatsapp} target="_blank" rel="noreferrer" class="wa" class:show class:docked aria-label="Chat with us on WhatsApp">
  <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
</a>

<style>
  .wa { position: fixed; right: 1.25rem; bottom: 1.25rem; z-index: 40; display: grid; place-items: center; width: 3.5rem; height: 3.5rem; border-radius: 999px; background: #128c4a; color: #fff; font-size: 1.75rem; box-shadow: inset 0 1px 0 rgba(255, 255, 255, .25), 0 2px 5px rgba(0, 0, 0, .2), 0 12px 28px -8px rgba(0, 0, 0, .45); opacity: 0; visibility: hidden; transform: translateY(12px) scale(.8); transition: opacity .2s, transform .5s var(--spring), visibility .2s, background-color .2s, scale .45s var(--spring); }
  .wa.show { opacity: 1; visibility: visible; transform: none; }
  .wa:hover { background: #0f753e; scale: 1.06; }
  .wa:active { scale: .92; transition-duration: .2s, .5s, .2s, .2s, 70ms; }
  @media (min-width: 1024px) and (min-height: 600px) { .docked { display: none; } }
</style>
