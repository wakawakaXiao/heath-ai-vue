<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-06 05:22:12
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\nft-modal.vue
 * 
-->
<template>
    <section>
        <el-dialog v-model="visible" title="锻造NFT" width="620px" body-class="bodyCls" :before-close="hide">

            <div style="padding: 20px 30px 20px 0; height: auto; overflow: auto;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="top" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :span="24">
                            <el-form-item label="NFT名称" prop="name">
                                <el-input v-model="formData.name" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="NFT描述" prop="description">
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
                            <el-form-item label="属性(JSON格式)" prop="attributes">
                                <el-input v-model="formData.attributes" placeholder="请输入" type="textarea" :rows="3" resize="none">
                                    
                                </el-input>
                            </el-form-item>
                        </el-col>
                    </el-row>
                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide" :disabled="isLoading">取消</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="handleConfirm" :loading="isLoading" :disabled="isLoading">
                        {{ isLoading ? '转移中...' : '转移NFT' }}
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </section>

</template>

<script setup lang="ts">

import { requestTransferNFT } from '@/utils/metaplex.js'
import { getOperationalWalletAddress, getWalletPrivateKey, getDefaultNFTAddress } from '@/config/metaplex.js'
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
    name: 'HealthN AI 诊断报告',
    description: '基于人工智能的健康诊断报告 NFT，记录您的健康数据和诊断结果',
    imageUrl: 'http://56.155.135.199/images/1560ae53f855fa7e5bfb1d5a46b34d8a.png',
    attributes: '',
})

const rules = ref({
    name: { required: true, message: '', trigger: 'blur' },
    description: { required: true, message: '', trigger: 'blur' },
    imageUrl: { required: true, message: '', trigger: 'blur' },
    attributes: { required: false, message: '', trigger: 'blur' },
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
            }, 15000) // 15秒超时，给后端6秒+重试时间+确认时间
        })
        
        // 使用默认NFT地址和运营钱包地址进行转移
        console.log('🚀 开始转移NFT到运营钱包...')
        const defaultNftAddress = getDefaultNFTAddress()
        const operationalWalletAddress = getOperationalWalletAddress()
        
        console.log('📋 默认NFT地址:', defaultNftAddress)
        console.log('📋 运营钱包地址:', operationalWalletAddress)
        
        const transferPromise = requestTransferNFT({
            nftMintAddress: defaultNftAddress,
            toAddress: operationalWalletAddress,
            privateKeyBytes: getWalletPrivateKey() as any
        })

        const transferResult = await Promise.race([transferPromise, timeoutPromise]) as any

        if (!transferResult.success) {
            throw new Error('NFT转移失败')
        }

        console.log('✅ NFT转移成功')
        ElMessage.success('NFT转移成功！')
        
        // 关闭弹窗
        hide()
        
    } catch (error: any) {
        console.error('❌ NFT转移失败:', error)
        
        // 检查是否是超时错误
        if (error.message && error.message.includes('超时')) {
            ElMessage.error('操作超时，请检查网络连接后重试')
        } else {
            ElMessage.error(`NFT转移失败: ${error.message || '未知错误'}`)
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