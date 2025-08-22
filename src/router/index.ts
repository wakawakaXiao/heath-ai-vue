/*
 * @Author: JiangYK
 * @Date: 2025-07-30 21:27:41
 * @LastEditTime: 2025-08-21 23:18:47
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\router\index.ts
 * 
 */
import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        name: '首页',
        component: ()=> import('@/pages/home.vue')
    }, {
        path: '/ai',
        name: '在线问诊',
        component: ()=> import('@/pages/ai.vue')
    }, {
        path: '/chinese-medicine',
        name: '中医板块',
        component: ()=> import('@/pages/chinese-medicine.vue')
    }, {
        path: '/activity',
        name: '活动',
        component: ()=> import('@/pages/activity.vue')
    }, {
        path: '/dashboard',
        name: '我的',
        component: ()=> import('@/pages/dashboard.vue')
    }, {
        path: '/forge-nft',
        name: '锻造NFT',
        component: ()=> import('@/pages/forge-nft.vue')
    }, 
]


const router = createRouter({
    history: createWebHashHistory(),
    routes,
})


export default router;