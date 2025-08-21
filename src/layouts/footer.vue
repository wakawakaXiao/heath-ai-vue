<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 16:41:21
 * @LastEditTime: 2025-08-21 00:51:55
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\layouts\footer.vue
 *
-->

<script setup lang="ts">
import logo from '@/assets/images/logo.png'
import footer01 from '@/assets/images/footer01.png'
import footer02 from '@/assets/images/footer02.png'
import footer03 from '@/assets/images/footer03.png'
import footer04 from '@/assets/images/footer04.png'
import footer05 from '@/assets/images/footer05.png'
import { computed } from 'vue'
import {useI18nStore} from "@/store/i18n";
import {useI18n} from "vue-i18n";
import {getCMSContents, getCMSSections} from "@/api/cms";


const i18nStore = useI18nStore()
const contents = ref<any>([])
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

onMounted(() => {
    loadData()
})

const loadData = () => {

    getCMSSections({code:'footer',pageId:1}).then(res=>{
        if (res.rows){
            loadContents(res.rows[0].id);
        }
    })

}
const loadContents = (id:any) => {
    getCMSContents({sectionId:id}).then(res=>{
        if (res.rows){
            let vs:any = []
            res.rows.forEach((item:any) => {
                vs.push({
                    title: item.title,
                    contents: JSON.parse(item.content)
                })
            });
            contents.value = vs
        }
    })
}


</script>


<template>

    <section style="border-top: 1px solid #999; padding-top: 50px; margin-top: 50px;">

        <div v-if="isMobile" class=""
            style="width: 90%; margin: 0 auto; padding: 20px 0; box-sizing: border-box; display: flex; flex-direction: column; height: 100%;">
            <div style="display: flex; flex-direction: column; flex: 1;">

                <div style=" display: flex; color: #FFF; margin-bottom: 60px;">
                    <div style="display: flex; margin-right: 40px;">
                        <img :src="logo" :width="80" :height="28" alt="">
                        <div style="margin-left: 4px; font-size: 28px;">HEALTH N</div>
                    </div>

                    <div style="display: flex; font-size: 16px;">
                        <div>{{ t('智能') }}</div>
                        <div style="color: rgba(40, 86, 250, 1);">{{t('AI问诊')}}}</div>
                        <div>，{{t('健康咨询触手可及')}}。</div>
                    </div>
                </div>


                <div style="flex: 1; display: flex; flex-wrap: wrap; text-align: justify;">

                    <div style="width: 33.33%;">
                        <div class="label" style="font-size: 20px;">{{t('Health N 计划')}}</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">{{t('怎么锻造NFT健康档案')}}</div>
                    </div>

                    <div style="width: 33.33%;" v-for="(item, index) in contents" :key="index">
                        <div class="label" style="font-size: 20px;">{{ item.title }}</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;" v-for="(sub, subIndex) in item.contents" :key="subIndex">{{sub.title}}</div>
                    </div>
                </div>

            </div>


            <div
                style="border-top: 1px solid rgba(40, 86, 250, 0.2); height: 60px; text-align: center; font-size: 14px; line-height: 60px;">
                <div>
                    ©2025 HEALTH N. All rights reserved.
                </div>
                <!-- <div>
                <img :src="footer01" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer02" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer05" :width="24" alt="" style="margin-right: 10px;">
            </div> -->
            </div>

        </div>



        <div v-else class="content"
            style="padding: 20px 0; box-sizing: border-box; display: flex; flex-direction: column; height: 100%; ">

            <div style="display: flex; flex: 1;">
                <div style="flex: 1; color: #FFF;">

                    <div style="display: flex; align-items: center; margin-bottom: 40px;">
                        <img :src="logo" alt="">
                        <!-- <div style="margin-left: 4px;">HEALTH N</div> -->
                    </div>

                    <div style="display: flex; font-size: 18px;">
                        <div>{{t('智能')}}</div>
                        <div style="color: rgba(40, 86, 250, 1);">{{t('AI问诊')}}</div>
                        <div>，{{t('健康咨询触手可及')}}。</div>
                    </div>
                </div>


                <div style="flex: 2; display: flex; justify-content: space-around; text-align: justify;">

                    <div>
                        <div class="label">{{t('Health N 计划')}}</div>
                        <div class="link">{{t('怎么锻造NFT健康档案')}}</div>
                    </div>

                    <div v-for="(item, index) in contents" :key="index">
                        <div class="label">{{ item.title }}</div>
                        <div class="link" v-for="(sub, subIndex) in item.contents">
                            {{sub.title}}
                        </div>
                    </div>
                </div>

            </div>


            <div
                style="border-top: 1px solid rgba(40, 86, 250, 0.2); height: 80px; display: flex; justify-content: space-between; align-items: center; font-size: 14px;">
                <div>
                    ©2025 HEALTH N. All rights reserved.
                </div>
                <div>
                    <img :src="footer01" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer02" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer05" :width="24" alt="" style="margin-right: 10px;">
                </div>
            </div>
        </div>
    </section>
</template>


<style scoped>
.label {
    font-size: 18px;
    color: #FFF;
    margin-bottom: 30px;
    font-weight: bold;
}

.link {
    font-size: 14px;
    line-height: 28px;
    color: rgba(152, 154, 169, 1);
    cursor: pointer;
}

.link:hover {
    color: rgba(40, 86, 250, 1);
}
</style>
<!-- color: rgba(152, 154, 169, 1) -->
