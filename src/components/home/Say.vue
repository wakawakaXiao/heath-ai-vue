<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:21:42
 * @LastEditTime: 2025-08-21 00:57:26
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\home\Say.vue
 *
-->
<script setup lang="ts">
import say01 from '@/assets/images/say01.png'
import say02 from '@/assets/images/say02.png'
import say03 from '@/assets/images/say03.png'
import say04 from '@/assets/images/say04.png'
import say05 from '@/assets/images/say05.png'
import say06 from '@/assets/images/say06.png'
import logo from '@/assets/images/logo002.png'

import { computed, ref, watch, nextTick, onMounted } from 'vue';
import {getCMSContents, getCMSSections} from "@/api/cms";
import features02 from "@/assets/images/features02.png";
import {useI18nStore} from "@/store/i18n";
import { useI18n } from 'vue-i18n';
import {VideoPause, VideoPlay} from "@element-plus/icons-vue";

const i18nStore = useI18nStore()
const { t } = useI18n()

// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        loadData()
    })
})
// 创建一个数组来存储所有 video 元素的引用
const videoRefs = ref([]);
const isPlaying = ref(false)

const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const active = ref(0)

const sectionInfo = ref<any>({});
const cards = ref<any>([])

// const cards = ref([
//     {
//         icon: say01,
//         title: '将我们的健康掌握在自己的手里，非常方便，太酷了！',
//         content: 'The concept of Global Health ID',
//     }, {
//         icon: say03,
//         title: '将我们的健康掌握在自己的手里，非常方便，太酷了！',
//         content: 'Personal database',
//     }, {
//         icon: say05,
//         title: '将我们的健康掌握在自己的手里，非常方便，太酷了！',
//         content: 'AI Health consultation',
//     }, {
//         icon: say04,
//         title: '将我们的健康掌握在自己的手里，非常方便，太酷了！',
//         content: 'AI intelligent analysis',
//     }, {
//         icon: say02,
//         title: '将我们的健康掌握在自己的手里，非常方便，太酷了！',
//         content: 'Health Calendar push',
//     }
// ])


const handleCarouselChanged = (index: number) => {
    active.value = index
    onPause()
}
const onPlayClick = (index: number)=>{
    if (!isPlaying.value&&index==active.value){
        onPlay()
    }else{
        onPause()
    }
}
const onPlay = ()=>{
    isPlaying.value = true;
    // 播放当前激活的视频
    const currentVideo = videoRefs.value[active.value] as any;
    if (currentVideo) {
        currentVideo.play().catch((error) => {
            console.log('自动播放被阻止:', error);
            // 处理自动播放被浏览器阻止的情况（例如静音后重试）
            currentVideo.muted = true; // 静音后尝试再次播放
            currentVideo.play().catch((err) => {
                console.error('即使静音也无法播放:', err);
            });
        });
    }
}
const onPause = ()=>{
    isPlaying.value = false;
    // 暂停所有视频
    videoRefs.value.forEach((video:any) => {
        if (video) {
            video.pause();
            video.currentTime = 0; // 可选：重置播放时间为0
        }
    });
}

const loadData = () => {
    getCMSSections( {
        code:'say',
        pageId:1
    }).then(res=>{
        if (res.rows){
            sectionInfo.value = res.rows[0];
            loadContents();
        }
    })
}
const loadContents = () => {
    getCMSContents( {
        sectionId: sectionInfo.value.id
    }).then(res=>{
        if (res.rows){
            cards.value = res.rows;
        }
    })
}
onMounted(()=>{
    loadData()
})

</script>


<template>
    <!-- <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 72px; font-weight: bold;">
            <div class="flex">
                <div>我们的</div>
                <div style="color: rgba(40, 86, 250, 1);">用户怎么说</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 32px; font-weight: normal; line-height: 64px;">
                WHAT OUR USERS SAY
            </div>
        </div>

        <div
            style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 120px; box-sizing: border-box;">


            <el-carousel :interval="5000"  indicator-position="none" type="card" height="720px"
                style="width: 1480px;" @change="handleCarouselChanged">
                <el-carousel-item v-for="(card, i) in cards" :key="i">
                    <div style="height: 720px; display: flex; justify-content: center;">

                        <div class="card-content"
                            style="width: 420px; height: 100%; position: relative; overflow: hidden; border-radius: 25px;">
                            <img :src="card.icon" alt="" style="width: 100%; height: 100%;">

                            <div :class="['inner-card', active == i ? '' : 'mask']">

                                <div style="display: flex; flex-direction: column; justify-content: space-between;">
                                    <div style="font-size: 28px;">{{ card.title }}</div>

                                    <div style="display: flex; align-items: center; margin-top: 40px;">
                                        <div style="background-color: black; width: 72px; height: 62px; border-radius: 100%; display: flex; align-items: center; justify-content: center;">
                                            <img :src="logo" :width="24" :height="14" alt="">
                                        </div>
                                        <div style="font-size: 32px; margin-left: 4px;">
                                            HEALTH N
                                        </div>
                                        <el-button size="large" style="margin-left: 15px;">订阅</el-button>

                                        <div>
                                            <img :src="say06" :width="64" alt="">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </el-carousel-item>
            </el-carousel>

        </div>
    </div> -->

    <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('我们的') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('用户怎么说') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                WHAT OUR USERS SAY
            </div>
        </div>

        <div
            style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 60px; box-sizing: border-box;">


            <el-carousel :interval="5000"  indicator-position="none" type="card" height="530px"
                style="width: 80%;" @change="handleCarouselChanged">
                <el-carousel-item v-for="(card, i) in cards" :key="i">
                    <div style="height: 530px; display: flex; justify-content: center;">
                        <div class="card-content"
                            style="width: 300px; height: 100%; position: relative; overflow: hidden; border-radius: 25px;">
                            <img  v-if="card.content==null || card.content==''" :src="card.imageUrl || say01" alt="" style="width: 100%; height: 100%;">
                            <video v-if="card.content && card.content!=''"  ref="videoRefs"
                                   style="width: 300px; height: 100%;position: absolute;top:0;left: 0;">
                                <source :src="card.content" type="video/mp4"></source>
                            </video>
                            <div :class="['inner-card', active == i ? '' : 'mask']">
                                <div style="padding-right: 15px;">
                                    <div style="font-size: 14px;">{{ card.summary }}</div>
                                    <div style="display: flex; align-items: center; margin-top: 20px;">
                                        <div style="background-color: black; width: 36px; height: 36px; border-radius: 100%; display: flex; align-items: center; justify-content: center;">
                                            <img :src="logo" :width="24" :height="14" alt="">
                                        </div>
                                        <div style="font-size: 16px; margin-left: 4px;">
                                            {{ card.title }}
                                        </div>
                                        <el-button size="small" style="margin-left: 15px;">{{ t('订阅') }}</el-button>
                                    </div>
                                </div>

                                <div>
                                    <img :src="say06" :width="32" alt="">
                                </div>
                            </div>

                            <div class="play-mark"  v-if="card.content && card.content!=''" @click.stop="onPlayClick(i)">
                                <el-icon v-if="active != i || isPlaying==false" size="64">
                                    <video-play />
                                </el-icon>
                            </div>
                        </div>
                    </div>
                </el-carousel-item>
            </el-carousel>

        </div>
    </div>

    <div v-else class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('我们的') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('用户怎么说') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                WHAT OUR USERS SAY
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 60px; box-sizing: border-box;">

            <el-carousel :interval="500000" :loop="true" arrow="always" indicator-position="none" type="card" height="530px"
                style="width: 1320px;" @change="handleCarouselChanged">

                <el-carousel-item v-for="(card, i) in cards" :key="i">
                    <div style="height: 530px; display: flex; justify-content: center;">
                        <div class="card-content"
                            style="width: 300px; height: 100%; position: relative; overflow: hidden; border-radius: 25px;">
                            <img v-if="card.content==null || card.content==''" :src="card.imageUrl || say01" alt="" style="width: 100%; height: 100%;">
                            <video v-if="card.content && card.content!=''"  ref="videoRefs"
                                   style="width: 300px; height: 100%;position: absolute;top:0;left: 0;">
                                <source :src="card.content" type="video/mp4"></source>
                            </video>
                            <div :class="['inner-card', active == i ? '' : 'mask']">
                                <div style="padding-right: 15px;">
                                    <div style="font-size: 14px;">{{ card.summary }}</div>
                                    <div style="display: flex; align-items: center; margin-top: 20px;">
                                        <div style="background-color: black; width: 36px; height: 36px; border-radius: 100%; display: flex; align-items: center; justify-content: center;">
                                            <img :src="logo" :width="24" :height="14" alt="">
                                        </div>
                                        <div style="font-size: 16px; margin-left: 4px;">
                                            {{ card.title }}
                                        </div>
                                        <el-button size="small" style="margin-left: 15px;">{{ t('订阅') }}</el-button>
                                    </div>
                                </div>
                                <div>
                                    <img :src="say06" :width="32" alt="">
                                </div>
                            </div>
                            <div class="play-mark"  v-if="card.content && card.content!=''" @click.stop="onPlayClick(i)">
                                <el-icon v-if="active != i || isPlaying==false" size="64">
                                    <video-play />
                                </el-icon>
                            </div>
                        </div>
                    </div>
                </el-carousel-item>
            </el-carousel>

        </div>
    </div>
</template>


<style lang="css" scoped>
.inner-card {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    padding: 20px;
    box-sizing: border-box;
    display: flex;
}
.card-content{
    background-color: #0A0F1E;
}
.mask {
    background-color: rgba(40, 86, 250, 0.6509803922);
}
.play-mark{
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}
.play-btn{
    width: 120px;
    height: 120px;
    color: white;
    font-size: 72px;
    border: none;
}
/* rgba(40, 86, 250, 0.6509803922) */

/* .card {
    width: 380px;
    height: 280px;
    border-radius: 25px;
    background-image: url('@/assets/images/features01.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-color: rgba(17, 24, 48, 0.6);
    padding: 50px 40px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.bar {
    background-image: linear-gradient(180deg, #1748f5 0%, #1895f5 100%);
    border-radius: 35px;
    overflow: hidden;
}

.bar-img {
    width: 100%;
    height: 100%;
    background-image: url('@/assets/images/features08.png');
    background-size: cover;
    background-repeat: no-repeat;
}

.bar-inner {
    width: 100%;
    height: 100%;
    background-image: url('@/assets/images/features09.png');
    background-size: cover;
    background-repeat: no-repeat;

}

.bar-content {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 0 160px;
    box-sizing: border-box;
} */

::v-deep(.el-carousel__arrow){
    width: 100px;
    height: 100px;
    font-size: 48px;
    background-color: #0D3E71 !important;
}
::v-deep(.carousel__item){
    background-color: #1cbbb4 !important;
}
::v-deep(.el-carousel__mask) {
    background-color: transparent;
}

</style>
