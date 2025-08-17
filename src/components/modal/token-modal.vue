<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-06 05:22:12
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\token-modal.vue
 * 
-->
<template>
    <section>
        <el-dialog v-model="visible" title="铸造TOKEN" width="620px" body-class="bodyCls" :before-close="hide">

            <div style="padding: 20px 30px 20px 0; height: auto; overflow: auto;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="top" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :span="24">
                            <el-form-item label="Token名称" prop="name">
                                <el-input v-model="formData.name" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="Token符号" prop="symbol">
                                <el-input v-model="formData.symbol" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="Token描述" prop="description">
                                <el-input v-model="formData.description" placeholder="请输入" type="textarea" :rows="3" resize="none">
                                    
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="图片URL" prop="imageUrl">
                                <el-input v-model="formData.imageUrl" placeholder="请输入" type="textarea" :rows="3" resize="none">
                                    
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="初始供应量" prop="initialSupply">
                                <el-input-number v-model="formData.initialSupply" :min="1" :max="1000000" placeholder="请输入" style="width: 100%" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="小数位数" prop="decimals">
                                <el-input-number v-model="formData.decimals" :min="0" :max="9" placeholder="请输入" style="width: 100%" />
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide" :disabled="isLoading">取消</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="handleConfirm" :loading="isLoading" :disabled="isLoading">
                        {{ isLoading ? '处理中...' : '铸造TOKEN' }}
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </section>

</template>

<script setup lang="ts">

import { requestCreateSPLToken, requestTransferSPLToken } from '@/utils/metaplex.js'
import { getOperationalWalletAddress, getSystemWalletKeyPair } from '@/config/metaplex.js'
import { ElMessage } from 'element-plus'

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const visible = ref(false)
const isLoading = ref(false)

const show = () => {
    visible.value = true
}

const hide = () => {
    visible.value = false
}

const formData = reactive({
    name: 'HealthN AI Token X',
    symbol: 'HNAT',
    description: 'HealthN AI 生态系统代币，用于健康咨询和AI诊断服务',
    imageUrl: 'https://images.pexels.com/photos/5435844/pexels-photo-5435844.jpeg',
    initialSupply: 1000,
    decimals: 6,
})

const rules = ref({
    name: { required: true, message: '请输入Token名称', trigger: 'blur' },
    symbol: { required: true, message: '请输入Token符号', trigger: 'blur' },
    description: { required: true, message: '请输入Token描述', trigger: 'blur' },
    imageUrl: { required: true, message: '请输入图片URL', trigger: 'blur' },
    initialSupply: { required: true, message: '请输入初始供应量', trigger: 'blur' },
    decimals: { required: true, message: '请输入小数位数', trigger: 'blur' },
})

// 处理确认按钮点击
const handleConfirm = async () => {
    let timeoutId: NodeJS.Timeout | null = null
    
    try {
        isLoading.value = true
        
        // 设置超时保护
        const timeoutPromise = new Promise((_, reject) => {
            timeoutId = setTimeout(() => {
                reject(new Error('操作超时，请重试'))
            }, 90000) // 90秒超时，给铸造+确认+等待+转移的时间
        })
        
        // 第一步：铸造SPL Token
        console.log('🚀 开始铸造SPL Token...')
        const createPromise = requestCreateSPLToken({
            name: formData.name,
            symbol: formData.symbol,
            description: formData.description,
            image: formData.imageUrl,
            decimals: formData.decimals,
            initialSupply: formData.initialSupply,
            privateKeyBytes: getSystemWalletKeyPair() as any
        })

        const createResult = await Promise.race([createPromise, timeoutPromise]) as any

        if (!createResult.success) {
            throw new Error(`SPL Token铸造失败: ${createResult.error || '未知错误'}`)
        }

        console.log('✅ SPL Token铸造成功，地址:', createResult.tokenAddress)
        console.log('📋 交易签名:', createResult.signature)
        ElMessage.success('SPL Token铸造成功！等待确认...')
        
        // 第二步：等待并验证SPL Token铸造交易最终确认
        console.log('⏳ 等待SPL Token铸造交易最终确认...')
        
        // 从环境变量获取等待时间配置
        const createWaitTime = import.meta.env.VITE_TOKEN_CREATE_WAIT_TIME || 10000
        const metadataWaitTime = import.meta.env.VITE_TOKEN_METADATA_WAIT_TIME || 5000
        
        // 等待配置的时间让SPL Token铸造交易完全确认
        console.log(`⏳ 等待${createWaitTime/1000}秒钟让SPL Token铸造交易完全确认...`)
        await new Promise(resolve => setTimeout(resolve, createWaitTime))
        
        // 额外等待配置的时间，确保SPL Token元数据和账户完全创建
        console.log(`⏳ 额外等待${metadataWaitTime/1000}秒钟确保SPL Token元数据和账户完全创建...`)
        await new Promise(resolve => setTimeout(resolve, metadataWaitTime))
        
        // 第三步：转移SPL Token到运营钱包
        console.log('🚀 开始转移SPL Token到运营钱包...')
        const operationalWalletAddress = getOperationalWalletAddress()
        
        console.log('📋 新铸造的Token地址:', createResult.tokenAddress)
        console.log('📋 运营钱包地址:', operationalWalletAddress)
        
        const transferPromise = requestTransferSPLToken({
            mintAddress: createResult.tokenAddress,
            toAddress: operationalWalletAddress,
            amount: formData.initialSupply,
            decimals: formData.decimals,
            privateKeyBytes: getSystemWalletKeyPair() as any
        })

        const transferResult = await Promise.race([transferPromise, timeoutPromise]) as any

        if (!transferResult.success) {
            throw new Error(`SPL Token转移失败: ${transferResult.error || '未知错误'}`)
        }

        console.log('✅ SPL Token转移成功')
        ElMessage.success('SPL Token铸造并转移成功！')
        
        // 关闭弹窗
        hide()
        
    } catch (error: any) {
        console.error('❌ SPL Token处理失败:', error)
        
        // 检查是否是超时错误
        if (error.message && error.message.includes('超时')) {
            ElMessage.error('操作超时，请检查网络连接后重试')
        } else {
            ElMessage.error(`SPL Token处理失败: ${error.message || '未知错误'}`)
        }
    } finally {
        // 清除超时定时器
        if (timeoutId) {
            clearTimeout(timeoutId)
        }
        isLoading.value = false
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
    padding: 15px 30px 30px 30px;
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