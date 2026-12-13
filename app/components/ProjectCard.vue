<script setup lang="ts">
import type { Project } from '~~/content/portfolio'

defineProps<{ project: Project }>()
</script>

<template>
  <article class="flex flex-col rounded-xl border border-line bg-bg p-6">
    <p v-if="project.context" class="text-xs font-medium tracking-wide text-muted uppercase">{{ project.context }}</p>
    <h3 class="mt-1 text-lg font-semibold">{{ project.title }}</h3>
    <p class="mt-3 text-muted">{{ project.summary }}</p>
    <TagList :tags="project.tags" class="mt-4" />
    <div v-if="project.detail || project.link" class="mt-auto flex flex-wrap gap-4 pt-5 text-sm font-medium">
      <NuxtLink v-if="project.detail" :to="`/projects/${project.slug}`" class="text-accent underline-offset-4 hover:underline">
        Details<span class="sr-only"> about {{ project.title }}</span>
      </NuxtLink>
      <a v-if="project.link" :href="project.link.href" target="_blank" rel="noopener" class="inline-flex items-center gap-1 text-accent underline-offset-4 hover:underline">
        {{ project.link.label }}<span class="sr-only"> for {{ project.title }} (opens in a new tab)</span>
        <AppIcon name="external" />
      </a>
    </div>
  </article>
</template>
