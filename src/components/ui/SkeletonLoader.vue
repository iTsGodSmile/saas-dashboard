<template>
  <div
    :class="[
      'animate-pulse bg-gray-200 dark:bg-gray-700 rounded',
      widthClass,
      heightClass,
      customClass
    ]"
    :style="customStyle"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  width?: string
  height?: string
  circle?: boolean
  customClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  width: 'full',
  height: '4',
  circle: false,
  customClass: ''
})

const widthClass = computed(() => {
  if (props.width === 'full') return 'w-full'
  if (props.width.includes('%')) return ''
  return `w-${props.width}`
})

const heightClass = computed(() => {
  if (props.circle) return `h-${props.height} w-${props.height}`
  return `h-${props.height}`
})

const customStyle = computed(() => {
  const styles: Record<string, string> = {}
  
  if (props.circle) {
    styles.borderRadius = '50%'
  }
  
  if (props.width.includes('%')) {
    styles.width = props.width
  }
  
  if (props.height.includes('px') || props.height.includes('rem')) {
    styles.height = props.height
  }
  
  return styles
})
</script>

