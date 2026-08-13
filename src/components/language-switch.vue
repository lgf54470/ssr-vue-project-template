<script setup lang="ts">
import { Check, Languages } from '@lucide/vue'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { useSettings } from '@/lib/settings'
import { LOCALES } from '@/lib/i18n'

const s = useSettings()
</script>

<template>
	<DropdownMenu>
		<DropdownMenuTrigger as-child>
			<Button variant="ghost" size="icon" class="size-7 rounded-lg">
				<Languages />
				<span class="sr-only">{{ s.t('header.language') }}</span>
			</Button>
		</DropdownMenuTrigger>
		<DropdownMenuContent align="end" class="min-w-44">
			<DropdownMenuGroup>
				<DropdownMenuLabel class="text-xs text-muted-foreground">
					{{ s.t('header.language') }}
				</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					v-for="l in LOCALES"
					:key="l.value"
					class="gap-2"
					@select="s.setLocale(l.value)"
				>
					<span class="flex w-4 justify-center">
						<Check v-if="s.locale === l.value" class="size-4" />
					</span>
					<span class="min-w-0 flex-1 truncate">{{ l.nativeLabel }}</span>
					<span class="text-xs text-muted-foreground">{{ l.label }}</span>
				</DropdownMenuItem>
			</DropdownMenuGroup>
		</DropdownMenuContent>
	</DropdownMenu>
</template>
