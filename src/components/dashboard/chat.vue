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
            <div class="flex justify-between align-center text-white" style="font-size: 28px; font-weight: bold; line-height: 56px;margin-bottom: 10px;">
                <div>{{ t('历史AI对话记录') }}</div>
                <!-- <div>
                    <el-button round class="ex-button" style="width: 108px; height: 40px; font-size: 20px;">{{ t('查看更多') }}</el-button>
                </div> -->
            </div>

            <div class="flex align-center"
                style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column :label="t('记录时间')" prop="date" width="140px" />
                    <el-table-column :label="t('身体描述')" prop="content" >
                        <template #default="scope">
                            <div v-html="scope.row.content.text"></div>
                        </template>
                    </el-table-column>
                    <el-table-column :label="t('操作')" width="120px">
                        <template #default="scope">
                            <el-button link @click="handleContinueChat(scope.row)">
                                {{ t('继续提问') }}
                            </el-button>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center text-white" style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>{{ t('历史AI对话记录') }}</div>
                <!-- <div>
                    <el-button round class="ex-button">{{ t('查看更多') }}</el-button>
                </div> -->
            </div>

            <div class="flex align-center"
                style="height: 340px;border-radius: 15px;  box-sizing: border-box; ">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column :label="t('记录时间')" align="center" prop="date" width="240px" />
                    <el-table-column  align="center" width="240px" />
                    <el-table-column :label="t('身体描述')" prop="content" >
                        <template #default="scope">
                            <div v-html="scope.row.content.text"></div>
                        </template>
                    </el-table-column>
                    <el-table-column :label="t('操作')"  align="center" width="120px">
                        <template #default="scope">
                            <el-button link @click="handleContinueChat(scope.row)">
                                {{ t('继续提问') }}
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
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user.js'
import { queryUserChatSessions, queryUserChatMessageList } from '@/api/llm.js'
import { ElMessage } from 'element-plus'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))

// 用户store
const userStore = useUserStore()

// 路由实例
const router = useRouter()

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
                content: JSON.parse(session.firstPromptText) || { text: '无内容'},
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
const handleContinueChat = async (session: any) => {
    if (!session.sessionId) {
        ElMessage.warning('会话ID无效')
        return
    }

    if (!userStore.userInfo.userId) {
        ElMessage.warning('用户ID无效，请重新登录')
        return
    }

    try {
        // 显示加载状态
        ElMessage.info('正在加载历史聊天记录...')

        // 获取该会话的历史聊天记录
        const response = await queryUserChatMessageList(
            userStore.userInfo.userId,
            session.sessionId,
            50 // 获取最近50条消息
        )

        // 处理服务端返回的数据结构 - 响应拦截器已经处理过R对象
        const chatMessages = response || []

        if (chatMessages && chatMessages.length > 0) {
            // 转换聊天记录格式
            const formattedMessages: any[] = []

            chatMessages.forEach((msg: any) => {
                // 如果有用户输入，添加用户消息
                if (msg.promptText) {
                    let imgs:any = []
                    let msgBody = JSON.parse(msg.promptText)
                    if (msgBody.images && msgBody.images.length > 0) {
                        msgBody.images.forEach((img: any) => {
                            imgs.push({
                                type:'',
                                url: img,
                            })
                        })
                    }
                    formattedMessages.push({
                        date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
                        content: msgBody.text,
                        status: 1, // 用户消息
                        type: 1,
                        file: {
                            type: (imgs.length > 0)?'multiple_images':'',
                            url: '',
                        },
                        images: imgs
                    })
                }

                // 如果有AI回复，添加AI消息
                if (msg.responseText) {
                    formattedMessages.push({
                        date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
                        content: msg.responseText,
                        status: 0, // AI回复
                        type: 0,
                        file: {
                            type: '',
                            url: '',
                        }
                    })
                }
            })

            // 设置当前会话ID
            userStore.aiSessionId = session.sessionId

            // 将聊天记录存储到 localStorage，供 AI 页面读取
            localStorage.setItem('restoreSessionData', JSON.stringify({
                sessionId: session.sessionId,
                chatMessages: formattedMessages,
                sessionContent: session.content
            }))


            // 更新导航栏激活状态为"在线问诊"（索引1）
            sessionStorage.setItem('nav', JSON.stringify({ value: 1 }))

            // 触发全局事件，通知导航栏更新状态
            window.dispatchEvent(new CustomEvent('navStateChange', { detail: { value: 1 } }))

            // 跳转到AI咨询页面
            router.push('/ai')

            console.log('准备恢复会话:', session.sessionId, '共', chatMessages.length, '条消息')
        } else {
            // 如果没有历史记录，设置会话ID并准备跳转
            userStore.aiSessionId = session.sessionId

            // 将会话信息存储到 localStorage
            localStorage.setItem('restoreSessionData', JSON.stringify({
                sessionId: session.sessionId,
                chatMessages: [],
                sessionContent: session.content
            }))


            // 更新导航栏激活状态为"在线问诊"（索引1）
            sessionStorage.setItem('nav', JSON.stringify({ value: 1 }))

            // 触发全局事件，通知导航栏更新状态
            window.dispatchEvent(new CustomEvent('navStateChange', { detail: { value: 1 } }))

            // 跳转到AI咨询页面
            router.push('/ai')
        }
    } catch (error) {
        console.error('获取历史聊天记录失败:', error)
        ElMessage.error('获取历史聊天记录失败，请重试')

        // 即使获取失败，也要设置会话ID并跳转
        userStore.aiSessionId = session.sessionId

        // 将基本信息存储到 localStorage
        localStorage.setItem('restoreSessionData', JSON.stringify({
            sessionId: session.sessionId,
            chatMessages: [],
            sessionContent: session.content
        }))


        // 更新导航栏激活状态为"在线问诊"（索引1）
        sessionStorage.setItem('nav', JSON.stringify({ value: 1 }))

        // 触发全局事件，通知导航栏更新状态
        window.dispatchEvent(new CustomEvent('navStateChange', { detail: { value: 1 } }))

        // 跳转到AI咨询页面
        router.push('/ai')
    }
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
