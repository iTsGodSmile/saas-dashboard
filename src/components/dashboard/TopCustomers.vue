<template>
  <div class="xl:w-1/3 bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm">
    <h2 class="text-lg font-semibold text-gray-900 dark:text-text-light">Top Customers</h2>
    
    <ul v-if="customers.length > 0" class="mt-4 space-y-4">
      <li 
        v-for="customer in customers" 
        :key="customer.id"
        class="flex items-center gap-4"
      >
        <CustomerAvatar
          :src="customer.avatar"
          :alt="customer.name"
          size="lg"
        />
        <div class="flex-1">
          <p class="font-medium text-gray-900 dark:text-text-light">{{ customer.name }}</p>
          <p class="text-sm text-gray-500 dark:text-text-dark">
            ${{ customer.totalSpent.toLocaleString() }}
          </p>
        </div>
      </li>
    </ul>

    <div v-else class="mt-4 text-center text-gray-500 dark:text-text-dark">
      No customers data available
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Customer } from '@/types/interfaces'
import CustomerAvatar from '@/components/ui/CustomerAvatar.vue'

interface Props {
  customers: Customer[]
}

defineProps<Props>()
</script>

