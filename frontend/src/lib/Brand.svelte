<script>
  // Both marks are rendered; CSS picks one, so there is no flash on theme change.
  export let onDark = false
  export let home = true
</script>

<a href={home ? '#home' : '/'} class="flex items-center gap-3" aria-label="Akilistack Solutions home">
  {#if onDark}
    <img src="/logo-mark-white.webp" alt="" class="h-8 w-auto" />
  {:else}
    <img src="/logo-mark.webp" alt="" class="h-8 w-auto dark:hidden" />
    <img src="/logo-mark-white.webp" alt="" class="hidden h-8 w-auto dark:block" />
  {/if}
  <span class="text-[1.05rem] font-bold leading-none tracking-tight">Akilistack <span class={onDark ? 'text-teal-light dark:text-[#82dfaa]' : 'accent'}>Solutions</span></span>
</a>
