<template>
  <div class="bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm">
    <SkeletonLoader width="50%" height="4" custom-class="mb-3" />
    <SkeletonLoader width="70%" height="10" />
  </div>
</template>

<script setup lang="ts">
import SkeletonLoader from './SkeletonLoader.vue'
</script>

