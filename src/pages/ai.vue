<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 09:50:10
 * @LastEditTime: 2025-08-30 20:54:52
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\pages\ai.vue
 *
-->
<template>
    <section style="width: 100%; ">
        <div v-if="isMobile" class="flex flex-direction justify-between" style="width: 100%; height: 100%; background-image: linear-gradient(#10072C, rgba(23, 25, 35, 0.8));">

            <div class="content flex flex-direction justify-center align-center text-white">
                <div class="flex flex-direction justify-center align-center"
                    style="font-size: 64px; font-weight: bold; padding-top: 100px; ">

                    <div class="flex flex-wrap justify-center"  style="text-align: center; margin-bottom: 30px;">
                       <div>{{ t('智能') }}</div>
                       <div class="mx-20" style="color: rgba(40, 86, 250, 1);">{{ t('AI咨询') }}</div>,
                       <div>{{ t('健康咨询触手可及') }}</div>
                    </div>

                    <div class="animation-c text-center"
                        style="opacity: 0; color: rgba(152, 154, 169, 1); font-size: 24px; font-weight: normal; margin-bottom: 80px; width: 78%;">
                         {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。') }}
                    </div>
                </div>
            </div>
	
            <div style="flex: 1; display: flex; align-items: flex-end; overflow: hidden;">

                <div
                    style="width: 100%; height: 100%; display: flex; flex-direction: column;">
                    <div class="chat-wrapper-mb" style="flex: 1; width: 100%; padding: 0px; display: flex; align-items: flex-end;">


                        <div class="flex" style="width: 100%; height: 65%; overflow: hidden;min-height: 330px;">
                            <div class="" style="width: 35%; position: relative;">
                                <img src="@/assets/images/ai/ai001.png" alt="" style="position: absolute; bottom: -400px; left: -10px;">
                            </div>


                            <div ref="ChatWindowRef" class="chat-window" style="height: 500px;">
                                <div v-for="(chat, i) in chatList" :key="i" class="chat-item" style="margin-bottom: 30px;">
                                    <div v-if="chat.status == 0" class="answer">
                                        <div class="date" style="color: #A6AFD4; font-size: 18px; line-height: 36px;">
                                            {{ chat.date }}</div>
                                        <div class="text" style="color: #FFF; font-size: 20px;">
                                            <div v-html="buildMarkdownCode(chat.content)"></div>
                                            <span v-if="isLoading && chat.content === '' && i === chatList.length - 1" class="typing-indicator">
                                                <span></span>
                                                <span></span>
                                                <span></span>
                                            </span>
                                        </div>
                                    </div>

                                    <div v-else class="ask">
                                        <div class="date" style="color: #A6AFD4; font-size: 18px; line-height: 36px;">
                                            {{chat.date}}
                                        </div>

                                        <div v-if="chat.file.type == 'image/png'" >
                                            <img :src="chat.file.url" :height="60" alt="">
                                        </div>

                                        <div v-else-if="chat.file.type == 'multiple_images'" >
                                            <div class="flex flex-wrap gap-5">
                                                <img v-for="(img, index) in chat.images" :key="index"
                                                     :src="img.url" :height="60" :alt="`${t('图片')}${index + 1}`"
                                                     style="border-radius: 4px;">
                                            </div>
                                        </div>

                                        <div class="text" style="color: #FFF; font-size: 20px;">
                                            <div v-html="buildMarkdownCode(chat.content)"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>



                    <div class="chat-input-mb" style="width: 100%;">

                        <div class="chat-input-inner">
                            <!-- 图片预览区域 -->
                            <div v-if="currentImages.length > 0" class="image-preview" style="padding: 10px 15px; border-bottom: 1px solid #333;">
                                <div class="flex align-center" style="margin-bottom: 10px;">
                                    <span style="color: #A6AFD4; font-size: 12px; margin-right: 10px;">{{t('已选择')}} {{ currentImages.length }} {{t('张图片')}}：</span>
                                    <el-button size="small" type="danger" @click="clearImages">{{t('清空图片')}}</el-button>
                                </div>
                                <div class="flex flex-wrap gap-10">
                                    <div v-for="(img, index) in currentImages" :key="index" class="image-item" style="position: relative;">
                                        <img :src="img.url" :alt="`图片${index + 1}`" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                                        <el-button size="small" type="danger" circle style="position: absolute; top: -5px; right: -5px; width: 20px; height: 20px; font-size: 10px;" @click="removeImage(index)">×</el-button>
                                    </div>
                                </div>
                            </div>
                            <el-input v-model="words" type="textarea" :placeholder="t('输入您的问题，帮您深度解答')"
                                resize="none" @keydown.enter.prevent="onSend"></el-input>
                            <div class="flex justify-between" style="padding: 15px;">
                                <el-upload action="#" :limit="999999" :auto-upload="false" :show-file-list="false"
                                    @change="onFileChange">
                                    <el-button size="large" type="primary" circle style="width: 68px; height: 68px;">
                                        <el-icon :size="42">
                                            <!-- <Picture /> -->
                                            <img src="@/assets/images/ai/ai006.png" :width="42" alt="">
                                        </el-icon>
                                    </el-button>
                                </el-upload>

                                <el-button size="large" type="primary" circle style="width: 68px; height: 68px;" @click="onSend" :loading="isLoading" :disabled="isLoading || isSending">
                                    <el-icon :size="42" v-if="!isLoading">
                                        <Top />
                                    </el-icon>
                                </el-button>
                            </div>
                        </div>
                    </div>

                    <div style="padding: 20px 30px;">
                        <el-button v-for="i in 3" round style="background-color: rgba(255, 255, 255, 0.1); font-size: 24px; height: 48px;margin: 10px;"
                            @click="onSend(t('如何缓解头疼？'))" :disabled="isLoading || isSending">{{ t('如何缓解头疼？') }}</el-button>

                    </div>

                    <div v-if="!HistoryChatVisbile" class="history-chat-flag" :class="[locale!='zh-CN'?'history-chat-vertical':'']" style="top: 55%;" @click="openHistoryChatModal">{{ t('历史对话') }}</div>

                    <!-- <div v-else class="history-chat-window" style="top: 68%;">
                        <div class="flex align-center justify-between"
                            style="border-bottom: 1px solid #666; padding: 10px;">
                            <div style="font-size: 16px;">历史对话</div>
                            <el-icon :size="16" style="color: #666; cursor: pointer;" @click="HistoryChatVisbile = false">
                                <ArrowRightBold />
                            </el-icon>
                        </div>

                        <div class="flex-sub" style="overflow: auto;">
                            <div style="padding: 20px; font-size: 14px;">
                                <div v-for="i in 10" class="flex flex-direction align-start"
                                    style="margin-bottom: 20px;">
                                    <div style="color: #A6AFD4; margin-bottom: 4px;">05-04</div>
                                    <div style="background-color: #2B3145; padding: 10px; border-radius: 12px;">
                                        感冒发烧吃什么药？感冒发烧吃什么药？
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> -->

                    <div class="flex align-center justify-center mx-20" style="width: 100%; height: 100px; font-size: 20px; ">
                        <div style="line-height: 30px; margin-right: 8px; color: rgba(255, 255, 255, 0.5);">
                            {{ t('您可以完善您的健康档案，让AI为你创建独立健康数据库！') }}</div>
                        <el-button style="min-width: 220px;" link>
                            <span style="font-size: 20px;">{{ t('去完善') }}</span>
                            <el-icon>
                                <ArrowRightBold />
                            </el-icon>
                        </el-button>
                    </div>
                </div>
            </div>
        </div>
        <div v-else style="width: 100%; height: auto;">
            <div class="bg1">
                <div class="bg2">
                    <div class="bg3" @click.stop="HistoryChatVisbile = false">

                        <div class="content flex flex-direction justify-center align-center text-white">
                            <div class="flex flex-direction justify-center align-center"
                                style="font-size: 62px; font-weight: bold; padding-top: 100px; ">
                                <div class="flex animation-a flex-wrap" style="opacity: 0; margin-bottom: 50px;">
                                    <div>{{ t('智能') }}</div>
                                    <div class="mx-20" style="color: rgba(40, 86, 250, 1);">{{ t('AI咨询') }}</div>,
                                    <div>{{ t('健康咨询触手可及') }}</div>
                                </div>

                                <div class="animation-c text-center"
                                    style="opacity: 0; color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px; width: 650px;">
                                    {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。') }}
                                </div>
                            </div>
                        </div>

                        <div style="position: relative;">
                            <div class="chat-wrapper content" style="position: relative;">

                                <img src="@/assets/images/ai/ai001.png" alt=""
                                    style="position: absolute; bottom: 0; left: -30px;">

                                <div class="flex flex-direction" style="width: 815px; height: 100%;">

                                    <div ref="ChatWindowRef" class="chat-window">

                                        <div v-for="(chat, i) in chatList" :key="i" class="chat-item">
                                            <div v-if="chat.status == 0" class="answer">
                                                <div class="date"
                                                    style="color: #A6AFD4; font-size: 16px; line-height: 28px;">
                                                    {{ chat.date }}</div>
                                                <div class="text" style="color: #FFF; font-size: 14px;">

                                                    <!-- 换行标签 -->
                                                    <div v-html="buildMarkdownCode(chat.content)"></div>

                                                    <span v-if="isLoading && chat.content === '' && i === chatList.length - 1" class="typing-indicator">
                                                        <span></span>
                                                        <span></span>
                                                        <span></span>
                                                    </span>
                                                </div>
                                            </div>

                                            <div v-else class="ask">
                                                <div class="date"
                                                    style="color: #A6AFD4; font-size: 16px; line-height: 28px;">
                                                    {{chat.date}}
                                                </div>

                                                <div v-if="chat.file.type == 'image/png'" class="text"
                                                    style="color: #FFF; font-size: 14px;">
                                                    <!-- {{ chat.content }} -->
                                                    <img :src="chat.file.url" :height="48" alt="">
                                                </div>

                                                <div v-else-if="chat.file.type == 'multiple_images'" class="text"
                                                    style="color: #FFF; font-size: 14px;">
                                                    <div class="flex flex-wrap gap-5">
                                                        <img v-for="(img, index) in chat.images" :key="index"
                                                             :src="img.url" :height="48" :alt="`图片${index + 1}`"
                                                             style="border-radius: 4px;">
                                                    </div>
                                                </div>
                                                <div class="text" style="color: #FFF; font-size: 14px;">
                                                    <div v-html="buildMarkdownCode(chat.content)"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="chat-input" style="position: relative;">
                                        <!-- 图片预览区域 -->
                                        <div v-if="currentImages.length > 0" class="image-preview" style="padding: 10px 15px; border-bottom: 1px solid #333;">
                                            <div class="flex align-center" style="margin-bottom: 10px;">
                                                <span style="color: #A6AFD4; font-size: 12px; margin-right: 10px;">已选择 {{ currentImages.length }} 张图片：</span>
                                                <el-button size="small" type="danger" @click="clearImages">清空图片</el-button>
                                            </div>
                                            <div class="flex flex-wrap gap-10">
                                                <div v-for="(img, index) in currentImages" :key="index" class="image-item" style="position: relative;">
                                                    <img :src="img.url" :alt="`图片${index + 1}`" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
                                                    <el-button size="small" type="danger" circle style="position: absolute; top: -5px; right: -5px; width: 20px; height: 20px; font-size: 10px;" @click="removeImage(index)">×</el-button>
                                                </div>
                                            </div>
                                        </div>

                                        <el-input v-model="words" type="textarea" style="font-size: 14px;" :placeholder="t('输入您的问题，帮您深度解答')"
                                            resize="none" @keydown.enter.prevent="onSend"></el-input>

                                        <div class="flex justify-between input-bts" :class="{selected:currentImages.length > 0}" style="padding: 15px;" >
                                            <el-upload action="#" :limit="999999" :auto-upload="false"
                                                :show-file-list="false" @change="onFileChange">
                                                <el-button size="large" type="primary" circle>
                                                    <el-icon :size="24">
                                                        <!-- <Picture /> -->
                                                        <img src="@/assets/images/ai/ai006.png" :width="26" alt="">
                                                    </el-icon>
                                                </el-button>
                                            </el-upload>
                                            <el-button size="large" type="primary" circle @click="onSend" :loading="isLoading" :disabled="isLoading || isSending">
                                                <el-icon :size="24" v-if="!isLoading">
                                                    <Top />
                                                </el-icon>
                                            </el-button>
                                        </div>
                                    </div>

                                    <div>
                                        <el-button v-for="i in 4" round
                                            style="background-color: rgba(255, 255, 255, 0.1);"
                                            @click="onSend(t('如何缓解头疼？'))" :disabled="isLoading || isSending">{{ t('如何缓解头疼？') }}</el-button>
                                    </div>
                                </div>
                            </div>


                            <!-- 历史 -->
                            <div v-if="!HistoryChatVisbile" class="history-chat-flag" :class="[locale!='zh-CN'?'history-chat-vertical':'']" @click.stop="HistoryChatVisbile = true">{{ t('历史对话') }}</div>

                            <div v-else class="history-chat-window" @click.stop="HistoryChatVisbile = true">
                                <div class="flex align-center justify-between"
                                    style="border-bottom: 1px solid #666; padding: 10px;">
                                    <div style="font-size: 16px;">{{ t('历史对话') }}</div>
                                    <!-- <el-icon :size="16" style="color: #666; cursor: pointer;"
                                        @click="HistoryChatVisbile = false">
                                        <ArrowRightBold />
                                    </el-icon> -->
                                </div>

                                <div class="flex-sub" style="overflow: auto;">
                                    <div style="padding: 20px; font-size: 14px;">
                                        <div v-if="historyList.length === 0" style="text-align: center; color: #A6AFD4; padding: 40px 0;">
                                            {{ t('暂无历史对话记录') }}
                                        </div>
                                        <div v-else v-for="(item, i) in historyList" :key="i" class="flex flex-direction align-start"
                                            style="margin-bottom: 20px; cursor: pointer;" @click="restoreSession(item)">
                                            <div style="color: #A6AFD4; margin-bottom: 4px;">
                                                {{ item.date }}
                                                <span v-if="item.messageCount" style="font-size: 12px; margin-left: 8px;">
                                                    ({{ item.messageCount }}{{ t('条消息') }})
                                                </span>
                                            </div>
                                            <div style="background-color: #2B3145; padding: 10px; border-radius: 12px; width: 100%;">
                                                <div style="margin-bottom: 5px;">
                                                    <span>{{ item.content.text }}</span>
                                                </div>
                                                <div v-if="item.firstResponseText" style="font-size: 12px; color: #A6AFD4; opacity: 0.8;">
                                                    AI: {{ item.firstResponseText.length > 50 ? item.firstResponseText.substring(0, 50) + '...' : item.firstResponseText }}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="flex align-center justify-center"
                            style="width: 100%; height: 80px; font-size: 12px; ">
                            <div style="line-height: 30px; margin-right: 8px; color: rgba(255, 255, 255, 0.5);">
                                {{ t('您可以完善您的健康档案，让AI为你创建独立健康数据库！') }}</div>
                            <el-button link @click="toDashboard">
                                <span>{{ t('去完善') }}</span>
                                <el-icon>
                                    <ArrowRightBold />
                                </el-icon>
                            </el-button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- <div :style="{ height: isMobile ? '1080px' : '360px' }">
                <Footer />
            </div> -->
        </div>
        <!--  -->
        <HistoryChatModal ref="HistoryChatModalRef" />
    </section>
</template>

<script setup lang="ts">
import ai001 from '@/assets/images/ai/ai001.png'
//引入markdown样式
import 'highlight.js/styles/atom-one-dark.css'
import { ElMessage } from 'element-plus'
// @ts-ignore
import { chatStream, multimodalChatStream, queryUserChatSessions, queryUserChatMessageList } from '@/api/llm.js'
import { uploadImage } from '@/api/user.js'
import router from '@/router'
import { useUserStore } from '@/store/user.js'
import {useI18n} from "vue-i18n";
import { useRoute } from 'vue-router'
import { computed, ref, watch, onMounted, nextTick } from 'vue'
import HistoryChatModal from '@/components/modal/history-chat-modal.vue'
import { Top, ArrowRightBold } from '@element-plus/icons-vue'

import {Marked} from 'marked';
import { markedHighlight } from "marked-highlight"
import hljs from 'highlight.js'
import {useI18nStore} from "@/store/i18n";

const {t,locale} = useI18n()
const route = useRoute()
// 会话ID管理 - 直接使用store中的状态
const userStore = useUserStore()
const i18nStore = useI18nStore()

// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        debugger
        if (isChat.value===false){
            chatList.value = []
            chatList.value = [
                {
                    date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
                    content: t('你好，请问哪些症状呢？'),
                    status: 0,
                    type: 0,
                    file: {
                        type: '',
                        url: '',
                    },
                    images: [] // 添加图片数组字段
                }
            ]
        }
    })
})

const marked = new Marked(
    markedHighlight({
        langPrefix: 'hljs language-',
        highlight(code, lang) {
            const language = hljs.getLanguage(lang) ? lang : 'shell'
            return hljs.highlight(code, { language }).value
        }
    })
)
const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


// 历史会话列表
const historyList = ref<Array<{
    date: string;
    content: any;
    sessionId: string;
    createTime: Date | null;
    updateTime: Date | null;
    messageCount: number | null;
    firstMessageId: number | null;
    firstResponseText: string | null;
    firstModelName: string | null;
    firstSource: string | null;
}>>([
    {
        date: '05-04',
        content: '感冒发烧吃什么药？感冒发烧吃什么药？',
        sessionId: '',
        createTime: null,
        updateTime: null,
        messageCount: null,
        firstMessageId: null,
        firstResponseText: null,
        firstModelName: null,
        firstSource: null
    }, {
        date: '05-04',
        content: '感冒发烧吃什么药？感冒发烧吃什么药？',
        sessionId: '',
        createTime: null,
        updateTime: null,
        messageCount: null,
        firstMessageId: null,
        firstResponseText: null,
        firstModelName: null,
        firstSource: null
    },
])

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
            historyList.value = sessions.map(session => ({
                date: session.sessionCreateTime ? new Date(session.sessionCreateTime).toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }) : '未知',
                content: JSON.parse(session.firstPromptText) || {text:'无内容'},
                sessionId: session.sessionId,
                createTime: session.sessionCreateTime,
                updateTime: session.sessionUpdateTime,
                messageCount: session.messageCount,
                firstMessageId: session.firstMessageId,
                firstResponseText: session.firstResponseText,
                firstModelName: session.firstModelName,
                firstSource: session.firstSource
            }))
            console.log('获取用户会话列表成功，共', historyList.value.length, '条记录')
        } else {
            console.log('用户会话列表为空或格式不正确')
            historyList.value = []
        }
    } catch (error) {
        console.error('获取用户会话列表失败:', error)
        // 不显示错误消息，避免影响用户体验
        historyList.value = []
    }
}

// 恢复选中的历史会话
const restoreSession = async (session: any) => {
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
            // 转换聊天记录格式并设置到chatList
            const formattedMessages: any[] = []

            chatMessages.forEach((msg: any) => {
                // 如果有用户输入，添加用户消息
                if (msg.promptText) {
                    let imgs:any = []
                    let msgBody = JSON.parse(msg.promptText)
                    if (msgBody.images && msgBody.images.length > 0){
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
                        images: imgs,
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
                        },
                        images: []
                    })
                }
            })
            isChat.value = true;
            chatList.value = formattedMessages

            // 设置当前会话ID
            userStore.aiSessionId = session.sessionId

            // 关闭历史对话窗口
            HistoryChatVisbile.value = false

            // 滚动到底部显示聊天记录
            setTimeout(() => scrollTo(), 100)

            console.log('恢复会话成功:', session.sessionId, '共', chatMessages.length, '条消息')
        } else {
            // 如果没有历史记录，设置会话ID并显示默认消息
            userStore.aiSessionId = session.sessionId
                                chatList.value = [
                        {
                            date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
                            content: t('你好，请问哪些症状呢？'),
                            status: 0,
                            type: 0,
                            file: {
                                type: '',
                                url: '',
                            },
                            images: []
                        }
                    ]
            ElMessage.success(`已切换到会话: ${session.content.substring(0, 20)}...`)
            HistoryChatVisbile.value = false
        }
    } catch (error) {
        console.error('获取历史聊天记录失败:', error)
        ElMessage.error('获取历史聊天记录失败，请重试')

        // 即使获取失败，也要设置会话ID
        userStore.aiSessionId = session.sessionId
        ElMessage.success(`已切换到会话: ${session.content.substring(0, 20)}...`)
        HistoryChatVisbile.value = false
    }
}


// 会话ID管理
const currentSessionId = ref<string>('')
const userAddress = ref<string>('')

// 生成唯一的会话ID
const generateSessionId = () => {
    return userStore.generateAiSessionId()
}

// 检查并更新会话ID
const checkAndUpdateSessionId = () => {
    if (!userStore.aiSessionId) {
        userStore.generateAiSessionId()
    }
}

// 监听用户登录状态变化
watch(() => userStore.isLoggedIn, (newStatus) => {
    if (newStatus) {
        // 用户登录，检查是否需要生成新的会话ID
        checkAndUpdateSessionId()
        // 查询用户会话列表
        fetchUserChatSessions()
    } else {
        // 用户退出登录，清空历史会话列表
        historyList.value = []
    }
}, { immediate: true })

// 初始化时检查会话ID
onMounted(() => {
    // 只有登录用户才需要检查会话ID
    if (userStore.isLoggedIn) {
        checkAndUpdateSessionId()
        // 查询用户会话列表
        fetchUserChatSessions()

        // 检查是否有需要恢复的会话数据（从dashboard页面跳转过来）
        checkAndRestoreSession()
    }
})



// 检查并恢复会话数据（从dashboard页面跳转过来）
const checkAndRestoreSession = () => {
    try {
        const restoreData = localStorage.getItem('restoreSessionData')
        if (restoreData) {
            const data = JSON.parse(restoreData)

            if (data.sessionId && data.chatMessages) {
                // 设置会话ID
                userStore.aiSessionId = data.sessionId
                if (data.chatMessages && data.chatMessages.length > 0) {
                    // 恢复聊天记录
                    isChat.value = true;
                    chatList.value = data.chatMessages
                    console.log('恢复会话成功:', data.sessionId, '共', data.chatMessages.length, '条消息')
                } else {
                    // 如果没有历史记录，显示默认消息
                    chatList.value = [
                        {
                            date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
                            content: '你好，请问哪些症状呢？',
                            status: 0,
                            type: 0,
                            file: {
                                type: '',
                                url: '',
                            },
                            images: []
                        }
                    ]
                    ElMessage.success(`已切换到会话: ${data.sessionContent?.substring(0, 20) || '未知会话'}...`)
                }

                // 滚动到底部显示聊天记录
                setTimeout(() => scrollTo(), 100)

                // 清除localStorage中的数据，避免重复恢复
                localStorage.removeItem('restoreSessionData')
            }
        }
    } catch (error) {
        console.error('恢复会话数据失败:', error)
        // 清除可能损坏的数据
        localStorage.removeItem('restoreSessionData')
    }
}

// 清理会话ID和聊天记录
const clearSessionAndChat = () => {
    userStore.aiSessionId = ''
                chatList.value = [
                {
                    date: '05-04',
                    content: '你好，请问哪些症状呢？',
                    status: 0,
                    type: 0,
                    file: {
                        type: '',
                        url: '',
                    },
                    images: []
                }
            ]
    console.log('清理会话和聊天记录')
}

// 跳转我的 -> 我的健康档案
const toDashboard = ()=> {
    router.push({
		path:'/dashboard',
		query:{
			type:'archive'
		}
    })
}

const buildMarkdownCode = (code: string) => {
    console.log('markdown code:', code)
    return  marked.parse(code);
}
// 定义聊天消息的类型
interface ChatMessage {
    date: string;
    content: string;
    status: number;
    type: number;
    file: {
        type: string;
        url: string;
    };
    images: Array<{type: string, url: string}>;
}

const words = ref(route.query.keywords)
const chatList = ref<ChatMessage[]>([
    {
        date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
        content: t('你好，请问哪些症状呢？'),
        status: 0,
        type: 0,
        file: {
            type: '',
            url: '',
        },
        images: [] // 添加图片数组字段
    }
])
const isChat = ref( false)
// 添加加载状态
const isLoading = ref(false)
const isSending = ref(false) // 防抖状态

const ChatWindowRef = ref()
const onSend = async (keywords?: string) => {
    // 防抖处理
    if (isSending.value) return

    const userMessage = words.value as string || keywords
    if (!userMessage?.trim()) {
        ElMessage.warning(t('请输入您的问题'))
        return
    }

    isSending.value = true

    // 检查是否有图片
    const hasImage = currentImages.value.length > 0

    // 添加用户消息（包含图片）
    chatList.value.push({
        date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
        content: userMessage,
        status: 1,
        type: 1,
        file: {
            type: hasImage ? 'multiple_images' : '',
            url: '',
        },
        images: hasImage ? [...currentImages.value] : [] // 复制图片数组
    })

    // 清空输入框
    words.value = ''

    // 滚动到底部
    scrollTo()

    // 添加AI回复占位
    const aiMessageIndex = chatList.value.length
    isChat.value = true;
    chatList.value.push({
        date: new Date().toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' }),
        content: '',
        status: 0,
        type: 0,
        file: {
            type: '',
            url: '',
        },
        images: []
    })

    // 立即滚动到底部显示AI回复占位
    scrollTo()

    // 设置加载状态
    isLoading.value = true

    try {
        // 构建请求参数，只有登录用户才发送会话ID
        const request: any = {
            promptText: userMessage,
            extraParams: {
                context: 'ai_health_consultation' // AI健康咨询上下文
            }
        };

        // 如果有图片，添加图片URL数组
        if (hasImage) {
            request.imageUrls = currentImages.value.map(img => img.url) // 获取所有图片的URL
        }

        // 只有登录用户才添加会话ID
        if (userStore.isLoggedIn && userStore.aiSessionId) {
            request.sessionId = userStore.aiSessionId
        } else if (userStore.isLoggedIn && !userStore.aiSessionId) {
            // 登录用户但没有会话ID，生成一个
            userStore.generateAiSessionId()
            request.sessionId = userStore.aiSessionId
        }
        // 未登录用户不发送sessionId

        // 根据是否有图片选择调用不同的接口
        const chatFunction = hasImage ? multimodalChatStream : chatStream

        // 调用聊天接口
        await chatFunction(
            request,
            (data: any) => {
                console.log('接收到流式数据:', data)
                // 处理流式消息 - 后端直接发送文本内容
                if (typeof data === 'string') {
                    // 去掉data:前缀
                    let content = data;
                    if (data.startsWith('{')) {
                        let msgBody = JSON.parse(data);
                        content = msgBody.msg;
                    }
                    // 实时更新AI回复内容
                    chatList.value[aiMessageIndex].content += content;
                    scrollTo();
                } else if (data && data.responseText) {
                    // 实时更新AI回复内容
                    chatList.value[aiMessageIndex].content += data.responseText;
                    scrollTo();
                }
            },
            (error: Error) => {
                console.error('聊天请求失败:', error)
                chatList.value[aiMessageIndex].content = '抱歉，我遇到了一些问题，请稍后再试。'
                ElMessage.error('网络连接失败，请检查网络后重试')
                isLoading.value = false
                isSending.value = false
            },
            () => {
                // 请求完成
                isLoading.value = false
                isSending.value = false
                scrollTo()

                // 清空图片列表
                currentImages.value = []

                // 如果是登录用户，更新历史会话列表
                if (userStore.isLoggedIn) {
                    fetchUserChatSessions()
                }
            }
        )
    } catch (error) {
        console.error('聊天请求异常:', error)
        chatList.value[aiMessageIndex].content = '抱歉，我遇到了一些问题，请稍后再试。'
        ElMessage.error('请求失败，请稍后重试')
        isLoading.value = false
        isSending.value = false
        scrollTo()
    }
}


// 存储当前会话的图片列表
const currentImages = ref<Array<{type: string, url: string}>>([])

// 清空所有图片
const clearImages = () => {
    currentImages.value = []
}

// 移除指定索引的图片
const removeImage = (index: number) => {
    currentImages.value.splice(index, 1)
}

const onFileChange = async (file: any) => {
    try {
        // 检查文件类型
        if (!file.raw.type.startsWith('image/')) {
            ElMessage.warning('请选择图片文件')
            return
        }
        // 检查文件大小（限制为10MB）
        if (file.raw.size > 10 * 1024 * 1024) {
            ElMessage.warning('图片文件大小不能超过10MB')
            return
        }

        // 检查图片数量限制（最多5张）
        if (currentImages.value.length >= 5) {
            ElMessage.warning('最多只能上传5张图片')
            return
        }

        // 显示上传中状态
        ElMessage.info('正在上传图片...')

        // 调用图片上传接口
        const response = await uploadImage(file.raw)

        console.log('图片上传响应:', response)

        // 处理响应数据 - request.js的响应拦截器已经处理了R对象，直接获取数据
        if (response) {
            // response 直接就是后端返回的数据（字符串URL）
            const imageUrl = typeof response === 'string' ? response : (response.url || response.data || response)

            if (imageUrl && typeof imageUrl === 'string') {
                // 添加到当前图片列表
                currentImages.value.push({
                    type: file.raw.type,
                    url: imageUrl,
                })

                // 显示图片预览（不立即添加到聊天列表）
                ElMessage.success(`图片上传成功 (${currentImages.value.length}/5)`)

                // 滚动到底部
                scrollTo()
            } else {
                throw new Error('获取图片URL失败')
            }
        } else {
            throw new Error('上传响应为空')
        }
    } catch (error) {
        console.error('图片上传失败:', error)
        ElMessage.error('图片上传失败，请重试')
    }
}


const scrollTo = () => {
    nextTick(() => {
        if (ChatWindowRef.value) {
            ChatWindowRef.value.scrollTo({
                top: ChatWindowRef.value.scrollHeight,
                behavior: 'smooth',
            })
        }
    })
}



const HistoryChatVisbile = ref(false)
const HistoryChatModalRef = ref()

const openHistoryChatModal = () => {
    HistoryChatModalRef.value.show()
}



// const close
</script>


<style lang="css" scoped>
/* .doctor {
    width: 30%;
    background-image: url('@/assets/images/ai/ai001.png');
    background-size: 100% 300%;
    background-repeat: no-repeat;
    background-position: top;
} */
.history-chat-flag {
    width: 60px;
    height: 170px;
    background-color: rgba(52, 58, 77, 0.6);
    position: absolute;
    right: 0;
    top: 0;
    border-radius:  15px 0 0 15px ;
    color: #FFF;
    padding: 15px;
    box-sizing: border-box;
    font-size: 24px;
    cursor: pointer;
    border: 1px solid #999;
}

.history-chat-vertical{
  writing-mode: vertical-rl; /* 竖直显示，从右到左 */
  text-align: center; /* 如果需要，文本居中对齐 */
}

.history-chat-window {
    width: 300px;
    height: 640px;
    background-color: #0A0F1E;
    position: absolute;
    right: 0;
    top: 0;
    border-radius: 15px 0 0 15px ;
    color: #FFF;
    box-sizing: border-box;
    font-size: 24px;
    border: 1px solid #999;
    display: flex;
    flex-direction: column;
    overflow: hidden;
}






.bg1 {
    background-image: url('@/assets/images/ai/ai003.png');
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
}

.bg2 {

    background-image: url('@/assets/images/ai/ai005.png');
    background-size: 100%;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
}

.bg3 {
    background-image: url('@/assets/images/ai/ai004.png');
    background-size: 100%;
    background-position: top;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
}


.chat-wrapper {
    width: 100%;
    height: 640px;
    background-image: linear-gradient(#10072C, rgba(23, 25, 35, 0.8));
    border: 1px solid #999;
    border-radius: 25px;
    display: flex;
    justify-content: flex-end;
    padding: 50px;
    box-sizing: border-box;
}

.chat-wrapper-mb {
    width: 100%;
    height: 640px;

    /* border: 1px solid #999; */
    border-radius: 25px;
    display: flex;
    justify-content: flex-end;
    padding: 50px;
    box-sizing: border-box;
}

.chat-window {
    flex: 1;
    overflow: auto;
    padding: 0 50px;

}


.chat-item {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.answer {
    max-width: 90%;
    align-self: flex-start;
    padding: 10px 20px 15px 20px;
    box-sizing: border-box;
    border-radius: 10px;
    background-color: #2856FA;
    text-align: justify;
    position: relative;
    margin-bottom: 30px;
}

.ask {
    max-width: 90%;
    align-self: flex-end;
    padding: 10px 20px 15px 20px;
    box-sizing: border-box;
    border-radius: 10px;
    background-color: #343a4d;
    text-align: justify;
    position: relative;
    margin-bottom: 30px;
}

.ask::before {
    content: "";
    position: absolute;
    top: 20%;
    right: -7px;
    width: 0;
    height: 0;
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-left: 8px solid #343a4d;
}


.answer::before {
    content: "";
    position: absolute;
    top: 20%;
    left: -7px;
    width: 0;
    height: 0;
    border-top: 8px solid transparent;
    border-bottom: 8px solid transparent;
    border-right: 8px solid #2856FA;
}


.chat-input {
    width: 815px;
    height: 180px;
    background-image: linear-gradient(#0A0F1E, #06081B);
    border: 1px solid #999;
    border-radius: 25px;
    margin: 20px 0;
    display: flex;
    flex-direction: column;
}

.chat-input-mb {
    width: 100%;
    height: 320px;
    padding: 0 30px;
    box-sizing: border-box;
    /* background-image: linear-gradient(#0A0F1E, #06081B); */
}

.chat-input-inner {
    width: 100%;
    height: 100%;
    border: 1px solid #999;
    border-radius: 25px;
    display: flex;
    flex-direction: column;
}

::v-deep(.el-textarea) {
    flex: 1;
}

::v-deep(.el-textarea__inner) {
    height: 100%;
    border: none;
    box-shadow: none;
    padding: 15px;
    font-size: 14px;
}

.input-bts.selected{
    position: absolute;
    bottom: 0;
    right: 0;
}

.chat-input-mb ::v-deep(.el-textarea__inner) {
    height: 100%;
    border: none;
    box-shadow: none;
    padding: 15px;
    font-size: 24px;
}

/* 打字机效果 */
.typing-indicator {
    display: inline-block;
    margin-left: 8px;
}

.typing-indicator span {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background-color: #FFF;
    margin: 0 2px;
    animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) {
    animation-delay: -0.32s;
}

.typing-indicator span:nth-child(2) {
    animation-delay: -0.16s;
}

@keyframes typing {
    0%, 80%, 100% {
        transform: scale(0.8);
        opacity: 0.5;
    }
    40% {
        transform: scale(1);
        opacity: 1;
    }
}
</style>
