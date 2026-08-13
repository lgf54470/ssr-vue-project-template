<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { useSettings } from '@/lib/settings'
import { icons as lucideIcons } from '@/lib/icons-placeholder'

const props = defineProps<{
	icon?: string
	title: string
	description: string
	titleKey?: string
	descKey?: string
}>()

const s = useSettings()
const Icon = props.icon ? lucideIcons[props.icon as keyof typeof lucideIcons] : null
</script>

<template>
	<div class="mx-auto flex max-w-3xl flex-col gap-6">
		<Card>
			<CardContent class="flex flex-col items-center gap-4 py-16 text-center">
				<div v-if="Icon" class="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
					<component :is="Icon" class="size-8" />
				</div>
				<h1 class="font-heading text-2xl font-semibold tracking-tight">
					{{ titleKey ? s.t(titleKey) : title }}
				</h1>
				<p class="max-w-md text-sm text-muted-foreground">
					{{ descKey ? s.t(descKey) : description }}
				</p>
				<Badge variant="secondary">{{ s.t('placeholder.wip') }}</Badge>
				<RouterLink to="/" class="mt-2">
					<Button variant="outline">
						<ArrowLeft />
						{{ s.t('placeholder.back') }}
					</Button>
				</RouterLink>
			</CardContent>
		</Card>
	</div>
</template>
