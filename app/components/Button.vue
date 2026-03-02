<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  type: 'button'
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="[
      'w-[260px] h-[43px] px-[44px] py-[7px] gap-[10px] rounded-lg',
      'flex items-center justify-center',
      'font-bold text-[16px] leading-[100%]',
      'transition-colors duration-200',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      {
        // Primary: Orange background, dark text
        'bg-[#F9A71E] text-[#42389E] hover:bg-[#e89615] focus:ring-[#F9A71E]': variant === 'primary',
        // Secondary: Dark background with border, light text
        'bg-[#42389E] text-white border-2 border-[#F9A71E] hover:bg-[#3a2f87] focus:ring-[#F9A71E]': variant === 'secondary'
      }
    ]"
  >
    <slot />
  </button>
</template>

<style scoped>
</style>
