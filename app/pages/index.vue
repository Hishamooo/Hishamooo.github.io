<script setup lang="ts">
import { portfolio } from '~~/content/portfolio'

const { person, about, experience, skills } = portfolio
const featured = portfolio.projects.filter((p) => !p.secondary)
const more = portfolio.projects.filter((p) => p.secondary)

usePageSeo({ title: portfolio.seo.title, description: portfolio.seo.description, path: '/' })

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: person.name,
        jobTitle: person.jobTitle,
        url: `${portfolio.siteUrl}/`,
        address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' },
        sameAs: [person.linkedin, person.github],
      }),
    },
  ],
})

const button =
  'inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors'
</script>

<template>
  <div>
    <!-- Hero -->
    <section aria-labelledby="hero-name" class="mx-auto max-w-5xl px-5 pt-16 pb-20 sm:pt-24">
      <h1 id="hero-name" class="text-4xl font-bold tracking-tight sm:text-5xl">{{ person.name }}</h1>
      <p class="mt-4 max-w-2xl text-lg text-muted sm:text-xl">{{ person.title }}</p>
      <p class="mt-3 inline-flex items-center gap-1.5 text-sm text-muted">
        <AppIcon name="map-pin" /> {{ person.location }}
      </p>
      <div class="mt-8 flex flex-wrap gap-3">
        <a :href="person.linkedin" target="_blank" rel="noopener" :class="[button, 'bg-accent text-accent-fg hover:opacity-90']">
          <AppIcon name="linkedin" /> LinkedIn<span class="sr-only"> (opens in a new tab)</span>
        </a>
        <a :href="`mailto:${person.email}`" :class="[button, 'border border-line hover:bg-surface']">
          <AppIcon name="mail" /> Email
        </a>
        <a :href="portfolio.cvPath" download :class="[button, 'border border-line hover:bg-surface']">
          <AppIcon name="download" /> Download CV<span class="sr-only"> (PDF)</span>
        </a>
      </div>
    </section>

    <!-- About -->
    <section aria-labelledby="about" class="border-t border-line bg-surface">
      <div class="mx-auto max-w-5xl px-5 py-16">
        <SectionHeading id="about" title="About" />
        <p class="max-w-3xl text-lg leading-relaxed">{{ about }}</p>
        <dl class="mt-8 grid max-w-3xl gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt class="font-semibold">Education</dt>
            <dd class="mt-1 text-muted">{{ portfolio.education }}</dd>
          </div>
          <div>
            <dt class="font-semibold">Languages</dt>
            <dd class="mt-1 text-muted">{{ portfolio.languages }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Experience -->
    <section aria-labelledby="experience" class="border-t border-line">
      <div class="mx-auto max-w-5xl px-5 py-16">
        <SectionHeading id="experience" title="Experience" />
        <ol class="relative space-y-10 border-l border-line pl-6">
          <li v-for="job in experience" :key="job.company + job.start" class="relative">
            <span class="absolute top-2 -left-[1.85rem] size-2.5 rounded-full bg-accent ring-4 ring-bg" aria-hidden="true" />
            <h3 class="text-lg font-semibold">
              {{ job.role }} <span class="text-muted">·</span> {{ job.company }}
            </h3>
            <p class="mt-1 text-sm text-muted">
              <time>{{ job.start }}</time> – <time>{{ job.end }}</time> · {{ job.location }}
            </p>
            <p class="mt-3 max-w-3xl">{{ job.summary }}</p>
            <TagList :tags="job.tags" class="mt-3" />
          </li>
        </ol>
      </div>
    </section>

    <!-- Projects -->
    <section aria-labelledby="projects" class="border-t border-line bg-surface">
      <div class="mx-auto max-w-5xl px-5 py-16">
        <SectionHeading id="projects" title="Projects" />
        <div class="grid gap-6 md:grid-cols-2">
          <ProjectCard v-for="project in featured" :key="project.slug" :project="project" />
        </div>
        <template v-if="more.length">
          <h3 class="mt-14 mb-6 text-xl font-semibold">More projects</h3>
          <div class="grid gap-6 md:grid-cols-3">
            <ProjectCard v-for="project in more" :key="project.slug" :project="project" />
          </div>
        </template>
      </div>
    </section>

    <!-- Skills -->
    <section aria-labelledby="skills" class="border-t border-line">
      <div class="mx-auto max-w-5xl px-5 py-16">
        <SectionHeading id="skills" title="Skills" />
        <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div v-for="group in skills" :key="group.title">
            <h3 class="mb-3 font-semibold">{{ group.title }}</h3>
            <TagList :tags="group.items" :label="group.title" />
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section aria-labelledby="contact" class="border-t border-line bg-surface">
      <div class="mx-auto max-w-5xl px-5 py-16">
        <SectionHeading id="contact" title="Contact" />
        <ul class="flex flex-col gap-3 sm:flex-row sm:gap-8">
          <li>
            <a :href="`mailto:${person.email}`" class="inline-flex items-center gap-2 text-accent underline-offset-4 hover:underline">
              <AppIcon name="mail" /> {{ person.email }}
            </a>
          </li>
          <li>
            <a :href="person.linkedin" target="_blank" rel="noopener" class="inline-flex items-center gap-2 text-accent underline-offset-4 hover:underline">
              <AppIcon name="linkedin" /> linkedin.com/in/hisham-al-hafez<span class="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
