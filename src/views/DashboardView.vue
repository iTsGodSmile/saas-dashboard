<template>
  <div class="flex-1 p-8">
    <h1 class="text-3xl font-bold text-gray-900 dark:text-text-light">Dashboard</h1>

    <!-- Loading State with Skeletons -->
    <template v-if="loading">
      <!-- Stats Cards Skeleton -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
        <StatsCardSkeleton v-for="i in 4" :key="i" />
      </div>

      <!-- Chart and Customers Skeleton -->
      <div class="flex flex-col xl:flex-row gap-6 mt-6">
        <ChartSkeleton />
        <CustomerListSkeleton />
      </div>

      <!-- Transactions Table Skeleton -->
      <div class="mt-6">
        <TransactionsTableSkeleton />
      </div>
    </template>

    <!-- Error State -->
    <div v-else-if="error" class="mt-6 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
      <p class="text-red-600 dark:text-red-400">{{ error }}</p>
      <button 
        @click="refreshData"
        class="mt-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
      >
        Retry
      </button>
    </div>

    <!-- Dashboard Content -->
    <template v-else-if="dashboardData">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
        <StatsCard
          label="Total Revenue"
          :value="dashboardData.stats.totalRevenue"
          prefix="$"
        />
        <StatsCard
          label="Active Customers"
          :value="dashboardData.stats.activeCustomers"
        />
        <StatsCard
          label="Transactions (This Month)"
          :value="dashboardData.stats.transactionsThisMonth"
        />
        <StatsCard
          label="Refunds"
          :value="dashboardData.stats.refunds"
        />
      </div>

      <!-- Revenue Chart and Top Customers -->
      <div class="flex flex-col xl:flex-row gap-6 mt-6">
        <RevenueChart @time-range-change="handleTimeRangeChange" />
        <TopCustomers :customers="dashboardData.topCustomers" />
      </div>

      <!-- Transactions Table -->
      <div class="mt-6">
        <TransactionsTable :transactions="dashboardData.recentTransactions" />
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useDashboard } from '@/composables/useDashboard'
import StatsCard from '@/components/ui/StatsCard.vue'
import StatsCardSkeleton from '@/components/ui/StatsCardSkeleton.vue'
import ChartSkeleton from '@/components/ui/ChartSkeleton.vue'
import CustomerListSkeleton from '@/components/ui/CustomerListSkeleton.vue'
import TransactionsTableSkeleton from '@/components/ui/TransactionsTableSkeleton.vue'
import RevenueChart from '@/components/dashboard/RevenueChart.vue'
import TopCustomers from '@/components/dashboard/TopCustomers.vue'
import TransactionsTable from '@/components/dashboard/TransactionsTable.vue'
import type { TimeRange } from '@/types/interfaces'

const { dashboardData, loading, error, fetchDashboardData, refreshData } = useDashboard()

onMounted(() => {
  fetchDashboardData()
})

const handleTimeRangeChange = (range: TimeRange): void => {
  console.log('Time range changed to:', range)
  // In a real app, you would fetch new data based on the time range
  // await fetchDashboardData(range)
}
</script>

