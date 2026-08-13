import { createRouter, createWebHistory, createMemoryHistory, type RouteRecordRaw } from 'vue-router'

import HomePage from '@/pages/home.vue'
import ChannelsPage from '@/pages/channels.vue'
import TokensPage from '@/pages/tokens.vue'
import LogsPage from '@/pages/logs.vue'
import SystemPage from '@/pages/system.vue'
import IntroductionDocsPage from '@/pages/docs/introduction.vue'
import GetStartedDocsPage from '@/pages/docs/get-started.vue'
import TutorialsDocsPage from '@/pages/docs/tutorials.vue'
import ChangelogDocsPage from '@/pages/docs/changelog.vue'
import NotFoundPage from '@/pages/not-found.vue'

export const routes: RouteRecordRaw[] = [
	{ path: '/', name: 'home', component: HomePage },
	{ path: '/channels', name: 'channels', component: ChannelsPage },
	{ path: '/tokens', name: 'tokens', component: TokensPage },
	{ path: '/logs', name: 'logs', component: LogsPage },
	{ path: '/system', name: 'system', component: SystemPage },
	{ path: '/docs/introduction', name: 'docs-introduction', component: IntroductionDocsPage },
	{ path: '/docs/get-started', name: 'docs-get-started', component: GetStartedDocsPage },
	{ path: '/docs/tutorials', name: 'docs-tutorials', component: TutorialsDocsPage },
	{ path: '/docs/changelog', name: 'docs-changelog', component: ChangelogDocsPage },
	{ path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
]

export function createRouterInstance(isServer = false) {
	return createRouter({
		history: isServer ? createMemoryHistory() : createWebHistory(),
		routes,
	})
}