<template>
  <div
    class="bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
  >
    <p class="text-sm text-gray-500 dark:text-text-dark">{{ label }}</p>
    <p class="text-3xl font-bold text-gray-900 dark:text-text-light mt-1">
      {{ formattedValue }}
    </p>
    <slot name="footer"></slot>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  label: string
  value: string | number
  prefix?: string
  suffix?: string
}

const props = withDefaults(defineProps<Props>(), {
  prefix: '',
  suffix: ''
})

const formattedValue = computed(() => {
  if (typeof props.value === 'number') {
    // Format numbers with commas
    const formatted = props.value.toLocaleString()
    return `${props.prefix}${formatted}${props.suffix}`
  }
  return `${props.prefix}${props.value}${props.suffix}`
})
</script>

