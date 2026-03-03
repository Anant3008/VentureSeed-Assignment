<!-- OpenFeatureSection.vue -->
<template>
  <section class="bg-[#edecf6] relative shrink-0 w-full">
    <div class="flex flex-col items-center size-full">
      <div class="flex flex-col items-center px-[24px] py-[60px] lg:p-[120px] w-full">

        <!-- Content Row: Image Card + Text -->
        <div class="flex flex-col lg:flex-row h-auto lg:h-[618px] items-center gap-[32px] lg:gap-0 justify-between rounded-[8px] shrink-0 w-full">

          <!-- Left: OpenFeature Logo Card -->
          <div class="bg-white h-[300px] lg:h-full relative rounded-[12px] shrink-0 w-full lg:w-[830px]">
            <div
              aria-hidden="true"
              class="absolute border-[#42389e] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)]"
            />
            <div class="flex flex-col items-center justify-center size-full">
              <div class="flex flex-col items-center justify-center px-[40px] lg:px-[71px] py-[40px] lg:py-[77px] size-full">
                <img
                  alt="OpenFeature logo"
                  class="max-w-full max-h-full object-contain"
                  src="/images/openfeature-logo.png"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <!-- Right: Text + CTA -->
          <div class="flex flex-col gap-[32px] items-start shrink-0 w-full lg:w-[575px]">
            <!-- Title + Description -->
            <div class="flex flex-col gap-[16px] items-start leading-normal w-full">
              <h2 class="font-['Inter',sans-serif] font-semibold text-[#0e121b] text-[22px] lg:text-[32px] w-full">
                Seamless Feature Management with OpenFeature
              </h2>
              <p class="font-['Inter',sans-serif] text-[#5f5f60] text-[14px] lg:text-[18px] w-full">
                Aortem now integrates with OpenFeature to provide developers with a powerful,
                standardized approach to feature flagging and dynamic configuration. Ship features
                faster, test safely, and optimize user experiences effortlessly.
              </p>
            </div>

            <!-- Learn More Button -->
            <a
              href="#"
              class="bg-[#f9a71e] flex gap-[10px] items-center justify-center px-[24px] py-[12px] rounded-[8px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0"
            >
              <span class="bg-clip-text bg-gradient-to-b font-['Merriweather_Sans',sans-serif] font-bold from-[#42389e] leading-[23px] text-[20px] text-transparent to-[#0f1026] w-[112px]">
                Learn More
              </span>
              <!-- Arrow Icon -->
              <svg
                class="shrink-0 size-[24px]"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  d="M12 5L12 19"
                  stroke="url(#arrow-grad-1)"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                />
                <path
                  d="M7 14C7 14 9.8 19 12 19C14.2 19 17 14 17 14"
                  stroke="url(#arrow-grad-2)"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="1.5"
                  transform="rotate(-90 12 12)"
                />
                <defs>
                  <linearGradient id="arrow-grad-1" x1="12" x2="13" y1="12" y2="12" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#42389E" />
                    <stop offset="1" stop-color="#0F1026" />
                  </linearGradient>
                  <linearGradient id="arrow-grad-2" x1="7" x2="17" y1="16.5" y2="16.5" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#42389E" />
                    <stop offset="1" stop-color="#0F1026" />
                  </linearGradient>
                </defs>
              </svg>
            </a>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>
