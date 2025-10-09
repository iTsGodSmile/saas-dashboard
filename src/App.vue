<template>
  <div class="flex min-h-screen">
    <Sidebar />
    
    <div class="flex-1 flex flex-col">
      <Header @search="handleSearch" />
      
      <main>
        <DashboardView />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import Sidebar from '@/components/layout/Sidebar.vue'
import Header from '@/components/layout/Header.vue'
import DashboardView from '@/views/DashboardView.vue'

// Initialize theme management
const { isDark } = useTheme()

const handleSearch = (query: string): void => {
  console.log('Search query:', query)
  // Implement search functionality here
}
</script>

