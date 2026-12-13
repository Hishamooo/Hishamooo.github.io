<script setup lang="ts">
import { portfolio } from '~~/content/portfolio'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
    <div class="mx-auto flex max-w-5xl items-center gap-4 px-5 py-3">
      <NuxtLink to="/" class="font-semibold tracking-tight">{{ portfolio.person.name }}</NuxtLink>
      <nav aria-label="Sections" class="ml-auto hidden sm:block">
        <ul class="flex gap-1 text-sm">
          <li v-for="section in sections" :key="section.id">
            <NuxtLink :to="`/#${section.id}`" class="rounded-md px-3 py-2 text-muted hover:bg-surface hover:text-fg">
              {{ section.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
      <ThemeToggle class="ml-auto sm:ml-0" />
    </div>
  </header>
</template>
