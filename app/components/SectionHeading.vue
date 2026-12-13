<script setup lang="ts">
defineProps<{ id: string; title: string }>()
</script>

<template>
  <h2 :id="id" class="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">{{ title }}</h2>
</template>
