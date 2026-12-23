<script>
  // A service drawn as an app icon. Used in the Dock and on the service cards. Colours: .app-* in app.css
  export let name
  export let icon
</script>

<span class="app app-{name}" aria-hidden="true"><i class={icon}></i></span>
