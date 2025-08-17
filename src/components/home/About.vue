<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 10:44:37
 * @LastEditTime: 2025-08-03 20:15:04
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\home\About.vue
 *
-->
<script setup lang="ts">
import about01 from '@/assets/images/about01.png'
import about02 from '@/assets/images/about02.png'
import about03 from '@/assets/images/about03.png'
import { computed, ref } from 'vue';
import {getCMSSections} from "@/api/cms";


const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const cards = ref([]);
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
    }).then(res=>{
        if (res.rows && res.rows.length > 0) {
            let vs:any = []
            res.rows.forEach(item=>{
                let v = {
                    src:item.thumbnail || about01,
                    title: item.title,
                    content: item.description
                }
                vs.push(v)
            })
            cards.value = vs
        }
    })
}

onMounted(()=> {
    loadData()
})

</script>


<template>
    <!-- <div v-if="isMobile" class="flex flex-direction justify-between text-white" style="height: 100%; padding: 50px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex align-center">
                <div>关于</div>
                <div style="color: rgba(40, 86, 250, 1);">HEALTH N</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 56%; text-align: center; line-height: 32px;">
                我们是一家致力于人工智能技术研发与应用的公司。作为业内领先的AI企业，我们致力于开发和提供最先进、最优秀的AI产品和服务，将人工智能技术应用于各个行业。
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
            <el-row :gutter="40" style="width: 1200px;">
                <el-col v-for="(card, i) in cards" :key="i" :span="8">
                    <div class="card">
                        <img :src="card.src" alt="">

                        <div style="font-size: 28px; font-weight: bold;">{{ card.title }}</div>

                        <div style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 36px;">
                           {{ card.content }}
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
    </div> -->

    <div v-if="isMobile" class="flex flex-direction justify-between text-white" style="height: 100%; padding: 0px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex align-center">
                <div>关于</div>
                <div style="color: rgba(40, 86, 250, 1);">HEALTH N</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 56%; text-align: center; line-height: 32px;">
                我们是一家致力于人工智能技术研发与应用的公司。作为业内领先的AI企业，我们致力于开发和提供最先进、最优秀的AI产品和服务，将人工智能技术应用于各个行业。
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
            <el-row :gutter="40" style="width: 100%;">
                <el-col v-for="(card, i) in cards" :key="i" :xs="24" :sm="8" style="margin-bottom: 20px;">
                    <div class="card-mb">
                        <img :src="card.src" alt="" style="width: 160px; flex-shrink: 0; margin-right: 20px;">

                        <div style="text-align: justify;">
                            <div style="font-size: 18px; font-weight: bold; margin-bottom: 15px;">{{ card.title }}</div>

                            <div style="color: rgba(152, 154, 169, 1); font-size: 14px; line-height: 28px;">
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
                <div>关于</div>
                <div style="color: rgba(40, 86, 250, 1);">HEALTH N</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 750px; text-align: center; line-height: 32px;">
                我们是一家致力于人工智能技术研发与应用的公司。作为业内领先的AI企业，我们致力于开发和提供最先进、最优秀的AI产品和服务，将人工智能技术应用于各个行业。
            </div>
        </div>

        <div style="flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center;">
            <el-row :gutter="40" style="width: 1200px;">
                <el-col v-for="(card, i) in cards" :key="i" :span="8">
                    <div class="card">
                        <img :src="card.src" alt="">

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
