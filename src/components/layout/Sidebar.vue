<template>
  <aside class="w-20 bg-background-light dark:bg-background-dark border-r border-gray-200 dark:border-gray-800 flex flex-col items-center py-6">
    <!-- Logo -->
    <div class="size-8 mb-12 text-primary">
      <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_6_319)">
          <path 
            d="M8.57829 8.57829C5.52816 11.6284 3.451 15.5145 2.60947 19.7452C1.76794 23.9758 2.19984 28.361 3.85056 32.3462C5.50128 36.3314 8.29667 39.7376 11.8832 42.134C15.4698 44.5305 19.6865 45.8096 24 45.8096C28.3135 45.8096 32.5302 44.5305 36.1168 42.134C39.7033 39.7375 42.4987 36.3314 44.1494 32.3462C45.8002 28.361 46.2321 23.9758 45.3905 19.7452C44.549 15.5145 42.4718 11.6284 39.4217 8.57829L24 24L8.57829 8.57829Z" 
            fill="currentColor"
          />
        </g>
        <defs>
          <clipPath id="clip0_6_319">
            <rect fill="white" height="48" width="48" />
          </clipPath>
        </defs>
      </svg>
    </div>

    <!-- Navigation -->
    <nav class="flex flex-col items-center gap-6">
      <IconButton variant="primary" aria-label="Home">
        <svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </IconButton>

      <IconButton variant="secondary" aria-label="Analytics">
        <svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 3v18h18" />
          <path d="M18.7 8a5 5 0 0 0-7.4 0L7 12.42" />
          <path d="m14 17 4-4" />
        </svg>
      </IconButton>

      <IconButton variant="secondary" aria-label="Payments">
        <svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <rect height="14" rx="2" width="20" x="2" y="5" />
          <line x1="2" x2="22" y1="10" y2="10" />
        </svg>
      </IconButton>

      <IconButton variant="secondary" aria-label="Products">
        <svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12.22 2h-4.44a2 2 0 0 0-2 2v.78a2 2 0 0 1-.61 1.42l-5 5a2 2 0 0 1 0 2.82l5 5A2 2 0 0 1 5.78 21.2V22a2 2 0 0 0 2 2h4.44a2 2 0 0 0 2-2v-.78a2 2 0 0 1 .61-1.42l5-5a2 2 0 0 1 0-2.82l-5-5a2 2 0 0 1-.61-1.42V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </IconButton>

      <IconButton variant="secondary" aria-label="Help">
        <svg fill="none" height="24" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <path d="M12 17h.01" />
        </svg>
      </IconButton>
    </nav>
  </aside>
</template>

<script setup lang="ts">
import IconButton from '@/components/ui/IconButton.vue'
</script>

