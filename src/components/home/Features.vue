<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:21:42
 * @LastEditTime: 2025-08-21 00:26:08
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\home\Features.vue
 *
-->
<script setup lang="ts">
import features02 from '@/assets/images/features02.png'
import features03 from '@/assets/images/features03.png'
import features04 from '@/assets/images/features04.png'
import features05 from '@/assets/images/features05.png'
import features07 from '@/assets/images/features07.png'
import {ref, watch,computed ,nextTick, onMounted} from 'vue';

import {getCMSContents, getCMSSections} from "@/api/cms";
import {useI18nStore} from "@/store/i18n";
import { useI18n } from 'vue-i18n';
import { useUserStore } from '@/store/user.js'
const userStore = useUserStore()
const i18nStore = useI18nStore()
const { t } = useI18n()


import { userNumberAnimation } from '@/hook/userNumberAnimation'




// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        loadData()
    })
})
const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))
const sectionInfo = ref<any>({});
const cards = ref<any>([])
// const cards = ref([
//     {
//         icon: features02,
//         title: '全球健康ID理念',
//         content: 'The concept of Global Health ID',
//     }, {
//         icon: features03,
//         title: '个人数据库',
//         content: 'Personal database',
//     },{
//         icon: features04,
//         title: 'AI健康咨询',
//         content: 'AI Health consultation',
//     },{
//         icon: features05,
//         title: 'AI智能分析',
//         content: 'AI intelligent analysis',
//     },{
//         icon: features05,
//         title: '健康日历推送',
//         content: 'Health Calendar push',
//     },{
//         icon: features07,
//         title: '健康管理',
//         content: 'Health management',
//     },
// ])
const loadData = () => {
    getCMSSections( {
        code:'features',
        pageId:1
    }).then(res=>{
        if (res.rows){
            sectionInfo.value = res.rows[0];
            loadContent();
        }
    })
}
const loadContent = () => {
  getCMSContents( {
      sectionId:sectionInfo.value.id
  }).then(res=>{
      if (res.rows){
          cards.value = res.rows;
      }
  })
}



// 数字滚动
const acc = ref(0) // 累计
const cur = ref(0) // 当前
const isRun = ref(false) // 是否运行

const run = () => {
    if(!isRun.value) {
        isRun.value = true
        userNumberAnimation({
            from: 0, // 起始数
            to: 154312, // 结束数
            duration: 5000, // 动画时长
            onProgress(v) {
                acc.value = Math.floor(v)
            },
        })

        userNumberAnimation({
            from: 0,
            to: 3234,
            duration: 5000,
            onProgress(v) {
                cur.value = Math.floor(v)
            },
        })
    } 
}

onMounted(()=>{
    loadData()

    const app = document.getElementById('app') as any
    const container = document.getElementById('main')
    const anchor01 = document.getElementById('anchor01') as any
    container?.addEventListener('scroll', (e: any)=> {
        if(e.target?.scrollTop > anchor01?.offsetTop - app?.clientHeight * 2) {
            run()
        }
    })
})
	const animateRef = ref()
	const animateCss = computed(() => {
		if (userStore.scrollTop) {
			const offsetTop = animateRef.value.offsetTop;
			const windowHeight = window.outerHeight;
			// // 检查元素是否在视口内
			if (userStore.scrollTop + windowHeight - 50 >= offsetTop) {
				// 在这里可以执行你需要的操作
				return [
					'animate__animated animate__slideInLeft animate__delay-0.8s animate__animated ',
					'animate__animated animate__slideInDown animate__delay-0.8s animate__animated ',
					'animate__animated animate__slideInRight animate__delay-0.8s animate__animated ',
					'animate__animated animate__slideInLeft animate__delay-0.8s animate__animated ',
					'animate__animated animate__slideInUp  animate__delay-0.8s animate__animated ',
					'animate__animated animate__slideInRight animate__delay-0.8s animate__animated ',
				]
			}
		}
		return ['','','','','','']
	})	
</script>


<template>
    <!-- <div v-if="isMobile" class="flex flex-direction justify-between text-white" style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 72px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('项目') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('特色') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 32px; font-weight: normal; line-height: 64px;">
                PROJECT FEATURES
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 80px; box-sizing: border-box;">

            <el-row :gutter="30" style="width: 1320px;">
                <el-col v-for="(card, i) in cards" :key="i" :span="12" style="margin-top: 40px;">
                    <div class="card" style="height: 340px;">

                        <div>
                            <img :src="card.icon" :width="108" alt="">
                        </div>

                        <div style="">
                            <div style="font-size: 40px; color: #FFF; font-weight: bold; line-height: 80px;">
                                {{ card.title }}
                            </div>

                            <div style="color: rgba(152, 154, 169, 1); font-size: 24px; font-weight: normal;">
                                {{ card.content }}
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>

            <div class="bar" style="width: 1320px; height: 720px;">
                <div class="bar-img">
                    <div class="bar-inner" style="background-size: cover; background-position: center 30px;">
                        <div class="bar-content" style="flex-direction: column; align-items: start">
                            <div>
                                <div style="font-size: 48px; margin-bottom: 15px;">{{ t('累积注册量') }}</div>
                                <div style="font-size: 132px;">154312</div>
                            </div>
                            <div style="align-self: flex-end;">
                                <div style="font-size: 48px; margin-bottom: 15px;">{{ t('当月注册量') }}</div>
                                <div style="font-size: 132px;">3423</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div> -->


    <div v-if="isMobile" class="flex flex-direction justify-between text-white" style="width: 90%; margin: 0 auto; height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('项目') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('特色') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                PROJECT FEATURES
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 80px; box-sizing: border-box;">

            <el-row :gutter="20" style="width: 100%;">
                <el-col v-for="(card, i) in cards" :key="i" :span="12" style="margin-bottom: 20px;">
                    <div class="card-mb">

                        <div>
                            <img :src="card.imageUrl || features02" :height="48" alt="">
                        </div>

                        <div style="">
                            <div style="font-size: 20px; color: #FFF; font-weight: bold; line-height: 40px;">
                                {{ card.title }}
                            </div>

                            <div style="color: rgba(152, 154, 169, 1); font-size: 14px; font-weight: normal;">
                                {{ card.content }}
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>


            <div id="anchor01" class="bar" style="width: 100%; height: 400px; margin-top: 60px;">
                <div class="bar-img-mb">
                    <div class="bar-inner-mb">
                        <div class="bar-content-mb ">
                            <div style="align-self: flex-start;">
                                <div style="font-size: 24px; margin-bottom: 15px;">{{ t('累积注册量') }}</div>
                                <div style="font-size: 68px;">{{ acc }}</div>
                            </div>
                            <div style="align-self: flex-end;">
                                <div style="font-size: 24px; margin-bottom: 15px;">{{ t('当月注册量') }}</div>
                                <div style="font-size: 68px;">{{ cur }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>


    <div v-else class="flex flex-direction justify-between text-white" style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('项目') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('特色') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                PROJECT FEATURES
            </div>
        </div>

        <div ref="animateRef" style="flex: 1;overflow: hidden;position: relative;; display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding-top: 80px; box-sizing: border-box;">

            <el-row :gutter="20" style="width: 1200px;">
                <el-col v-for="(card, i) in cards" :key="i" :span="8" style="margin-top: 20px;">
                    <div class="card flex-direction align-center" :class="animateCss[i]">

                        <div>
                            <img :src="card.imageUrl || features02" :height="120" :width="120" alt="">
                        </div>

                        <div style="text-align: center;">
                            <div style="font-size: 28px; color: #FFF; font-weight: bold; line-height: 32px;">
                                {{ card.title }}
                            </div>

                            <div style="color: rgba(152, 154, 169, 1); font-size: 14px; font-weight: normal;">
                                {{ card.content }}
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
            <div id="anchor01" class="bar" style="width: 1200px; height: 240px;">
                <div class="bar-img">
                    <div class="bar-inner">
                        <div class="bar-content">
                            <div>
                                <div style="font-size: 24px; margin-bottom: 15px;">{{ t('累积注册量') }}</div>
                                <div class="font-headlineA" style="font-size: 68px;">{{ acc }}</div>
                            </div>
                            <div>
                                <div style="font-size: 24px; margin-bottom: 15px;">{{ t('当月注册量') }}</div>
                                <div class="font-headlineA" style="font-size: 68px;">{{ cur }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<style lang="css" scoped>

.card {
    width: 100%;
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

.card-mb {
    width: 100%;
    height: 160px;
    border-radius: 25px;
    background-image: url('@/assets/images/features01.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-color: rgba(17, 24, 48, 0.6);
    padding: 20px;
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
}


.bar-img-mb {
    width: 100%;
    height: 100%;
    background-image: url('@/assets/images/features08.png');
    background-size: cover;
    background-repeat: no-repeat;
}


.bar-inner-mb {
    width: 100%;
    height: 100%;
    background-image: url('@/assets/images/features09.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    /* background-position: right 1%; */
}

.bar-content-mb {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    /* justify-content: space-around; */
    align-items: center;
    padding: 50px 80px;
    box-sizing: border-box;
}

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}

</style>
