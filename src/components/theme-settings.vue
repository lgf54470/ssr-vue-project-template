<script setup lang="ts">
import { Palette, RotateCcw, X, CircleCheck } from '@lucide/vue'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { computed } from 'vue'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import {
	useSettings,
	STYLES,
	BASE_COLORS,
	CHART_COLORS,
	FONTS,
	RADII,
	type ThemeMode,
	type SidebarVariant,
} from '@/lib/settings'
import { previewIcons } from '@/lib/preview-icons'
import { useSidebar } from '@/components/ui/sidebar'

const settings = useSettings()
const { open: sidebarOpen, setOpen: setSidebarOpen } = useSidebar()

const layout = computed(() => sidebarOpen.value ? 'default' : settings.sidebarCollapsible === 'offcanvas' ? 'offcanvas' : 'icon')

const setLayout = (v: string) => {
	if (v === 'default') {
		setSidebarOpen(true)
	} else {
		setSidebarOpen(false)
		settings.setSidebarCollapsible(v === 'icon' ? 'icon' : 'offcanvas')
	}
}

const themeItems = [
	{ value: 'system', icon: 'theme-system', labelKey: 'header.system' },
	{ value: 'light', icon: 'theme-light', labelKey: 'header.light' },
	{ value: 'dark', icon: 'theme-dark', labelKey: 'header.dark' },
] as const
const sidebarItems = [
	{ value: 'inset', icon: 'sidebar-inset', labelKey: 'settings.variantOptions.inset' },
	{ value: 'floating', icon: 'sidebar-floating', labelKey: 'settings.variantOptions.floating' },
	{ value: 'sidebar', icon: 'sidebar-sidebar', labelKey: 'settings.variantOptions.sidebar' },
] as const
const layoutItems = [
	{ value: 'default', icon: 'layout-default', labelKey: 'settings.layoutOptions.default' },
	{ value: 'icon', icon: 'layout-compact', labelKey: 'settings.layoutOptions.icon' },
	{ value: 'offcanvas', icon: 'layout-full', labelKey: 'settings.layoutOptions.offcanvas' },
] as const

const handleReset = () => {
	settings.setTheme('system')
	settings.resetAppearance()
	settings.resetSidebar()
	setSidebarOpen(true)
}
</script>

<template>
	<Sheet>
		<SheetTrigger as-child>
			<Button variant="ghost" size="icon" class="size-7 rounded-lg" :aria-label="settings.t('settings.title')" :title="settings.t('settings.title')">
				<Palette />
			</Button>
		</SheetTrigger>
		<SheetContent side="right" class="flex flex-col">
			<SheetHeader class="pb-0 text-start">
				<SheetTitle class="font-heading">{{ settings.t('settings.title') }}</SheetTitle>
				<SheetDescription>{{ settings.t('settings.description') }}</SheetDescription>
				<SheetClose as-child>
					<Button variant="ghost" size="icon" class="absolute top-3 right-3 size-7 rounded-lg" :aria-label="settings.t('settings.close')">
						<X />
					</Button>
				</SheetClose>
			</SheetHeader>
			<ScrollArea class="min-h-0 flex-1">
				<div class="space-y-6 p-4">
					<!-- 主题模式 -->
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.theme') }}</span>
						<div class="mt-3 grid grid-cols-3 gap-4">
							<button
								v-for="item in themeItems"
								:key="item.value"
								type="button"
								data-preview-card
								:aria-pressed="settings.theme === item.value"
								class="group flex flex-col items-center gap-1 outline-none"
								@click="settings.setTheme(item.value as ThemeMode)"
							>
								<span class="relative block rounded-[6px] ring-1 ring-border">
									<span v-if="settings.theme === item.value" class="absolute -top-1.5 -right-1.5 z-10 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
										<CircleCheck class="size-3" />
									</span>
									<svg viewBox="0 0 79.86 51.14" class="block w-16" v-html="previewIcons[item.icon]" />
								</span>
								<span :class="['text-xs', settings.theme === item.value ? 'text-foreground' : 'text-muted-foreground']">{{ settings.t(item.labelKey) }}</span>
							</button>
						</div>
					</div>

					<!-- 侧边栏样式(变体) -->
					<div class="max-md:hidden">
						<span class="text-sm font-medium">{{ settings.t('settings.sidebar') }}</span>
						<div class="mt-3 grid grid-cols-3 gap-4">
							<button
								v-for="item in sidebarItems"
								:key="item.value"
								type="button"
								data-preview-card
								:aria-pressed="settings.sidebarVariant === item.value"
								class="group flex flex-col items-center gap-1 outline-none"
								@click="settings.setSidebarVariant(item.value as SidebarVariant)"
							>
								<span class="relative block rounded-[6px] ring-1 ring-border">
									<span v-if="settings.sidebarVariant === item.value" class="absolute -top-1.5 -right-1.5 z-10 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
										<CircleCheck class="size-3" />
									</span>
									<svg viewBox="0 0 79.86 51.14" class="block w-16" v-html="previewIcons[item.icon]" />
								</span>
								<span :class="['text-xs', settings.sidebarVariant === item.value ? 'text-foreground' : 'text-muted-foreground']">{{ settings.t(item.labelKey) }}</span>
							</button>
						</div>
					</div>

					<!-- 布局(折叠模式) -->
					<div class="max-md:hidden">
						<span class="text-sm font-medium">{{ settings.t('settings.layout') }}</span>
						<div class="mt-3 grid grid-cols-3 gap-4">
							<button
								v-for="item in layoutItems"
								:key="item.value"
								type="button"
								data-preview-card
								:aria-pressed="layout === item.value"
								class="group flex flex-col items-center gap-1 outline-none"
								@click="setLayout(item.value)"
							>
								<span class="relative block rounded-[6px] ring-1 ring-border">
									<span v-if="layout === item.value" class="absolute -top-1.5 -right-1.5 z-10 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
										<CircleCheck class="size-3" />
									</span>
									<svg viewBox="0 0 79.86 51.14" class="block w-16" v-html="previewIcons[item.icon]" />
								</span>
								<span :class="['text-xs', layout === item.value ? 'text-foreground' : 'text-muted-foreground']">{{ settings.t(item.labelKey) }}</span>
							</button>
						</div>
					</div>

					<!-- 基础色 -->
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.baseColor') }}</span>
						<div class="mt-3 grid w-full grid-cols-7 gap-2">
							<button
								v-for="c in BASE_COLORS"
								:key="c"
								type="button"
								data-preview-card
								:aria-pressed="settings.appearance.baseColor === c"
								class="group flex flex-col items-center gap-1 outline-none"
								@click="settings.setAppearance({ baseColor: c })"
							>
								<span :class="['relative block size-6 rounded-full ring-1 ring-border', `swatch-${c}`]">
									<span v-if="settings.appearance.baseColor === c" class="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
										<CircleCheck class="size-3" />
									</span>
								</span>
								<span :class="['text-[10px]', settings.appearance.baseColor === c ? 'text-foreground' : 'text-muted-foreground']">{{ c }}</span>
							</button>
						</div>
					</div>

					<!-- 强调色 -->
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.chartColor') }}</span>
						<div class="mt-3 grid w-full grid-cols-6 gap-2">
							<button
								v-for="c in [settings.appearance.baseColor, ...CHART_COLORS]"
								:key="c"
								type="button"
								data-preview-card
								:aria-pressed="settings.appearance.chartColor === c"
								class="group flex flex-col items-center gap-1 outline-none"
								@click="settings.setAppearance({ chartColor: c })"
							>
								<span :class="['relative block size-6 rounded-full ring-1 ring-border', `swatch-${c}`]">
									<span v-if="settings.appearance.chartColor === c" class="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
										<CircleCheck class="size-3" />
									</span>
								</span>
								<span :class="['text-[10px]', settings.appearance.chartColor === c ? 'text-foreground' : 'text-muted-foreground']">{{ c }}</span>
							</button>
						</div>
					</div>

					<!-- 风格 -->
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.style') }}</span>
						<div class="mt-1.5 grid grid-cols-4 gap-1 rounded-lg bg-black/10 p-1 text-muted-foreground dark:bg-white/15">
							<button
								v-for="st in STYLES"
								:key="st"
								type="button"
								data-settings-option
								:aria-pressed="settings.appearance.style === st"
								class="inline-flex h-7 items-center justify-center rounded-md px-1 text-xs hover:bg-background hover:text-foreground"
								@click="settings.setAppearance({ style: st })"
							>
								{{ st }}
							</button>
						</div>
					</div>

					<!-- 正文字体 / 标题字体 -->
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.bodyFont') }}</span>
						<div class="mt-1.5 grid grid-cols-3 gap-1 rounded-lg bg-black/10 p-1 text-muted-foreground dark:bg-white/15">
							<button
								v-for="f in FONTS"
								:key="f.value"
								type="button"
								data-settings-option
								:aria-pressed="settings.appearance.bodyFont === f.value"
								class="inline-flex h-7 items-center justify-center rounded-md px-1 text-xs hover:bg-background hover:text-foreground"
								@click="settings.setAppearance({ bodyFont: f.value })"
							>
								{{ f.label }}
							</button>
						</div>
					</div>
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.headingFont') }}</span>
						<div class="mt-1.5 grid grid-cols-3 gap-1 rounded-lg bg-black/10 p-1 text-muted-foreground dark:bg-white/15">
							<button
								v-for="f in FONTS"
								:key="f.value"
								type="button"
								data-settings-option
								:aria-pressed="settings.appearance.headingFont === f.value"
								class="inline-flex h-7 items-center justify-center rounded-md px-1 text-xs hover:bg-background hover:text-foreground"
								@click="settings.setAppearance({ headingFont: f.value })"
							>
								{{ f.label }}
							</button>
						</div>
					</div>

					<!-- 图标库(只读) -->
					<div class="flex items-center justify-between">
						<span class="text-sm font-semibold text-muted-foreground">{{ settings.t('settings.iconLibrary') }}</span>
						<span class="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
							{{ settings.t('settings.lucide') }}
						</span>
					</div>

					<!-- 圆角 -->
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.radius') }}</span>
						<div class="mt-1.5 grid grid-cols-6 gap-1 rounded-lg bg-black/10 p-1 text-muted-foreground dark:bg-white/15">
							<button
								v-for="r in RADII"
								:key="r.value"
								type="button"
								data-settings-option
								:aria-pressed="settings.appearance.radius === r.value"
								class="inline-flex h-7 items-center justify-center rounded-md px-1 text-xs hover:bg-background hover:text-foreground"
								@click="settings.setAppearance({ radius: r.value })"
							>
								{{ settings.t(r.labelKey) }}
							</button>
						</div>
					</div>

					<!-- 菜单颜色 / 菜单外观 -->
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.menuColor') }}</span>
						<div class="mt-1.5 grid grid-cols-2 gap-1 rounded-lg bg-black/10 p-1 text-muted-foreground dark:bg-white/15">
							<button
								v-for="o in [
									{ value: 'default', label: settings.t('settings.menuColorOptions.default') },
									{ value: 'inverted', label: settings.t('settings.menuColorOptions.inverted') },
								]"
								:key="o.value"
								type="button"
								data-settings-option
								:aria-pressed="settings.appearance.menuColor === o.value"
								class="inline-flex h-7 items-center justify-center rounded-md px-1 text-xs hover:bg-background hover:text-foreground"
								@click="settings.setAppearance({ menuColor: o.value })"
							>
								{{ o.label }}
							</button>
						</div>
					</div>
					<div>
						<span class="text-sm font-medium">{{ settings.t('settings.menuAppearance') }}</span>
						<div class="mt-1.5 grid grid-cols-2 gap-1 rounded-lg bg-black/10 p-1 text-muted-foreground dark:bg-white/15">
							<button
								v-for="o in [
									{ value: 'solid', label: settings.t('settings.menuAppearanceOptions.solid') },
									{ value: 'translucent', label: settings.t('settings.menuAppearanceOptions.translucent') },
								]"
								:key="o.value"
								type="button"
								data-settings-option
								:aria-pressed="settings.appearance.menuAppearance === o.value"
								class="inline-flex h-7 items-center justify-center rounded-md px-1 text-xs hover:bg-background hover:text-foreground"
								@click="settings.setAppearance({ menuAppearance: o.value })"
							>
								{{ o.label }}
							</button>
						</div>
					</div>

					<!-- 菜单强调(只读) -->
					<div class="flex items-center justify-between">
						<span class="text-sm font-semibold text-muted-foreground">{{ settings.t('settings.menuAccent') }}</span>
						<span class="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
							{{ settings.t('settings.subtle') }}
						</span>
					</div>
				</div>
			</ScrollArea>
			<div class="border-t p-4">
				<Button variant="destructive" class="w-full" @click="handleReset">
					<RotateCcw />
					{{ settings.t('settings.resetAll') }}
				</Button>
			</div>
		</SheetContent>
	</Sheet>
</template>
