<script setup lang="ts">
import { Monitor, Sun, Moon } from '@lucide/vue'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useSettings, type ThemeMode } from '@/lib/settings'

const s = useSettings()

const THEMES: { value: ThemeMode; key: string; icon: typeof Monitor }[] = [
	{ value: 'system', key: 'header.system', icon: Monitor },
	{ value: 'light', key: 'header.light', icon: Sun },
	{ value: 'dark', key: 'header.dark', icon: Moon },
]
</script>

<template>
	<ToggleGroup
		:model-value="s.theme"
		type="single"
		variant="outline"
		class="gap-1 rounded-lg bg-black/10 p-1 text-muted-foreground dark:bg-white/15"
		@update:model-value="(v: unknown) => { if (typeof v === 'string') s.setTheme(v as ThemeMode) }"
	>
		<ToggleGroupItem
			v-for="item in THEMES"
			:key="item.value"
			:value="item.value"
			:aria-label="s.t(item.key)"
			:title="s.t(item.key)"
			class="size-7 rounded-md p-0"
		>
			<component :is="item.icon" class="size-4" />
			<span class="sr-only">{{ s.t(item.key) }}</span>
		</ToggleGroupItem>
	</ToggleGroup>
</template>
