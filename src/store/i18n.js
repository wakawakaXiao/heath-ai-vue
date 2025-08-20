// src/stores/i18n.js
import { defineStore } from 'pinia'

export const useI18nStore = defineStore('i18n', {
    state: () => ({
        locale: 'zh-CN' // 默认语言
    }),
    actions: {
        setLocale(lang) {
            this.locale = lang
            // 可选：持久化到 localStorage
            localStorage.setItem('i18n_locale', lang)
            // 如果你使用 vue-i18n，也可以在这里同步更新 i18n 实例
            // i18n.global.locale.value = lang
        }
    },
    // 可选：持久化初始化
    hydrate(state, initialState) {
        const saved = localStorage.getItem('i18n_locale')
        if (saved) {
            state.locale = saved
        }
    }
})
