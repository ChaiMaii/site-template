<template>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div class="footer-brand">
        <img
          :src="siteConfig.logo"
          :alt="`${siteConfig.name} Logo`"
          width="28"
          height="28"
        />
        <span>{{ siteConfig.fullName }}</span>
      </div>

      <nav class="footer-links" aria-label="Footer links">
        <a :href="siteConfig.links.modrinth" target="_blank" rel="noopener noreferrer">Modrinth</a>
        <a :href="siteConfig.links.curseforge" target="_blank" rel="noopener noreferrer">CurseForge</a>
        <a :href="siteConfig.links.github" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a :href="siteConfig.links.discord" target="_blank" rel="noopener noreferrer">Discord</a>
      </nav>
    </div>

    <div class="container footer-meta">
      <p class="footer-compat">{{ siteConfig.footer.notice }}</p>
      <p class="footer-legal">{{ siteConfig.footer.legal }}</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { siteConfig } from '~/site.config'
</script>

<style scoped>
.site-footer {
  background-color: var(--bg-page);
  padding-block: 56px 56px;
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 22px;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--text-primary);
}

.footer-links {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  font-size: 0.9rem;
  color: var(--text-muted);
}

.footer-links a {
  transition: opacity 0.15s ease;
}

.footer-links a:hover {
  opacity: 0.72;
}

.footer-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.footer-compat {
  margin: 0;
  font-size: 0.85rem;
  color: var(--text-primary);
}

.footer-legal {
  margin: 0;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: var(--text-muted);
}
</style>
