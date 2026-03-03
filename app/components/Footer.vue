<!-- FooterCtaSection.vue -->
<template>
  <section class="flex flex-col gap-[80px] lg:gap-[200px] h-auto lg:h-[1072.8px] items-center pt-[60px] lg:pt-[120px] shrink-0 w-full">

    <!-- CTA Hero Card -->
    <div class="bg-gradient-to-b flex flex-col from-[#42389e] gap-[10px] items-center justify-center overflow-clip px-[16px] lg:px-[29px] relative rounded-[12px] shadow-[0px_0px_10px_10px_rgba(0,0,0,0.05)] shrink-0 to-[#0f1026] w-[341px] lg:w-[1384px] mx-auto">

      <!-- Mobile Content (flow layout) -->
      <div class="flex lg:hidden flex-col gap-[16px] items-center justify-center py-[40px] w-full text-center relative z-10">
        <h2 class="font-['Inter',sans-serif] font-semibold leading-normal text-[22px] text-white w-full">
          Launch Features Confidently With AI Driven Feature Flags
        </h2>
        <p class="font-['Inter',sans-serif] leading-normal opacity-90 text-[#fafafa] text-[16px] w-full">
          Start for free, scale as your team grows
        </p>
        <div class="flex flex-col gap-[16px] items-center justify-center w-full mt-[8px]">
          <button class="bg-[#f9a71e] w-full h-[48px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
            <span
              class="bg-clip-text bg-gradient-to-b font-['DM_Sans',sans-serif] font-bold from-[#42389e] leading-[23px] text-[18px] text-transparent to-[#0f1026] whitespace-nowrap"
              :style="{ fontVariationSettings: '\'opsz\' 14' }"
            >
              Start for $1/mo
            </span>
          </button>
          <button class="w-full h-[48px] relative rounded-[5px] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
            <div aria-hidden="true" class="absolute border border-[#f9a71e] border-solid inset-0 pointer-events-none rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
            <span
              class="font-['DM_Sans',sans-serif] font-bold leading-[23px] text-[#f9a71e] text-[18px] whitespace-nowrap relative"
              :style="{ fontVariationSettings: '\'opsz\' 14' }"
            >
              Join AI Early Access
            </span>
          </button>
        </div>
      </div>

      <!-- Desktop Content (absolute positioned, original layout) -->
      <div class="hidden lg:flex -translate-x-1/2 absolute gap-[10px] items-start left-1/2 p-[10px] top-[68.8px] w-[649px] z-10">
        <div class="absolute flex flex-col gap-[16px] items-center justify-center left-0 text-center top-0 w-[649px]">
          <h2 class="font-['Inter',sans-serif] font-semibold h-[93px] leading-normal text-[32px] text-white w-full">
            Launch Features Confidently With AI Driven Feature Flags
          </h2>
          <div class="flex flex-col font-['Inter',sans-serif] h-[18px] justify-center opacity-90 text-[#fafafa] text-[18px] w-full">
            <p class="leading-normal">Start for free, scale as your team grows</p>
          </div>
        </div>
        <div class="absolute flex flex-row gap-[32px] h-[55px] items-center justify-center left-0 top-[159px] w-[649px]">
          <button class="bg-[#f9a71e] flex-[1_0_0] h-full min-h-px min-w-px rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
            <div class="flex items-center justify-center size-full">
              <div class="flex items-center justify-center px-[24px] py-[12px] size-full">
                <span
                  class="bg-clip-text bg-gradient-to-b font-['DM_Sans',sans-serif] font-bold from-[#42389e] leading-[23px] text-[20px] text-transparent to-[#0f1026] whitespace-nowrap"
                  :style="{ fontVariationSettings: '\'opsz\' 14' }"
                >
                  Start for $1/mo
                </span>
              </div>
            </div>
          </button>
          <button class="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[5px] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
            <div aria-hidden="true" class="absolute border border-[#f9a71e] border-solid inset-0 pointer-events-none rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
            <div class="flex items-center justify-center size-full">
              <div class="flex items-center justify-center px-[24px] py-[12px] size-full">
                <span
                  class="font-['DM_Sans',sans-serif] font-bold leading-[23px] text-[#f9a71e] text-[20px] whitespace-nowrap"
                  :style="{ fontVariationSettings: '\'opsz\' 14' }"
                >
                  Join AI Early Access
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>

      <!-- Background Grid Pattern (desktop only) -->
      <div class="hidden lg:flex flex-col h-[375px] items-center opacity-[0.11] overflow-clip px-[20px] lg:px-[77px] shrink-0 w-full lg:w-[1185px]">
        <!-- Grid Content -->
        <div class="h-[755.822px] shrink-0 w-full relative">
          <div class="-translate-x-1/2 absolute left-[calc(50%+0.83px)] top-0 w-[1030.667px]">
            <div class="flex flex-wrap gap-0 items-start overflow-clip w-full">
              <div
                v-for="n in 660"
                :key="n"
                class="relative shrink-0 size-[34.356px]"
              >
                <div aria-hidden="true" class="absolute border-[rgba(255,255,255,0.5)] border-b-[0.537px] border-r-[0.537px] border-solid inset-0 pointer-events-none" />
              </div>
            </div>
            <div aria-hidden="true" class="absolute border-[0.537px] border-[rgba(255,255,255,0.5)] border-solid inset-0 pointer-events-none" />
          </div>
        </div>
        <!-- Mask (radial gradient fade) -->
        <div class="shrink-0 size-[773px]">
          <div
            class="-translate-x-1/2 absolute left-1/2 size-[773px] top-0"
            :style="{
              backgroundImage: `url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 773 773\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%25\\' width=\\'100%25\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(-1.3443e-14 77.3 -40.346 -2.4383e-13 386.5 -0.000092149)\\'><stop stop-color=\\'rgba(0,0,0,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.95313\\'/></radialGradient></defs></svg>')`
            }"
          />
        </div>
      </div>
    </div>

    <!-- Footer -->
    <footer class="bg-[#ecebf5] shrink-0 w-full">
      <div class="flex flex-col items-center justify-center size-full">
        <div class="flex flex-col lg:flex-row items-start lg:items-center justify-between px-[25px] lg:px-[120px] py-[40px] lg:py-[100px] w-full gap-[40px] lg:gap-0">

          <!-- Left Column: Logo + Description + GitHub -->
          <div class="flex flex-col gap-[10px] items-start shrink-0 w-full lg:w-[359px]">
            <!-- Logo -->
            <div class="h-[50.8px] relative shrink-0 w-[170.5px]">
              <div class="absolute h-[50.8px] left-0 top-0 w-[54.5px]">
                <div class="absolute inset-[-8.86%_-8.26%]">
                  <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63.5 59.8">
                    <path :d="svgPaths.logoStroke" stroke="url(#footerLogoGrad)" stroke-linecap="round" stroke-width="9" />
                    <defs>
                      <linearGradient id="footerLogoGrad" x1="31.75" x2="31.75" y1="4.5" y2="55.3" gradientUnits="userSpaceOnUse">
                        <stop stop-color="#42389E" />
                        <stop offset="1" stop-color="#0F1026" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
              <p class="-translate-x-1/2 absolute bg-clip-text bg-gradient-to-b font-['Merriweather_Sans',sans-serif] font-bold from-[#42389e] leading-normal left-[113px] text-[18px] text-transparent text-center to-[#0f1026] top-[13.9px] whitespace-nowrap">
                IntelliToggle
              </p>
            </div>
            <!-- Description -->
            <div class="flex items-center py-[10px] shrink-0">
              <p class="font-['Inter',sans-serif] leading-normal opacity-90 text-[#4a4b4d] text-[18px] w-[349px]">
                IntelliToggle is built by AORTEM, a company focused on powering scalable, multi-platform developer tools.
              </p>
            </div>
            <!-- GitHub Icon -->
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub" class="inline-grid grid-cols-[max-content] grid-rows-[max-content] place-items-start shrink-0 hover:opacity-80 transition-opacity">
              <div class="col-start-1 row-start-1 relative size-[30px]">
                <svg class="absolute block size-full" fill="none" viewBox="0 0 30 30">
                  <circle cx="15" cy="15" fill="#4B4B4B" r="15" />
                </svg>
              </div>
              <div class="col-start-1 row-start-1 inline-grid grid-cols-[max-content] grid-rows-[max-content] ml-[8.71px] mt-[7.74px] place-items-start">
                <div class="col-start-1 row-start-1 h-[13.548px] relative w-[13.885px]">
                  <svg class="absolute block size-full" fill="none" viewBox="0 0 13.8855 13.5485">
                    <path
                      clip-rule="evenodd"
                      :d="svgPaths.github"
                      fill="white"
                      fill-rule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </a>
          </div>

          <!-- Middle Columns: Resources + Company -->
          <div class="flex flex-col lg:flex-row items-start justify-between leading-normal text-[18px] shrink-0 w-full lg:w-[510px] gap-[32px] lg:gap-0">
            <!-- Resources -->
            <div class="flex flex-col gap-[24px] items-start shrink-0 w-[256px]">
              <h3 class="font-['Inter',sans-serif] text-[#5f5f60] w-full">Resources</h3>
              <div class="flex flex-col font-['Inter',sans-serif] font-semibold gap-[16px] items-start shrink-0 text-[#323338] w-full">
                <a href="#" class="min-w-full shrink-0 w-min hover:underline">Why IntelliToggle Is Different</a>
                <a href="#" class="shrink-0 w-[215px] hover:underline">Customer Support</a>
                <a href="#" class="shrink-0 w-[215px] hover:underline">Terms &amp; Conditions</a>
                <a href="#" class="shrink-0 w-[215px] hover:underline">Privacy Policy</a>
              </div>
            </div>
            <!-- Company -->
            <div class="flex flex-col gap-[24px] items-start shrink-0 w-[136px]">
              <h3 class="font-['Inter',sans-serif] text-[#5f5f60] w-full">Company</h3>
              <div class="flex flex-col font-['Inter',sans-serif] font-semibold gap-[16px] items-start shrink-0 text-[#323338] w-full">
                <a href="#pricing" class="shrink-0 w-full hover:underline">Pricing</a>
                <a href="#" class="shrink-0 w-full hover:underline">Documentation</a>
                <a href="#" class="shrink-0 w-full hover:underline">About Us</a>
              </div>
            </div>
          </div>

          <!-- Right Column: Newsletter -->
          <div class="flex flex-col gap-[27px] items-start shrink-0 w-full lg:w-[321.667px]">
            <h3 class="font-['Inter',sans-serif] font-semibold leading-normal min-w-full text-[#263238] text-[18px] w-min">
              Subscribe to Newsletter
            </h3>
            <!-- Form -->
            <form class="inline-grid grid-cols-[max-content] grid-rows-[max-content] place-items-start shrink-0" @submit.prevent>
              <!-- Input -->
              <div class="col-start-1 row-start-1 h-[45.833px] relative w-[321.667px]">
                <div class="absolute bg-white h-[45.833px] left-0 rounded-[6.667px] top-0 w-[321.667px]">
                  <label for="footer-email" class="sr-only">Email address</label>
                  <input
                    id="footer-email"
                    type="email"
                    placeholder="Enter email address"
                    class="w-full h-full rounded-[6.667px] px-[16.67px] font-['Inter',sans-serif] text-[11.667px] text-[#8a8a8a] bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e]"
                  />
                </div>
              </div>
              <!-- Subscribe Button -->
              <button type="submit" class="bg-[#f9a71e] col-start-1 row-start-1 flex flex-col items-start ml-[205.83px] mt-0 px-[44px] py-[11px] rounded-br-[6.667px] rounded-tr-[6.667px] w-[115.833px] relative z-10 cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
                <div class="h-[24px] relative shrink-0 w-[72px]">
                  <span class="-translate-x-full -translate-y-1/2 absolute bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-bold from-[#42389e] leading-[23.333px] left-[47.83px] text-[13.333px] text-transparent text-right to-[#0f1026] top-[11.7px] whitespace-nowrap">
                    Subscribe
                  </span>
                </div>
              </button>
            </form>
          </div>

        </div>
      </div>
    </footer>

  </section>
</template>

<script setup lang="ts">
import { svgPaths } from '../utils/svg-paths'
</script>