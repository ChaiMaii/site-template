# Project Rules: Minecraft Mod Site Template

## Tech Stack & Code Standards
- **Framework:** Nuxt (Vue 3) using `<script setup lang="ts">`.
- **Runtime:** Deno (with `NITRO_PRESET=node-server` supported for Node.js hosting).
- **No React patterns:** Never use JSX/TSX, React-style hooks, or over-fragmented micro-components. Keep `.vue` SFCs clean and readable.
- **No unnecessary comments:** Do not write HTML/template section markers (`<!-- Hero -->`), obvious line-by-line explanations, or JSDoc boilerplate. Write self-documenting code; only add a comment when explaining a non-obvious workaround, physics edge case, or browser/Deno quirk.

## Design & Anti-Slop Constraints
- **Zero AI clichés:** Never use purple/blue gradients, ambient glow orbs, sparkle badges, floating key-value metadata tables, or generic SaaS buzzwords.
- **Editorial Restraint:** Do not pad pages with technical spec tables or license readouts in the body. Keep version/loader info strictly inside the Download action or footer.

## Color Tokens
- **Light Mode (Paper):** `--bg-page: #F6F5F0`, `--bg-surface: #ECEAE2`, `--border-subtle: #DFDDD4`, `--text-primary: #18181B`, `--text-muted: #52525B`
- **Dark Mode:** `--bg-page: #141413`, `--bg-surface: #1E1D1B`, `--border-subtle: #2E2C29`, `--text-primary: #F4F2EC`, `--text-muted: #A19E95`
