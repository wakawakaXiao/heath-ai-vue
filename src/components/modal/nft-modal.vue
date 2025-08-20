<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-20 01:58:18
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\nft-modal.vue
 * 
-->
<template>
    <section>

        <div :class="['cu-modal', visible ? 'show' : '']" style="width: 100%; margin: 0 auto;">
            <div class="cu-dialog" style="background-color: transparent; width: 100%;">

                <div style="width: 1300px; height: 540px; color: #FFF; display: flex; margin: 0 auto;">

                    <div style="width: 396px; height: 100%; background-color: #3666C0; display: flex; flex-direction: column; align-items: center; padding: 30px; box-sizing: border-box;">

                        <div style="width: 354px;height: 243px;background: #5D95FF;border-radius: 10px; margin-bottom: 30px; display: flex; flex-direction: column; align-items: center;">

                            <div style="flex: 1.5; display: flex; align-items: center;">
                                <el-icon :size="68"><Picture /></el-icon>
                            </div>
                            
                            <div style="flex: 1;">
                                <div style="font-size: 22px;">上传图片</div>
                                <div style="font-size: 16px; color: #eee;">图片可被压缩</div>
                            </div>
                        </div>

                        <div>IJSDFHOSDN</div>
                        <div style="font-size: 14px; margin-bottom: 30px; color: #eee;">NFT名称</div>

                        <div style="font-size: 14px; line-height: 24px;">
                            描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案描述文案
                        </div>
                    </div>


                    <div style="flex: 1; margin-left: 20px; text-align: left;">
                        <div style="width: 849px; height: 367px; background-color: #3666C0; margin-bottom: 20px; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-around;">
                            <div style="font-size: 28px;">您将获得</div>

                            <div style="width: 100%; height: 74px; background-color: #0D3E71; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; padding: 0 20px; box-sizing: border-box;">
                                <div style="font-size: 20px;">预估gas费用</div>
                                <div style="font-size: 36px;">$0.09
                                    <span style="font-size: 14px;">scl</span>
                                </div>

                                <el-button style="width: 168px; height: 40px; background-color: #5D95FF; color: #FFF; font-size: 18px; border: none;">
                                    减免gas费用
                                </el-button>
                            </div>

                            <div>
                                <el-button style="width: 100%; height: 60px; background-image: linear-gradient( 180deg, #029AFF 0%, #0B3CFF 100%);; color: #FFF; font-size: 26px; border-radius: 30px; border: none;" @click="visible = false">
                                    立即铸造
                                </el-button>
                            </div>
                        </div>

                        <div style="width: 849px; height: 153px; background-color: #3666C0; font-size: 16px; padding: 20px; box-sizing: border-box;">
                            <div style="font-size: 18px;">说明</div>
                            <ol>
                                <li>说明文案说明文案说明文案说明文案说明</li>
                                <li>说明文案说明文案说明文案说明文案说明</li>
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </div>




        <!-- <el-dialog v-model="visible" title="锻造NFT" width="620px" body-class="bodyCls" :before-close="hide" @close="hide">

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
                        {{ isLoading ? '处理中...' : '铸造NFT' }}
                    </el-button>
                </div>
            </template>
</el-dialog> -->
    </section>
</template>

<script setup lang="ts">

import { requestCreateNFT, requestTransferNFT, requestGetTransactionStatus } from '@/utils/metaplex.js'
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

// 定义emit
const emit = defineEmits(['close'])

const hide = () => {
    visible.value = false
    // 触发close事件
    emit('close')
}

const formData = reactive({
    name: 'HealthN AI 诊断报告',
    description: '基于人工智能的健康诊断报告 NFT，记录您的健康数据和诊断结果',
    imageUrl: 'https://images.pexels.com/photos/7567436/pexels-photo-7567436.jpeg',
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
            }, 90000) // 90秒超时，给铸造+确认+等待+转移的时间
        })

        // 第一步：铸造NFT
        console.log('🚀 开始铸造NFT...')
        const createPromise = requestCreateNFT({
            name: formData.name,
            description: formData.description,
            image: formData.imageUrl,
            attributes: formData.attributes ? JSON.parse(formData.attributes) : [],
            privateKeyBytes: getSystemWalletKeyPair() as any
        })

        const createResult = await Promise.race([createPromise, timeoutPromise]) as any

        if (!createResult.success) {
            throw new Error(`NFT铸造失败: ${createResult.error || '未知错误'}`)
        }

        console.log('✅ NFT铸造成功，地址:', createResult.nftMintAddress)
        console.log('📋 交易签名:', createResult.signature)
        ElMessage.success('NFT铸造成功！等待确认...')

        // 第二步：等待并验证NFT铸造交易最终确认
        console.log('⏳ 等待NFT铸造交易最终确认...')

        // 等待5秒钟让交易开始确认
        console.log('⏳ 等待5秒钟让NFT铸造交易开始确认...')
        await new Promise(resolve => setTimeout(resolve, 5000))

        // 验证交易状态，确保NFT最终确认
        let isFinalized = false
        let retryCount = 0
        const maxRetries = 20 // 最多重试20次，每次间隔3秒

        while (!isFinalized && retryCount < maxRetries) {
            try {
                console.log(`🔍 第${retryCount + 1}次检查NFT最终确认状态...`)

                // 使用requestGetTransactionStatus查询交易状态
                const statusResult = await requestGetTransactionStatus({
                    signature: createResult.signature,
                    commitment: 'finalized'
                })

                if (statusResult.success && statusResult.finalized) {
                    isFinalized = true
                    console.log('✅ NFT铸造交易已最终确认')
                    console.log('📋 最终确认详情:', {
                        slot: statusResult.slot,
                        blockTime: statusResult.blockTime,
                        confirmations: statusResult.confirmations,
                        confirmationStatus: statusResult.confirmationStatus
                    })
                    break
                } else {
                    console.log('⏳ NFT铸造交易尚未最终确认，继续等待...')
                    if (statusResult.error) {
                        console.log('⚠️ 查询错误:', statusResult.error)
                    }
                    retryCount++
                    if (retryCount < maxRetries) {
                        await new Promise(resolve => setTimeout(resolve, 3000)) // 等待3秒后重试
                    }
                }
            } catch (statusError) {
                console.log('⚠️ 检查交易状态时出错，继续等待...', statusError)
                retryCount++
                if (retryCount < maxRetries) {
                    await new Promise(resolve => setTimeout(resolve, 3000))
                }
            }
        }

        if (!isFinalized) {
            console.log('⚠️ NFT最终确认超时，但继续尝试转移...')
        }

        // 额外等待3秒钟，确保NFT元数据完全创建
        console.log('⏳ 额外等待3秒钟确保NFT元数据完全创建...')
        await new Promise(resolve => setTimeout(resolve, 3000))

        // 第三步：转移NFT到运营钱包
        console.log('🚀 开始转移NFT到运营钱包...')
        const operationalWalletAddress = getOperationalWalletAddress()

        console.log('📋 新铸造的NFT地址:', createResult.nftMintAddress)
        console.log('📋 运营钱包地址:', operationalWalletAddress)

        const transferPromise = requestTransferNFT({
            nftMintAddress: createResult.nftMintAddress,
            toAddress: operationalWalletAddress,
            privateKeyBytes: getSystemWalletKeyPair() as any
        })

        const transferResult = await Promise.race([transferPromise, timeoutPromise]) as any

        if (!transferResult.success) {
            throw new Error(`NFT转移失败: ${transferResult.error || '未知错误'}`)
        }

        console.log('✅ NFT转移成功')
        ElMessage.success('NFT铸造并转移成功！')

        // 关闭弹窗
        hide()

    } catch (error: any) {
        console.error('❌ NFT处理失败:', error)

        // 检查是否是超时错误
        if (error.message && error.message.includes('超时')) {
            ElMessage.error('操作超时，请检查网络连接后重试')
        } else {
            ElMessage.error(`NFT处理失败: ${error.message || '未知错误'}`)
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