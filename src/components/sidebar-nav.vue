<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import {
	BrainCircuit,
	ChevronsUpDown,
	ChevronRight,
	Plus,
	User,
	CreditCard,
	Settings as SettingsIcon,
	LogOut,
	CircleCheck,
} from '@lucide/vue'
import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarMenuSub,
	SidebarMenuSubButton,
	SidebarMenuSubItem,
	useSidebar,
} from '@/components/ui/sidebar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useSettings, SIDEBAR_MIN_WIDTH, SIDEBAR_MAX_WIDTH } from '@/lib/settings'
import { NAV_ITEMS } from '@/lib/nav'

const TEAMS = ['One API', 'One API Pro', 'One API Cloud']

const s = useSettings()
const { open, setOpenMobile } = useSidebar()
const route = useRoute()

const docsOpen = ref(false)
const selectedTeam = ref(TEAMS[0])

/**
 * 拖拽调整侧边栏宽度的手柄(参考 resizable-handle:12px 热区,hover 高亮)
 * 性能:拖动中经 rAF 节流直接写 wrapper 的 --sidebar-width CSS 变量(DOM 层),
 * 不触发 Vue 响应式更新与 localStorage 同步写;pointerup/pointercancel 才一次性持久化。
 */
const dragging = ref(false)
let handleEl: HTMLElement | null = null
let lastX = 0
let width = 0
let rafId: number | null = null

function applyWidth() {
	rafId = null
	const wrapper = handleEl?.closest('[data-slot="sidebar-wrapper"]') as HTMLElement | null
	if (!wrapper) return
	const left = wrapper.getBoundingClientRect().left
	const w = Math.min(SIDEBAR_MAX_WIDTH, Math.max(SIDEBAR_MIN_WIDTH, Math.round(lastX - left)))
	width = w
	wrapper.style.setProperty('--sidebar-width', w + 'px')
}

function onPointerDown(e: PointerEvent) {
	if (!open.value) return
	dragging.value = true
	document.body.classList.add('sidebar-resizing')
	;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
	if (!dragging.value) return
	lastX = e.clientX
	if (rafId === null) rafId = requestAnimationFrame(applyWidth)
}

function onPointerUp() {
	dragging.value = false
	document.body.classList.remove('sidebar-resizing')
	if (rafId !== null) {
		cancelAnimationFrame(rafId)
		rafId = null
	}
	if (width) s.setSidebarWidth(width)
}


onBeforeUnmount(() => {
	document.body.classList.remove('sidebar-resizing')
})
</script>

<template>
	<Sidebar class="relative" :variant="s.sidebarVariant" :collapsible="s.sidebarCollapsible" side="left">
		<div
			v-if="open"
			:ref="(el: any) => (handleEl = el)"
			role="separator"
			aria-orientation="vertical"
			aria-label="Resize sidebar"
			title="Drag to resize sidebar"
			class="group/handle absolute inset-y-0 right-0 z-10 flex w-3 translate-x-1/2 cursor-col-resize touch-none items-center justify-center select-none"
			@pointerdown="onPointerDown"
			@pointermove="onPointerMove"
			@pointerup="onPointerUp"
			@pointercancel="onPointerUp"
		>
			<span
				:class="[
					'h-10 w-1 rounded-full bg-border group-hover/handle:bg-muted-foreground/40',
					dragging ? 'w-1.5' : '',
				]"
			/>
		</div>

		<SidebarHeader>
			<SidebarMenu>
				<SidebarMenuItem>
					<DropdownMenu>
						<DropdownMenuTrigger as-child>
							<SidebarMenuButton
								size="lg"
								class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
							>
								<div class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
									<BrainCircuit class="size-4" />
								</div>
								<div class="grid flex-1 text-left text-sm leading-tight">
									<span class="truncate font-semibold">{{ selectedTeam }}</span>
									<span class="truncate text-xs">{{ s.t('sidebar.freePlan') }}</span>
								</div>
								<ChevronsUpDown class="ml-auto size-4" />
							</SidebarMenuButton>
						</DropdownMenuTrigger>
						<DropdownMenuContent class="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg" align="start" side="right" :side-offset="4">
							<DropdownMenuGroup>
								<DropdownMenuLabel class="text-xs text-muted-foreground">
									{{ s.t('sidebar.teams') }}
								</DropdownMenuLabel>
								<DropdownMenuItem
									v-for="team in TEAMS"
									:key="team"
									class="gap-2 p-2"
									@select="selectedTeam = team"
								>
									<div class="flex size-6 items-center justify-center rounded-sm border bg-muted/30">
										<BrainCircuit class="size-3.5" />
									</div>
									<span class="min-w-0 flex-1 truncate">{{ team }}</span>
									<CircleCheck v-if="selectedTeam === team" class="ml-auto size-4 text-primary" />
									<ChevronRight v-else class="ml-auto size-4 opacity-50" />
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem class="gap-2 p-2">
									<div class="flex size-6 items-center justify-center rounded-sm border bg-muted/30">
										<Plus class="size-3.5" />
									</div>
									<span>{{ s.t('sidebar.createTeam') }}</span>
								</DropdownMenuItem>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
				</SidebarMenuItem>
			</SidebarMenu>
		</SidebarHeader>

		<SidebarContent>
			<SidebarGroup>
				<SidebarGroupLabel>{{ s.t('sidebar.main') }}</SidebarGroupLabel>
				<SidebarGroupContent>
					<SidebarMenu>
						<template v-for="item in NAV_ITEMS" :key="item.key">
							<SidebarMenuItem v-if="item.children">
								<SidebarMenuButton
									:tooltip="s.t(item.key)"
									class="gap-2"
									@click="docsOpen = !docsOpen"
								>
									<component :is="item.icon" />
									<span>{{ s.t(item.key) }}</span>
									<ChevronRight :class="['ml-auto size-4', docsOpen ? 'rotate-90' : '']" />
								</SidebarMenuButton>
								<SidebarMenuSub v-if="docsOpen">
									<SidebarMenuSubItem v-for="sub in item.children" :key="sub.href">
										<SidebarMenuSubButton
											:as="RouterLink"
											:to="sub.href"
											:is-active="route.path === sub.href"
											@click="setOpenMobile(false)"
										>
											<span>{{ s.t(sub.key) }}</span>
										</SidebarMenuSubButton>
									</SidebarMenuSubItem>
								</SidebarMenuSub>
							</SidebarMenuItem>
							<SidebarMenuItem v-else>
								<SidebarMenuButton
									:as="RouterLink"
									:to="item.href"
									:tooltip="s.t(item.key)"
									:is-active="route.path === item.href"
									@click="setOpenMobile(false)"
								>
									<component :is="item.icon" />
									<span>{{ s.t(item.key) }}</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</template>
					</SidebarMenu>
				</SidebarGroupContent>
			</SidebarGroup>
		</SidebarContent>

		<SidebarFooter>
			<SidebarMenu>
				<SidebarMenuItem>
					<DropdownMenu>
						<DropdownMenuTrigger as-child>
							<SidebarMenuButton
								size="lg"
								class="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
							>
								<span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
									A
								</span>
								<div class="grid flex-1 text-left text-sm leading-tight">
									<span class="truncate font-semibold">Admin</span>
									<span class="truncate text-xs">admin@example.com</span>
								</div>
								<ChevronsUpDown class="ml-auto size-4" />
							</SidebarMenuButton>
						</DropdownMenuTrigger>
						<DropdownMenuContent class="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg" side="right" align="end" :side-offset="4">
							<DropdownMenuGroup>
								<DropdownMenuLabel class="p-0 font-normal">
									<div class="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
										<span class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sm font-semibold text-sidebar-primary-foreground">
											A
										</span>
										<div class="grid flex-1 text-left text-sm leading-tight">
											<span class="truncate font-semibold">Admin</span>
											<span class="truncate text-xs">admin@example.com</span>
										</div>
									</div>
								</DropdownMenuLabel>
								<DropdownMenuSeparator />
								<DropdownMenuItem>
									<User />
									<span>{{ s.t('sidebar.profile') }}</span>
								</DropdownMenuItem>
								<DropdownMenuItem>
									<CreditCard />
									<span>{{ s.t('sidebar.billing') }}</span>
								</DropdownMenuItem>
								<DropdownMenuItem>
									<SettingsIcon />
									<span>{{ s.t('sidebar.settings') }}</span>
								</DropdownMenuItem>
								<DropdownMenuSeparator />
								<DropdownMenuItem>
									<LogOut />
									<span>{{ s.t('sidebar.signOut') }}</span>
								</DropdownMenuItem>
							</DropdownMenuGroup>
						</DropdownMenuContent>
					</DropdownMenu>
				</SidebarMenuItem>
			</SidebarMenu>
		</SidebarFooter>
	</Sidebar>
</template>