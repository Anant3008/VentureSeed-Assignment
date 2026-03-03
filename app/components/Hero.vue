<!-- HeroSection.vue -->
<template>
  <section class="relative shrink-0 w-full overflow-hidden">
    <!-- Background SVG Shape -->
    <div class="grid grid-cols-[1fr] lg:grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative w-full">
      <!-- Gradient background -->
      <div class="col-start-1 row-start-1 h-[600px] lg:h-[1177px] relative w-full lg:w-[1920px]">
        <svg class="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1920 1177">
          <path d="M2.99736 93.3147L2.99738 1177L1920 613.982L1920 93.314L2.99736 93.3147Z" fill="#EDECF6" />
          <path d="M0.00147606 0L0 1148.38L1920 523.777V0H0.00147606Z" fill="url(#heroGradient)" />
          <defs>
            <linearGradient gradient-units="userSpaceOnUse" id="heroGradient" x1="960" x2="960" y1="0" y2="1177">
              <stop stop-color="#42389E" />
              <stop offset="1" stop-color="#0F1026" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <!-- Content overlay -->
      <div class="col-start-1 row-start-1 flex flex-col gap-[60px] lg:gap-[141px] items-center mt-[80px] lg:mt-[154.2px] px-[18px] lg:px-[120px] relative w-full lg:w-[1920px]">
        
        <!-- Headline + Subtitle + CTAs -->
        <div class="flex flex-col gap-[24px] lg:gap-[32px] items-center shrink-0 w-full max-w-[345px] lg:max-w-[1040px]">
          
          <!-- Headline + Subtitle block -->
          <div class="flex flex-col gap-[16px] items-center shrink-0 w-full">
            
            <!-- Main headline with inline "Dart-Native" badge -->
            <h1
              class="font-['Satoshi',sans-serif] font-bold text-[34px] lg:text-[64px] text-center text-white tracking-[-0.34px] lg:tracking-[-0.64px] leading-normal"
            >
              The First
              <span class="relative inline-block align-baseline mx-[2px] lg:mx-[4px]">
                <span class="absolute inset-[-5px_-10px] lg:inset-[-8px_-16px] bg-[#f9a71e] rounded-[8px]"></span>
                <span
                  class="relative bg-clip-text bg-gradient-to-b from-[#42389e] to-[#0f1026] text-transparent"
                >Dart-Native</span>
              </span>
              Feature Flag With DartCodeAI
            </h1>

            <!-- Subtitle: mobile version -->
            <p class="block lg:hidden font-['Inter',sans-serif] font-normal text-[14px] text-center text-white leading-normal w-full">
              Ship faster, control rollouts, and get ready for AI-powered delivery, starting at just $1/month for a limited time
            </p>

            <!-- Subtitle: desktop version -->
            <div class="hidden lg:flex flex-col font-['Inter',sans-serif] font-semibold justify-center leading-normal text-[32px] text-center w-full lg:w-[832px]">
              <p class="mb-0 text-[#fefeff]">Feature flags built for Dart, Ship faster, roll back safely, and scale with AI-powered delivery</p>
              <p class="text-[#f9a71e]">Starting at just $1/month</p>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div class="w-full">
            <!-- Mobile CTAs -->
            <div class="flex lg:hidden flex-col gap-[8px] items-center w-full">
              <button class="bg-[#f9a71e] flex items-center justify-center h-[40px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] w-full cursor-pointer hover:opacity-90 transition-opacity">
                <span class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[14px] text-transparent to-[#0f1026] whitespace-nowrap">
                  Get Started
                </span>
              </button>
              <button class="flex items-center justify-center h-[40px] relative rounded-[5px] w-full cursor-pointer hover:opacity-90 transition-opacity">
                <div class="absolute border border-[#f9a71e] border-solid inset-0 pointer-events-none rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
                <span class="font-['Inter',sans-serif] font-semibold leading-normal text-[#f9a71e] text-[14px] whitespace-nowrap relative">
                  Learn More
                </span>
              </button>
            </div>

            <!-- Desktop CTAs -->
            <div class="hidden lg:flex flex-col items-center px-[254px] w-full">
              <div class="flex flex-row gap-[32px] items-end justify-center shrink-0">
                
                <!-- Get Access CTA -->
                <div class="flex flex-col gap-[6px] items-start shrink-0">
                  <p class="font-['Inter',sans-serif] font-medium leading-normal text-[#dedede] text-[16px] text-center w-full">
                    Valid till 15th September,2025
                  </p>
                  <button class="bg-[#f9a71e] flex items-center justify-center px-[44px] py-[7px] rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)] shrink-0 w-[260px] cursor-pointer hover:opacity-90 transition-opacity">
                    <span class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[24px] text-transparent to-[#0f1026] whitespace-nowrap">
                      Get Access
                    </span>
                  </button>
                </div>

                <!-- Join AI Early Access CTA -->
                <button class="flex items-center justify-center px-[11px] py-[7px] relative rounded-[8px] shrink-0 w-[260px] cursor-pointer hover:opacity-90 transition-opacity">
                  <div class="absolute border border-[#f9a71e] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)]" />
                  <span class="font-['Inter',sans-serif] font-semibold leading-normal text-[#f9a71e] text-[24px] whitespace-nowrap">
                    Join AI Early Access
                  </span>
                </button>

              </div>
            </div>
          </div>
        </div>

        <!-- App Screenshot with blurred background -->
        <div class="grid grid-cols-[1fr] lg:grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start shrink-0 w-full lg:w-auto">
          <!-- Blurred background card -->
          <div class="blur-[2.5px] col-start-1 row-start-1 h-[300px] lg:h-[842.6px] rounded-[16px] shadow-[0px_0px_10px_10px_rgba(0,0,0,0.05)] w-full lg:w-[1394px]">
            <div class="absolute inset-0 pointer-events-none rounded-[16px]">
              <div class="absolute inset-0 overflow-hidden rounded-[16px]">
                <img
                  alt=""
                  class="absolute inset-0 size-full object-cover lg:inset-auto lg:size-auto lg:h-[105.86%] lg:left-[-12.85%] max-w-none lg:top-[-2.44%] lg:w-[125.69%]"
                  loading="lazy"
                  :src="appBackground"
                />
              </div>
              <div class="absolute bg-[rgba(255,255,255,0.55)] inset-0 rounded-[16px]" />
            </div>
          </div>
          <!-- App screenshot -->
          <div class="col-start-1 row-start-1 h-[220px] lg:h-[632px] ml-[16px] lg:ml-[57px] mt-[40px] lg:mt-[109.4px] pointer-events-none relative rounded-[8px] w-[calc(100%-32px)] lg:w-[1280px]">
            <img
              alt="IntelliToggle App Screenshot"
              class="absolute inset-0 max-w-none object-cover rounded-[8px] size-full"
              loading="lazy"
              :src="imgAppScreenshot"
            />
            <div class="absolute border border-[#8d8d8d] border-solid inset-0 rounded-[8px] shadow-[0px_0px_20px_20px_rgba(0,0,0,0.1)]" />
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const imgBackground = '/images/hero-background.png'
const appBackground = './images/app-background.png'
const imgAppScreenshot = '/images/app-screenshot.gif'
</script>
