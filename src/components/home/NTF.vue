<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 01:38:22
 * @LastEditTime: 2025-08-06 05:21:53
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\home\NTF.vue
 * 
-->
<script setup lang="ts">
import NftModal from '@/components/modal/nft-modal.vue'
import TokenModal from '@/components/modal/token-modal.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()


const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const show = ref(true)
setInterval(() => {
    show.value = false
    nextTick(() => {
        show.value = true
    })
}, 10000)


const NftModalRef = ref()
const TokenModalRef = ref()

// 动画控制状态
const isButtonHovered = ref(false)
const isModalOpen = ref(false)

// TOKEN按钮显示控制（可通过配置或环境变量控制）
const showTokenButton = ref(false) // 设置为false隐藏TOKEN按钮

const onNftModal = () => {
    isModalOpen.value = true
    NftModalRef.value.show()
}

const onTokenModal = () => {
    isModalOpen.value = true
    TokenModalRef.value.show()
}

// 鼠标进入按钮
const onButtonMouseEnter = () => {
    isButtonHovered.value = true
}

// 鼠标离开按钮
const onButtonMouseLeave = () => {
    isButtonHovered.value = false
}

// 对话框关闭事件
const onModalClose = () => {
    isModalOpen.value = false
}

// 计算按钮动画类名
const getButtonAnimationClass = (baseClass) => {
    if (isButtonHovered.value || isModalOpen.value) {
        return 'no-animation' // 添加一个无动画的类，而不是空字符串
    }
    return baseClass
}

</script>


<template>
    <div>
        <div v-if="show">

            <div v-if="isMobile" class="content flex flex-direction justify-between text-white text-center"
                style="height: 100%; padding: 40px 0; box-sizing: border-box;">

                                    <div class="flex flex-direction justify-center align-center animation-aa"
                        style="font-size: 62px; font-weight: bold;  opacity: 0;">
                        <div class="flex" style="">
                            <div>{{ t('智能') }}</div>
                            <div style="color: rgba(40, 86, 250, 1);">{{ t('AI问诊') }}</div>
                            <div>, {{ t('健康咨询') }}</div>
                        </div>

                        <div class="animation-bb" style="margin-bottom: 20px; opacity: 0;">{{ t('触手可及') }}</div>

                        <div class="animation-cc"
                            style=" color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px; width: 55%; opacity: 0;">
                            {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。') }}
                        </div>


                    <div class="flex" style="gap: 20px;">
                        <el-button :class="`ex-button ${getButtonAnimationClass('animation-dd')}`"
                            style="width: 260px; height: 74px; font-size: 28px; border-radius: 50px; opacity: 0;"
                            @click="onNftModal"
                            @mouseenter="onButtonMouseEnter"
                            @mouseleave="onButtonMouseLeave">{{ t('免费锻造NFT') }}</el-button>
                        <el-button v-if="showTokenButton" :class="`ex-button ${getButtonAnimationClass('animation-dd')}`"
                            style="width: 260px; height: 74px; font-size: 28px; border-radius: 50px; opacity: 0;"
                            @click="onTokenModal"
                            @mouseenter="onButtonMouseEnter"
                            @mouseleave="onButtonMouseLeave">{{ t('免费锻造TOKEN') }}</el-button>
                    </div>
                </div>
            </div>


            <div v-else class="content flex flex-direction justify-between text-white"
                style="height: 100%; padding: 40px 0; box-sizing: border-box;">

                <div style="font-size: 62px; font-weight: bold; width: 650px; padding-top: 140px;">
                    <div class="flex animation-a" style="opacity: 0">
                        <div>{{ t('智能') }}</div>
                        <div style="color: rgba(40, 86, 250, 1);">{{ t('AI问诊') }}</div>
                        <div>, {{ t('健康咨询') }}</div>
                    </div>

                    <div class="animation-b" style="margin-bottom: 20px; opacity: 0">{{ t('触手可及') }}</div>

                    <div class="animation-c"
                        style="opacity: 0; color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px;">
                        {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。') }}
                    </div>


                    <div class="flex" style="gap: 20px;">
                        <el-button :class="`ex-button ${getButtonAnimationClass('animation-d')}`"
                            style="width: 260px; height: 74px; font-size: 28px; border-radius: 50px; opacity: 0;"
                            @click="onNftModal"
                            @mouseenter="onButtonMouseEnter"
                            @mouseleave="onButtonMouseLeave">{{ t('免费锻造NFT') }}</el-button>
                        <el-button v-if="showTokenButton" :class="`ex-button ${getButtonAnimationClass('animation-d')}`"
                            style="width: 260px; height: 74px; font-size: 28px; border-radius: 50px; opacity: 0;"
                            @click="onTokenModal"
                            @mouseenter="onButtonMouseEnter"
                            @mouseleave="onButtonMouseLeave">{{ t('免费锻造TOKEN') }}</el-button>
                    </div>
                </div>
            </div>
        </div>
        <NftModal ref="NftModalRef" @close="onModalClose" />
        <TokenModal ref="TokenModalRef" @close="onModalClose" />
    </div>
</template>


<style lang="css" scoped>
::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}

/* 无动画状态下的按钮样式 */
::v-deep(.ex-button.no-animation) {
    opacity: 1 !important; /* 确保按钮可见 */
    animation: none !important; /* 停止所有动画 */
}
</style>