<template>
  <header class="topbar">
    <h1 class="topbar-title">{{ pageTitle }}</h1>
    <div class="topbar-right">
      <LanguageSwitcher />
      <ProfileMenu
        @show-profile-details="$emit('show-profile-details')"
        @show-tasks="$emit('show-tasks')"
      />
    </div>
  </header>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../composables/useI18n'
import LanguageSwitcher from './LanguageSwitcher.vue'
import ProfileMenu from './ProfileMenu.vue'
import { ROUTES } from '../routeConfig'

// Route path → i18n key map — derived from shared ROUTES config so it stays
// in sync automatically when routes are added or removed.
// NOTE: /reports has no titleKey (intentional in this demo) — we fall back to
// fallbackLabel so the topbar title is never blank.
const TITLE_KEYS = Object.fromEntries(
  ROUTES.filter(r => r.titleKey).map(r => [r.path, r.titleKey])
)

export default {
  name: 'Topbar',
  components: { LanguageSwitcher, ProfileMenu },
  emits: ['show-profile-details', 'show-tasks'],
  setup() {
    const route = useRoute()
    const { t } = useI18n()

    const pageTitle = computed(() => {
      const key = TITLE_KEYS[route.path]
      if (key) return t(key)
      // Fallback: look up fallbackLabel from ROUTES (e.g. /reports)
      const route_ = ROUTES.find(r => r.path === route.path)
      return route_?.fallbackLabel ?? ''
    })

    return { pageTitle }
  }
}
</script>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  z-index: 95;
  height: var(--topbar-h);
  background: var(--color-bg);
  border-bottom: 1px solid var(--color-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
}

.topbar-title {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.01em;
  margin: 0;
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
</style>
