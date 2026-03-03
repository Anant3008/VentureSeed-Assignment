<!-- PricingSection.vue -->
<template>
  <section class="bg-[#edecf6] shrink-0 w-full">
    <div class="flex flex-col items-center justify-center size-full">
<div class="flex flex-col gap-[48px] items-center justify-center px-[12px] py-[60px] lg:p-[120px] w-full">

        <!-- Section Title -->
        <div class="flex flex-col items-center justify-center shrink-0 w-full">
          <h2 class="bg-clip-text bg-gradient-to-b font-['Satoshi',sans-serif] font-bold from-[#42389e] leading-normal text-[26px] lg:text-[40px] text-transparent text-center to-[#0f1026] w-full">
            Plans Built For Every Stage Of Growth
          </h2>
        </div>

        <!-- Pricing Content -->
        <div class="flex flex-col gap-[32px] items-center shrink-0 w-full lg:w-[1394px]">

          <!-- Price Card + View Details Button -->
          <div class="flex flex-col gap-[16px] items-center shrink-0 w-full lg:w-[756px]">
            <!-- Price Card -->
            <div class="bg-gradient-to-b flex flex-col from-[#42389e] h-[154.01px] items-center justify-between p-[24px] rounded-[12px] shrink-0 to-[#0f1026] w-full lg:w-[370px]">
              <div class="flex flex-col gap-[21px] items-center justify-center shrink-0 w-full">
                <!-- Header -->
                <div class="flex flex-col items-start shrink-0 w-[166px]">
                  <p class="font-['Merriweather_Sans',sans-serif] font-bold leading-normal text-[#fefeff] text-[20px] w-full">
                    Prices starts at
                  </p>
                </div>
                <!-- Price -->
                <div class="flex gap-[18px] items-center leading-normal shrink-0 text-[#fefeff] w-[221px] whitespace-nowrap">
                  <p class="font-['Merriweather_Sans',sans-serif] font-bold shrink-0 text-[48px]">$10</p>
                  <p class="font-['Segoe_UI',sans-serif] shrink-0 text-[24px]">/month</p>
                </div>
              </div>
            </div>
            <!-- View Subscription Details Button -->
            <button class="bg-[#f9a71e] flex h-[59px] items-center justify-center px-[20px] py-[10px] rounded-[8px] shrink-0 w-full lg:w-[371px] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
              <span class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[18px] text-transparent to-[#0f1026] whitespace-nowrap">
                View Subscription Details
              </span>
            </button>
          </div>

          <!-- CTA Card -->
          <div class="bg-white relative rounded-[12px] shrink-0 w-full">
            <div
              aria-hidden="true"
              class="absolute border-[#42389e] border-[0.2px] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)]"
            />
            <div class="flex items-center size-full">
              <div class="flex flex-col lg:flex-row items-center justify-between px-[24px] lg:px-[32px] py-[32px] lg:py-[64px] w-full gap-[24px] lg:gap-0">
                <!-- Heading and supporting text -->
                <div class="flex flex-col gap-[16px] items-start leading-normal shrink-0 w-full lg:w-[589px]">
                  <h3 class="font-['Inter',sans-serif] font-semibold text-[#1a1c3d] text-[22px] lg:text-[32px] w-full">
                    Start Your 7-Day Free Sandbox Plan
                  </h3>
                  <p class="font-['Inter',sans-serif] text-[#5f5f60] text-[14px] lg:text-[18px] w-full">
                    Join over 1,000+ startups already growing with Untitled.
                  </p>
                </div>
                <!-- Buttons -->
                <div class="flex flex-col lg:flex-row gap-[16px] lg:gap-[32px] items-center shrink-0 w-full lg:w-auto">
                  <!-- Get Started button -->
                  <button class="bg-[#f9a71e] flex h-[55px] items-center justify-center px-[24px] py-[12px] rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)] shrink-0 w-[184px] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
                    <span class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[18px] text-transparent to-[#0f1026] whitespace-nowrap">
                      Get Started
                    </span>
                  </button>
                  <!-- Learn More button -->
                  <button class="flex h-[55px] items-center justify-center px-[24px] py-[12px] rounded-[8px] shrink-0 w-[184px] relative cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
                    <div
                      aria-hidden="true"
                      class="absolute border border-[#f9a71e] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)]"
                    />
                    <span class="font-['Inter',sans-serif] font-semibold leading-normal text-[#f9a71e] text-[18px] whitespace-nowrap">
                      Learn More
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>
