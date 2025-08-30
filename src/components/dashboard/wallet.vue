<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 17:54:24
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\dashboard\wallet.vue
 * 
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%; margin: 0 auto; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center text-white" style="font-size: 28px; font-weight: bold; line-height: 56px;margin-bottom: 10px">
                <div>{{ t('奖励明细') }}</div>
                <div>
                    <el-button round class="ex-button" @click="refreshData" :loading="pageData.loading">
                        {{ t('刷新') }}
                    </el-button>         
                </div>
            </div>

            <div class="flex flex-direction align-center"
                style="height: auto; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" size="large" :height="300" style="width: 100%" v-loading="pageData.loading">
                    <el-table-column :label="t('交易类型')" prop="a" sortable />
                    <el-table-column :label="t('金额')" prop="b" sortable />
                    <el-table-column :label="t('交易时间')" prop="c" sortable />
                    <el-table-column :label="t('货币')" prop="d" sortable />
                    
                    <template #empty>
                        <div style="text-align: center; color: #999; padding: 20px;">
                            {{ pageData.loading ? t('加载中...') : t('暂无交易记录') }}
                        </div>
                    </template>
                </el-table>

                <div class="flex align-center" style="padding-top: 30px;">
                    <div style="font-size: 14px; color: #595959; margin-right: 30px;">{{ t('共') }} {{ pageData.total }} {{ t('条数据') }} </div>

                    <!-- 只有当数据量大于每页大小时才显示分页组件 -->
                    <el-pagination 
                        v-if="pageData.total > pageData.pageSize"
                        background 
                        layout="total, sizes, prev, pager, next" 
                        :total="pageData.total"
                        :current-page="pageData.pageNum"
                        :page-size="pageData.pageSize"
                        :page-sizes="[10, 20, 50]"
                        @current-change="handlePageChange"
                        @size-change="handleSizeChange"
                        :disabled="pageData.loading"
                    />
                </div>
            </div>
        </div>


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center text-white" style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>{{ t('奖励明细') }}</div>
                <!-- <div>
                    <el-button round class="ex-button" @click="refreshData" :loading="pageData.loading">
                        {{ t('刷新') }}
                    </el-button>         
                </div> -->
            </div>

            <div class="flex flex-direction align-center"
                style="height: auto; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%" v-loading="pageData.loading">
                    <!-- <el-table-column :label="t('交易类型')" prop="a" sortable />
                    <el-table-column :label="t('金额')" prop="b" sortable />
                    <el-table-column :label="t('交易时间')" prop="c" sortable />
                    <el-table-column :label="t('货币')" prop="d" sortable /> -->
					
					<el-table-column :label="t('奖励类型')" prop="d" sortable />
                    <el-table-column :label="t('奖励金额')" prop="d" sortable />
                    <el-table-column :label="t('奖励币种')" prop="d" sortable />
                    <el-table-column :label="t('奖励发放时间')" prop="d" sortable />
                    
                    <template #empty>
                        <div style="text-align: center; color: #999; padding: 20px;">
                            {{ pageData.loading ? t('加载中...') : t('暂无交易记录') }}
                        </div>
                    </template>
                </el-table>

                <div class="flex align-center" style="padding-top: 30px;">
                    <div style="font-size: 14px; color: #595959; margin-right: 30px;">{{ t('共') }} {{ pageData.total }} {{ t('条数据') }} </div>

                    <!-- 只有当数据量大于每页大小时才显示分页组件 -->
                    <el-pagination 
                        v-if="pageData.total > pageData.pageSize"
                        background 
                        layout="total, sizes, prev, pager, next" 
                        :total="pageData.total"
                        :current-page="pageData.pageNum"
                        :page-size="pageData.pageSize"
                        :page-sizes="[10, 20, 50]"
                        @current-change="handlePageChange"
                        @size-change="handleSizeChange"
                        :disabled="pageData.loading"
                    />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useUserStore } from '../../store/user.js'
import { getTransactionRecords } from '../../api/payment.js'
import { getUserReward } from '../../api/activity.js'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const userStore = useUserStore()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

// 分页数据
const pageData = reactive({
    pageNum: 1,
    pageSize: 10,
    total: 0,
    loading: false
})

// 表格数据类型定义
interface TableRow {
    a: string
    b: string
    c: string
    d: string
}

// 表格数据
const tableData = ref<TableRow[]>([])

// 获取交易记录
const fetchTransactionRecords = async (retryCount = 0) => {
    if (!userStore.isLoggedIn || !userStore.userId) {
        console.warn('用户未登录，无法获取交易记录')
        return
    }

    try {
        pageData.loading = true
        const queryDto = {
            userId: userStore.userId
        }
        
        const pageQuery = {
            pageNum: pageData.pageNum,
            pageSize: pageData.pageSize,
            orderByColumn: 'createTime',  // 默认按创建时间排序
            isAsc: 'desc'                 // 默认降序，最新的在前
        }
        
        const response = await getUserReward(userStore.userId)
        console.log(response);
        if (response && response.availableActivities) {
            // 转换数据格式以匹配表格列
            tableData.value = response.availableActivities.map((record: any) => ({
                // a: record.transactionType === 'recharge' ? '充值' : 
                //    record.transactionType === 'withdraw' ? '提现' : 
                //    record.transactionType === 'INCOME' ? '收入' : '支出',
                // b: record.amount?.toFixed(2) || '0.00',
                // c: formatDate(record.transactionTime), // 使用 transactionTime 而不是 createTime
                // d: record.currency || 'CNY' // 显示货币类型而不是余额
            }))
            pageData.total = response.total || 0
        } else {
            // 如果响应数据格式不正确，显示空数据
            tableData.value = []
            pageData.total = 0
        }
    } catch (error: unknown) {
        console.error('获取交易记录失败:', error)
        
        // 如果是网络错误且重试次数少于3次，则重试
        if (retryCount < 3 && error instanceof Error && error.message?.includes('网络')) {
            console.log(`重试获取交易记录，第${retryCount + 1}次`)
            setTimeout(() => {
                fetchTransactionRecords(retryCount + 1)
            }, 1000 * (retryCount + 1)) // 递增延迟
            return
        }
        
        // 如果API调用失败，显示空数据
        tableData.value = []
        pageData.total = 0
        
        // 可以在这里添加错误提示
        // ElMessage.error('获取交易记录失败，请稍后重试')
    } finally {
        pageData.loading = false
    }
}

// 格式化日期
const formatDate = (dateString: string | null | undefined): string => {
    if (!dateString) return ''
    try {
        const date = new Date(dateString)
        return date.toLocaleDateString('zh-CN')
    } catch (error) {
        return dateString
    }
}

// 处理分页变化
const handlePageChange = (page: number): void => {
    pageData.pageNum = page
    fetchTransactionRecords()
}

// 处理每页大小变化
const handleSizeChange = (size: number): void => {
    pageData.pageSize = size
    pageData.pageNum = 1 // 重置到第一页
    fetchTransactionRecords()
}

// 刷新数据
const refreshData = (): void => {
    pageData.pageNum = 1 // 重置到第一页
    fetchTransactionRecords()
}

// 组件挂载时获取数据
onMounted(() => {
    fetchTransactionRecords()
})

// 监听用户登录状态变化
watch(() => userStore.isLoggedIn, (newIsLoggedIn, oldIsLoggedIn) => {
    if (!newIsLoggedIn && oldIsLoggedIn) {
        // 用户退出登录，清空数据
        console.log('用户退出登录，清空钱包明细数据')
        tableData.value = []
        pageData.total = 0
        pageData.pageNum = 1
    } else if (newIsLoggedIn && !oldIsLoggedIn) {
        // 用户重新登录，主动查询数据
        console.log('用户重新登录，主动查询钱包明细数据')
        pageData.pageNum = 1
        fetchTransactionRecords()
    }
}, { immediate: false })

// 监听用户ID变化
watch(() => userStore.userId, (newUserId, oldUserId) => {
    if (newUserId && newUserId !== oldUserId) {
        // 用户ID变化（可能是切换账号），重新查询数据
        console.log('用户ID变化，重新查询钱包明细数据')
        pageData.pageNum = 1
        fetchTransactionRecords()
    }
}, { immediate: false })

</script>

<style lang="css" scoped>
::v-deep(.el-table) .el-table__header {
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
}

::v-deep(.el-table) td {
    background-color: transparent !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
    font-size: 12px;
}

::v-deep(.number)  {
    background-color: rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
}

::v-deep(.btn-next) {
    background-color: rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
}

::v-deep(.btn-prev) {
    background-color: rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
}

::v-deep(.is-active) {
    background: rgba(40, 86, 250, 1) !important;
    border: none;
    color: #FFF;
}

/* ::v-deep(.el-table) {
    color: #FFF;
    --el-table-border-color: trasparent;
    background-color: transparent;
}

::v-deep(.el-table) .el-table__header {
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
}

::v-deep(.el-table) .cell {
    font-size: 12px;
}



::v-deep(.el-table) th {
    background-color: transparent;
}

::v-deep(.el-table) tr {
    background-color: transparent !important;

}

::v-deep(.el-table) td {
    background-color: transparent !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
}

::v-deep(.el-table) .el-table__cell {
    border: none;
}


::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}


 */

</style>