<template>
  <section class="relative w-full h-auto lg:h-[1177px] overflow-hidden">
    <!-- Background Image -->
    <img
      src="/images/Vector.png"
      alt="Hero background illustration"
      class="absolute inset-0 w-full h-full object-cover"
      loading="eager"
    />

    <!-- Content Wrapper -->
    <div class="relative z-10 w-full pt-[80px] lg:pt-[154px]">
      
      <!-- Centered Container -->
      <div class="max-w-[1040px] mx-auto px-6">

        <!-- Heading -->
        <h1
          class="text-white text-3xl lg:text-[64px] font-bold text-center leading-tight"
        >
          The First
          <span
            class="bg-[#F9A71E] text-[#42389E] px-3 py-1 rounded-md inline-block"
          >
            Dart-Native
          </span>
          Feature Flag
          <br class="hidden lg:block" />
          With DartCodeAI
        </h1>

        <!-- Spacing -->
        <div class="h-6 lg:h-4"></div>

        <!-- Subheading -->
        <p
          class="max-w-[832px] mx-auto text-white text-base lg:text-[32px] font-semibold text-center leading-relaxed tracking-wide lg:tracking-[0.03em]"
        >
          Feature flags built for Dart, Ship faster, roll back safely, and scale
          with AI-powered delivery
          <br class="hidden lg:block" />
          <span class="block mt-2 lg:mt-0">
            Starting at just
            <span class="text-[#F9A71E]">$1/month</span>
          </span>
        </p>

      </div>
      <!-- 32px spacing from paragraph -->
<div class="mt-[32px] text-center">

  <!-- Helper Text -->
  <p class="text-white text-sm mb-4">
    Valid till 15th September, 2025
  </p>

  <!-- Buttons Row -->
  <div class="flex justify-center gap-[10px]">

    <!-- Primary Button -->
    <Button variant="primary">Get Access</Button>

    <!-- Secondary Button -->
    <Button variant="secondary">Join AI Early Access</Button>

  </div>

</div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Button from './Button.vue'
</script>

<style scoped>
</style>