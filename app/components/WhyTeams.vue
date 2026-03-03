<!-- WhyTeamsSection.vue -->
<template>
  <section class="bg-white shrink-0 w-full overflow-clip">
    <div class="flex flex-col items-center p-[24px] lg:p-[120px] w-full">
      <div class="flex flex-col gap-[48px] items-center shrink-0 w-full">

        <!-- Section Title -->
        <div class="flex flex-col items-start shrink-0 w-full">
          <h2 class="bg-clip-text bg-gradient-to-b font-['Satoshi',sans-serif] font-bold from-[#42389e] leading-normal text-[26px] lg:text-[40px] text-transparent text-center to-[#0f1026] w-full">
            Why Teams Use IntelliToggle
          </h2>
        </div>

        <!-- Cards + Case Note CTA -->
        <div class="flex flex-col gap-[32px] items-center shrink-0 w-full">

          <!-- 3 Cards Row -->
          <div class="flex flex-col lg:flex-row gap-[32px] lg:gap-[94px] items-center justify-center shrink-0 w-full">

            <!-- Card 1: Safer, faster rollouts -->
            <article class="flex flex-col gap-[48px] items-start shrink-0 w-full lg:w-[402px]">
              <!-- Icon Box -->
              <div class="bg-[#edecf6] h-[90px] lg:h-[118px] relative rounded-[8px] shrink-0 w-[90px] lg:w-[129px]">
                <div class="overflow-clip relative rounded-[inherit] size-full">
                  <div class="absolute left-[25px] lg:left-[35px] size-[36px] lg:size-[48px] top-[27px] lg:top-[35px]">
                    <svg class="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
                      <path :d="svgPaths.controlFilled" fill="url(#controlGrad)" />
                      <defs>
                        <linearGradient id="controlGrad" x1="24" x2="24" y1="5.25" y2="42.75" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#42389E" />
                          <stop offset="1" stop-color="#0F1026" />
                        </linearGradient>
                      </defs>
                    </svg>
                  </div>
                </div>
                <div aria-hidden="true" class="absolute border border-[#42389e] border-solid inset-[-1px] pointer-events-none rounded-[9px]" />
              </div>
              <!-- Text -->
              <div class="flex flex-col gap-[8px] items-start shrink-0 w-full">
                <h3 class="font-['Inter',sans-serif] font-semibold leading-normal text-[#1a1c3d] text-[24px] w-full">
                  Safer, faster rollouts
                </h3>
                <p class="font-['Inter',sans-serif] leading-normal text-[#5f5f60] text-[18px] w-full">
                  Control feature releases in minutes, not weeks without risking production stability.
                </p>
              </div>
            </article>

            <!-- Card 2: Confidence to ship -->
            <article class="flex flex-col gap-[48px] items-start shrink-0 w-full lg:w-[402px]">
              <!-- Icon Box -->
              <div class="bg-[#edecf6] h-[90px] lg:h-[118px] relative rounded-[8px] shrink-0 w-[90px] lg:w-[129px]">
                <div class="overflow-clip relative rounded-[inherit] size-full">
                  <div class="absolute left-[25px] lg:left-[40px] size-[36px] lg:size-[48px] top-[27px] lg:top-[35px]">
                    <svg class="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
                      <g clip-path="url(#clipDeploy)">
                        <path :d="svgPaths.codeDeploy1" fill="url(#deployGrad1)" />
                        <path :d="svgPaths.codeDeploy2" fill="url(#deployGrad2)" />
                      </g>
                      <defs>
                        <linearGradient id="deployGrad1" x1="24" x2="24" y1="-0.00250156" y2="30.04" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#42389E" />
                          <stop offset="1" stop-color="#0F1026" />
                        </linearGradient>
                        <linearGradient id="deployGrad2" x1="24.021" x2="24.021" y1="28" y2="48" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#42389E" />
                          <stop offset="1" stop-color="#0F1026" />
                        </linearGradient>
                        <clipPath id="clipDeploy">
                          <rect fill="white" height="48" width="48" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </div>
                <div aria-hidden="true" class="absolute border border-[#42389e] border-solid inset-[-1px] pointer-events-none rounded-[9px]" />
              </div>
              <!-- Text -->
              <div class="flex flex-col gap-[8px] items-start shrink-0 w-full">
                <h3 class="font-['Inter',sans-serif] font-semibold leading-normal text-[#1a1c3d] text-[24px] w-full">
                  Confidence to ship
                </h3>
                <p class="font-['Inter',sans-serif] leading-normal text-[#5f5f60] text-[18px] w-full">
                  &ldquo;Flip, target, and roll back. Engineers ship more often knowing they can undo mistakes.
                </p>
              </div>
            </article>

            <!-- Card 3: Future-ready with AI delivery -->
            <article class="flex flex-col gap-[48px] items-start shrink-0 w-full lg:w-[402px]">
              <!-- Icon Box -->
              <div class="bg-[#edecf6] h-[90px] lg:h-[118px] relative rounded-[8px] shrink-0 w-[90px] lg:w-[129px]">
                <div class="overflow-clip relative rounded-[inherit] size-full">
                  <div class="absolute left-[25px] lg:left-[40px] size-[36px] lg:size-[48px] top-[27px] lg:top-[35px]">
                    <svg class="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
                      <g clip-path="url(#clipAi)">
                        <path :d="svgPaths.aiOperator" fill="url(#aiGrad)" />
                      </g>
                      <defs>
                        <linearGradient id="aiGrad" x1="24" x2="24" y1="0" y2="48" gradientUnits="userSpaceOnUse">
                          <stop stop-color="#42389E" />
                          <stop offset="1" stop-color="#0F1026" />
                        </linearGradient>
                        <clipPath id="clipAi">
                          <rect fill="white" height="48" width="48" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </div>
                <div aria-hidden="true" class="absolute border border-[#42389e] border-solid inset-[-1px] pointer-events-none rounded-[9px]" />
              </div>
              <!-- Text -->
              <div class="flex flex-col gap-[8px] items-start shrink-0 w-full">
                <h3 class="font-['Inter',sans-serif] font-semibold leading-normal text-[#1a1c3d] text-[24px] w-full">
                  Future-ready with AI delivery
                </h3>
                <p class="font-['Inter',sans-serif] leading-normal text-[#5f5f60] text-[18px] w-full">
                  Built for Dart workflows and already prepared for AI-powered rollout automation tomorrow.
                </p>
              </div>
            </article>

          </div>

          <!-- Case Note CTA Bar -->
          <div class="bg-[#edecf6] flex flex-col lg:flex-row items-center justify-between px-[20px] lg:px-[32px] py-[20px] lg:py-[16px] relative rounded-[12px] shrink-0 w-full lg:w-[1394px] gap-[16px] lg:gap-[32px]">
            <div
              aria-hidden="true"
              class="absolute border-[#42389e] border-[0.2px] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)]"
            />
            <p class="font-['Inter',sans-serif] font-semibold leading-normal text-[16px] lg:text-[24px] text-center lg:text-left relative z-[1] w-full">
              <span class="text-[#0e121b]">Read a 2-min case note:</span>
              <span> </span>
              <span class="text-[#5f5f60]">How a sample Flutter app shipped faster with IntelliToggle</span>
            </p>
            <!-- Read Now button -->
            <button class="bg-[#f9a71e] flex h-[48px] lg:h-[55px] items-center justify-center px-[24px] py-[12px] rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)] shrink-0 w-full lg:w-[184px] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2 relative z-[1]">
              <span class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[18px] text-transparent to-[#0f1026] whitespace-nowrap">
                Read Now
              </span>
            </button>
          </div>

        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { svgPaths } from '../utils/svg-paths'
</script>
