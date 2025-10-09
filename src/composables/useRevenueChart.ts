import { ref, computed, type Ref } from 'vue'
import axios from 'axios'
import type { TimeRange } from '@/types/interfaces'

interface ChartDataPoint {
  date: string
  value: number
}

interface UseRevenueChartReturn {
  chartData: Ref<any>
  loading: Ref<boolean>
  error: Ref<string | null>
  timeRange: Ref<TimeRange>
  setTimeRange: (range: TimeRange) => void
  fetchChartData: () => Promise<void>
}

export function useRevenueChart(): UseRevenueChartReturn {
  const rawData = ref<ChartDataPoint[]>([])
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)
  const timeRange = ref<TimeRange>('monthly')

  // Fetch revenue data from ExchangeRate API (USD to INR trends)
  const fetchChartData = async (): Promise<void> => {
    loading.value = true
    error.value = null

    try {
      // TESTING: Add delay to see skeleton loader (remove in production)
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Get last 30 days of exchange rate data
      const endDate = new Date()
      const startDate = new Date()
      startDate.setDate(startDate.getDate() - 30)

      const formatDate = (date: Date) => date.toISOString().split('T')[0]

      const res = await axios.get('https://api.exchangerate.host/timeseries', {
        params: {
          start_date: formatDate(startDate),
          end_date: formatDate(endDate),
          base: 'USD',
          symbols: 'INR'
        }
      })

      // Transform data
      const points = Object.entries(res.data.rates).map(([date, val]: [string, any]) => ({
        date,
        value: val.INR
      }))

      rawData.value = points.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    } catch (err) {
      console.error('Error fetching chart data:', err)
      error.value = 'Failed to fetch revenue trends'
      
      // Fallback to generated data
      rawData.value = generateFallbackData()
    } finally {
      loading.value = false
    }
  }

  // Generate fallback data if API fails
  const generateFallbackData = (): ChartDataPoint[] => {
    const data: ChartDataPoint[] = []
    const baseValue = 80
    
    for (let i = 0; i < 30; i++) {
      const date = new Date()
      date.setDate(date.getDate() - (30 - i))
      data.push({
        date: date.toISOString().split('T')[0],
        value: baseValue + Math.random() * 10 + Math.sin(i / 3) * 5
      })
    }
    
    return data
  }

  // Transform data for Chart.js based on time range
  const chartData = computed(() => {
    if (!rawData.value.length) {
      return {
        labels: [],
        datasets: []
      }
    }

    let labels: string[]
    let data: number[]

    if (timeRange.value === 'weekly') {
      // Get last 4 weeks of data
      const weeksData = rawData.value.slice(-28)
      labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4']
      data = []

      // Average data for each week
      for (let i = 0; i < 4; i++) {
        const weekData = weeksData.slice(i * 7, (i + 1) * 7)
        const avg = weekData.reduce((sum, d) => sum + d.value, 0) / weekData.length
        data.push(Math.round(avg * 100)) // Scale up for better visualization
      }
    } else {
      // Monthly view - last 12 months simulation
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      const currentMonth = new Date().getMonth()
      
      labels = []
      data = []
      
      for (let i = 0; i < 12; i++) {
        const monthIndex = (currentMonth - 11 + i + 12) % 12
        labels.push(months[monthIndex])
        
        // Generate realistic monthly revenue data
        const baseRevenue = 4000
        const trend = i * 500 // Upward trend
        const variation = Math.random() * 1000
        data.push(Math.round(baseRevenue + trend + variation))
      }
    }

    return {
      labels,
      datasets: [
        {
          label: 'Revenue',
          data,
          fill: true,
          backgroundColor: (context: any) => {
            const ctx = context.chart.ctx
            const gradient = ctx.createLinearGradient(0, 0, 0, 300)
            gradient.addColorStop(0, 'rgba(99, 91, 255, 0.2)')
            gradient.addColorStop(1, 'rgba(99, 91, 255, 0)')
            return gradient
          },
          borderColor: '#635BFF',
          borderWidth: 3,
          pointBackgroundColor: '#635BFF',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
          tension: 0.4
        }
      ]
    }
  })

  const setTimeRange = (range: TimeRange): void => {
    timeRange.value = range
  }

  return {
    chartData,
    loading,
    error,
    timeRange,
    setTimeRange,
    fetchChartData
  }
}

