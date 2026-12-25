<template>
  <section id="top" class="hero">
    <div class="hero-media" aria-hidden="true">
      <video
        v-if="siteConfig.hero.videoSrc"
        ref="videoRef"
        class="hero-video"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
        :poster="siteConfig.hero.posterSrc || undefined"
      >
        <source :src="siteConfig.hero.videoSrc" type="video/webm" />
      </video>
      <div class="hero-scrim" />
    </div>

    <div class="container hero-content">
      <div class="hero-copy">
        <h1 class="hero-title">{{ siteConfig.hero.title }}</h1>
        <p class="hero-subtitle">{{ siteConfig.hero.subtitle }}</p>

        <div class="hero-actions">
          <a
            :href="siteConfig.links.modrinth"
            target="_blank"
            rel="noopener noreferrer"
            :title="`Download on Modrinth (${siteConfig.compatibility})`"
            class="hero-cta-primary hero-cta-modrinth"
          >
            <svg
              class="cta-icon"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M12.252.004a11.78 11.768 0 0 0-8.92 3.73a11 11 0 0 0-2.17 3.11a11.37 11.359 0 0 0-1.16 5.169c0 1.42.17 2.5.6 3.77c.24.759.77 1.899 1.17 2.529a12.3 12.298 0 0 0 8.85 5.639c.44.05 2.54.07 2.76.02c.2-.04.22.1-.26-1.7l-.36-1.37l-1.01-.06a8.5 8.489 0 0 1-5.18-1.8a5.3 5.3 0 0 1-1.3-1.26c0-.05.34-.28.74-.5a37.572 37.545 0 0 1 2.88-1.629c.03 0 .5.45 1.06.98l1 .97l2.07-.43l2.06-.43l1.47-1.47c.8-.8 1.48-1.5 1.48-1.52c0-.09-.42-1.63-.46-1.7c-.04-.06-.2-.03-1.02.18c-.53.13-1.2.3-1.45.4l-.48.15l-.53.53l-.53.53l-.93.1l-.93.07l-.52-.5a2.7 2.7 0 0 1-.96-1.7l-.13-.6l.43-.57c.68-.9.68-.9 1.46-1.1c.4-.1.65-.2.83-.33c.13-.099.65-.579 1.14-1.069l.9-.9l-.7-.7l-.7-.7l-1.95.54c-1.07.3-1.96.53-1.97.53c-.03 0-2.23 2.48-2.63 2.97l-.29.35l.28 1.03c.16.56.3 1.16.31 1.34l.03.3l-.34.23c-.37.23-2.22 1.3-2.84 1.63c-.36.2-.37.2-.44.1c-.08-.1-.23-.6-.32-1.03c-.18-.86-.17-2.75.02-3.73a8.84 8.84 0 0 1 7.9-6.93c.43-.03.77-.08.78-.1c.06-.17.5-2.999.47-3.039c-.01-.02-.1-.02-.2-.03Zm3.68.67c-.2 0-.3.1-.37.38c-.06.23-.46 2.42-.46 2.52c0 .04.1.11.22.16a8.51 8.499 0 0 1 2.99 2a8.38 8.379 0 0 1 2.16 3.449a6.9 6.9 0 0 1 .4 2.8c0 1.07 0 1.27-.1 1.73a9.4 9.4 0 0 1-1.76 3.769c-.32.4-.98 1.06-1.37 1.38c-.38.32-1.54 1.1-1.7 1.14c-.1.03-.1.06-.07.26c.03.18.64 2.56.7 2.78l.06.06a12.07 12.058 0 0 0 7.27-9.4c.13-.77.13-2.58 0-3.4a11.96 11.948 0 0 0-5.73-8.578c-.7-.42-2.05-1.06-2.25-1.06Z"
              />
            </svg>
            <span>Download on Modrinth</span>
          </a>

          <a
            :href="siteConfig.links.curseforge"
            target="_blank"
            rel="noopener noreferrer"
            :title="`Download on CurseForge (${siteConfig.compatibility})`"
            class="hero-cta-primary hero-cta-curseforge"
          >
            <svg
              class="cta-icon"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d="M18.326 9.215s4.9-.773 5.674-3.027h-7.507V4.4H0l2.032 2.358v2.415s5.127-.266 7.11 1.237c2.714 2.516-3.053 5.917-3.053 5.917l-.99 3.273c1.547-1.473 4.494-3.377 9.899-3.286c-2.057.65-4.125 1.665-5.735 3.286h10.925l-1.029-3.273s-7.918-4.668-.833-7.112"
              />
            </svg>
            <span>Download on CurseForge</span>
          </a>
        </div>
      </div>
    </div>

    <a
      href="#features"
      class="scroll-chevron"
      aria-label="Scroll to features"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M5 7.5 10 12.5 15 7.5"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </a>
  </section>
</template>

<script setup lang="ts">
import { siteConfig } from '~/site.config'

const videoRef = ref<HTMLVideoElement | null>(null)

onMounted(() => {
  const video = videoRef.value
  if (!video) return
  video.play().catch(() => {})
})
</script>

<style scoped>
.hero {
  position: relative;
  height: 100vh;
  height: 100dvh;
  min-height: 600px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background-color: #141413;
  color: #ffffff;
}

.hero-media {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(
      to bottom,
      rgba(20, 20, 19, 0.5) 0%,
      rgba(20, 20, 19, 0.12) 26%,
      rgba(20, 20, 19, 0.12) 72%,
      rgba(20, 20, 19, 0.72) 100%
    ),
    linear-gradient(
      to right,
      rgba(20, 20, 19, 0.72) 0%,
      rgba(20, 20, 19, 0.36) 48%,
      rgba(20, 20, 19, 0.06) 100%
    );
}

.hero-content {
  position: relative;
  z-index: 1;
  padding-top: var(--header-height);
}

.hero-copy {
  max-width: 580px;
}

.hero-title {
  margin: 0 0 18px;
  font-size: clamp(2.25rem, 4.6vw, 3.35rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.1;
  color: #ffffff;
}

.hero-subtitle {
  margin: 0 0 36px;
  font-size: clamp(1.025rem, 1.5vw, 1.1875rem);
  font-weight: 400;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.9);
}

.hero-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.hero-cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  transition: opacity 0.15s ease;
}

.hero-cta-modrinth {
  color: var(--modrinth-green);
}

.hero-cta-curseforge {
  color: var(--curseforge-orange);
}

.hero-cta-primary:hover {
  opacity: 0.75;
}

.cta-icon {
  flex-shrink: 0;
}

.scroll-chevron {
  position: absolute;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px;
  color: rgba(255, 255, 255, 0.8);
  transition: opacity 0.15s ease;
}

.scroll-chevron:hover {
  opacity: 0.55;
}
</style>
