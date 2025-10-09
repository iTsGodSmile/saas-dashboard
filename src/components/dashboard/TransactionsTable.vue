<template>
  <div class="bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm">
    <h2 class="text-lg font-semibold text-gray-900 dark:text-text-light">Recent Transactions</h2>
    
    <div class="overflow-x-auto mt-4">
      <table v-if="transactions.length > 0" class="w-full text-left">
        <thead>
          <tr class="border-b border-gray-200 dark:border-gray-800">
            <th class="py-3 px-4 text-sm font-semibold text-gray-500 dark:text-text-dark">
              Customer
            </th>
            <th class="py-3 px-4 text-sm font-semibold text-gray-500 dark:text-text-dark">
              Amount
            </th>
            <th class="py-3 px-4 text-sm font-semibold text-gray-500 dark:text-text-dark">
              Status
            </th>
            <th class="py-3 px-4 text-sm font-semibold text-gray-500 dark:text-text-dark">
              Date
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-800">
          <tr v-for="transaction in transactions" :key="transaction.id">
            <td class="py-4 px-4 text-sm font-medium text-gray-900 dark:text-text-light">
              {{ transaction.customer }}
            </td>
            <td class="py-4 px-4 text-sm text-gray-500 dark:text-text-dark">
              ${{ transaction.amount }}
            </td>
            <td class="py-4 px-4">
              <StatusBadge :status="transaction.status" />
            </td>
            <td class="py-4 px-4 text-sm text-gray-500 dark:text-text-dark">
              {{ formatDate(transaction.date) }}
            </td>
          </tr>
        </tbody>
      </table>

      <div v-else class="text-center py-8 text-gray-500 dark:text-text-dark">
        No transactions available
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Transaction } from '@/types/interfaces'
import StatusBadge from '@/components/ui/StatusBadge.vue'

interface Props {
  transactions: Transaction[]
}

defineProps<Props>()

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

