# SaaS Analytics Dashboard

A modern, beautiful SaaS analytics dashboard built with Vue 3, TypeScript, and Tailwind CSS.

## Features

- ✨ **Modern Vue 3** with Composition API
- 🔷 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for styling
- 🌓 **Dark Mode** support
- 📱 **Responsive Design**
- 🔄 **Axios** for API requests
- 🧩 **Reusable Components**
- 🎯 **Composables** for business logic

## Project Structure

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── CustomerAvatar.vue
│   │   ├── StatusBadge.vue
│   │   ├── StatsCard.vue
│   │   └── IconButton.vue
│   ├── layout/          # Layout components
│   │   ├── Sidebar.vue
│   │   └── Header.vue
│   └── dashboard/       # Dashboard-specific components
│       ├── RevenueChart.vue
│       ├── TopCustomers.vue
│       └── TransactionsTable.vue
├── composables/         # Reusable composition functions
│   ├── useDashboard.ts
│   └── useTheme.ts
├── types/               # TypeScript interfaces
│   └── interfaces.ts
├── views/               # Page-level components
│   └── DashboardView.vue
├── config/              # Configuration files
│   └── axios.ts
├── App.vue              # Root component
├── main.ts              # Application entry point
└── style.css            # Global styles
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Create environment file:

```bash
cp .env.example .env
```

4. Update the `.env` file with your API configuration

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Build for production:

```bash
npm run build
```

### Preview

Preview the production build:

```bash
npm run preview
```

## Components

### Reusable UI Components

- **CustomerAvatar**: Displays user avatars with fallback initials
- **StatusBadge**: Shows transaction status with color coding
- **StatsCard**: Displays key metrics
- **IconButton**: Reusable button component with icon support

### Layout Components

- **Sidebar**: Navigation sidebar
- **Header**: Top navigation bar with search and user profile

### Dashboard Components

- **RevenueChart**: Displays revenue trends with time range selector
- **TopCustomers**: Shows top customers list
- **TransactionsTable**: Recent transactions table

## Composables

### useDashboard

Manages dashboard data fetching and state:

```typescript
const { dashboardData, loading, error, fetchDashboardData, refreshData } = useDashboard()
```

### useTheme

Manages dark mode theme:

```typescript
const { isDark, toggleTheme, setTheme } = useTheme()
```

## API Integration

The dashboard now uses **real data from multiple free public APIs**!

### Current API Sources

1. **DummyJSON** - Product data for revenue calculation
   - Endpoint: `https://dummyjson.com/products`
   - Usage: Calculates total revenue from product prices

2. **RandomUser.me** - User data for customers
   - Endpoint: `https://randomuser.me/api/`
   - Usage: Generates realistic customer profiles with avatars

3. **JSONPlaceholder** - Comment data for transactions
   - Endpoint: `https://jsonplaceholder.typicode.com/comments`
   - Usage: Simulates transaction records

4. **ExchangeRate-API** - Currency exchange rates for charts
   - Endpoint: `https://api.exchangerate.host/timeseries`
   - Usage: Provides time-series data for revenue trends

### Features

✅ **Parallel API Calls** - All data fetched simultaneously using `Promise.all()`  
✅ **Loading States** - Smooth loading indicators while fetching data  
✅ **Error Handling** - Graceful fallbacks if APIs fail  
✅ **No API Keys Required** - All APIs are free and public  
✅ **Real-time Data** - Fresh data on every page load

### Data Flow

```typescript
// Dashboard composable fetches all data in parallel
const [stats, topCustomers, recentTransactions] = await Promise.all([
  fetchStats(),        // DummyJSON + RandomUser + JSONPlaceholder
  fetchTopCustomers(), // RandomUser API
  fetchTransactions()  // JSONPlaceholder API
])

// Chart composable fetches separately
fetchChartData() // ExchangeRate-API
```

### To Use Your Own Backend

1. Update `VITE_API_BASE_URL` in `.env`
2. Modify `useDashboard.ts` and `useRevenueChart.ts` composables
3. Update interfaces in `src/types/interfaces.ts` as needed

Example:

```typescript
const response = await axios.get<DashboardData>('/api/dashboard')
dashboardData.value = response.data
```

## Styling

The project uses Tailwind CSS with a custom theme configuration. Colors and design tokens are defined in `tailwind.config.js`.

### Custom Colors

- Primary: `#5948f4`
- Background Light: `#f6f5f8`
- Background Dark: `#121022`

## Best Practices

This project follows Vue 3 best practices:

- ✅ Composition API with `<script setup>`
- ✅ TypeScript for type safety
- ✅ Proper component composition
- ✅ Separation of concerns (composables for logic)
- ✅ Typed props and emits
- ✅ Reactive state management
- ✅ Proper error handling

## License

MIT

