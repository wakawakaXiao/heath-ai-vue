<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 23:26:06
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\dashboard\record.vue
 * 
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%;  display: flex; flex-direction: column; margin: 0 auto;">

            <div class="flex justify-between align-center text-white"
                style="font-size: 28px; font-weight: bold; line-height: 56px;margin-bottom: 10px;">
                <div>{{ t('我的档案') }}</div>
                <div>
                    <el-button round class="ex-button" style="width: 108px; height: 40px; font-size: 20px;" @click="openRecordModal">{{ t('编辑') }}</el-button>
                </div>
            </div>

            <div class="flex flex-direction align-center"
                style="height: auto; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <!-- 头像 -->
                <div class="flex-sub flex flex-direction justify-around align-center"
                    style="height: 100%; padding: 20px 0;">
                    <div style="position: relative;">
                        <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
                            style="width: 128px; height: 128px;"></el-avatar>
                        <div style="position: absolute; top: -4px; right: 0px;transform: rotate(45deg);">
                            <img src="@/assets/images/dashboard/img01.png" :width="32" :height="28" alt="">
                        </div>
                    </div>

                    <div style="font-size: 28px; margin-top: 30px;">{{ patientProfile?.name || t('未设置姓名') }}</div>
                </div>

                <!-- 数值 -->
                <div class="flex" style="width: 100%; height: 140px;">
                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            >
                            <div style="font-size: 20px; color: #989AA9;">{{ t('身高') }}</div>
                            <div style="font-size: 22px; color: #F8FBFB;">{{ patientProfile?.heightCm || '--' }} {{ t('cm') }}</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">{{ t('体重') }}</div>
                            <div style="font-size: 22px; color: #F8FBFB;">{{ patientProfile?.weightKg || '--' }} {{ t('kg') }}</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">{{ t('年龄') }}</div>
                            <div style="font-size: 22px; color: #F8FBFB;">{{ patientProfile?.age || '--' }} {{ t('岁') }}</div>
                        </div>
                    </div>
                </div>
                
                <div class="flex" style="width: 100%; height: 140px;">
                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            >
                            <div style="font-size: 20px; color: #989AA9; ">{{ t('是否有基础病') }}</div>
                            <div style="font-size: 22px; color: #F8FBFB;">{{ patientProfile?.hasUnderlyingDisease === '1' ? t('是') : t('否') }}</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">{{ t('基础病') }}</div>
                            <div style="font-size: 22px; color: #F8FBFB;">{{ patientProfile?.underlyingDisease || t('无') }}</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">{{ t('其他描述') }}</div>
                            <div style="font-size: 22px; color: #F8FBFB;">{{ patientProfile?.otherDescription || t('无') }}</div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>

        
        <div v-else style="width: 100%; display: flex; flex-direction: column; ">

            <div class="flex justify-between align-center text-white"
                style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>{{ t('我的档案') }}</div>
                <div>
                    <el-button round class="ex-button" style="width: 86px;" @click="openRecordModal">{{ t('编辑') }}</el-button>
                </div>
            </div>

            <div class="flex align-center"
                style="height: 156px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <!-- 头像 -->
                <div class="flex-sub flex flex-direction justify-around align-center"
                    style="height: 100%; padding: 0 20px;">
                    <div style="position: relative;">
                        <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
                            style="width: 64px; height: 64px;"></el-avatar>
                        <div style="position: absolute; top: -10px; right: -6px;transform: rotate(45deg);">
                            <img src="@/assets/images/dashboard/img01.png" :width="24" :height="20" alt="">
                        </div>
                    </div>

                    <div style="font-size: 14px;">{{ patientProfile?.name || t('未设置姓名') }}</div>
                </div>

                <!-- 数值 -->
                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">{{ t('身高') }}</div>
                        <div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.heightCm || '--' }} {{ t('cm') }}</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">{{ t('体重') }}</div>
                        <div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.weightKg || '--' }} {{ t('kg') }}</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">{{ t('年龄') }}</div>
                        <div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.age || '--' }} {{ t('岁') }}</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">{{ t('是否有基础病') }}</div>
                        <div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.hasUnderlyingDisease === '1' ? t('是') : t('no') }}</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">{{ t('基础病') }}</div>
                        <div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.underlyingDisease || t('无') }}</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">{{ t('其他描述') }}</div>
                        <div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.otherDescription || t('无') }}</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 弹窗 -->
        <RecordModal ref="RecordModalRef" @profile-updated="loadPatientProfile" />
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { getPatientProfile } from '@/api/medical.js'
import { useUserStore } from '@/store/user.js'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const userStore = useUserStore()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const RecordModalRef = ref()
const patientProfile = ref<any>(null)
const loading = ref(false)

// 获取患者档案
const loadPatientProfile = async () => {
    if (!userStore.userId) {
        console.warn('用户未登录，无法获取档案')
        return
    }
    
    try {
        loading.value = true
        // console.log('开始获取患者档案，用户ID:', userStore.userId)
        
        const data = await getPatientProfile(userStore.userId)
        // console.log('API返回的原始数据:', data)
        
        // 检查数据是否为空或undefined
        if (data && Object.keys(data).length > 0) {
            patientProfile.value = data
            // console.log('设置患者档案数据成功:', patientProfile.value)
        } else {
            // console.log('API返回空数据，设置为null')
            patientProfile.value = null
        }
    } catch (error) {
        console.error('获取患者档案失败:', error)
        // 如果档案不存在，设置为null
        patientProfile.value = null
    } finally {
        loading.value = false
    }
}

const openRecordModal = () => {
    if (!userStore.userId) {
        ElMessage.warning('请先登录')
        return
    }
    
    // 确保使用正确的用户ID，而不是档案数据中可能错误的userId
    const profileDataToSend = patientProfile.value ? {
        ...patientProfile.value,
        userId: userStore.userId  // 强制使用当前登录用户的ID
    } : null
    
    // 传递修正后的档案数据到弹窗
    RecordModalRef.value.show(profileDataToSend)
}

// 组件挂载时获取档案
onMounted(() => {
    loadPatientProfile()
})

// 监听用户登录状态变化
watch(() => userStore.userId, (newUserId) => {
    if (newUserId) {
        loadPatientProfile()
    } else {
        patientProfile.value = null
    }
})
</script>


<style lang="css" scoped>

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}
</style>