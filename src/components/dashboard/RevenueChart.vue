<template>
  <div class="xl:w-2/3 bg-white dark:bg-panel-dark p-6 rounded-xl shadow-sm">
    <div class="flex justify-between items-center">
      <h2 class="text-lg font-semibold text-gray-900 dark:text-text-light">Revenue Trends</h2>
      <div class="flex gap-2">
        <button
          :class="{ 
            'bg-primary text-white': timeRange === 'monthly',
            'text-gray-500 dark:text-text-dark hover:bg-primary/20 hover:text-primary': timeRange !== 'monthly'
          }"
          class="px-3 py-1 text-sm font-medium rounded-lg transition-colors"
          @click="handleTimeRangeChange('monthly')"
        >
          Monthly
        </button>
        <button
          :class="{ 
            'bg-primary text-white': timeRange === 'weekly',
            'text-gray-500 dark:text-text-dark hover:bg-primary/20 hover:text-primary': timeRange !== 'weekly'
          }"
          class="px-3 py-1 text-sm font-medium rounded-lg transition-colors"
          @click="handleTimeRangeChange('weekly')"
        >
          Weekly
        </button>
      </div>
    </div>

    <!-- Chart -->
    <div class="mt-4 h-72">
      <div v-if="loading" class="h-full relative">
        <!-- Mini chart skeleton inside the chart area -->
        <div class="h-full flex items-end justify-between gap-1">
          <div v-for="height in skeletonHeights" :key="height" class="flex-1 flex flex-col justify-end">
            <div 
              class="animate-pulse bg-gray-200 dark:bg-gray-700 rounded-t w-full transition-all"
              :style="{ height: height + '%' }"
            />
          </div>
        </div>
      </div>
      <Line v-else :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartOptions
} from 'chart.js'
import { useRevenueChart } from '@/composables/useRevenueChart'
import type { TimeRange } from '@/types/interfaces'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface Emits {
  (e: 'timeRangeChange', range: TimeRange): void
}

const emit = defineEmits<Emits>()

const { chartData, loading, timeRange, setTimeRange, fetchChartData } = useRevenueChart()

// Generate random heights for skeleton bars
const skeletonHeights = Array.from({ length: 12 }, () => Math.random() * 60 + 20)

onMounted(() => {
  fetchChartData()
})

const handleTimeRangeChange = (range: TimeRange): void => {
  setTimeRange(range)
  emit('timeRangeChange', range)
}

const chartOptions = computed<ChartOptions<'line'>>(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false
    },
    tooltip: {
      mode: 'index',
      intersect: false,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#fff',
      bodyColor: '#fff',
      padding: 12,
      borderColor: '#635BFF',
      borderWidth: 1,
      displayColors: false,
      callbacks: {
        label: (context) => {
          return `Revenue: $${context.parsed.y.toLocaleString()}`
        }
      }
    }
  },
  scales: {
    x: {
      grid: {
        display: false
      },
      ticks: {
        color: '#9ca3af'
      },
      border: {
        display: false
      }
    },
    y: {
      grid: {
        color: 'rgba(156, 163, 175, 0.1)',
        drawBorder: false
      },
      ticks: {
        color: '#9ca3af',
        callback: (value) => {
          return '$' + (value as number).toLocaleString()
        }
      },
      border: {
        display: false
      }
    }
  },
  interaction: {
    mode: 'nearest',
    axis: 'x',
    intersect: false
  }
}))
</script>

