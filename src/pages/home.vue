<script setup lang="ts">
import { Activity, Coins, Route as RouteIcon, Timer } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useSettings } from '@/lib/settings'

const s = useSettings()

// chart 为强调色类名(chart-1..4),随主题设置切换强调色而联动变化
const STATS = [
	{ labelKey: 'home.statRequests', label: 'Total Requests', icon: Activity, value: '128,430', chart: 'bg-chart-1/10 text-chart-1' },
	{ labelKey: 'home.statTokens', label: 'Total Tokens', icon: Coins, value: '4.2M', chart: 'bg-chart-2/10 text-chart-2' },
	{ labelKey: 'home.statChannels', label: 'Channels', icon: RouteIcon, value: '12', chart: 'bg-chart-3/10 text-chart-3' },
	{ labelKey: 'home.statLatency', label: 'Avg Latency', icon: Timer, value: '183ms', chart: 'bg-chart-4/10 text-chart-4' },
]

const ACTIVITIES = Array.from({ length: 14 }, (_, i) => ({
	id: i + 1,
	desc: `channel-${(i % 5) + 1} · model gpt-4o-mini · 1.2s · ${1000 + i * 137} tokens`,
	ok: i % 4 !== 0,
}))
</script>

<template>
	<div class="mx-auto flex max-w-5xl flex-col gap-6">
		<Card class="[--card-spacing:--spacing(6)] shadow-sm">
			<CardContent>
				<h1 class="font-heading text-2xl font-semibold tracking-tight">{{ s.t('home.welcomeTitle') }}</h1>
				<p class="mt-2 max-w-2xl text-sm text-muted-foreground">{{ s.t('home.welcomeDesc') }}</p>
			</CardContent>
		</Card>

		<section>
			<h2 class="font-heading mb-3 text-lg font-medium">{{ s.t('home.overview') }}</h2>
			<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				<Card v-for="stat in STATS" :key="stat.labelKey">
					<CardHeader class="flex! flex-row items-center justify-between gap-3">
						<CardTitle class="text-sm font-medium text-muted-foreground">{{ s.t(stat.labelKey) }}</CardTitle>
						<span :class="['flex size-9 shrink-0 items-center justify-center rounded-lg', stat.chart]">
							<!-- 图标背景/颜色使用 chart 强调色:主题设置切换强调色时立即可见 -->
							<component :is="stat.icon" class="size-4.5" />
						</span>
					</CardHeader>
					<CardContent>
						<div class="text-2xl font-bold tracking-tight">{{ stat.value }}</div>
					</CardContent>
				</Card>
			</div>
		</section>

		<Card class="[--card-spacing:--spacing(6)] shadow-sm">
			<CardContent class="flex flex-col gap-4">
				<div>
					<h2 class="font-heading text-lg font-medium">{{ s.t('home.activityTitle') }}</h2>
					<p class="mt-1 text-sm text-muted-foreground">{{ s.t('home.activityDesc') }}</p>
				</div>
				<div class="space-y-3">
					<div v-for="item in ACTIVITIES" :key="item.id" class="flex items-center gap-3 rounded-xl border bg-muted/30 p-3">
						<span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary">
							{{ item.id }}
						</span>
						<div class="min-w-0 flex-1">
							<p class="truncate text-sm font-medium">{{ s.t('home.requestTitle', item.id) }}</p>
							<p class="truncate text-xs text-muted-foreground">{{ item.desc }}</p>
						</div>
						<Badge :variant="item.ok ? 'secondary' : 'outline'">
							{{ item.ok ? s.t('home.success') : s.t('home.retrying') }}
						</Badge>
					</div>
				</div>
			</CardContent>
		</Card>
	</div>
</template>