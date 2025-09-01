<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 09:50:10
 * @LastEditTime: 2025-08-03 18:04:46
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\pages\dashboard.vue
 *
-->
<template>
    <section>

        <div class="bg1" style="padding-top: 100px;">
            <div class="content flex flex-direction justify-between text-white">
                <!-- 档案 -->
                <div style="margin-bottom: 50px;">
                    <Record />
                </div>
                <!-- 图表 -->
                <div style="margin-bottom: 50px;">
                    <Trends />
                </div>
                <!-- 档案管理 -->
                <div style="margin-bottom: 50px;">
                    <History />
                </div>
                <!-- 对话记录 -->
                <div style="margin-bottom: 50px;">
                    <Chat />
                </div>
                <!-- 日历 -->
                <div style="margin-bottom: 50px;">
                    <Calendar />
                </div>
                <!-- 钱包 -->
                <div style="margin-bottom: 50px;">
                    <Wallet />
                </div>
            </div>
        </div>

       <!-- <div :style="{ height: isMobile ? '560px' : '360px' }">
            <Footer />
        </div> -->
    </section>
</template>

<script setup lang="ts">

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


</script>


<style lang="css" scoped>
.bg1 {
    background-image: url('@/assets/images/dashboard/img12.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
}
</style>
