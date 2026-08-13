import { provide, inject, reactive, type InjectionKey } from 'vue';
import { DEFAULT_LOCALE, LOCALE_KEY, translate, type Locale } from './i18n';

export type ThemeMode = 'system' | 'light' | 'dark';
export type SidebarVariant = 'inset' | 'floating' | 'sidebar';
export type SidebarCollapsible = 'icon' | 'offcanvas';
export type RadiusName = 'default' | 'none' | 'sm' | 'md' | 'lg' | 'full';

export interface AppearanceState {
	style: string;
	baseColor: string;
	chartColor: string;
	radius: RadiusName;
	bodyFont: string;
	headingFont: string;
	menuColor: string;
	menuAppearance: string;
}

export const STYLES = ['nova', 'vega', 'maia', 'lyra', 'mira', 'luma', 'sera', 'rhea'];
export const BASE_COLORS = ['neutral', 'stone', 'zinc', 'mauve', 'olive', 'mist', 'taupe'];
export const CHART_COLORS = [
	'amber', 'blue', 'cyan', 'emerald', 'fuchsia', 'green', 'indigo', 'lime', 'orange',
	'pink', 'purple', 'red', 'rose', 'sky', 'teal', 'violet', 'yellow',
];
export const FONTS = [
	{ value: 'inter', label: 'Inter', stack: "'Inter Variable', ui-sans-serif, system-ui, sans-serif" },
	{ value: 'manrope', label: 'Manrope', stack: "'Manrope Variable', ui-sans-serif, system-ui, sans-serif" },
	{ value: 'system', label: 'System', stack: 'ui-sans-serif, system-ui, sans-serif' },
] as const;
export const RADII: { value: RadiusName; labelKey: string; px: string }[] = [
	{ value: 'default', labelKey: 'settings.radiusOptions.default', px: '0.625rem' },
	{ value: 'none', labelKey: 'settings.radiusOptions.none', px: '0rem' },
	{ value: 'sm', labelKey: 'settings.radiusOptions.sm', px: '0.25rem' },
	{ value: 'md', labelKey: 'settings.radiusOptions.md', px: '0.5rem' },
	{ value: 'lg', labelKey: 'settings.radiusOptions.lg', px: '0.75rem' },
	{ value: 'full', labelKey: 'settings.radiusOptions.full', px: '9999px' },
];

export const SIDEBAR_DEFAULT_WIDTH = 256;
export const SIDEBAR_MIN_WIDTH = 160;
export const SIDEBAR_MAX_WIDTH = 480;
export const SIDEBAR_ICON_WIDTH = 48;

const APPEARANCE_DEFAULTS: AppearanceState = {
	style: 'nova',
	baseColor: 'zinc',
	chartColor: 'zinc',
	radius: 'default',
	bodyFont: 'inter',
	headingFont: 'manrope',
	menuColor: 'default',
	menuAppearance: 'solid',
};

export function readStorage(key: string): string | null {
	try {
		return typeof window === 'undefined' ? null : window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

/** 写状态时同时写 localStorage 与 cookie,保证刷新后 SSR 与客户端首次渲染一致(避免不一致) */
export function writeStorage(key: string, value: string) {
	try {
		window.localStorage.setItem(key, value);
		document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=31536000; SameSite=Lax`;
	} catch {
		/* ignore */
	}
}

function readAppearance(): AppearanceState {
	const ap = { ...APPEARANCE_DEFAULTS };
	const read = (key: string, fallback: string) => readStorage(key) ?? fallback;
	ap.style = read('vue-style', ap.style);
	ap.baseColor = read('vue-base', ap.baseColor);
	ap.chartColor = read('vue-chart', ap.chartColor);
	ap.radius = (read('vue-radius', ap.radius) as RadiusName) || ap.radius;
	const f = read('vue-font', '');
	ap.bodyFont = f ? (FONTS.find((x) => x.stack === f)?.value ?? 'inter') : ap.bodyFont;
	const hf = read('vue-heading-font', '');
	ap.headingFont = hf ? (FONTS.find((x) => x.stack === hf)?.value ?? 'manrope') : ap.headingFont;
	ap.menuColor = read('vue-menu-color', ap.menuColor);
	ap.menuAppearance = read('vue-menu-appearance', ap.menuAppearance);
	return ap;
}

/** 从请求 cookie 解析持久化状态(SSR 端用,与客户端 localStorage 双写保持一致) */
export function parseCookieState(cookie: string): SettingsInitial {
	const get = (key: string): string | null => {
		const m = new RegExp(`(?:^|;\\s*)${key}=([^;]*)`).exec(cookie);
		return m ? decodeURIComponent(m[1]) : null;
	};
	const out: SettingsInitial = {};
	const locale = get('vue-locale');
	if (locale === 'zh-CN' || locale === 'zh-TW' || locale === 'en') out.locale = locale;
	const theme = get('vue-theme');
	if (theme === 'system' || theme === 'light' || theme === 'dark') out.theme = theme;
	const style = get('vue-style');
	if (style && STYLES.includes(style as never)) out.style = style;
	const baseColor = get('vue-base');
	if (baseColor && BASE_COLORS.includes(baseColor as never)) out.baseColor = baseColor;
	const chartColor = get('vue-chart');
	if (chartColor && CHART_COLORS.includes(chartColor as never)) out.chartColor = chartColor;
	const radius = get('vue-radius');
	if (radius && RADII.some((r) => r.px === radius)) {
		out.radius = (RADII.find((r) => r.px === radius)?.value ?? 'default') as RadiusName;
	}
	const font = get('vue-font');
	if (font) out.bodyFont = FONTS.find((x) => x.stack === font)?.value;
	const headingFont = get('vue-heading-font');
	if (headingFont) out.headingFont = FONTS.find((x) => x.stack === headingFont)?.value;
	const menuColor = get('vue-menu-color');
	if (menuColor) out.menuColor = menuColor;
	const menuAppearance = get('vue-menu-appearance');
	if (menuAppearance) out.menuAppearance = menuAppearance;
	const variant = get('vue-sidebar-variant');
	if (variant === 'inset' || variant === 'floating' || variant === 'sidebar') out.sidebarVariant = variant;
	const collapsible = get('vue-sidebar-collapsible');
	if (collapsible === 'icon' || collapsible === 'offcanvas') out.sidebarCollapsible = collapsible;
	const width = Number(get('vue-sidebar-width'));
	if (Number.isFinite(width) && width >= SIDEBAR_MIN_WIDTH && width <= SIDEBAR_MAX_WIDTH) out.sidebarWidth = width;
	return out;
}

/** SSR 端注入的初始状态(从请求 cookie 解析),保证 SSR 渲染与客户端首次渲染一致 */
export interface SettingsInitial {
	locale?: Locale;
	theme?: ThemeMode;
	style?: string;
	baseColor?: string;
	chartColor?: string;
	radius?: RadiusName;
	bodyFont?: string;
	headingFont?: string;
	menuColor?: string;
	menuAppearance?: string;
	sidebarVariant?: SidebarVariant;
	sidebarCollapsible?: SidebarCollapsible;
	sidebarWidth?: number;
}

export function isDarkMode(theme: ThemeMode): boolean {
	return (
		theme === 'dark' ||
		(theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches)
	);
}

export function applyTheme(theme: ThemeMode) {
	const dark = isDarkMode(theme);
	const root = document.documentElement;
	root.classList.toggle('dark', dark);
	root.style.colorScheme = dark ? 'dark' : 'light';
	writeStorage('vue-theme', theme);
}

/** 应用外观类到 html(style-* base-* chart-* menu-* 前缀类 + 内联变量) */
export function applyAppearance(ap: AppearanceState) {
	const root = document.documentElement;
	const applyMap: [string, string][] = [
		['style', ap.style],
		['base', ap.baseColor],
		['chart', ap.chartColor],
		['menu-color', ap.menuColor],
		['menu-appearance', ap.menuAppearance],
	];
	applyMap.forEach(([prefix, value]) => {
		root.classList.remove(...[...root.classList].filter((c) => c.startsWith(prefix + '-')));
		root.classList.add(`${prefix}-${value}`);
	});
	const radiusPx = RADII.find((r) => r.value === ap.radius)?.px ?? '0.625rem';
	root.style.setProperty('--radius', radiusPx);
	const bf = FONTS.find((f) => f.value === ap.bodyFont)?.stack ?? FONTS[0].stack;
	const hf = FONTS.find((f) => f.value === ap.headingFont)?.stack ?? FONTS[1].stack;
	root.style.setProperty('--font-sans-base', bf);
	root.style.setProperty('--font-heading-base', hf);
}

export interface Settings {
	locale: Locale;
	setLocale: (l: Locale) => void;
	t: (key: string, arg?: string | number) => string;
	theme: ThemeMode;
	setTheme: (t: ThemeMode) => void;
	appearance: AppearanceState;
	setAppearance: (patch: Partial<AppearanceState>) => void;
	resetAppearance: () => void;
	sidebarVariant: SidebarVariant;
	setSidebarVariant: (v: SidebarVariant) => void;
	sidebarCollapsible: SidebarCollapsible;
	setSidebarCollapsible: (c: SidebarCollapsible) => void;
	sidebarWidth: number;
	setSidebarWidth: (w: number) => void;
	resetSidebar: () => void;
}

/** 创建设置状态(SSR 端传 initial,客户端从 localStorage 恢复) */
export function createSettings(initial?: SettingsInitial): Settings {
	const state = reactive<{
		locale: Locale;
		theme: ThemeMode;
		appearance: AppearanceState;
		sidebarVariant: SidebarVariant;
		sidebarCollapsible: SidebarCollapsible;
		sidebarWidth: number;
	}>({
		locale: (readStorage(LOCALE_KEY) as Locale) || initial?.locale || DEFAULT_LOCALE,
		theme: (readStorage('vue-theme') as ThemeMode) || initial?.theme || 'system',
		appearance: (() => {
			const ap = readAppearance();
			if (initial) {
				if (initial.style) ap.style = initial.style;
				if (initial.baseColor) ap.baseColor = initial.baseColor;
				if (initial.chartColor) ap.chartColor = initial.chartColor;
				if (initial.radius) ap.radius = initial.radius;
				if (initial.bodyFont) ap.bodyFont = initial.bodyFont;
				if (initial.headingFont) ap.headingFont = initial.headingFont;
				if (initial.menuColor) ap.menuColor = initial.menuColor;
				if (initial.menuAppearance) ap.menuAppearance = initial.menuAppearance;
			}
			return ap;
		})(),
		sidebarVariant: (readStorage('vue-sidebar-variant') as SidebarVariant) || initial?.sidebarVariant || 'inset',
		sidebarCollapsible: (readStorage('vue-sidebar-collapsible') as SidebarCollapsible) || initial?.sidebarCollapsible || 'icon',
		sidebarWidth: (() => {
			const n = Number(readStorage('vue-sidebar-width'));
			return Number.isFinite(n) && n >= SIDEBAR_MIN_WIDTH && n <= SIDEBAR_MAX_WIDTH
				? n
				: (initial?.sidebarWidth ?? SIDEBAR_DEFAULT_WIDTH);
		})(),
	});

	const setLocale = (l: Locale) => {
		state.locale = l;
		document.documentElement.lang = l;
		writeStorage(LOCALE_KEY, l);
	};
	const setTheme = (t: ThemeMode) => {
		state.theme = t;
		applyTheme(t);
	};
	const setAppearance = (patch: Partial<AppearanceState>) => {
		const next = { ...state.appearance, ...patch };
		Object.assign(state.appearance, patch);
		applyAppearance(next);
		const writes: [string, string][] = [
			['vue-style', next.style],
			['vue-base', next.baseColor],
			['vue-chart', next.chartColor],
			['vue-radius', RADII.find((r) => r.value === next.radius)?.px ?? '0.625rem'],
			['vue-font', FONTS.find((f) => f.value === next.bodyFont)?.stack ?? ''],
			['vue-heading-font', FONTS.find((f) => f.value === next.headingFont)?.stack ?? ''],
			['vue-menu-color', next.menuColor],
			['vue-menu-appearance', next.menuAppearance],
		];
		writes.forEach(([k, v]) => v && writeStorage(k, v));
	};
	const resetAppearance = () => {
		const next = { ...APPEARANCE_DEFAULTS };
		Object.assign(state.appearance, next);
		applyAppearance(next);
		['vue-style', 'vue-base', 'vue-chart', 'vue-radius', 'vue-font', 'vue-heading-font', 'vue-menu-color', 'vue-menu-appearance'].forEach((k) => {
			try {
				window.localStorage.removeItem(k);
				document.cookie = `${k}=; path=/; max-age=0; SameSite=Lax`;
			} catch {
				/* ignore */
			}
		});
	};
	const setSidebarVariant = (v: SidebarVariant) => {
		state.sidebarVariant = v;
		document.documentElement.setAttribute('data-sidebar-variant', v);
		writeStorage('vue-sidebar-variant', v);
	};
	const setSidebarCollapsible = (c: SidebarCollapsible) => {
		state.sidebarCollapsible = c;
		document.documentElement.setAttribute('data-sidebar-collapsible', c);
		writeStorage('vue-sidebar-collapsible', c);
	};
	const setSidebarWidth = (w: number) => {
		const clamped = Math.min(SIDEBAR_MAX_WIDTH, Math.max(SIDEBAR_MIN_WIDTH, Math.round(w)));
		state.sidebarWidth = clamped;
		writeStorage('vue-sidebar-width', String(clamped));
	};
	const resetSidebar = () => {
		state.sidebarVariant = 'inset';
		state.sidebarCollapsible = 'icon';
		state.sidebarWidth = SIDEBAR_DEFAULT_WIDTH;
		document.documentElement.setAttribute('data-sidebar-variant', 'inset');
		document.documentElement.setAttribute('data-sidebar-collapsible', 'icon');
		['vue-sidebar-variant', 'vue-sidebar-collapsible', 'vue-sidebar-width'].forEach((k) => {
			try {
				window.localStorage.removeItem(k);
				document.cookie = `${k}=; path=/; max-age=0; SameSite=Lax`;
			} catch {
				/* ignore */
			}
		});
	};

	return reactive({
		get locale() { return state.locale; },
		setLocale,
		t: (key: string, arg?: string | number) => translate(state.locale, key, arg),
		get theme() { return state.theme; },
		setTheme,
		get appearance() { return state.appearance; },
		setAppearance,
		resetAppearance,
		get sidebarVariant() { return state.sidebarVariant; },
		setSidebarVariant,
		get sidebarCollapsible() { return state.sidebarCollapsible; },
		setSidebarCollapsible,
		get sidebarWidth() { return state.sidebarWidth; },
		setSidebarWidth,
		resetSidebar,
	});
}

export const SETTINGS_KEY: InjectionKey<Settings> = Symbol('settings');

export function provideSettings(settings: Settings) {
	provide(SETTINGS_KEY, settings);
}

export function useSettings(): Settings {
	const s = inject(SETTINGS_KEY);
	if (!s) throw new Error('useSettings must be used within an app that provides settings');
	return s;
}