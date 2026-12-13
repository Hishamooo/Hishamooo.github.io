<script setup lang="ts">
useHead({
  script: [
    {
      // Applies a saved theme choice before first paint, avoiding a flash of the wrong theme.
      innerHTML:
        "try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}",
      tagPosition: 'head',
    },
  ],
  // Without JavaScript the toggle can't work, so it isn't shown; the system theme still applies.
  noscript: [{ innerHTML: '<style>.theme-toggle{display:none}</style>' }],
})
</script>

<template>
  <a href="#main" class="sr-only z-20 rounded-md bg-accent px-4 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
    Skip to content
  </a>
  <SiteHeader />
  <main id="main">
    <NuxtPage />
  </main>
  <SiteFooter />
</template>
