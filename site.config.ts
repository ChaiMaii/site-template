export interface FeatureItem {
  title: string
  description: string
  mediaLabel: string
  mediaSrc?: string
}

export const siteConfig = {
  name: 'ModName',
  fullName: 'ModName',
  metaTitle: 'ModName | Short Tagline',
  metaDescription: 'A short description of what your Minecraft mod does.',
  compatibility: 'Minecraft 1.21.1 · NeoForge',
  logo: './images/logo.svg',
  links: {
    modrinth: 'https://modrinth.com/mod/your-mod-slug',
    curseforge: 'https://www.curseforge.com/minecraft/mc-mods/your-mod-slug',
    discord: 'https://discord.gg/your-invite',
    github: 'https://github.com/your-org/your-repo',
  },
  hero: {
    title: 'Your headline here',
    subtitle:
      'A concise one- or two-sentence pitch explaining what your mod adds or changes in Minecraft.',
    videoSrc: './video/hero-bg.webm',
    posterSrc: './images/hero-poster.jpg',
  },
  intro: {
    title: 'Section heading here',
    body: 'A short centered overview introducing your mod, its core mechanics, and what players can expect from the current release.',
  },
  features: [
    {
      title: 'Core mechanic one',
      description:
        'Explain the first standout feature of your mod in two or three clear sentences without filler.',
      mediaLabel: '16:9 media · Feature one',
      mediaSrc: '',
    },
    {
      title: 'Core mechanic two',
      description:
        'Explain the second major feature, blocks, or interactions players get to build and experiment with.',
      mediaLabel: '16:9 media · Feature two',
      mediaSrc: '',
    },
    {
      title: 'Core mechanic three',
      description:
        'Describe controls, integrations, or quality-of-life additions that tie the experience together.',
      mediaLabel: '16:9 media · Feature three',
      mediaSrc: '',
    },
    {
      title: 'Core mechanic four',
      description:
        'Highlight automation, compatibility with other mods, or anything else that rounds out the showcase.',
      mediaLabel: '16:9 media · Feature four',
      mediaSrc: '',
    },
  ] as FeatureItem[],
  footer: {
    notice: 'ModName is available for NeoForge 1.21.1.',
    legal:
      'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
  },
} as const
