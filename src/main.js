import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
// 命名导出
import { lazyPlugin } from '@/directives'

const app = createApp(App)

// 导入初始化样式文件
import '@/styles/common.scss'

app.use(createPinia())
app.use(router)
app.use(lazyPlugin)

app.mount('#app')
