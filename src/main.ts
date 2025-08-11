/*
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-08-03 23:44:26
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\main.ts
 * 
 */

import './assets/main.css'

import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'

import router from '@/router'
import { createPinia } from 'pinia'
import { useUserStore } from '@/store/user.js'

import { createApp } from 'vue'
import App from './App.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'


import VCalendar from 'v-calendar'
import 'v-calendar/style.css';

const pinia = createPinia()

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(VCalendar)
app.use(pinia)
app.use(router)
app.use(ElementPlus)

// 初始化用户状态
const userStore = useUserStore()
userStore.init()

app.mount('#app')


// createApp(App).mount('#app')
