<!-- DartCodeAISection.vue -->
<template>
  <section class="lg:h-[1095px] relative shrink-0 w-full">

    <!-- Background image + gradient overlay -->
    <div aria-hidden="true" class="absolute inset-0 pointer-events-none">
      <img
        alt=""
        class="absolute max-w-none object-cover size-full"
        src="/images/dartcodeai-bg.png"
        loading="lazy"
      />
      <div class="absolute bg-gradient-to-b from-[rgba(66,56,158,0.8)] inset-0 to-[rgba(26,28,61,0.8)]" />
    </div>

    <!-- Content -->
    <div class="flex flex-col items-center relative z-[1] w-full lg:h-full">
<div class="flex flex-col items-center justify-start lg:justify-between px-[24px] py-[60px] lg:p-[120px] relative w-full lg:h-full gap-[32px] lg:gap-0">

        <!-- Top: Badge + Title -->
        <div class="flex flex-col gap-[8px] items-center shrink-0 w-full">
          <!-- Coming Soon badge -->
          <div class="bg-[#f9a71e] flex items-center justify-center px-[32px] py-[10px] rounded-[32px] shrink-0">
            <p class="bg-clip-text bg-gradient-to-b font-['Inter',sans-serif] font-semibold from-[#42389e] leading-normal text-[18px] text-transparent text-center to-[#0f1026] whitespace-nowrap">
              Coming Soon
            </p>
          </div>
          <!-- Title -->
          <div class="flex flex-col items-center justify-center shrink-0 w-full">
            <h2 class="font-['Satoshi',sans-serif] font-bold leading-normal text-[#fefeff] text-[26px] lg:text-[40px] text-center w-full">
              DartCodeAI That Actually Changes Flagging
            </h2>
          </div>
        </div>

        <!-- Middle: 4 AI Feature Cards + Enterprise Only -->
        <div class="flex flex-col gap-[32px] items-start shrink-0 w-full">

          <!-- Cards Grid (h-[473px]) -->
          <div class="flex flex-col gap-[32px] lg:gap-[64px] h-auto lg:h-[473px] items-center justify-center shrink-0 w-full">

            <!-- Row 1 -->
            <div class="flex flex-col lg:flex-row gap-[32px] lg:gap-[120px] items-center justify-center shrink-0 w-full lg:w-[1440px]">
              <!-- Card 1: AutoFlag AI -->
              <div class="flex flex-col shrink-0 lg:shrink bg-[rgba(255,255,255,0.02)] w-full lg:flex-[1_0_0] lg:min-h-px lg:min-w-px relative rounded-[12px] lg:w-auto">
                <div class="flex flex-col items-center lg:overflow-clip rounded-[inherit] w-full">
                  <div class="flex flex-col gap-[32px] items-center p-[24px] w-full">
                    <!-- Flag icon -->
                    <div class="bg-[#edecf6] flex items-center overflow-clip p-[11px] rounded-[4px] shrink-0">
                      <div class="overflow-clip relative shrink-0 size-[24px]">
                        <div class="absolute inset-[20.83%_25%_21.28%_27.25%]">
                          <div class="absolute inset-[-7.2%_-8.73%]">
                            <svg class="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4591 15.8919">
                              <path :d="svgPaths.flagFill" fill="url(#flagGrad1)" />
                              <path :d="svgPaths.flagStroke" stroke="url(#flagGrad2)" stroke-linecap="round" stroke-width="2" />
                              <defs>
                                <linearGradient id="flagGrad1" x1="6.72957" x2="6.72957" y1="0.999772" y2="8.89188" gradientUnits="userSpaceOnUse">
                                  <stop stop-color="#42389E" />
                                  <stop offset="1" stop-color="#0F1026" />
                                </linearGradient>
                                <linearGradient id="flagGrad2" x1="6.72957" x2="6.72957" y1="0.999772" y2="14.8919" gradientUnits="userSpaceOnUse">
                                  <stop stop-color="#42389E" />
                                  <stop offset="1" stop-color="#0F1026" />
                                </linearGradient>
                              </defs>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                    <!-- Text -->
                    <div class="flex flex-col items-start shrink-0 w-full">
                      <div class="flex flex-col gap-[8px] items-start shrink-0 w-full">
                        <div class="flex items-center shrink-0 w-full">
                          <h3 class="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-normal text-[24px] text-center text-white">
                            AutoFlag AI (LLM-Assisted Flag Creation)
                          </h3>
                        </div>
                        <div class="flex items-center justify-center shrink-0 w-full">
                          <p class="flex-[1_0_0] font-['Inter',sans-serif] leading-normal text-[#edecf6] text-[18px] text-center">
                            Create new flags just by typing what you need. The AI names it, sets rules, and configures targeting for you..
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div aria-hidden="true" class="absolute border-[0.2px] border-solid border-white inset-0 pointer-events-none rounded-[12px]" />
              </div>

              <!-- Card 2: SmartRamp AI -->
              <div class="flex flex-col shrink-0 lg:shrink bg-[rgba(255,255,255,0.02)] w-full lg:flex-[1_0_0] lg:min-h-px lg:min-w-px relative rounded-[12px] lg:w-auto">
                <div class="flex flex-col items-center lg:overflow-clip rounded-[inherit] w-full">
                  <div class="flex flex-col gap-[32px] items-center p-[24px] w-full">
                    <!-- Robot icon -->
                    <div class="bg-[#edecf6] flex items-center overflow-clip p-[11px] rounded-[4px] shrink-0">
                      <div class="relative shrink-0 size-[24px]">
                        <svg class="absolute block size-full" fill="none" viewBox="0 0 24 24">
                          <path :d="svgPaths.smartToy" fill="url(#toyGrad)" />
                          <defs>
                            <linearGradient id="toyGrad" x1="12" x2="12" y1="2" y2="21" gradientUnits="userSpaceOnUse">
                              <stop stop-color="#42389E" />
                              <stop offset="1" stop-color="#0F1026" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                    <!-- Text -->
                    <div class="flex flex-col items-start shrink-0 w-full">
                      <div class="flex flex-col gap-[8px] items-start shrink-0 w-full">
                        <div class="flex items-center shrink-0 w-full">
                          <h3 class="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-normal text-[24px] text-center text-white">
                            SmartRamp AI (AI-Driven Rollout Optimization)
                          </h3>
                        </div>
                        <div class="flex items-center justify-center shrink-0 w-full lg:w-[529px]">
                          <p class="flex-[1_0_0] font-['Inter',sans-serif] leading-normal text-[#edecf6] text-[18px] text-center">
                            Rollouts that adjust themselves. AI expands, pauses, or rolls back based on real-time metrics.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div aria-hidden="true" class="absolute border-[#edecf6] border-[0.2px] border-solid inset-0 pointer-events-none rounded-[12px]" />
              </div>
            </div>

            <!-- Row 2 -->
            <div class="flex flex-col lg:flex-row gap-[32px] lg:gap-[120px] items-center justify-center shrink-0 w-full lg:w-[1440px]">
              <!-- Card 3: ExplainFlags AI -->
              <div class="flex flex-col shrink-0 lg:shrink bg-[rgba(255,255,255,0.02)] w-full lg:flex-[1_0_0] lg:min-h-px lg:min-w-px relative rounded-[12px] lg:w-auto">
                <div class="flex flex-col items-center lg:overflow-clip rounded-[inherit] w-full">
                  <div class="flex flex-col gap-[32px] items-center p-[24px] w-full">
                    <!-- Search AI icon -->
                    <div class="bg-[#edecf6] flex items-center overflow-clip p-[11px] rounded-[4px] shrink-0">
                      <div class="overflow-clip relative shrink-0 size-[24px]">
                        <div class="absolute inset-[4.17%_4.17%_0.78%_8.34%]">
                          <svg class="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.9984 22.8139">
                            <path :d="svgPaths.searchAi" fill="url(#searchGrad)" />
                            <defs>
                              <linearGradient id="searchGrad" x1="10.4992" x2="10.4992" y1="0" y2="20.1087" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#42389E" />
                                <stop offset="1" stop-color="#0F1026" />
                              </linearGradient>
                            </defs>
                          </svg>
                        </div>
                      </div>
                    </div>
                    <!-- Text -->
                    <div class="flex flex-col items-start shrink-0 w-full">
                      <div class="flex flex-col gap-[8px] items-start shrink-0 w-full">
                        <div class="flex items-center justify-center shrink-0 w-full">
                          <h3 class="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-normal text-[24px] text-center text-white">
                            ExplainFlags AI (LLM Root-Cause + Insights)
                          </h3>
                        </div>
                        <div class="flex items-center justify-center shrink-0 w-full">
                          <p class="flex-[1_0_0] font-['Inter',sans-serif] leading-normal text-[#edecf6] text-[18px] text-center">
                            Understand issues instantly with AI-generated, plain-language insights tied to your flags.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div aria-hidden="true" class="absolute border-[0.2px] border-solid border-white inset-0 pointer-events-none rounded-[12px]" />
              </div>

              <!-- Card 4: AutoSegment AI -->
              <div class="flex w-full lg:flex-[1_0_0] items-center lg:self-stretch">
                <div class="bg-[rgba(255,255,255,0.02)] w-full lg:flex-[1_0_0] lg:h-full lg:min-h-px lg:min-w-px relative rounded-[12px]">
                  <div class="flex flex-col items-center lg:overflow-clip rounded-[inherit] w-full lg:h-full">
                    <div class="flex flex-col gap-[32px] items-center p-[24px] w-full lg:h-full">
                      <!-- Line segments icon -->
                      <div class="bg-[#edecf6] flex items-center overflow-clip p-[11px] rounded-[4px] shrink-0">
                        <div class="relative shrink-0 size-[24px]">
                          <svg class="absolute block size-full" fill="none" viewBox="0 0 24 24">
                            <path :d="svgPaths.lineSegments" fill="url(#segGrad)" />
                            <defs>
                              <linearGradient id="segGrad" x1="12.001" x2="12.001" y1="2.62768" y2="21.3729" gradientUnits="userSpaceOnUse">
                                <stop stop-color="#42389E" />
                                <stop offset="1" stop-color="#0F1026" />
                              </linearGradient>
                            </defs>
                          </svg>
                        </div>
                      </div>
                      <!-- Text -->
                      <div class="flex flex-col items-start shrink-0 w-full">
                        <div class="flex flex-col gap-[8px] items-start shrink-0 w-full">
                          <div class="flex items-center justify-center shrink-0 w-full">
                            <h3 class="flex-[1_0_0] font-['Inter',sans-serif] font-semibold leading-normal text-[24px] text-center text-white">
                              AutoSegment AI (Behavioral Segmentation)
                            </h3>
                          </div>
                          <div class="flex items-center justify-center shrink-0 w-full">
                            <p class="flex-[1_0_0] font-['Inter',sans-serif] leading-normal text-[#edecf6] text-[18px] text-center">
                              Target the right users automatically. AI builds segments from live behavior—no manual rules.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div aria-hidden="true" class="absolute border-[#edecf6] border-[0.2px] border-solid inset-0 pointer-events-none rounded-[12px]" />
                </div>
              </div>
            </div>

          </div>

          <!-- Enterprise Only label -->
          <div class="flex flex-col items-center justify-center shrink-0 w-full">
            <p class="font-['Inter',sans-serif] font-semibold leading-normal text-[#f9a71e] text-[24px] lg:text-[32px] text-center w-full">
              Enterprise Only
            </p>
          </div>

        </div>

        <!-- Bottom: CTA Banner -->
        <div class="bg-[rgba(255,255,255,0.02)] relative rounded-[12px] shrink-0 w-full lg:w-[1440px] overflow-hidden">
            <div class="flex flex-col lg:flex-row gap-[16px] lg:gap-[363px] items-center leading-normal overflow-clip px-[24px] lg:px-[33px] py-[28px] rounded-[inherit] w-full">
            <p class="font-['Inter',sans-serif] font-semibold text-[18px] lg:text-[24px] text-white text-center lg:text-left w-full min-w-0">
              <span class="text-[#f9a71e]">Be The First</span>
              <span> To Try Out Our New AI Features.</span>
            </p>
            <!-- Email input + button -->
            <form class="flex items-center shrink-0 w-full lg:w-[474px] min-w-0" @submit.prevent>
              <div class="flex flex-col lg:flex-row items-stretch lg:items-center border border-[#edecf6] border-solid rounded-[8px] w-full relative gap-[8px] lg:gap-0 p-[6px] lg:p-0 lg:h-[55px]">
                <label for="dartai-email" class="sr-only">Email address</label>
                <input
                  id="dartai-email"
                  type="email"
                  placeholder="Enter email address"
                  class="flex-1 h-[42px] lg:h-full bg-transparent px-[16px] font-['Inter',sans-serif] text-[14px] text-white placeholder-[rgba(237,236,246,0.5)] outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] rounded-[4px] lg:rounded-l-[8px] lg:rounded-r-none"
                />
                <button type="submit" class="bg-[#f9a71e] flex h-[42px] items-center justify-center px-[16px] lg:p-[10px] rounded-[4px] w-full lg:w-[202px] shrink-0 lg:mr-[6px] cursor-pointer hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f9a71e] focus-visible:ring-offset-2">
                  <span class="font-['Inter',sans-serif] font-semibold text-[#1a1c3d] text-[14px] lg:text-[18px] text-center whitespace-nowrap">
                    Join AI Early Access
                  </span>
                </button>
              </div>
            </form>
          </div>
          <div aria-hidden="true" class="absolute border-[#edecf6] border-[0.2px] border-solid inset-[-0.2px] pointer-events-none rounded-[12.2px]" />
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { svgPaths } from '../utils/svg-paths'
</script>
