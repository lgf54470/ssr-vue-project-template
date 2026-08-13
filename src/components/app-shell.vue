<script setup lang="ts">
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar'
import { ScrollArea } from '@/components/ui/scroll-area'
import SidebarNav from '@/components/sidebar-nav.vue'
import AppHeader from '@/components/app-header.vue'
import { useSettings } from '@/lib/settings'

const s = useSettings()
</script>

<template>
  <SidebarProvider
    class="h-full min-h-0!"
    :style="{ '--sidebar-width': `${s.sidebarWidth}px` }"
  >
    <SidebarNav />
    <SidebarInset class="flex min-h-0 flex-1 flex-col">
      <AppHeader />
      <ScrollArea class="min-h-0 flex-1">
        <div class="p-4">
          <slot />
        </div>
      </ScrollArea>
    </SidebarInset>
  </SidebarProvider>
</template>
