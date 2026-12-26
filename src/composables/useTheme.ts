import { onMounted, readonly, ref, type Ref } from 'vue'

const STORAGE_KEY = 'theme'
const isDark = ref(false)

/** Switch between light and dark theme and remember the choice. */
function toggleTheme(): void {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)

  try {
    localStorage.setItem(STORAGE_KEY, isDark.value ? 'dark' : 'light')
  } catch {
    // Storage can be unavailable (private mode); the theme still applies.
  }
}

/** Expose the shared theme state and its toggle. */
export function useTheme(): { isDark: Readonly<Ref<boolean>>; toggleTheme: () => void } {
  // Read the DOM after mount so prerendered markup hydrates without mismatches.
  onMounted(() => {
    isDark.value = document.documentElement.classList.contains('dark')
  })

  return { isDark: readonly(isDark), toggleTheme }
}
