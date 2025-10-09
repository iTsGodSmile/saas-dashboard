import { ref, type Ref } from 'vue'
import axios from 'axios'
import type { DashboardData, Customer, Transaction, DashboardStats, TransactionStatus } from '@/types/interfaces'

interface UseDashboardReturn {
  dashboardData: Ref<DashboardData | null>
  loading: Ref<boolean>
  error: Ref<string | null>
  fetchDashboardData: () => Promise<void>
  refreshData: () => Promise<void>
}

export function useDashboard(): UseDashboardReturn {
  const dashboardData = ref<DashboardData | null>(null)
  const loading = ref<boolean>(false)
  const error = ref<string | null>(null)

  // Fetch stats from multiple APIs
  const fetchStats = async (): Promise<DashboardStats> => {
    try {
      // DummyJSON - simulate revenue from products
      const productsRes = await axios.get('https://dummyjson.com/products')
      const totalRevenue = productsRes.data.products
        .slice(0, 50)
        .reduce((sum: number, p: any) => sum + p.price, 0)

      // RandomUser - count customers
      const userRes = await axios.get('https://randomuser.me/api/?results=50')
      const activeCustomers = userRes.data.results.length

      // JSONPlaceholder - simulate transactions
      const transRes = await axios.get('https://jsonplaceholder.typicode.com/posts')
      const transactionsThisMonth = transRes.data.slice(0, 120).length

      // Refunds - random simulation
      const refunds = Math.floor(Math.random() * 10) + 3

      return {
        totalRevenue: Math.round(totalRevenue),
        activeCustomers,
        transactionsThisMonth,
        refunds
      }
    } catch (err) {
      console.error('Error fetching stats:', err)
      throw err
    }
  }

  // Fetch top customers from RandomUser API
  const fetchTopCustomers = async (): Promise<Customer[]> => {
    try {
      const res = await axios.get('https://randomuser.me/api/?results=4')
      return res.data.results.map((u: any, i: number) => ({
        id: String(i + 1),
        name: `${u.name.first} ${u.name.last}`,
        avatar: u.picture.large,
        totalSpent: 2500 - i * 500
      }))
    } catch (err) {
      console.error('Error fetching customers:', err)
      throw err
    }
  }

  // Fetch recent transactions from JSONPlaceholder
  const fetchTransactions = async (): Promise<Transaction[]> => {
    try {
      const res = await axios.get('https://jsonplaceholder.typicode.com/comments?_limit=5')
      const statuses: TransactionStatus[] = ['paid', 'pending', 'failed']
      
      return res.data.map((t: any, i: number) => {
        // Extract first two words from name for customer name
        const nameParts = t.name.split(' ').slice(0, 2)
        const customerName = nameParts.map((word: string) => 
          word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        ).join(' ')
        
        // Generate realistic dates (last 10 days)
        const date = new Date()
        date.setDate(date.getDate() - (i * 2))
        
        return {
          id: String(t.id),
          customer: customerName,
          amount: Math.floor(Math.random() * 400) + 100,
          status: statuses[i % 3],
          date: date.toISOString().split('T')[0]
        }
      })
    } catch (err) {
      console.error('Error fetching transactions:', err)
      throw err
    }
  }

  const fetchDashboardData = async (): Promise<void> => {
    loading.value = true
    error.value = null

    try {
      // Fetch all data in parallel for better performance
      const [stats, topCustomers, recentTransactions] = await Promise.all([
        fetchStats(),
        fetchTopCustomers(),
        fetchTransactions()
      ])

      dashboardData.value = {
        stats,
        topCustomers,
        recentTransactions,
        revenueData: [] // Will be populated by chart component
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to fetch dashboard data'
      console.error('Error fetching dashboard data:', err)
      
      // Fallback to null on error
      dashboardData.value = null
    } finally {
      loading.value = false
    }
  }

  const refreshData = async (): Promise<void> => {
    await fetchDashboardData()
  }

  return {
    dashboardData,
    loading,
    error,
    fetchDashboardData,
    refreshData
  }
}

