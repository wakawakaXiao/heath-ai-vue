/*
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-08-17 22:32:47
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\main.ts
 *
 */

import "./assets/main.css";

import ElementPlus from "element-plus";
// import 'element-plus/dist/index.css'

import router from "@/router";
import { createPinia } from "pinia";
import { useUserStore } from "@/store/user.js";

import { createApp } from "vue";
import App from "./App.vue";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";

import VCalendar from "v-calendar";
import "v-calendar/style.css";

// 导入语言环境文件
import { createI18n } from "vue-i18n";
import en from "@/assets/locales/en.json";
import zh from "@/assets/locales/zh.json";
import zhTW from "@/assets/locales/zhTW.json";
import {useI18nStore} from "@/store/i18n";
const messages = {
	'en': en,
	'en_US': en,
	'zh': zh,
	'zh_CN': zh,
	'zh_TW': zhTW,
} as any;
console.log(navigator.language);
const i18n = createI18n({
	locale: navigator.language.replace('-','_')||'zh_CN', // 默认 浏览器所用语言 zh-CN
	// locale: 'en_US', // 默认 浏览器所用语言 zh-CN
	messages,
});



const pinia = createPinia();

const app = createApp(App);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
	app.component(key, component);
}


app.config.globalProperties.$t = i18n as any
app.provide('global', app.config.globalProperties)


app.use(VCalendar);
app.use(pinia);
app.use(router);
app.use(ElementPlus);
app.use(i18n);
// 读取语言环境 同步 Store 到 i18n
const i18nStore = useI18nStore();
const savedLocale = localStorage.getItem('i18n_locale');
if (savedLocale) {
    i18nStore.locale = savedLocale;
    i18n.global.locale.value = savedLocale;
} else {
    // 否则同步 Store 到 i18n
    i18nStore.locale = i18n.global.locale.value;
}
// 初始化用户状态
const userStore = useUserStore();
userStore.init();
import 'animate.css';
import WOW from 'wow.js';
new WOW().init(); // 初始化 WOW.js
app.mount("#app");

// createApp(App).mount('#app')
