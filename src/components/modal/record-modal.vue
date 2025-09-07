<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-04 00:22:32
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\modal\record-modal.vue
 * 
-->
<template>
    <section>

        <el-dialog  v-model="visible" :title="t('编辑我的档案')"  :top="isMobile?'30vh':''" :width="isMobile?'90%':''" :before-close="hide">
            <div style="padding: 20px 30px 20px 0;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="top" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :xs="24" :sm="12">
                            <el-form-item :label="t('姓名')" prop="name">
                                <el-input v-model="formData.name" :placeholder="t('请输入姓名')" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item :label="t('身高(cm)')" prop="heightCm">
                                <el-input v-model="formData.heightCm" :placeholder="t('请输入身高')" type="number" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item :label="t('体重(kg)')" prop="weightKg">
                                <el-input v-model="formData.weightKg" :placeholder="t('请输入体重')" type="number" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item :label="t('年龄')" prop="age">
                                <el-input v-model="formData.age" :placeholder="t('请输入年龄')" type="number" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item :label="t('是否有基础病')" prop="hasUnderlyingDisease">
                                <el-select v-model="formData.hasUnderlyingDisease" :placeholder="t('请选择')" style="width: 100%" popper-class="base-dropdown">
                                    <el-option :label="t('否')" value="0" />
                                    <el-option :label="t('是')" value="1" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" >
                            <el-form-item :label="t('基础病描述')" prop="underlyingDisease">
                                <el-input v-model="formData.underlyingDisease" :placeholder="t('请输入基础病描述')" type="textarea" :rows="4" resize="none" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item :label="t('其他描述')" prop="otherDescription">
                                <el-input v-model="formData.otherDescription" :placeholder="t('请输入其他描述')" type="textarea" :rows="4" resize="none" />
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide">{{t('取消')}}</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="submitForm" :loading="submitting">
                        {{t('确定')}}
                    </el-button>
                </div>
            </template>
        </el-dialog>


        <!-- <el-dialog v-else v-model="visible" title="编辑我的档案" :before-close="hide">

            <div style="padding: 20px 30px 20px 0;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="left" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :xs="24" :sm="12">
                            <el-form-item label="姓名" prop="name">
                                <el-input v-model="formData.name" placeholder="请输入姓名" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="身高(cm)" prop="heightCm">
                                <el-input v-model="formData.heightCm" placeholder="请输入身高" type="number" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="体重(kg)" prop="weightKg">
                                <el-input v-model="formData.weightKg" placeholder="请输入体重" type="number" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="年龄" prop="age">
                                <el-input v-model="formData.age" placeholder="请输入年龄" type="number" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="是否有基础病" prop="hasUnderlyingDisease">
                                <el-select v-model="formData.hasUnderlyingDisease" placeholder="请选择" style="width: 100%">
                                    <el-option label="否" value="0" />
                                    <el-option label="是" value="1" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="基础病描述" prop="underlyingDisease">
                                <el-input v-model="formData.underlyingDisease" placeholder="请输入基础病描述" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="其他描述" prop="otherDescription">
                                <el-input v-model="formData.otherDescription" placeholder="请输入其他描述" type="textarea" :rows="4" resize="none" />
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide">取消</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="submitForm" :loading="submitting">
                        确定
                    </el-button>
                </div>
            </template>
        </el-dialog> -->
    </section>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { updatePatientProfile } from '@/api/medical.js'
import { useUserStore } from '@/store/user.js'

import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const userStore = useUserStore()
const emit = defineEmits(['profile-updated'])

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const visible = ref(false)
const submitting = ref(false)

// 表单数据
const formData = reactive({
    id: null,
    userId: null,
    name: '',
    heightCm: '',
    weightKg: '',
    age: '',
    hasUnderlyingDisease: '0',
    underlyingDisease: '',
    otherDescription: '',
    // 其他字段
    patientCode: '',
    patientType: '',
    insuranceInfo: '',
    emergencyContactRelationship: '',
    preferredLanguage: '',
    communicationPreference: '',
    medicalAlert: '',
    dietaryRestrictions: '',
    mobilityIssues: '',
    visionHearing: '',
    status: '1'
})

// 表单验证规则
const rules = ref({
    name: { required: true, message: t('请输入姓名'), trigger: 'blur' },
    heightCm: { 
        required: false, 
        validator: (rule, value, callback) => {
            if (value === '' || value === null || value === undefined) {
                callback()
            } else if (isNaN(Number(value)) || Number(value) <= 0) {
                callback(new Error(t('身高必须为正数')))
            } else {
                callback()
            }
        }, 
        trigger: 'blur' 
    },
    weightKg: { 
        required: false, 
        validator: (rule, value, callback) => {
            if (value === '' || value === null || value === undefined) {
                callback()
            } else if (isNaN(Number(value)) || Number(value) <= 0) {
                callback(new Error(t('体重必须为正数')))
            } else {
                callback()
            }
        }, 
        trigger: 'blur' 
    },
    age: { 
        required: false, 
        validator: (rule, value, callback) => {
            if (value === '' || value === null || value === undefined) {
                callback()
            } else if (isNaN(Number(value)) || Number(value) <= 0 || Number(value) > 150) {
                callback(new Error(t('年龄必须为1-150之间的正数')))
            } else {
                callback()
            }
        }, 
        trigger: 'blur' 
    },
    hasUnderlyingDisease: { required: true, message: t('请选择是否有基础病'), trigger: 'change' }
})

// 显示弹窗并加载数据
const show = (profileData: any = null) => {
    visible.value = true
    
    if (profileData) {
        // 编辑现有档案 - 使用传入的数据（包含id），但确保userId正确
        Object.assign(formData, {
            id: profileData.id,
            userId: userStore.userId, // 始终使用当前登录用户的ID
            name: profileData.name || '',
            heightCm: profileData.heightCm ? String(profileData.heightCm) : '',
            weightKg: profileData.weightKg ? String(profileData.weightKg) : '',
            age: profileData.age ? String(profileData.age) : '',
            hasUnderlyingDisease: profileData.hasUnderlyingDisease || '0',
            underlyingDisease: profileData.underlyingDisease || '',
            otherDescription: profileData.otherDescription || ''
        })
    } else {
        // 新建档案 - 这种情况应该很少见，因为record.vue已经获取了档案
        Object.assign(formData, {
            id: null,
            userId: userStore.userId,
            name: '',
            heightCm: '',
            weightKg: '',
            age: '',
            hasUnderlyingDisease: '0',
            underlyingDisease: '',
            otherDescription: '',
            // 设置默认值
            patientCode: `P${Date.now()}`, // 生成临时患者编号
            status: '1' // 默认状态为有效
        })
    }
}

const hide = () => {
    visible.value = false
    // 重置表单
    Object.assign(formData, {
        id: null,
        userId: null,
        name: '',
        heightCm: '',
        weightKg: '',
        age: '',
        hasUnderlyingDisease: '0',
        underlyingDisease: '',
        otherDescription: '',
        // 重置其他字段
        patientCode: '',
        patientType: '',
        insuranceInfo: '',
        emergencyContactRelationship: '',
        preferredLanguage: '',
        communicationPreference: '',
        medicalAlert: '',
        dietaryRestrictions: '',
        mobilityIssues: '',
        visionHearing: '',
        status: '1'
    })
}

// 提交表单
const submitForm = async () => {
    try {
        submitting.value = true
        
        // 验证必填字段
        if (!formData.name || formData.name.trim() === '') {
            ElMessage.error(t('请输入姓名'))
            return
        }
        
        if (!formData.userId) {
            ElMessage.error(t('用户ID不能为空'))
            return
        }
        
        // 验证数字字段
        if (formData.heightCm && formData.heightCm !== '') {
            const height = Number(formData.heightCm)
            if (isNaN(height) || height <= 50 || height > 300) {
                ElMessage.error(t('身高必须在50-300cm之间'))
                return
            }
        }
        
        if (formData.weightKg && formData.weightKg !== '') {
            const weight = Number(formData.weightKg)
            if (isNaN(weight) || weight <= 10 || weight > 500) {
                ElMessage.error(t('体重必须在10-500kg之间'))
                return
            }
        }
        
        if (formData.age && formData.age !== '') {
            const age = Number(formData.age)
            if (isNaN(age) || age <= 1 || age > 150) {
                ElMessage.error(t('年龄必须在1-150岁之间'))
                return
            }
        }
        
                 // 准备提交数据
         const submitData: any = {
             id: formData.id, // 现在应该有正确的id了
             userId: userStore.userId, // 始终使用当前登录用户的ID
             name: formData.name,
            heightCm: formData.heightCm && formData.heightCm !== '' ? Number(formData.heightCm) : null,
            weightKg: formData.weightKg && formData.weightKg !== '' ? Number(formData.weightKg) : null,
            age: formData.age && formData.age !== '' ? Number(formData.age) : null,
            hasUnderlyingDisease: formData.hasUnderlyingDisease,
            underlyingDisease: formData.underlyingDisease,
            otherDescription: formData.otherDescription,
                         // 设置其他可能需要的字段默认值
             patientCode: formData.patientCode || `P${Date.now()}`, // 生成患者编号
             patientType: formData.patientType || '1', // 默认患者类型
             insuranceInfo: formData.insuranceInfo || '',
             emergencyContactRelationship: formData.emergencyContactRelationship || '',
             preferredLanguage: formData.preferredLanguage || 'zh-CN',
             communicationPreference: formData.communicationPreference || '1',
             medicalAlert: formData.medicalAlert || '',
             dietaryRestrictions: formData.dietaryRestrictions || '',
             mobilityIssues: formData.mobilityIssues || '',
             visionHearing: formData.visionHearing || '',
             status: formData.status || '1' // 默认状态为1（有效）
        }
        
        // 打印提交的数据用于调试
        console.log('准备提交的数据:', submitData)
        console.log('用户ID类型:', typeof submitData.userId, '值:', submitData.userId)
        console.log('档案ID类型:', typeof submitData.id, '值:', submitData.id)
        
        // 调用API更新档案
        const result = await updatePatientProfile(submitData)
        
        ElMessage.success(t('档案更新成功'))
        hide()
        
        // 通知父组件档案已更新
        emit('profile-updated')
        
         } catch (error: any) {
         console.error('更新档案失败:', error)
         
         // 获取更详细的错误信息
         let errorMessage = t('更新档案失败')
         
         // 检查 error.data 中的错误信息
         if (error.data && error.data.msg) {
             errorMessage = error.data.msg
         } else if (error.data && error.data.message) {
             errorMessage = error.data.message
         } else if (error.message) {
             errorMessage = error.message
         } else if (error.response && error.response.data && error.response.data.msg) {
             errorMessage = error.response.data.msg
         }
         
         ElMessage.error(errorMessage)
         
         // 打印详细的错误信息用于调试
         console.log('详细错误信息:', {
             error: error,
             errorData: error.data,
             errorResponse: error.response
         })
         
         // 如果是新建档案失败，可能需要特殊处理
         if (error.data && error.data.code === 500) {
             console.log('后端返回500错误，可能是新建档案时的业务逻辑问题')
         }
     } finally {
        submitting.value = false
    }
}

defineExpose({
    show, hide
})
</script>


<style lang="css" scoped>
::v-deep(.el-dialog) {
    background-color: #111120;
    border-radius: 25px;
    padding: 15px 30px 25px 30px;
}

::v-deep(.el-dialog__title) {
    font-size: 20px;
}

::v-deep(.el-dialog__close) {
    font-size: 24px;
}

::v-deep(.el-dialog__title),
::v-deep(.el-dialog__body) {
    color: #FFF;
}

::v-deep(.el-form-item__label),
::v-deep(.el-input__inner) {
    color: #ABAFBC;
}

::v-deep(.el-checkbox__label) {
    color: #ABAFBC;
}
</style>