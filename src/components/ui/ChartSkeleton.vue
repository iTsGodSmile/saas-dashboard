<template>
  <div class="xl:w-2/3 bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm">
    <div class="flex justify-between items-center">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-text-light">Revenue Trends</h2>
      <div class="flex gap-2">
        <div class="px-3 py-1 text-sm rounded-lg animate-pulse bg-gray-200 dark:bg-gray-700 w-20 h-8"></div>
        <div class="px-3 py-1 text-sm rounded-lg animate-pulse bg-gray-200 dark:bg-gray-700 w-20 h-8"></div>
      </div>
    </div>
    
    <!-- Chart Area -->
    <div class="mt-4 h-72">
      <div class="h-full flex items-end justify-between gap-1">
        <div v-for="i in 12" :key="i" class="flex-1 flex flex-col justify-end">
          <div 
            class="animate-pulse bg-gray-200 dark:bg-gray-700 rounded-t w-full"
            :style="{ height: `${Math.random() * 60 + 20}%` }"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// No imports needed - pure skeleton without SkeletonLoader component
</script>

