<template>
  <header class="bg-background-light dark:bg-background-dark border-b border-gray-200 dark:border-gray-800 flex items-center h-20 px-8">
    <!-- Search Bar -->
    <div class="flex-1">
      <div class="relative max-w-md">
        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg class="h-5 w-5 text-gray-400 dark:text-text-dark" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path 
              clip-rule="evenodd" 
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" 
              fill-rule="evenodd"
            />
          </svg>
        </div>
        <input
          v-model="searchQuery"
          class="w-full pl-10 pr-4 py-2 rounded-lg bg-white dark:bg-panel-dark text-gray-900 dark:text-text-light border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
          placeholder="Search..."
          type="text"
          @input="handleSearch"
        />
      </div>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-6">
      <!-- Theme Toggle -->
      <button
        @click="toggleTheme"
        class="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        <!-- Sun Icon (Light Mode) -->
        <svg
          v-if="isDark"
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="5" />
          <line x1="12" x2="12" y1="1" y2="3" />
          <line x1="12" x2="12" y1="21" y2="23" />
          <line x1="4.22" x2="5.64" y1="4.22" y2="5.64" />
          <line x1="18.36" x2="19.78" y1="18.36" y2="19.78" />
          <line x1="1" x2="3" y1="12" y2="12" />
          <line x1="21" x2="23" y1="12" y2="12" />
          <line x1="4.22" x2="5.64" y1="19.78" y2="18.36" />
          <line x1="18.36" x2="19.78" y1="5.64" y2="4.22" />
        </svg>
        
        <!-- Moon Icon (Dark Mode) -->
        <svg
          v-else
          class="w-5 h-5"
          fill="none"
          stroke="currentColor"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </button>

      <!-- Notifications -->
      <button 
        class="text-gray-500 dark:text-text-dark hover:text-primary transition-colors"
        aria-label="Notifications"
      >
        <svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
      </button>

      <!-- User Avatar -->
      <CustomerAvatar
        :src="userAvatar"
        alt="User profile"
        size="md"
      />
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import CustomerAvatar from '@/components/ui/CustomerAvatar.vue'
import { useTheme } from '@/composables/useTheme'

interface Emits {
  (e: 'search', query: string): void
}

const emit = defineEmits<Emits>()

const { isDark, toggleTheme } = useTheme()

const searchQuery = ref<string>('')
const userAvatar = ref<string>('https://lh3.googleusercontent.com/aida-public/AB6AXuC-1ycUPdWKvRyIEq8CT0-EFWne5SVTYZwqmZoSqTIcGdb-h0ER_OZALkOFBvjeEG-U3JNEEMH02WsodSvvjNPSfnz9nWU-sE4Jfol48x6yPxPyvNwZbGQ7Bu2elIvSfvxbEnxHPXCg58VRO6-cZIgjR9YKwckDbzUAKqkBGWgaVOMTLF3mgZizYoTk79TNbCI2xHi8da_W3rHA4Mz71ot5K6ON4XRlD-vt2AlftUr5pwuckXNFJ15wY2yMzoOOROE8QPu8KxHGkJc')

const handleSearch = (): void => {
  emit('search', searchQuery.value)
}
</script>

