export interface StatCard {
  label: string
  value: string | number
}

export interface Customer {
  id: string
  name: string
  avatar: string
  totalSpent: number
}

export interface Transaction {
  id: string
  customer: string
  amount: number
  status: TransactionStatus
  date: string
}

export type TransactionStatus = 'paid' | 'pending' | 'failed'

export interface ChartDataPoint {
  x: number
  y: number
}

export interface DashboardStats {
  totalRevenue: number
  activeCustomers: number
  transactionsThisMonth: number
  refunds: number
}

export interface DashboardData {
  stats: DashboardStats
  topCustomers: Customer[]
  recentTransactions: Transaction[]
  revenueData: ChartDataPoint[]
}

export interface NavItem {
  name: string
  icon: string
  href: string
  active?: boolean
}

export type TimeRange = 'weekly' | 'monthly'

