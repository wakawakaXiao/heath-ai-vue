// src/stores/i18n.js
import { defineStore } from 'pinia'

/**
 * i18n 语言切换
 * @type {StoreDefinition<"i18n", {locale: string}, {}, {setLocale(*): void}>}
 */
export const useI18nStore = defineStore('i18n', {
    state: () => ({
        locale: 'zh-CN' // 默认语言
    }),
    actions: {
        setLocale(lang) {
            this.locale = lang
            localStorage.setItem('i18n_locale', lang)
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
