<script setup lang="ts">
import { portfolio } from '~~/content/portfolio'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line">
    <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-5 py-8 text-sm text-muted">
      <p>© {{ year }} {{ portfolio.person.name }}</p>
      <ul class="ml-auto flex gap-2">
        <li>
          <a :href="portfolio.person.linkedin" class="inline-flex size-10 items-center justify-center rounded-lg hover:bg-surface hover:text-fg" rel="noopener" target="_blank">
            <AppIcon name="linkedin" class="text-lg" />
            <span class="sr-only">LinkedIn (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a :href="portfolio.person.github" class="inline-flex size-10 items-center justify-center rounded-lg hover:bg-surface hover:text-fg" rel="noopener" target="_blank">
            <AppIcon name="github" class="text-lg" />
            <span class="sr-only">GitHub (opens in a new tab)</span>
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>
