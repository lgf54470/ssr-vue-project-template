import { createSSRApp } from 'vue'
import { createRouterInstance } from './router'
import { createSettings, SETTINGS_KEY, type SettingsInitial } from './lib/settings'
import App from './App.vue'

// SSR requires a fresh app instance per request, therefore we export a function
// that creates a fresh app instance.
export function createApp(initial?: SettingsInitial) {
	const app = createSSRApp(App)
	const router = createRouterInstance(import.meta.env.SSR)
	const settings = createSettings(initial)
	// app.provide 全局注入(SSR 下每请求独立 app 实例,安全)
	app.provide(SETTINGS_KEY, settings)
	app.use(router)
	return { app, router, settings }
}
