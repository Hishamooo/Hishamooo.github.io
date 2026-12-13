<script setup lang="ts">
// The theme follows the system setting until the visitor picks one here.
// The choice is applied before first paint by the inline script in app.vue.
const isDark = ref(false)

onMounted(() => {
  isDark.value = document.documentElement.dataset.theme
    ? document.documentElement.dataset.theme === 'dark'
    : window.matchMedia('(prefers-color-scheme: dark)').matches
})

function toggle() {
  isDark.value = !isDark.value
  const theme = isDark.value ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts for this page only.
  }
}
</script>

<template>
  <button
    type="button"
    class="theme-toggle inline-flex size-10 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-fg"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="toggle"
  >
    <AppIcon :name="isDark ? 'sun' : 'moon'" class="text-xl" />
  </button>
</template>
