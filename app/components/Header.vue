<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import Button from './Button.vue'

const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Add escape key listener
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', handleEscapeKey)
}

onMounted(() => {
  if (typeof window !== 'undefined') {
    window.addEventListener('keydown', handleEscapeKey)
  }
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('keydown', handleEscapeKey)
  }
})
</script>

<template>
  <header class="w-full bg-[#42389E] h-auto lg:h-[133px] sticky top-0 z-50">
    <!-- Desktop Header Container -->
    <div class="px-6 lg:px-[120px] py-6 lg:py-[40px]">
      <nav class="flex items-center justify-between w-full max-w-[1680px] mx-auto h-auto lg:h-[53px]">
        <!-- Logo -->
        <div class="flex items-center gap-[27px] h-[46px]">
          <div class="w-8 h-8 bg-white rounded flex items-center justify-center text-[#42389E] font-bold">
            IT
          </div>
          <span class="text-white text-lg lg:text-[20px] font-bold leading-none">IntelliToggle</span>
        </div>

        <!-- Desktop Navigation (hidden on mobile) -->
        <div class="hidden lg:flex items-center gap-8">
          <a href="#" class="text-white hover:opacity-80 transition-opacity text-[20px] font-bold leading-none" tabindex="0">Home</a>
          <a href="#" class="text-white hover:opacity-80 transition-opacity text-[20px] font-bold leading-none" tabindex="0">About</a>
          <a href="#" class="text-white hover:opacity-80 transition-opacity text-[20px] font-bold leading-none" tabindex="0">Pricing</a>
        </div>

        <!-- CTA Button (Desktop) -->
        <button class="hidden lg:inline-flex items-center justify-center bg-[#F9A71E] text-[#42389E] font-bold h-[53px] px-6 py-3 rounded-lg hover:bg-[#e89615] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F9A71E] text-[20px] leading-none">
          Start Sandbox
        </button>

        <!-- Mobile Menu Toggle Button -->
        <button
          @click="toggleMobileMenu"
          :aria-expanded="isMobileMenuOpen"
          aria-controls="mobile-menu"
          class="lg:hidden text-white p-2 hover:opacity-80 transition-opacity focus:outline-none focus:ring-2 focus:ring-white rounded"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </nav>
    </div>

    <!-- Mobile Navigation Menu -->
    <transition name="slide">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-menu"
        role="navigation"
        class="lg:hidden bg-[#3a2f87] px-6 py-4 space-y-4 border-t border-[#5a4fa3]"
      >
        <a
          href="#"
          @click.prevent="closeMobileMenu"
          class="block text-white hover:opacity-80 transition-opacity py-2 text-[20px] font-bold leading-none"
          role="menuitem"
        >
          Home
        </a>
        <a
          href="#"
          @click.prevent="closeMobileMenu"
          class="block text-white hover:opacity-80 transition-opacity py-2 text-[20px] font-bold leading-none"
          role="menuitem"
        >
          About
        </a>
        <a
          href="#"
          @click.prevent="closeMobileMenu"
          class="block text-white hover:opacity-80 transition-opacity py-2 text-[20px] font-bold leading-none"
          role="menuitem"
        >
          Pricing
        </a>
        <button
          @click="closeMobileMenu"
          class="w-full bg-[#F9A71E] text-[#42389E] font-bold px-6 py-3 rounded-lg hover:bg-[#e89615] transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#F9A71E] mt-4 text-[20px] leading-none"
        >
          Start Sandbox
        </button>
      </div>
    </transition>
  </header>
</template>

<style scoped>
.slide-enter-active,
.slide-leave-active {
  transition: all 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}
</style>
