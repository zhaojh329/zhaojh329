import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import { createI18n } from 'vue-i18n'

import zhCN from './locales/zh-CN.json'
import en from './locales/en.json'

const app = createApp(App)

app.use(ElementPlus)

const messages = {
  'zh-CN': zhCN,
  en
}

const i18n = createI18n({
  legacy: false,
  locale: navigator.language === 'zh-CN' ? 'zh-CN' : 'en',
  fallbackLocale: 'en',
  messages
})

app.use(i18n)

app.mount('#app')
