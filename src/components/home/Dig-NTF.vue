<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:21:42
 * @LastEditTime: 2025-08-21 23:45:43
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\home\Dig-NTF.vue
 * 
-->
<script setup lang="ts">
import bg04 from '@/assets/images/bg04.png'
import { computed, ref } from 'vue'
import NftModal from '@/components/modal/nft-modal.vue'
import { useI18n } from 'vue-i18n'
import router from '@/router'
const { t } = useI18n()

const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

// NFT模态框引用
const nftModalRef = ref()

// 显示NFT模态框
const showNftModal = () => {
    nftModalRef.value?.show()
	router.push({
	    path: '/forge-nft'
	})
}

</script>


<template>
            <div v-if="isMobile" class="flex justify-center align-center text-white" style="height: 100%; box-sizing: border-box;">
            <div class="dig-card-mb">
                <div class="flex flex-direction align-center justify-center" style="font-size: 46px; font-weight: bold; padding: 30px; box-sizing: border-box; height: 100%;">
                    <div class="flex" style="margin-bottom: 20px;">
                        <div>{{ t('数字健康点-NTF') }}</div>
                    </div>
                    
                    <div style="color: #ddd; font-size: 16px; font-weight: normal; width: 60%; text-align: center; line-height: 32px; margin-bottom: 80px;">
                        {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛。') }}
                    </div>

                    <div>
                        <el-button class="ex-button" style="width: 220px; height: 60px; font-size: 28px; border-radius: 50px;" @click="showNftModal">{{ t('铸造') }}</el-button>
                    </div>
                </div>
            </div>
        </div>


            <div v-else class="flex justify-center align-center text-white" style="height: 100%; box-sizing: border-box;">
            <div class="dig-card">
                <div class="flex flex-direction align-center justify-center" style="font-size: 46px; font-weight: bold; padding: 30px; box-sizing: border-box; height: 100%;">
                    <div class="flex" style="margin-bottom: 20px;">
                        <div>{{ t('数字健康点-NTF') }}</div>
                    </div>
                    
                    <div style="color: #ddd; font-size: 16px; font-weight: normal; width: 680px; text-align: justify; line-height: 32px; margin-bottom: 80px;">
                        {{ t('这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述这是对数字健康-NFT的描述') }}
                    </div>

                    <div>
                        <el-button class="ex-button" style="width: 280px; height: 74px; font-size: 28px; border-radius: 50px;" @click="showNftModal">{{ t('铸造') }}</el-button>
                    </div>
                </div>
            </div>
        </div>

    <!-- NFT模态框 -->
    <!-- <NftModal ref="nftModalRef" /> -->
</template>


<style lang="css" scoped>

.dig-card {
    width: 1200px;
    height: 520px;
    background-image: url('@/assets/images/bg05.png');
    background-size: cover;
    background-repeat: no-repeat;

}

.dig-card-mb {
    width: 90%;
    height: 420px;
    background-image: url('@/assets/images/bg05.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-position: center;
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