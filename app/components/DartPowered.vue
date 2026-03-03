<!-- DartPoweredSection.vue -->
<template>
  <section class="flex flex-col gap-[32px] items-center py-[60px] lg:py-[120px] shrink-0 w-full">

    <!-- Title + Subtitle Block -->
    <div class="shrink-0 w-full">
      <div class="flex flex-col items-center justify-center size-full">
<div class="flex flex-col gap-[48px] items-center justify-center px-[16px] lg:px-[120px] w-full">

          <!-- Section Title -->
          <div class="flex flex-col items-start shrink-0 w-full">
            <h2 class="bg-clip-text bg-gradient-to-b font-['Satoshi',sans-serif] font-bold from-[#42389e] leading-normal text-[26px] lg:text-[40px] text-transparent text-center to-[#0f1026] w-full">
              Dart-Powered Feature Flag
            </h2>
          </div>

          <!-- Subtitle -->
          <div class="flex flex-col gap-[8px] items-start justify-center leading-normal text-center shrink-0 w-full lg:w-[826px]">
            <h3 class="font-['Inter',sans-serif] font-semibold text-[#1a1c3d] text-[22px] lg:text-[32px] w-full">
              Not Another Generic Feature Flag Tool
            </h3>
            <p class="font-['Inter',sans-serif] text-[#5f5f60] text-[14px] lg:text-[18px] w-full">
              Most tools are built for every language, which means extra layers and slower toggles.
              IntelliToggle is built in Dart, for Dart — so it's faster, safer, and built for your stack.
            </p>
          </div>

        </div>
      </div>
    </div>

    <!-- Comparison Table -->
    <div class="h-auto lg:h-[298px] shrink-0 w-full">
      <div class="flex flex-col items-center size-full">
          <div class="flex flex-col items-center justify-between px-[16px] lg:px-[120px] size-full">

          <div class="overflow-x-auto w-full">
            <div class="bg-[#edecf6] flex flex-[1_0_0] flex-col items-start relative rounded-[8px] min-w-[600px] lg:w-[1440px] mx-auto">
            <!-- Border overlay -->
            <div
              aria-hidden="true"
              class="absolute border-[#42389e] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_0px_10px_0px_rgba(0,0,0,0.05)]"
            />

            <!-- Header Row -->
            <div class="bg-gradient-to-b flex flex-[1_0_0] from-[#42389e] items-center rounded-tl-[12px] rounded-tr-[12px] to-[#0f1026] w-full">
              <!-- Features label -->
              <div class="h-full shrink-0 w-[378px]">
                <div class="flex items-center size-full">
                  <div class="flex items-center p-[10px] size-full">
                    <p class="font-['Inter',sans-serif] font-semibold text-[#fefeff] text-[24px] whitespace-nowrap">
                      Features
                    </p>
                  </div>
                </div>
              </div>
              <!-- IntelliToggle label -->
              <div class="flex-[1_0_0] h-full">
                <div class="flex items-center justify-center size-full">
                  <div class="flex items-center justify-center p-[10px] size-full">
                    <p class="font-['Inter',sans-serif] font-semibold text-[#fefeff] text-[24px] text-center whitespace-nowrap">
                      IntelliToggle
                    </p>
                  </div>
                </div>
              </div>
              <!-- Other Feature Flag label -->
              <div class="flex-[1_0_0] h-full">
                <div class="flex items-center justify-center size-full">
                  <div class="flex items-center justify-center p-[10px] size-full">
                    <p class="font-['Inter',sans-serif] font-semibold text-[#fefeff] text-[24px] text-center whitespace-nowrap">
                      Other Feature Flag
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Data Rows -->
            <div
              v-for="(row, index) in rows"
              :key="row.feature"
              class="bg-[#edecf6] flex flex-[1_0_0] items-center w-full"
              :class="index === rows.length - 1 ? 'rounded-bl-[12px] rounded-br-[12px]' : ''"
            >
              <!-- Feature name -->
              <div class="h-full shrink-0 w-[378px]">
                <div class="flex items-center size-full">
                  <div class="flex items-center p-[10px] size-full">
                    <p class="font-['Inter',sans-serif] font-semibold text-[#5f5f60] text-[18px] whitespace-nowrap">
                      {{ row.feature }}
                    </p>
                  </div>
                </div>
              </div>
              <!-- IntelliToggle: always tick -->
              <div class="flex-[1_0_0] h-full">
                <div class="flex items-center justify-center size-full">
                  <div class="flex items-center justify-center p-[10px] size-full">
                    <svg class="shrink-0 size-[20px]" fill="none" viewBox="0 0 20 20">
                      <path
                        :d="svgPaths.tick"
                        stroke="#1B1D22"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.5"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <!-- Other: always cancel -->
              <div class="flex-[1_0_0] h-full">
                <div class="flex items-center justify-center size-full">
                  <div class="flex items-center justify-center p-[10px] size-full">
                    <svg class="shrink-0 size-[20px]" fill="none" viewBox="0 0 20 20">
                      <path
                        :d="svgPaths.cancel"
                        stroke="#1B1D22"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="1.5"
                      />
                    </svg>
                  </div>
                </div>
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
import { svgPaths } from '../utils/svg-paths'

const rows = [
  { feature: 'Dart-native SDK & server' },
  { feature: 'End-to-end type safety' },
  { feature: 'AI-assisted roll-outs & cleanup' },
  { feature: 'A/B testing built-in' },
  { feature: 'Dart-Powered SDKs' },
]
</script>
