/*
 * @Author: JiangYK
 * @Date: 2025-07-30 21:27:41
 * @LastEditTime: 2025-08-27 22:40:23
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\router\index.ts
 * 
 */
import { createRouter, createWebHistory } from 'vue-router'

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
    }, {
        path: '/detail',
        name: '详情',
        component: ()=> import('@/pages/detail.vue')
    },  {
        path: '/msg-list',
        name: '消息列表',
        component: ()=> import('@/pages/msg-list.vue')
    },  {
        path: '/msg-detail',
        name: '消息详情',
        component: ()=> import('@/pages/msg-detail.vue')
    }, {
        path: '/rankings',
        name: '排行榜',
        component: ()=> import('@/pages/rankings.vue')
    }, 
]


const router = createRouter({
    history: createWebHistory(),
    routes,
})


router.beforeEach((to, from, next) => {
    const el = document.getElementById('main')
    el?.scrollTo(0, 0)
    next();
});

export default router;