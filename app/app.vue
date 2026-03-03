<template>
  <div class="w-full min-h-screen bg-white overflow-x-clip">
    <!-- Header Navigation -->
    <Header />
    
    <!-- Main Content -->
    <main class="w-full">
      <!-- Hero Section -->
      <Hero />

      <!-- Trusted By Section -->
      <TrustedBy />

      <!-- What is IntelliToggle Section -->
      <WhatIs />
      
      <!-- Open Feature Section -->
      <OpenFeature />

      <!-- Control & Power-focused Section -->
      <ControlPower />

      <!-- Dart-Powered Section -->
      <DartPowered />

      <!-- DartAI Section-->
      <DartAI/>

      <!-- Pricing Section -->
      <Pricing />

      <!-- WhyTeams Section -->
      <WhyTeams />
    </main>

    <!-- Footer -->
    <Footer /> 
  </div>
</template>

<script setup lang="ts">
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import TrustedBy from './components/TrustedBy.vue'
import WhatIs from './components/WhatIs.vue'
import OpenFeature from './components/OpenFeature.vue'
import ControlPower from './components/ControlPower.vue'
import DartPowered from './components/DartPowered.vue'
import DartAI from './components/DartAI.vue'
import Pricing from './components/Pricing.vue'
import WhyTeams from './components/WhyTeams.vue'
import Footer from './components/Footer.vue'

// Load DM Sans font from Google Fonts
useHead({
  link: [
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com'
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: ''
    },
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap'
    }
  ]
})
</script>

<style>
/* Global styles */
html {
  scroll-behavior: smooth;
}

body {
  font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
}

/* Global focus-visible styles for all interactive elements */
a:focus-visible,
button:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 2px solid #f9a71e;
  outline-offset: 2px;
  border-radius: 4px;
}
</style>
