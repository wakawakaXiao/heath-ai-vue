<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:51:37
 * @LastEditTime: 2025-08-03 21:03:30
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\chinese-medicine\physical-assess.vue
 *
-->
<template>

    <section>

        <div v-if="isMobile" class="text-white" style="width: 90%; margin: 0 auto;">

            <!-- 健康档案 -->
            <div style="width: 100%; height: auto; display: flex; flex-direction: column; margin-bottom: 60px;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section1.title }}</div>

                <div class="flex flex-direction"
                    style="flex: 1; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;" v-for="(item,index) in archives" :key="index">

                    <img :src="item.imageUrl || img01" width="100%" alt="" style="border-radius: 15px;">

                    <div style="display: flex; flex-direction: column; justify-content: space-around;">
                        <div style="font-size: 28px; margin: 30px 0 20px 0;">{{ item.title }}</div>

                        <div
                            style="color: rgba(152, 154, 169, 1); font-size: 18px; line-height: 36px; text-align: justify;">
                           {{item.content}}
                        </div>
                    </div>
                </div>
            </div>

            <!-- 关于中医 -->
            <div style="width: 100%; display: flex; flex-direction: column;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section2.title }}</div>

                <el-row :gutter="20">
                    <el-col v-for="(item,index) in abouts" :key="index" :span="24" style="margin-bottom: 20px;">
                        <div style="height: 100%; display: flex; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                            <img :src="item.imageUrl || img01" width="25%" height="auto" alt="" style="border-radius: 15px; flex-shrink: 0;">

                            <div style="flex: 1; ">
                                <div style="display: flex; flex-direction: column; justify-content: space-around; margin-left: 30px;">
                                    <div style="font-size: 24px; margin-bottom: 20px;">{{ item.title }}</div>

                                    <div
                                        style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 28px; text-align: justify;">
                                        {{
                                            item.content
                                        }}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>

        <div v-else class="content text-white">

            <!-- 关于中医 -->
            <div style="width: 100%; height: 430px; display: flex; flex-direction: column; margin-bottom: 60px;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section1.title }}</div>

                <div class="flex"
                     v-for="(item,index) in archives" :key="index"
                    style="flex: 1; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                    <img :src="item.imageUrl || img01" :height="320" alt="" style="border-radius: 15px;">

                    <div style="margin-right: 30px;"></div>

                    <div style="display: flex; flex-direction: column; justify-content: space-around;">
                        <div style="font-size: 28px;">{{ t("中医介绍") }}</div>

                        <div class="overflow-auto"
                            style="color: rgba(152, 154, 169, 1); font-size: 18px; line-height: 1.4; text-align: justify;">
                            {{ t('physical-assess.description' )}}
                        </div>
                    </div>
                </div>
            </div>

            <!-- 场景痛点 -->
            <div style="width: 100%; display: flex; flex-direction: column;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section2.title }}</div>

                <el-row :gutter="20">
                    <el-col v-for="(item,index) in abouts" :span="8" style=" margin-bottom: 20px;padding-bottom: 10px;">
                        <div
                            style="height: 100%; display: flex; flex-direction: column; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                            <img :src="item.imageUrl || img01" width="100%" alt="" style="border-radius: 15px;">

                            <div style="margin-bottom: 30px;"></div>

                            <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around;" class="overflow-auto">
                                <div style="font-size: 24px;">{{ item.title }}</div>

                                <div class="overflow-auto"
                                    style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 1.4; text-align: justify; ">
                                    {{
                                        item.content
                                    }}
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>
    </section>
</template>
<script setup lang="ts">

import {getCMSContents, getCMSSections} from "@/api/cms";
import img01 from '@/assets/images/tcm/img01.png'
import {useI18nStore} from "@/store/i18n";
import { useI18n } from 'vue-i18n';
import {watch} from "vue";

const section1 = ref<any>({})
const section2 = ref<any>({})

const  abouts = ref<any>([])
const  archives = ref<any>([])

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

onMounted(() => {
    loadData()
})

const loadData = ()=>{
    getCMSSections({code:'archive',pageId:2}).then(res=>{
        if (res.rows && res.rows.length > 0){
            section1.value = res.rows[0]
            loadContent(0,res.rows[0].id)
        }
    })
    getCMSSections({code:'cm-about',pageId:2}).then(res=>{
        if (res.rows && res.rows.length > 0){
            section2.value = res.rows[0]
            loadContent(1,res.rows[0].id)
        }
    })
}
const loadContent = (type:number,id:string)=>{
    getCMSContents({sectionId:id}).then(res=>{
        if (res.rows){
            if (type === 0){
                archives.value = res.rows
            }else{
                abouts.value = res.rows
            }
        }
    })
}
</script>

<style lang="css" scoped></style>
