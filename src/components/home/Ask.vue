<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:21:42
 * @LastEditTime: 2025-08-20 22:17:43
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\home\Ask.vue
 *
-->
<script setup lang="ts">
import router from '@/router'
import { computed, watch, onMounted, ref, nextTick } from 'vue'
import { Vue3Marquee } from 'vue3-marquee'
import {getCMSContents, getCMSSections} from "@/api/cms";
import {useI18nStore} from "@/store/i18n";
import { useI18n } from 'vue-i18n';

const i18nStore = useI18nStore()
const { t } = useI18n()

// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        loadData()
    })
})

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


const sectionInfo = ref<any>({});
const cards = ref<any>([]);

// for (let i = 0; i < 10; i++) {
//     cards.value.push(cards[i])
// }



const pause = ref(false)
const onPauseMarquee = ()=> {
    pause.value = true
}

const onPlayMarquee = ()=> {
    pause.value = false
}


// 跳转至 ai问诊
const toOnlineConsultation = (keywords: string)=> {
    router.push({
        name: '在线问诊',
        query: {
             keywords
        }
    })
}
function loadData(){
    getCMSSections({
        code: 'ask',
        pageId: 1
    }).then((res: any)=>{
        if (res.rows && res.rows.length > 0) {
            sectionInfo.value = res.rows[0];
            loadContents()
        }
    })
}

function loadContents(){
    getCMSContents({
        sectionId: sectionInfo.value.id
    }).then((res: any)=>{
        let akss:any[] = []
        res.rows.forEach((item: any) => {
            akss.push({
                text: item.title,
            })
        })
        if (akss.length < 10) {
            for (let i = 0; i < 10; i++) {
                akss.push(akss[i])
            }
        }
        cards.value = akss
    })
}

onMounted(()=>{
    loadData()
})

</script>


<template>

    <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;margin-top: 30px;">
        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('你可能') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('会问的') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                YOU MIGHT ASK
            </div>
        </div>


        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around; margin-top: 100px;" @mouseenter="onPauseMarquee" @mouseleave="onPlayMarquee">

            <Vue3Marquee direction="reverse" :duration="300" :pause="pause">
                <div style="display: flex;">
                    <div v-for="(item, i) in cards" :key="i" style="display: flex;" @click="toOnlineConsultation(item.text)">
                        <div style="padding: 20px;">
                            <div class="card">

                                <div style="font-size: 16px; padding-right: 40px; line-height: 32px;">
                                    {{ item.text }}</div>
                                <img src="@/assets/images/ask001.png" :width="32" alt=""
                                    style="position: absolute; right: 20px;">
                            </div>
                        </div>
                    </div>
                </div>
            </Vue3Marquee>


            <Vue3Marquee :duration="300" :pause="pause">
                <div style="display: flex;">
                    <div v-for="(item, i) in cards" :key="i" style="display: flex;" @click="toOnlineConsultation(item.text)">
                        <div style="padding: 20px;">
                            <div class="card">
                                <div style="font-size: 16px; padding-right: 40px; line-height: 32px;">
                                    {{ item.text }}</div>
                                <img src="@/assets/images/ask001.png" :width="32" alt=""
                                    style="position: absolute; right: 20px;">
                            </div>
                        </div>
                    </div>
                </div>
            </Vue3Marquee>
        </div>
    </div>


    <div v-else class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">
        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('你可能') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('会问的') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                YOU MIGHT ASK
            </div>
        </div>



        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around; margin-top: 100px;" @mouseenter="onPauseMarquee" @mouseleave="onPlayMarquee">

            <Vue3Marquee direction="reverse" :duration="300" :pause="pause">
                <div style="display: flex;">
                    <div v-for="(item, i) in cards" :key="i" style="display: flex;" @click="toOnlineConsultation(item.text)">
                        <div style="padding: 20px;">
                            <div class="card">

                                <div style="font-size: 16px; padding-right: 40px; line-height: 32px;">
                                    {{ item.text }}</div>
                                <img src="@/assets/images/ask001.png" :width="32" alt=""
                                    style="position: absolute; right: 20px;">
                            </div>
                        </div>
                    </div>
                </div>
            </Vue3Marquee>


            <Vue3Marquee :duration="300" :pause="pause">
                <div style="display: flex;">
                    <div v-for="(item, i) in cards" :key="i" style="display: flex;" @click="toOnlineConsultation(item.text)">
                        <div style="padding: 20px;">
                            <div class="card">
                                <div style="font-size: 16px; padding-right: 40px; line-height: 32px;">
                                    {{ item.text }}</div>
                                <img src="@/assets/images/ask001.png" :width="32" alt=""
                                    style="position: absolute; right: 20px;">
                            </div>
                        </div>
                    </div>
                </div>
            </Vue3Marquee>
        </div>
    </div>
</template>


<style lang="css" scoped>
::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}

.card {
    width: 325px;
    height: 124px;
    background-color: #111122;
    border-radius: 25px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    padding: 20px;
    box-sizing: border-box;
    cursor: pointer;
    border: 1px solid rgba(189, 189, 189, 0.4)
}

.card:hover {
    background-image: linear-gradient(90deg,#2856FA, #183394);
    border: 1px solid #2856FA
}
</style>
