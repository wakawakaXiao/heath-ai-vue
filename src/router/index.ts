/*
 * @Author: JiangYK
 * @Date: 2025-07-30 21:27:41
 * @LastEditTime: 2025-08-02 23:30:58
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\router\index.ts
 * 
 */
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: '首页',
        component: ()=> import('@/pages/home.vue')
    }, {
        path: '/chinese-medicine',
        name: '中医板块',
        component: ()=> import('@/pages/chinese-medicine.vue')
    }, {
        path: '/dashboard',
        name: '我的',
        component: ()=> import('@/pages/dashboard.vue')
    }, {
        path: '/ai',
        name: '在线问诊',
        component: ()=> import('@/pages/ai.vue')
    },
]


const router = createRouter({
    history: createWebHashHistory(),
    routes,
})


export default router;