<template>
  <div class="bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm">
    <h2 class="text-lg font-semibold text-gray-900 dark:text-text-light">Recent Transactions</h2>
    
    <div class="overflow-x-auto mt-4">
      <table class="w-full text-left">
        <thead>
          <tr class="border-b border-gray-200 dark:border-gray-800">
            <th class="py-3 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-3 w-20 rounded"></div>
            </th>
            <th class="py-3 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-3 w-16 rounded"></div>
            </th>
            <th class="py-3 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-3 w-14 rounded"></div>
            </th>
            <th class="py-3 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-3 w-12 rounded"></div>
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200 dark:divide-gray-800">
          <tr v-for="i in 5" :key="i">
            <td class="py-4 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-4 w-32 rounded"></div>
            </td>
            <td class="py-4 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-4 w-16 rounded"></div>
            </td>
            <td class="py-4 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-6 w-16 rounded-full"></div>
            </td>
            <td class="py-4 px-4">
              <div class="animate-pulse bg-gray-200 dark:bg-gray-700 h-4 w-24 rounded"></div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
// No imports needed - pure skeleton without SkeletonLoader component
</script>

