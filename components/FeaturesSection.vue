<template>
  <section id="features" class="section">
    <div class="container">
      <div class="intro-block">
        <h2 class="section-title">{{ siteConfig.intro.title }}</h2>
        <p class="section-lead">{{ siteConfig.intro.body }}</p>
      </div>

      <div class="feature-rows">
        <article
          v-for="(feature, index) in siteConfig.features"
          :key="feature.title"
          class="feature-row"
          :class="{ reversed: index % 2 === 1 }"
        >
          <div class="feature-copy">
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-desc">{{ feature.description }}</p>
          </div>

          <div
            class="feature-media-slot"
            :role="feature.mediaSrc ? undefined : 'img'"
            :aria-label="feature.mediaSrc ? undefined : feature.mediaLabel"
          >
            <img
              v-if="feature.mediaSrc"
              :src="feature.mediaSrc"
              :alt="feature.mediaLabel"
              class="feature-media-img"
              loading="lazy"
            />
            <span v-else class="mono-meta">{{ feature.mediaLabel }}</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { siteConfig } from '~/site.config'
</script>

<style scoped>
.intro-block {
  max-width: 42rem;
  margin-inline: auto;
  text-align: center;
  margin-bottom: 88px;
}

@media (min-width: 860px) {
  .intro-block {
    margin-bottom: 112px;
  }
}

.feature-rows {
  display: flex;
  flex-direction: column;
  gap: 88px;
}

@media (min-width: 860px) {
  .feature-rows {
    gap: 116px;
  }
}

.feature-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: center;
}

@media (min-width: 860px) {
  .feature-row {
    grid-template-columns: 1fr 1.2fr;
    gap: 72px;
  }

  .feature-row.reversed {
    grid-template-columns: 1.2fr 1fr;
  }

  .feature-row.reversed .feature-copy {
    order: 2;
  }

  .feature-row.reversed .feature-media-slot {
    order: 1;
  }
}

.feature-title {
  margin: 0 0 14px;
  font-size: clamp(1.375rem, 2.2vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.022em;
  line-height: 1.22;
  color: var(--text-primary);
}

.feature-desc {
  margin: 0;
  font-size: 1.025rem;
  line-height: 1.72;
  color: var(--text-muted);
}

.feature-media-slot {
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  text-align: center;
  transition: background-color 0.2s ease, border-color 0.2s ease;
}

.feature-media-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
</style>
