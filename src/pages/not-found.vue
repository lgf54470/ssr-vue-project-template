<script setup lang="ts">
import { useRouter } from 'vue-router'
const router = useRouter()
</script>

<template>
	<div class="mx-auto flex max-w-3xl flex-col items-center gap-4 py-20 text-center">
		<p class="text-6xl font-bold text-muted-foreground/40">404</p>
		<h1 class="font-heading text-2xl font-semibold tracking-tight">Page not found</h1>
		<p class="max-w-md text-sm text-muted-foreground">
			The page you are looking for does not exist or has been moved.
		</p>
		<button
			type="button"
			@click="router.push('/')"
			class="mt-2 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground"
		>
			Back to Dashboard
		</button>
	</div>
</template>
