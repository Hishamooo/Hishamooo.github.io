<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: notFound.value ? 'Page not found' : 'Something went wrong', robots: 'noindex' })
</script>

<template>
  <SiteHeader />
  <main id="main" class="mx-auto max-w-5xl px-5 py-24">
    <h1 class="text-3xl font-bold tracking-tight">{{ notFound ? 'Page not found' : 'Something went wrong' }}</h1>
    <p class="mt-4 text-muted">
      {{ notFound ? 'This page does not exist or has moved.' : 'Please try again.' }}
    </p>
    <NuxtLink to="/" class="mt-8 inline-flex items-center gap-2 font-medium text-accent underline-offset-4 hover:underline" @click="clearError()">
      <AppIcon name="arrow-left" /> Back to the home page
    </NuxtLink>
  </main>
  <SiteFooter />
</template>
