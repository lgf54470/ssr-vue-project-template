<script setup lang="ts">
import { LogOut } from '@lucide/vue'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import { useSettings } from '@/lib/settings'
import LanguageSwitch from '@/components/language-switch.vue'
import ThemeToggleGroup from '@/components/theme-toggle.vue'
import ThemeSettings from '@/components/theme-settings.vue'

const APP_NAME = 'One API'
const s = useSettings()
</script>

<template>
  <header class="relative isolate z-10 flex h-14 shrink-0 items-center gap-2 border-b bg-background/95 px-3">
    <SidebarTrigger />
    <div class="flex items-center gap-1.5 text-sm text-muted-foreground">
      <span class="font-medium text-foreground">{{ APP_NAME }}</span>
    </div>
    <div class="ms-auto flex items-center gap-1.5">
      <LanguageSwitch />
      <ThemeToggleGroup />
      <ThemeSettings />
      <Button variant="ghost" size="icon" class="size-7 rounded-lg" :title="s.t('sidebar.signOut')" :aria-label="s.t('sidebar.signOut')">
        <LogOut />
      </Button>
    </div>
  </header>
</template>
