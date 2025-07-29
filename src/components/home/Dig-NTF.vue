<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:21:42
 * @LastEditTime: 2025-07-27 23:57:48
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\home\Dig-NTF.vue
 * 
-->
<script setup lang="ts">
import bg04 from '@/assets/images/bg04.png'
import { computed } from 'vue'

const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

</script>


<template>
    <div v-if="isMobile" class="flex justify-center align-center text-white" style="height: 100%; box-sizing: border-box;">
        
        <div class="dig-card" style="width: 1320px; height: 720px;">
            <div class="flex flex-direction align-center justify-center" style="font-size: 72px; font-weight: bold; padding: 30px; box-sizing: border-box; height: 100%;">
                <div class="flex" style="margin-bottom: 40px;">
                    <div>数字健康点-NTF</div>
                </div>
                
                <div style="color: #ddd; font-size: 32px; font-weight: normal; width: 740px; text-align: justify; line-height: 64px; margin-bottom: 80px; text-align: center;">
                    依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛。
                </div>

                <div>
                    <el-button class="ex-button" style="width: 420px; height: 108px; font-size: 42px; border-radius: 50px;">铸造</el-button>
                </div>
            </div>
        </div>
    </div>


    <div v-else class="flex justify-center align-center text-white" style="height: 100%; box-sizing: border-box;">
        <div class="dig-card">
            <div class="flex flex-direction align-center justify-center" style="font-size: 46px; font-weight: bold; padding: 30px; box-sizing: border-box; height: 100%;">
                <div class="flex" style="margin-bottom: 20px;">
                    <div>数字健康点-NTF</div>
                </div>
                
                <div style="color: #ddd; font-size: 16px; font-weight: normal; width: 680px; text-align: justify; line-height: 32px; margin-bottom: 80px;">
                    这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述
                </div>

                <div>
                    <el-button class="ex-button" style="width: 280px; height: 74px; font-size: 28px; border-radius: 50px;">铸造</el-button>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="css" scoped>

.dig-card {
    width: 1200px;
    height: 520px;
    background-image: url('@/assets/images/bg05.png');
    background-size: cover;
    background-repeat: no-repeat;

}


::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    color: #FFF;
    border: none;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}

</style>