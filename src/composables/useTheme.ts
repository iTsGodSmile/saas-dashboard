import { ref, onMounted, watch, type Ref } from 'vue'

interface UseThemeReturn {
  isDark: Ref<boolean>
  toggleTheme: () => void
  setTheme: (dark: boolean) => void
}

export function useTheme(): UseThemeReturn {
  const isDark = ref<boolean>(false)

  const applyTheme = (dark: boolean): void => {
    if (dark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }

  const toggleTheme = (): void => {
    isDark.value = !isDark.value
  }

  const setTheme = (dark: boolean): void => {
    isDark.value = dark
  }

  // Initialize theme from localStorage or system preference
  onMounted(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      isDark.value = savedTheme === 'dark'
    } else {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
  })

  // Watch for theme changes and apply them
  watch(isDark, (newValue) => {
    applyTheme(newValue)
  }, { immediate: true })

  return {
    isDark,
    toggleTheme,
    setTheme
  }
}

