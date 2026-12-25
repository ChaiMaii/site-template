# Minecraft Mod Site Template

Reusable Deno + Nuxt 3 homepage template with a Paper light mode, warm dark mode, full-viewport autoplay video hero, Modrinth + CurseForge download actions, and alternating `16:9` feature rows.

## Quick Start

1. Edit `site.config.ts` with your mod name, copy, links, and feature items.
2. Replace `public/images/logo.svg` (or point `siteConfig.logo` to a `.png`).
3. Drop your looping hero video at `public/video/hero-bg.webm` and poster frame at `public/images/hero-poster.jpg`.
4. Add feature screenshots/GIFs under `public/images/` and set `mediaSrc` on each item in `site.config.ts` (leave `mediaSrc` empty to show the flat `16:9` placeholder).

## Commands

```powershell
deno install
deno task dev
deno task build
deno task preview
```

For Node.js hosting (e.g. Spaceship / cPanel):

```powershell
$env:NITRO_PRESET="node-server"
deno task build
```
