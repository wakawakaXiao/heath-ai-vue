<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 10:44:37
 * @LastEditTime: 2025-08-03 20:15:04
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\home\About.vue
 *
-->
<template>

    <div v-if="isMobile" class="flex flex-direction justify-between text-white" style="height: 100%; padding: 0px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex align-center">
                <div>{{ t('关于') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{sectionInfo.title || 'HEALTH N'}}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 56%; text-align: center; line-height: 32px;">
                {{sectionInfo.description || '我们是一家致力于人工智能技术研发与应用的公司。作为业内领先的AI企业，我们致力于开发和提供最先进、最优秀的AI产品和服务，将人工智能技术应用于各个行业。'}}
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
            <el-row :gutter="40" style="width: 100%;">
                <el-col v-for="(card, i) in cards" :key="i" :xs="24" :sm="8" style="margin-bottom: 20px;">
                    <div class="card-mb" style="overflow: clip;">
                        <img :src="card.imageUrl || about01" alt="" style="width: 160px; flex-shrink: 0; margin-right: 20px;">

                        <div style="text-align: justify;">
                            <div style="font-size: 18px; font-weight: bold; margin-bottom: 15px;">{{ card.title }}</div>

                            <div style="color: rgba(152, 154, 169, 1); font-size: 14px; line-height: 28px;max-lines: 5;">
                                {{ card.content }}
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>


    <div v-else class="flex flex-direction justify-between text-white" style="height: 100%; padding: 50px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex align-center">
                <div>{{ t('关于') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ sectionInfo.title || 'HEALTH N' }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 750px; text-align: center; line-height: 32px;">
                {{sectionInfo.description || '我们是一家致力于人工智能技术研发与应用的公司。作为业内领先的AI企业，我们致力于开发和提供最先进、最优秀的AI产品和服务，将人工智能技术应用于各个行业。'}}
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
            <el-row :gutter="40" style="width: 1200px;">
                <el-col v-for="(card, i) in cards" :key="i" :span="8">
                    <div class="card" style="overflow: clip;">
                        <img :src="card.imageUrl || about01" alt="">

                        <div style="font-size: 28px; font-weight: bold;">{{ card.title }}</div>

                        <div style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 36px;">
                            {{ card.content }}
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
    </div>
</template>
<script setup lang="ts">
import about01 from '@/assets/images/about01.png'
import about02 from '@/assets/images/about02.png'
import about03 from '@/assets/images/about03.png'
import {computed, ref, watch, nextTick, onMounted} from 'vue';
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

const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})
const sectionInfo = ref<any>({});
const cards = ref<any>([]);
// const cards = ref([
//     {
//         src: about01,
//         title: '关于企业',
//         content: '在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑开启健康新纪元。在医疗智能化浪潮中，我们融合前沿 AI 技术与深厚医学。'
//     }, {
//         src: about02,
//         title: '关于项目',
//         content: '在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑开启健康新纪元。在医疗智能化浪潮中，我们融合前沿 AI 技术与深厚医学。'
//     }, {
//         src: about03,
//         title: '关于企业',
//         content: '在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑开启健康新纪元。在医疗智能化浪潮中，我们融合前沿 AI 技术与深厚医学。'
//     },
// ])

const loadData = ()=>{
    getCMSSections({
        code: 'about',
        pageId: 1,
    }).then(res=>{
        if (res.rows && res.rows.length > 0) {
            sectionInfo.value = res.rows[0];
            loadContents();
        }
    })
}
const loadContents = ()=>{
    getCMSContents({
        sectionId: sectionInfo.value.id
    }).then(res=>{
        if (res.rows && res.rows.length > 0) {
            cards.value = res.rows
        }
    })
}

onMounted(()=> {
    loadData()
})

</script>


<style lang="css" scoped>
.card-mb {
    background-color: #111120;
    border-radius: 25px;
    padding: 20px;
    box-sizing: border-box;
    display: flex;
}

.card {
    height: 530px;
    background-color: #111120;
    border-radius: 25px;
    padding: 20px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.card:hover {
    background-color: #2856FA;
}

</style>
