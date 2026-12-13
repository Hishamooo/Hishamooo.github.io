<script setup lang="ts">
import { portfolio } from '~~/content/portfolio'

const route = useRoute('projects-slug')
const project = portfolio.projects.find((p) => p.slug === route.params.slug && p.detail)
if (!project?.detail) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found', fatal: true })
}
const detail = project.detail
const images = detail.images.map((image) => resolveProjectImage(project.slug, image))

usePageSeo({
  title: `${project.title} — ${portfolio.person.name}`,
  description: project.summary,
  path: `/projects/${project.slug}`,
})
</script>

<template>
  <article class="mx-auto max-w-5xl px-5 py-12 sm:py-16">
    <NuxtLink to="/#projects" class="inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline">
      <AppIcon name="arrow-left" /> All projects
    </NuxtLink>

    <header class="mt-8">
      <p v-if="project.context" class="text-xs font-medium tracking-wide text-muted uppercase">{{ project.context }}</p>
      <h1 class="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">{{ project.title }}</h1>
      <p class="mt-4 max-w-3xl text-lg text-muted">{{ detail.description }}</p>
      <TagList :tags="project.tags" class="mt-5" />
      <a
        v-if="project.link"
        :href="project.link.href"
        target="_blank"
        rel="noopener"
        class="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg hover:opacity-90"
      >
        {{ project.link.label }} <AppIcon name="external" /><span class="sr-only"> (opens in a new tab)</span>
      </a>
    </header>

    <section aria-labelledby="highlights" class="mt-12">
      <h2 id="highlights" class="text-xl font-semibold">What I built</h2>
      <ul class="mt-4 max-w-3xl list-disc space-y-2 pl-5 marker:text-muted">
        <li v-for="item in detail.highlights" :key="item">{{ item }}</li>
      </ul>
    </section>

    <section v-if="images.length" aria-labelledby="screenshots" class="mt-12">
      <h2 id="screenshots" class="text-xl font-semibold">Screenshots</h2>
      <ul class="mt-6 grid gap-6 md:grid-cols-2">
        <li v-for="(image, index) in images" :key="image.src">
          <a :href="image.src.replace('-800.', '-1600.')" class="block overflow-hidden rounded-xl border border-line bg-surface">
            <img
              :src="image.src"
              :srcset="image.srcset"
              sizes="(min-width: 768px) 480px, 100vw"
              :width="image.width"
              :height="image.height"
              :alt="image.alt"
              :loading="index < 2 ? 'eager' : 'lazy'"
              decoding="async"
              class="h-auto w-full"
            >
            <span class="sr-only"> (open full size)</span>
          </a>
        </li>
      </ul>
    </section>
  </article>
</template>
