<!-- WhatIsSection.vue -->
<template>
  <section class="relative shrink-0 w-full">
    <div class="flex flex-col items-center size-full">
      <div class="flex flex-col gap-[48px] items-center px-[24px] py-[60px] lg:p-[120px] w-full">

        <!-- Section Title -->
        <div class="w-full">
          <div class="flex flex-col justify-center size-full">
            <div class="flex flex-col items-start justify-center px-0 lg:px-[100px] w-full">
              <h2 class="bg-clip-text bg-gradient-to-b font-['Satoshi',sans-serif] font-bold from-[#42389e] leading-normal text-[26px] lg:text-[40px] text-transparent text-center to-[#0f1026] w-full">
                What Is IntelliToggle
              </h2>
            </div>
          </div>
        </div>

        <!-- Content Row: Text + App Mockup -->
        <div class="flex flex-col lg:flex-row h-auto lg:h-[624px] items-center gap-[32px] lg:gap-0 justify-between shrink-0 w-full">

          <!-- Left: Text Content -->
          <div class="flex flex-col gap-[16px] items-start shrink-0 w-full lg:w-[623px]">
            <div class="flex flex-col items-start shrink-0 w-full">
              <h3 class="font-['Inter',sans-serif] font-semibold leading-normal text-[#0e121b] text-[22px] lg:text-[32px] w-full">
                Your AI Dart App's Control Panel For Feature Releases
              </h3>
            </div>

            <div class="flex flex-col gap-[8px] items-start w-full">
              <p class="font-['Inter',sans-serif] leading-normal text-[#5f5f60] text-[14px] lg:text-[18px] w-full">
                IntelliToggle is a "Dart-Powered" feature flag that lets you turn features on/off
                instantly in your application without redeploying code. It allows you control
                roll-outs, run experiments, and fix bugs faster.
              </p>

              <div class="flex flex-col gap-[8px] items-start w-full">
                <h3 class="font-['Inter',sans-serif] font-semibold leading-normal text-[#0e121b] text-[24px] w-full">
                  Benefits
                </h3>
                <ul class="list-disc font-['Inter',sans-serif] text-[#5f5f60] text-[14px] lg:text-[18px] whitespace-pre-wrap">
                  <li class="mb-0 ms-[27px]">
                    <span class="leading-normal">Toggle new features without app updates</span>
                  </li>
                  <li class="mb-0 ms-[27px]">
                    <span class="leading-normal">Roll out to specific users or regions</span>
                  </li>
                  <li class="ms-[27px]">
                    <span class="leading-normal">Instantly rollback when needed</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Right: App Mockup Screenshot -->
          <div class="bg-gradient-to-b flex flex-col from-[#42389e] h-[300px] lg:h-[618px] items-center justify-center overflow-clip px-[24px] lg:px-[51px] py-[24px] lg:py-[46px] rounded-[12px] shadow-[0px_0px_10px_10px_rgba(0,0,0,0.05)] shrink-0 to-[#0f1026] w-full lg:w-[830px]">
            <img
              src="/images/app-mockup.png"
              alt="IntelliToggle feature flag dashboard"
              class="rounded-[4px] w-full lg:w-[728px] h-auto object-contain"
              loading="lazy"
            />
          </div>

        </div>
      </div>
    </div>
  </section>
</template>
