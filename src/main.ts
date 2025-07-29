/*
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-07-27 00:52:05
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\main.ts
 * 
 */
import './assets/main.css'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'


import { createApp } from 'vue'
import App from './App.vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// import "amfe-flexible/index.js"

const app = createApp(App)
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}



app.use(ElementPlus)
app.mount('#app')


// createApp(App).mount('#app')
