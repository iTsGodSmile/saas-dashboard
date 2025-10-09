<template>
  <div class="xl:w-1/3 bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm">
    <h2 class="text-lg font-semibold text-gray-900 dark:text-text-light">Top Customers</h2>
    
    <ul class="mt-4 space-y-4">
      <li v-for="i in 4" :key="i" class="flex items-center gap-4">
        <!-- Avatar skeleton - w-12 h-12 to match size="lg" -->
        <div class="w-12 h-12 rounded-full animate-pulse bg-gray-200 dark:bg-gray-700 flex-shrink-0"></div>
        <div class="flex-1 space-y-2">
          <SkeletonLoader width="70%" height="4" />
          <SkeletonLoader width="40%" height="3" />
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import SkeletonLoader from './SkeletonLoader.vue'
</script>

