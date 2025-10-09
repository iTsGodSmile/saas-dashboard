<template>
  <button
    :class="buttonClasses"
    class="p-3 rounded-lg transition-colors duration-200"
    @click="handleClick"
    :aria-label="ariaLabel"
  >
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary'
  ariaLabel?: string
}

interface Emits {
  (e: 'click', event: MouseEvent): void
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'secondary',
  ariaLabel: ''
})

const emit = defineEmits<Emits>()

const buttonClasses = computed(() => {
  if (props.variant === 'primary') {
    return 'bg-primary text-white'
  }
  return 'text-gray-500 dark:text-text-dark hover:bg-primary/20 hover:text-primary'
})

const handleClick = (event: MouseEvent): void => {
  emit('click', event)
}
</script>

