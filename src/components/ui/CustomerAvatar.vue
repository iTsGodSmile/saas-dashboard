<template>
  <div
    :class="sizeClasses"
    class="rounded-full bg-cover bg-center flex-shrink-0"
    :style="{ backgroundImage: `url(${src})` }"
    :aria-label="alt"
  >
    <span v-if="!src" class="flex items-center justify-center h-full text-white bg-primary">
      {{ initials }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  src: string
  alt?: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const props = withDefaults(defineProps<Props>(), {
  alt: '',
  size: 'md'
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }
  return sizes[props.size]
})

const initials = computed(() => {
  if (!props.alt) return ''
  return props.alt
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
})
</script>

