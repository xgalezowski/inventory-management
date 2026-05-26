import { ref, watch } from 'vue'

// Singleton sidebar collapse state — shared across all components that import it.
// Persisted to localStorage so the user's preference survives reloads.
const STORAGE_KEY = 'sidebar.collapsed'

const collapsed = ref(
  typeof localStorage !== 'undefined' && localStorage.getItem(STORAGE_KEY) === '1'
)

// Watch must live at module scope so the singleton state writes back regardless
// of which component triggered the toggle.
watch(collapsed, (next) => {
  try {
    localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
  } catch (_) {
    // localStorage can throw in some sandboxed contexts — fail silently rather than break the UI
  }
})

export function useSidebar() {
  return {
    collapsed,
    toggle: () => {
      collapsed.value = !collapsed.value
    }
  }
}
