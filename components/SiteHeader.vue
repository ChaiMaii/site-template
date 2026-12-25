<template>
  <header class="site-header" :class="{ scrolled: pastHero, 'menu-open': mobileOpen }">
    <div class="header-inner">
      <nav class="nav-group nav-left" aria-label="Community links">
        <a
          :href="siteConfig.links.discord"
          target="_blank"
          rel="noopener noreferrer"
          class="nav-link"
        >
          Discord
        </a>
        <a
          :href="siteConfig.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="nav-link"
        >
          GitHub
        </a>
      </nav>

      <a href="#top" class="brand-center" :aria-label="`${siteConfig.name} Home`">
        <img
          :src="siteConfig.logo"
          :alt="`${siteConfig.name} Logo`"
          class="brand-emblem"
          width="44"
          height="44"
        />
        <span class="brand-name">{{ siteConfig.name }}</span>
      </a>

      <div class="nav-group nav-right">
        <div
          class="nav-downloads"
          :class="{ visible: showNavDownload }"
          :aria-hidden="!showNavDownload"
        >
          <a
            :href="siteConfig.links.modrinth"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download on Modrinth"
            :title="`Download on Modrinth (${siteConfig.compatibility})`"
            class="nav-icon-link nav-icon-modrinth"
            :tabindex="showNavDownload ? 0 : -1"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.252.004a11.78 11.768 0 0 0-8.92 3.73a11 11 0 0 0-2.17 3.11a11.37 11.359 0 0 0-1.16 5.169c0 1.42.17 2.5.6 3.77c.24.759.77 1.899 1.17 2.529a12.3 12.298 0 0 0 8.85 5.639c.44.05 2.54.07 2.76.02c.2-.04.22.1-.26-1.7l-.36-1.37l-1.01-.06a8.5 8.489 0 0 1-5.18-1.8a5.3 5.3 0 0 1-1.3-1.26c0-.05.34-.28.74-.5a37.572 37.545 0 0 1 2.88-1.629c.03 0 .5.45 1.06.98l1 .97l2.07-.43l2.06-.43l1.47-1.47c.8-.8 1.48-1.5 1.48-1.52c0-.09-.42-1.63-.46-1.7c-.04-.06-.2-.03-1.02.18c-.53.13-1.2.3-1.45.4l-.48.15l-.53.53l-.53.53l-.93.1l-.93.07l-.52-.5a2.7 2.7 0 0 1-.96-1.7l-.13-.6l.43-.57c.68-.9.68-.9 1.46-1.1c.4-.1.65-.2.83-.33c.13-.099.65-.579 1.14-1.069l.9-.9l-.7-.7l-.7-.7l-1.95.54c-1.07.3-1.96.53-1.97.53c-.03 0-2.23 2.48-2.63 2.97l-.29.35l.28 1.03c.16.56.3 1.16.31 1.34l.03.3l-.34.23c-.37.23-2.22 1.3-2.84 1.63c-.36.2-.37.2-.44.1c-.08-.1-.23-.6-.32-1.03c-.18-.86-.17-2.75.02-3.73a8.84 8.84 0 0 1 7.9-6.93c.43-.03.77-.08.78-.1c.06-.17.5-2.999.47-3.039c-.01-.02-.1-.02-.2-.03Zm3.68.67c-.2 0-.3.1-.37.38c-.06.23-.46 2.42-.46 2.52c0 .04.1.11.22.16a8.51 8.499 0 0 1 2.99 2a8.38 8.379 0 0 1 2.16 3.449a6.9 6.9 0 0 1 .4 2.8c0 1.07 0 1.27-.1 1.73a9.4 9.4 0 0 1-1.76 3.769c-.32.4-.98 1.06-1.37 1.38c-.38.32-1.54 1.1-1.7 1.14c-.1.03-.1.06-.07.26c.03.18.64 2.56.7 2.78l.06.06a12.07 12.058 0 0 0 7.27-9.4c.13-.77.13-2.58 0-3.4a11.96 11.948 0 0 0-5.73-8.578c-.7-.42-2.05-1.06-2.25-1.06Z" />
            </svg>
          </a>

          <a
            :href="siteConfig.links.curseforge"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download on CurseForge"
            :title="`Download on CurseForge (${siteConfig.compatibility})`"
            class="nav-icon-link nav-icon-curseforge"
            :tabindex="showNavDownload ? 0 : -1"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.326 9.215s4.9-.773 5.674-3.027h-7.507V4.4H0l2.032 2.358v2.415s5.127-.266 7.11 1.237c2.714 2.516-3.053 5.917-3.053 5.917l-.99 3.273c1.547-1.473 4.494-3.377 9.899-3.286c-2.057.65-4.125 1.665-5.735 3.286h10.925l-1.029-3.273s-7.918-4.668-.833-7.112" />
            </svg>
          </a>
        </div>

        <button
          type="button"
          class="theme-toggle"
          :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
          @click="toggleTheme"
        >
          <svg
            class="theme-icon"
            :class="{ 'is-dark': isDark }"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.8" />
            <path d="M10 2A8 8 0 0 1 10 18V2Z" fill="currentColor" />
          </svg>
        </button>

        <button
          type="button"
          class="mobile-toggle"
          :aria-expanded="mobileOpen"
          aria-label="Toggle navigation menu"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="!mobileOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </button>
      </div>
    </div>

    <div v-if="mobileOpen" class="mobile-menu">
      <a
        :href="siteConfig.links.modrinth"
        target="_blank"
        rel="noopener noreferrer"
        class="mobile-link"
        @click="mobileOpen = false"
      >
        Download on Modrinth
      </a>
      <a
        :href="siteConfig.links.curseforge"
        target="_blank"
        rel="noopener noreferrer"
        class="mobile-link"
        @click="mobileOpen = false"
      >
        Download on CurseForge
      </a>
      <a
        :href="siteConfig.links.discord"
        target="_blank"
        rel="noopener noreferrer"
        class="mobile-link"
        @click="mobileOpen = false"
      >
        Discord
      </a>
      <a
        :href="siteConfig.links.github"
        target="_blank"
        rel="noopener noreferrer"
        class="mobile-link"
        @click="mobileOpen = false"
      >
        GitHub
      </a>
    </div>
  </header>
</template>

<script setup lang="ts">
import { siteConfig } from '~/site.config'

const pastHero = ref(false)
const showNavDownload = ref(false)
const isDark = ref(false)
const mobileOpen = ref(false)

function handleScroll() {
  const vh = window.innerHeight || 800
  pastHero.value = window.scrollY > vh - 72
  showNavDownload.value = window.scrollY > vh * 0.7
}

function toggleTheme() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
  localStorage.setItem('site-theme', isDark.value ? 'dark' : 'light')
}

onMounted(() => {
  const saved = localStorage.getItem('site-theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  isDark.value = saved ? saved === 'dark' : prefersDark
  document.documentElement.classList.toggle('dark', isDark.value)
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', handleScroll)
})
</script>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: var(--header-height);
  color: #ffffff;
  background-color: transparent;
  border-bottom: 1px solid transparent;
  transition: background-color 0.22s ease, color 0.22s ease,
    border-color 0.22s ease, backdrop-filter 0.22s ease;
}

.site-header.scrolled,
.site-header.menu-open {
  background-color: color-mix(in srgb, var(--bg-page) 92%, transparent);
  backdrop-filter: blur(8px);
  color: var(--text-primary);
  border-bottom-color: var(--border-subtle);
}

.header-inner {
  height: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding-inline: 24px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
}

@media (min-width: 768px) {
  .header-inner {
    padding-inline: 36px;
  }
}

.nav-group {
  display: flex;
  align-items: center;
  gap: 24px;
}

.nav-left {
  justify-content: flex-start;
}

.nav-right {
  justify-content: flex-end;
}

.nav-link {
  font-size: 1rem;
  font-weight: 500;
  color: inherit;
  transition: opacity 0.15s ease;
}

.nav-link:hover {
  opacity: 0.72;
}

.nav-downloads {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.2s ease;
}

.nav-downloads.visible {
  opacity: 1;
  pointer-events: auto;
}

.nav-icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 6px;
  transition: opacity 0.15s ease;
}

.nav-icon-link:hover {
  opacity: 0.72;
}

.nav-icon-modrinth {
  color: var(--modrinth-green);
}

.nav-icon-curseforge {
  color: var(--curseforge-orange);
}

.brand-center {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  justify-self: center;
  padding: 4px 6px;
  color: inherit;
  transition: opacity 0.15s ease;
}

.brand-center:hover {
  opacity: 0.78;
}

.brand-emblem {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

.brand-name {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: calc(-0.02em + 1px);
  color: inherit;
}

.theme-toggle,
.mobile-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: none;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.theme-toggle:hover,
.mobile-toggle:hover {
  opacity: 0.72;
}

.theme-toggle:active {
  transform: scale(0.9);
}

.theme-icon {
  transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.theme-icon.is-dark {
  transform: rotate(180deg);
}

.mobile-toggle {
  display: none;
}

@media (max-width: 760px) {
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-inline: 18px;
  }

  .nav-left,
  .nav-downloads {
    display: none;
  }

  .nav-right {
    gap: 8px;
    margin-left: auto;
  }

  .brand-center {
    justify-self: auto;
    padding-inline: 0;
  }

  .mobile-toggle {
    display: inline-flex;
  }

  .brand-emblem {
    width: 36px;
    height: 36px;
  }

  .brand-name {
    font-size: 1.125rem;
  }
}

.mobile-menu {
  background-color: var(--bg-page);
  border-bottom: 1px solid var(--border-subtle);
  padding: 8px 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mobile-link {
  padding: 10px 8px;
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--text-primary);
  transition: opacity 0.15s ease;
}

.mobile-link:hover {
  opacity: 0.72;
}
</style>
