<template>
  <div class="page-root">
    <SiteHeader />
    <main>
      <HeroSection />
      <FeaturesSection />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.page-root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

main {
  flex: 1;
}
</style>
