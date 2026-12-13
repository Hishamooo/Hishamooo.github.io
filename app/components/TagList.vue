<script setup lang="ts">
defineProps<{ tags: string[]; label?: string }>()
</script>

<template>
  <ul class="flex flex-wrap gap-2" :aria-label="label ?? 'Technologies'">
    <li v-for="tag in tags" :key="tag" class="rounded-full border border-line bg-surface px-2.5 py-0.5 text-xs font-medium text-muted">
      {{ tag }}
    </li>
  </ul>
</template>
