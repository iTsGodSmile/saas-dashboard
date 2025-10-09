<template>
  <span
    :class="statusClasses"
    class="px-2 py-1 text-xs font-semibold rounded-full inline-block"
  >
    {{ label }}
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { TransactionStatus } from '@/types/interfaces'

interface Props {
  status: TransactionStatus
}

const props = defineProps<Props>()

const statusClasses = computed(() => {
  return `status-${props.status}`
})

const label = computed(() => {
  return props.status.charAt(0).toUpperCase() + props.status.slice(1)
})
</script>

