<!-- ControlPowerSection.vue -->
<template>
  <section class="relative shrink-0 w-full">
    <div class="flex flex-col gap-[48px] items-start px-[20px] py-[60px] lg:p-[120px] w-full">

      <!-- Section Title -->
      <div class="flex flex-col items-start shrink-0 w-full">
        <h2 class="bg-clip-text bg-gradient-to-b font-['Satoshi',sans-serif] font-bold from-[#42389e] leading-normal text-[26px] lg:text-[40px] text-transparent text-center to-[#0f1026] w-full">
          Control &amp; Power-focused
        </h2>
      </div>

      <!-- Three Cards Row -->
      <div class="flex flex-col lg:flex-row gap-[32px] lg:gap-[95px] items-center shrink-0 w-full">

        <!-- Card -->
        <article
          v-for="card in cards"
          :key="card.title"
          class="flex w-full lg:flex-[1_0_0] flex-col gap-[32px] items-start lg:min-h-px lg:min-w-px"
        >
          <!-- Screenshot + Text -->
          <div class="flex flex-col gap-[16px] items-start shrink-0 w-full">
            <!-- Mini App Screenshot -->
            <div class="bg-[#1a1c3d] h-[363px] overflow-clip relative rounded-[12px] shrink-0 w-full">
              <img
                :src="card.image"
                :alt="card.title + ' screenshot'"
                class="absolute inset-0 size-full object-cover rounded-[12px]"
                loading="lazy"
              />
            </div>
            <!-- Title + Description -->
            <div class="flex flex-col gap-[8px] items-start leading-normal shrink-0 w-full">
              <h3 class="font-['Inter',sans-serif] font-semibold text-[#1a1c3d] text-[24px] w-full">
                {{ card.title }}
              </h3>
              <p class="font-['Inter',sans-serif] text-[#5f5f60] text-[18px] w-full">
                {{ card.description }}
              </p>
            </div>
          </div>

          <!-- View Documentation Button -->
          <a
            href="#"
            class="flex items-center justify-center px-[24px] py-[12px] relative rounded-[8px] shrink-0 w-[243px]"
          >
            <div
              aria-hidden="true"
              class="absolute border border-[#f9a71e] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)]"
            />
            <span class="font-['Inter',sans-serif] leading-normal text-[#f9a71e] text-[18px] whitespace-nowrap">
              View Documentation
            </span>
          </a>
        </article>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const cards = [
  {
    image: '/images/control-connect.png',
    title: 'Connect',
    description: 'Install SDK in your Dart project in 2 mins.',
  },
  {
    image: '/images/control-create-flags.png',
    title: 'Create Flags',
    description: 'Define features in IntelliToggle dashboard.',
  },
  {
    image: '/images/control-ship.png',
    title: 'Ship & Control',
    description: 'Flip switches anytime, see instant results.',
  },
]
</script>
