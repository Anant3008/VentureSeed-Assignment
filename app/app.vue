<template>
  <div class="w-full min-h-screen bg-white">
    <!-- Header Navigation -->
    <Header />
    
    <!-- Hero Section -->
    <Hero />
    
    <!-- Main Content -->
    <main class="w-full">
      <!-- Content sections will go here -->
    </main>

    <!-- Footer (to be built) -->
    <!-- <Footer /> -->
  </div>
</template>

<script setup lang="ts">
import Header from './components/Header.vue'
import Hero from './components/Hero.vue'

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
</style>
