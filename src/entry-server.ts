import { renderToWebStream } from 'vue/server-renderer'
import { createApp } from './main'
import { parseCookieState, type SettingsInitial } from './lib/settings'

export interface RenderOptions {
	/** 请求 Cookie,用于恢复持久化状态(语言/主题/外观/侧边栏),保证 SSR 与客户端首次渲染一致 */
	cookie?: string
}

export async function render(url: string, options?: RenderOptions) {
	const initial: SettingsInitial = parseCookieState(options?.cookie ?? '')
	const { app, router } = createApp(initial)

	// 等待路由解析后渲染
	await router.push(url)
	await router.isReady()

	// 未匹配任何路由(命中 catch-all)时返回 404 状态码
	const status = router.currentRoute.value.matched.some((r) => r.name === 'not-found') ? 404 : 200

	// passing SSR context object which will be available via useSSRContext()
	const ctx = {}
	const stream = renderToWebStream(app, ctx)

	return { stream, status }
}