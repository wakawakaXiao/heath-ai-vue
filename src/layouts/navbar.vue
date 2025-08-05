<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:07:16
 * @LastEditTime: 2025-08-04 00:45:11
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\layouts\navbar.vue
 * 
-->
<template>
    <div v-if="isMobile" class="mobile-bar">

        <div class="flex align-center">
            <img :src="Logo" alt="" :width="72" :height="28" class="margin-right-xs">
            <span class="text-bold" style="font-size: 24px;">HEALTH N</span>
        </div>

        <div>
            <!-- <el-icon :size="18" style="color: #FFF;"><MoreFilled /></el-icon> -->

            <el-dropdown>
                <el-icon :size="30" style="color: #FFF;"><MoreFilled /></el-icon>

                <template #dropdown>
                    <!-- @command="" -->
                    <el-dropdown-menu >
                        <el-dropdown-item v-for="(nav, i) in navList" :key="i" @click="onNav(nav, i)">
                            {{ nav.title }}
                        </el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>
    </div>


    <div v-else class="flex align-center justify-between text-white" style="height: 100%; width: 1520px; margin: 0 auto;">
        <div class="flex align-center">
            <img :src="Logo" alt="" :width="75" :height="32" class="margin-right-xs">
            <span class="text-bold">HEALTH N</span>
        </div>

        <div class="flex-sub flex justify-center">
            <div class=" flex align-center justify-between" style="width: 425px;">
                <el-button v-for="(nav, i) in navList" :key="i" round :class="['nav-btn', active == i ? 'button-shadow' : '']"
                    @click="onNav(nav, i)">{{ nav.title }}</el-button>
            </div>
        </div>

        <div class="flex align-center">
            <el-dropdown style="margin-right: 30px;">
                <div class="text-white flex align-center">
                    <span style="margin-right: 4px;">CN</span>
                    <el-icon :size="16">
                        <arrow-down />
                    </el-icon>
                </div>

                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item>中文</el-dropdown-item>
                        <el-dropdown-item>英文</el-dropdown-item>
                    </el-dropdown-menu>
                </template>
            </el-dropdown>

            <div style="margin-right: 20px;">
                <img :src="Icon02" :width="24" alt="">
            </div>

            <el-button round style="margin-right: 10px;">代币购买</el-button>
            <el-button 
                v-if="!isLoggedIn" 
                round 
                class="ex-button" 
                @click="openLoginModal"
            >
                钱包登录
            </el-button>
            <el-button 
                v-else 
                round 
                class="wallet-info-button" 
                @click="showWalletInfo"
            >
                钱包信息
            </el-button>
        </div>

        <!-- 登录弹窗 -->
        <LoginModal ref="LoginModalRef" />
    </div>
</template>

<script setup lang="ts">
import Logo from '@/assets/images/logo.png'
import Icon02 from '@/assets/images/icon02.png'
import { computed, onMounted, ref } from 'vue';
import router from '@/router';
// import MoreFilled from 'element-plus'
import { loginWallet, isLoggedIn, accountInfo, showWallet } from '../utils/reown.js';
import LoginModal from '../components/modal/login-modal.vue';

const storage = computed(()=> {
    const sg = sessionStorage.getItem('nav') as string
    return JSON.parse(sg)?.value || 0
}) 


const active = ref(storage.value)
const navList = ref([
    {
        title: '首页',
        path: '/',
    }, {
        title: '在线问诊',
        path: '/ai',
    }, {
        title: '中医板块',
        path: '/chinese-medicine',
    }, {
        title: '我的',
        path: '/dashboard',
    },
])

const onNav = (nav: any, index: number) => {
    active.value = index

    sessionStorage.setItem('nav', JSON.stringify({
        value: active.value
    }))

    router.push({
        path: nav.path
    })
}

const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


const LoginModalRef = ref()
const openLoginModal = async () => {
    try {
        const result = await loginWallet();
        console.log('Wallet login result:', result);
    } catch (error) {
        console.error('Failed to login wallet:', error);
    }
}

const showWalletInfo = async () => {
    try {
        await showWallet();
    } catch (error) {
        console.error('Failed to show wallet:', error);
    }
}

</script>

<style lang="css" scoped>

.mobile-bar {
    height: 60px; 
    display: flex; 
    background-color: #02051B; 
    color: #FFF; 
    padding: 0 30px; 
    box-sizing: border-box;
    font-size: 32px;
    align-items: center;
    justify-content: space-between;
}


::v-deep(.nav-btn) {
    background: transparent;
    border: none;
    color: #FFF;
}   

::v-deep(.button-shadow) {
    border: 1px solid rgba(40, 86, 250, 1);
    box-shadow: 0px 4px 11.2px 0px rgba(40, 86, 250, 0.8);
}


::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}

::v-deep(.wallet-info-button) {
    background: #67C23A;
    border: none;
    color: #FFF;
}

::v-deep(.wallet-info-button):hover {
    background: #85CE61;
    color: #FFF;
}


@media (min-width: 750) {
    body {
        display: flex;
        place-items: center;
    }

    #app {
        display: grid;
        grid-template-columns: 1fr 1fr;
        padding: 0 2rem;
    }
}


</style>