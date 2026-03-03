<!-- AppHeader.vue -->
<template>
  <header class="bg-[#42389e] shrink-0 sticky top-0 w-full z-50">
    <div class="flex flex-row items-center size-full">
      <div class="flex items-center justify-between px-[24px] lg:px-[120px] py-[29px] lg:py-[40px] w-full">
        <!-- Logo -->
        <div class="flex items-center shrink-0">
          <div class="h-[50.8px] relative shrink-0 w-[54.5px]">
            <div class="absolute inset-[-8.86%_-8.26%]">
              <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63.5 59.8">
                <path
                  d="M14.5 4.5V48.3092M32.5 55.3V31.5312V13.8211H4.5H59"
                  stroke="white"
                  stroke-linecap="round"
                  stroke-width="9"
                />
              </svg>
            </div>
          </div>
          <p class="font-['Merriweather_Sans',sans-serif] font-bold leading-normal text-[24px] text-center text-white whitespace-nowrap">
            IntelliToggle
          </p>
        </div>

        <!-- Navigation Links (Desktop) -->
        <nav class="hidden lg:flex gap-[27px] items-center shrink-0">
          <a
            v-for="link in navLinks"
            :key="link.label"
            :href="link.href"
            class="h-[46px] relative shrink-0 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#42389e] rounded"
            :class="link.active ? 'w-[78px]' : link.label === 'Pricing' ? 'w-[82px]' : 'w-[77px]'"
          >
            <p
              class="font-['DM_Sans',sans-serif] leading-normal text-[20px] text-center text-white whitespace-nowrap"
              :class="link.active ? 'font-bold' : 'font-light'"
              :style="{ fontVariationSettings: '\'opsz\' 14' }"
            >
              {{ link.label }}
            </p>
          </a>
        </nav>

        <!-- CTA Button (Desktop) -->
        <button
          class="hidden lg:flex bg-[#f9a71e] items-center justify-center px-[24px] py-[12px] rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)] shrink-0 cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#42389e]"
        >
          <span
            class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[24px] text-transparent to-[#0f1026] whitespace-nowrap"
          >
            Start Sandbox
          </span>
        </button>

        <!-- Hamburger Menu Button (Mobile) -->
        <button
          class="flex lg:hidden flex-col gap-[5px] items-center justify-center p-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#42389e] rounded"
          :aria-expanded="mobileMenuOpen"
          aria-controls="mobile-menu"
          aria-label="Toggle navigation menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span class="block w-[24px] h-[2px] bg-white rounded transition-transform" :class="mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''" />
          <span class="block w-[24px] h-[2px] bg-white rounded transition-opacity" :class="mobileMenuOpen ? 'opacity-0' : ''" />
          <span class="block w-[24px] h-[2px] bg-white rounded transition-transform" :class="mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''" />
        </button>
      </div>
    </div>

    <!-- Mobile Menu Overlay -->
    <nav
      v-show="mobileMenuOpen"
      id="mobile-menu"
      class="lg:hidden bg-[#42389e] px-[24px] pb-[24px] flex flex-col gap-[16px] items-start border-t border-white/20"
      @keydown.escape="mobileMenuOpen = false"
    >
      <a
        v-for="link in navLinks"
        :key="link.label"
        :href="link.href"
        class="w-full py-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#42389e] rounded"
        @click="mobileMenuOpen = false"
      >
        <p
          class="font-['DM_Sans',sans-serif] leading-normal text-[18px] text-white"
          :class="link.active ? 'font-bold' : 'font-light'"
          :style="{ fontVariationSettings: '\'opsz\' 14' }"
        >
          {{ link.label }}
        </p>
      </a>
      <button
        class="bg-[#f9a71e] flex items-center justify-center px-[24px] py-[12px] rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)] w-full cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2 focus-visible:ring-offset-[#42389e]"
      >
        <span
          class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[18px] text-transparent to-[#0f1026] whitespace-nowrap"
        >
          Start Sandbox
        </span>
      </button>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'

const mobileMenuOpen = ref(false)

// When mobile menu opens, listen for Escape key on the document
watch(mobileMenuOpen, (isOpen) => {
  if (isOpen) {
    nextTick(() => {
      document.addEventListener('keydown', handleEscapeKey)
    })
  } else {
    document.removeEventListener('keydown', handleEscapeKey)
  }
})

function handleEscapeKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    mobileMenuOpen.value = false
  }
}

const navLinks = [
  { label: 'Home', href: '#', active: true },
  { label: 'About', href: '#about', active: false },
  { label: 'Pricing', href: '#pricing', active: false },
]
</script>