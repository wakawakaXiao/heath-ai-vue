<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 23:27:17
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\dashboard\chat.vue
 * 
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%; margin: 0 auto; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center" style="font-size: 28px; font-weight: bold; line-height: 56px;">
                <div>历史AI对话记录</div>
                <div>
                    <el-button round class="ex-button" style="width: 108px; height: 40px; font-size: 20px;">查看更多</el-button>
                </div>
            </div>

            <div class="flex align-center"
                style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column label="记录时间" prop="date" width="140px" />
                    <el-table-column label="身体描述" prop="content" />
                    <el-table-column label="操作" width="120px">
                        <template #default="scope">
                            <el-button link @click="handleContinueChat(scope.row)">
                                继续提问
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center" style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>历史AI对话记录</div>
                <div>
                    <el-button round class="ex-button">查看更多</el-button>
                </div>
            </div>

            <div class="flex align-center"
                style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column label="记录时间" prop="date" width="140px" />
                    <el-table-column label="身体描述" prop="content" />
                    <el-table-column label="操作" width="120px">
                        <template #default="scope">
                            <el-button link @click="handleContinueChat(scope.row)">
                                继续提问
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useUserStore } from '@/store/user.js'
import { queryUserChatSessions } from '@/api/llm.js'
import { ElMessage } from 'element-plus'

const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))

// 用户store
const userStore = useUserStore()

// 表格数据，参考ai.vue中的historyList结构
const tableData = ref<Array<{
    date: string;
    content: string;
    sessionId: string;
    createTime: Date | null;
    updateTime: Date | null;
    messageCount: number | null;
    firstMessageId: number | null;
    firstResponseText: string | null;
    firstModelName: string | null;
    firstSource: string | null;
}>>([])

// 查询用户会话列表
const fetchUserChatSessions = async () => {
    if (!userStore.isLoggedIn || !userStore.userId) {
        console.log('用户未登录或无用户ID，跳过会话查询')
        return
    }
    
    try {
        console.log('开始查询用户会话列表，用户ID:', userStore.userId)
        const sessions = await queryUserChatSessions(userStore.userId, 10)
        
        if (sessions && Array.isArray(sessions)) {
            // 转换后端数据格式为前端需要的格式
            tableData.value = sessions.map(session => ({
                date: session.sessionCreateTime ? new Date(session.sessionCreateTime).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }) : '未知',
                content: session.firstPromptText || '无内容',
                sessionId: session.sessionId,
                createTime: session.sessionCreateTime,
                updateTime: session.sessionUpdateTime,
                messageCount: session.messageCount,
                firstMessageId: session.firstMessageId,
                firstResponseText: session.firstResponseText,
                firstModelName: session.firstModelName,
                firstSource: session.firstSource
            }))
            console.log('获取用户会话列表成功，共', tableData.value.length, '条记录')
        } else {
            console.log('用户会话列表为空或格式不正确')
            tableData.value = []
        }
    } catch (error) {
        console.error('获取用户会话列表失败:', error)
        // 不显示错误消息，避免影响用户体验
        tableData.value = []
    }
}

// 继续聊天处理
const handleContinueChat = (session: any) => {
    if (!session.sessionId) {
        ElMessage.warning('会话ID无效')
        return
    }
    
    // 设置当前会话ID
    userStore.aiSessionId = session.sessionId
    
    // 显示成功消息
    ElMessage.success(`已切换到会话: ${session.content.substring(0, 20)}...`)
    
    // 这里可以添加跳转到AI聊天页面的逻辑
    // 例如：router.push('/ai')
}

// 监听用户登录状态变化
watch(
    () => userStore.isLoggedIn,
    (newLoginStatus, oldLoginStatus) => {
        console.log('用户登录状态变化:', oldLoginStatus, '->', newLoginStatus)
        
        if (newLoginStatus && userStore.userId) {
            // 用户登录，获取会话数据
            console.log('用户已登录，开始获取会话数据')
            fetchUserChatSessions()
        } else if (!newLoginStatus) {
            // 用户登出，清空数据
            console.log('用户已登出，清空会话数据')
            tableData.value = []
        }
    },
    { immediate: true } // 立即执行一次，确保初始状态正确
)

// 监听用户ID变化
watch(
    () => userStore.userId,
    (newUserId, oldUserId) => {
        if (newUserId && newUserId !== oldUserId && userStore.isLoggedIn) {
            console.log('用户ID变化，重新获取会话数据:', oldUserId, '->', newUserId)
            fetchUserChatSessions()
        }
    }
)

// 组件挂载时获取数据（如果用户已登录）
onMounted(() => {
    if (userStore.isLoggedIn && userStore.userId) {
        fetchUserChatSessions()
    }
})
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

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

</style>