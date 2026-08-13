# Vue Project Template

基于 `create vite-extra@latest`(ssr-vue Streaming + TypeScript 变体)的 **Vite SSR + Vue 3 流式渲染**管理后台模板,与参考项目及 astro/remix/tanstack/next/vinext/ssr-react/ssr-preact 版采用相同的 App Shell 布局:可拖拽/可折叠侧边栏、毛玻璃顶栏、单一内容滚动区、主题设置面板、三语言 i18n。

## 技术栈

- **Vite 8 + Vue 3.5**(`renderToWebStream` 流式 SSR)
- **Vue Router 5**(SSR 用 `createMemoryHistory`,客户端 `createWebHistory`)
- **Tailwind CSS 4**(`@tailwindcss/vite` 插件,无配置文件)
- **shadcn-vue**(`npx shadcn-vue@latest` CLI 安装,reka-ui 变体,严禁手写)
- **Express 5**(生产服务器,`sirv` 静态资源 + `compression`)

## 快速开始

```bash
npm install
npm run dev        # 开发(Express + Vite middleware,流式 SSR)
npm run build      # vue-tsc -b + 客户端/服务端双构建
npm run preview    # 生产模式运行(dist/)
```

## 目录结构

```
├── index.html                 # HTML 模板(PREPAINT 首帧脚本 + html 默认类)
├── server.js                  # Express 服务器(流式 pipe、cookie 透传)
├── vite.config.ts             # vue + tailwindcss 插件、@ 别名
└── src/
    ├── entry-server.ts        # SSR 入口:createApp + renderToWebStream
    ├── entry-client.ts        # 客户端入口:mount
    ├── main.ts                # createApp(createSSRApp + router + settings provide)
    ├── App.vue                # 根组件(AppShell + RouterView)
    ├── router/index.ts        # 9 条路由
    ├── style.css              # zinc 令牌 + 8 套风格 + 调色板 + 无动画规则
    ├── style-*.css            # 8 套组件风格(nova/vega/maia/lyra/mira/luma/sera/rhea)
    ├── theme-palettes.css     # 调色板(含 .swatch-* 色块)
    ├── lib/
    │   ├── settings.ts        # Settings composable(provide/inject,localStorage + cookie 双写)
    │   ├── i18n.ts            # 三语言字典(zh-CN/zh-TW/en)
    │   ├── nav.ts             # 侧边栏导航配置(lucide-vue 图标)
    │   └── preview-icons.ts   # 参考项目 SVG 预览图标
    ├── components/            # App Shell 组件 + ui/(shadcn-vue 15 组件)
    └── pages/                 # 9 个页面
```

## 关键实现

- **SSR 状态一致**:持久化状态(language/theme/appearance/sidebar)写入 `localStorage + cookie`;服务端从请求 cookie 解析初始状态(`parseCookieState`)注入 `createSettings`,与客户端首次渲染一致。
- **settings 为 reactive 对象**:组件须整体访问(`const s = useSettings()` 后模板 `s.xxx`),解构会丢失响应式。
- **首帧无闪烁**:`index.html` 内联 PREPAINT 脚本,hydration 前应用主题/语言/外观/侧边栏。
- **全局无动画**:`* { animation: none !important; transition: none !important; backdrop-filter: none !important }`。
- **offcanvas 折叠**:`[data-slot="sidebar"][data-collapsible="offcanvas"] { width: 0 }`。

## 注意事项

- **typescript 用 6.x**:vue-tsc 尚不支持 TS 7(Go 重写版),勿升级。
- **移动端 hydration 警告**:Vue 的 `useMediaQuery` SSR 端恒为 false,移动端首次 hydration 会报 `Hydration completed but contains mismatches`(功能不受影响,抽屉可用)。React 版用 `useSyncExternalStore` 规避,这是 Vue SSR 的固有行为。
- 所有 shadcn-vue 组件通过 `npx shadcn-vue@latest add ...` 安装,勿手写以免与官方不一致。
