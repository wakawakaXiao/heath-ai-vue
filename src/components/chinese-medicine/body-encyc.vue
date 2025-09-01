<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:51:37
 * @LastEditTime: 2025-08-03 20:59:35
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\chinese-medicine\body-Encyc.vue
 *
-->
<template>

    <section>

        <!-- <div v-if="isMobile" class="text-white" style="width: 90%; margin: 0 auto;">

            <div style="margin-bottom: 60px;">
                <div style="font-size: 42px; font-weight: bold; line-height: 72px;">特色功能</div>

                <el-row :gutter="20">
                    <el-col v-for="i in 4" :span="12" style="margin-bottom: 20px;">
                        <div
                            style="display: flex; height: 210px; padding: 20px; box-sizing: border-box; background-color: #111120;  border-radius: 15px;">

                            <div style="height: 100%; width: 210px;">
                                <img src="@/assets/images/tcm/img01.png" alt=""
                                    style="width: 100%; height: 100%; border-radius: 15px;">
                            </div>

                            <div style="width: 30px;"></div>

                            <div style="flex: 1; display: flex; flex-direction: column;">
                                <div style="font-size: 36px; flex: 1; ">中医介绍</div>

                                <div
                                    style="color: rgba(152, 154, 169, 1); font-size: 24px; line-height: 36px; text-align: justify;">
                                    在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统。
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>


            <div style="width: 100%; display: flex; flex-direction: column; margin-bottom: 60px;">

                <div style="font-size: 42px; font-weight: bold; line-height: 72px;">人体九大系统</div>

                <el-row :gutter="20">
                    <el-col v-for="i in 3" :span="8" style="height: auto;">
                        <div
                            style="height: 100%; display: flex; flex-direction: column; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                            <img src="@/assets/images/tcm/img01.png" width="100%" alt="" style="border-radius: 15px;">

                            <div style="margin-bottom: 30px;"></div>

                            <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around;">
                                <div style="font-size: 36px;">介绍标题</div>

                                <div
                                    style="color: rgba(152, 154, 169, 1); font-size: 24px; line-height: 36px; text-align: justify;">
                                    在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑开启健康新纪元。在医疗智能化浪潮中，我们融合前沿
                                    AI 技术与深厚医学。
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>



            <div style="width: 100%; display: flex; flex-direction: column;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">人体九大系统</div>
                <el-row>
                    <el-col v-for="i in 8" :span="24" style="height: auto; margin-bottom: 20px;">
                        <div
                            style="height: 100%; display: flex; align-items: center; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                            <div
                                style="width: 160px; height: 160px; border-radius: 15px; background-color: #0b0b0b; overflow: hidden;">
                                <img src="@/assets/images/tcm/img02.png" width="100%" height="100%" alt="">
                            </div>

                            <div style="flex: 1; display: flex; justify-content: center;">
                                <el-button
                                    style="width: 180px; height: 60px; font-size: 32px; color: #FFF; border-radius: 50px; background-color: #171923; border: 1px solid rgba(255, 255, 255, 0.1);">运动系统</el-button>
                            </div>


                            <div style="flex: 1; display: flex; justify-content: center;">
                                <span style="font-size: 32px;">34个</span>
                            </div>

                            <div style="width: 690px; height: 100%; display: flex; flex-direction: column; ">
                                <div style="flex: 1; font-size: 32px;">颈椎：不管看起来长短，所有人的脖子都是7节。</div>

                                <div style="font-size: 24px; color: #989AA9; line-height: 32px;">
                                    颈椎位于头以下、胸椎以上的部位。位于脊柱颈段，共7块，围绕在颈髓及其脊膜的四周。由椎间盘和韧带相连，形成向前凸的生理弯曲。</div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div> -->

        <div v-if="isMobile" class=" text-white" style="width: 90%; margin: 0 auto;">

            <!-- 特色功能 -->
            <div style="margin-bottom: 60px;">
                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section1.title }}</div>

                <el-row :gutter="20">
                    <el-col v-for="(item,index) in features" :span="24" style="margin-bottom: 20px;">
                        <div
                            style="display: flex; height: 210px; padding: 20px; box-sizing: border-box; background-color: #111120;  border-radius: 15px;">

                            <div style="height: 100%; width: 210px;">
                                <img :src="item.imageUrl || img02" alt=""
                                    style="width: 100%; height: 100%; border-radius: 15px;">
                            </div>

                            <div style="width: 30px;"></div>

                            <div style="flex: 1; display: flex; flex-direction: column;">
                                <div style="font-size: 24px; flex: 1; ">{{ item.title }}</div>

                                <div
                                    style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 36px; text-align: justify;">
                                    {{item.content}}
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>

            <!-- 人体九大系统 -->
            <!-- <div style="width: 100%; display: flex; flex-direction: column; margin-bottom: 60px;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">人体九大系统</div>

                <el-row :gutter="20">
                    <el-col v-for="i in 4" :span="24" style="margin-bottom: 20px;">
                        <div
                            style="display: flex; height: 210px; padding: 20px; box-sizing: border-box; background-color: #111120;  border-radius: 15px;">

                            <div style="height: 100%; width: 210px;">
                                <img src="@/assets/images/tcm/img01.png" alt=""
                                    style="width: 100%; height: 100%; border-radius: 15px;">
                            </div>

                            <div style="width: 30px;"></div>

                            <div style="flex: 1; display: flex; flex-direction: column;">
                                <div style="font-size: 24px; flex: 1; ">中医介绍</div>

                                <div
                                    style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 36px; text-align: justify;">
                                    在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统。
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div> -->


            <!-- 人体九大系统 -->
            <div style="width: 100%; display: flex; flex-direction: column;">
                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section2.title }}</div>
                <el-row>
                    <el-col v-for="(item,index) in bodySystems" :key="index" :span="24" style="margin-bottom: 20px;">
                        <div
                            style="height: 100%; display: flex; flex-direction: column; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                            <div class="flex align-center justify-between" style="margin-bottom: 30px;">
                                <div style="flex: 1;">
                                    <div
                                        style="width: 104px; height: 104px; border-radius: 15px; background-color: #0b0b0b; overflow: hidden;">
                                        <img :src="item.imageUrl || img02" width="100%" height="100%" alt="">
                                    </div>
                                </div>

                                <div style="flex: 1; display: flex; justify-content: center;">
                                    <el-button
                                        style="width: 120px; height: 48px; font-size: 20px; color: #FFF; border-radius: 50px; background-color: #171923; border: 1px solid rgba(255, 255, 255, 0.1);">
                                        {{ item.title }}</el-button>
                                </div>


                                <div style="flex: 1; display: flex; justify-content: center;">
                                    <span style="font-size: 20px;">{{ item.slug || 0}}{{ t('个') }}</span>
                                </div>

                            </div>

                            <div style="height: 100%; display: flex; flex-direction: column;">
                                <div style="flex: 1; font-size: 24px; margin-bottom: 15px;">{{ item.summary }}</div>

                                <div style="font-size: 16px; color: #989AA9; line-height: 32px;">
                                {{item.content}}
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </div>

        <div v-else class="content text-white">

            <!-- 特色功能 -->
            <div style="margin-bottom: 60px;">
                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section1.title }}</div>

                <el-row :gutter="20">
                    <el-col v-for="(item,index) in features" :key="index" :span="12" style="margin-bottom: 20px;">
                        <div
                            style="display: flex; height: 210px; padding: 20px; box-sizing: border-box; background-color: #111120;  border-radius: 15px;">

                            <div style="height: 100%; width: 210px;">
                                <img :src="item.imageUrl || img02" alt=""
                                    style="width: 100%; height: 100%; border-radius: 15px;">
                            </div>

                            <div style="width: 30px;"></div>

                            <div style="flex: 1; display: flex; flex-direction: column;">
                                <div style="font-size: 24px; flex: 1; ">{{ item.title }}</div>

                                <div class="overflow-auto"
                                    style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 28px; text-align: justify;">
                                    {{item.content}}
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div>

            <!-- 人体九大系统 -->
            <!-- <div style="width: 100%; display: flex; flex-direction: column; margin-bottom: 60px;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">人体九大系统</div>

                <el-row :gutter="20">
                    <el-col v-for="i in 3" :span="8" style="height: 530px;">
                        <div
                            style="height: 100%; display: flex; flex-direction: column; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                            <img src="@/assets/images/tcm/img01.png" width="100%" alt="" style="border-radius: 15px;">

                            <div style="margin-bottom: 30px;"></div>

                            <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around;">
                                <div style="font-size: 24px;">介绍标题</div>

                                <div
                                    style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 36px; text-align: justify;">
                                    在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑开启健康新纪元。在医疗智能化浪潮中，我们融合前沿
                                    AI 技术与深厚医学。
                                </div>
                            </div>
                        </div>
                    </el-col>
                </el-row>
            </div> -->


            <!-- 人体九大系统 -->
            <div style="width: 100%; display: flex; flex-direction: column;">

                <div style="font-size: 28px; font-weight: bold; line-height: 72px;">{{ section2.title }}</div>
                <el-row>
                    <el-col v-for="(item,index) in bodySystems" :key="index" :span="24" style="height: 180px; margin-bottom: 20px;">
                        <div
                            style="height: 100%; display: flex; align-items: center; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                            <div
                                style="width: 104px; height: 104px; border-radius: 15px; background-color: #0b0b0b; overflow: hidden;">
                                <img :src="item.imageUrl || img02" width="100%" height="100%" alt="">
                            </div>

                            <div style="flex: 1; display: flex; justify-content: center;">
                                <el-button
                                    style=" height: 48px; font-size: 20px; color: #FFF; border-radius: 50px; background-color: #171923; border: 1px solid rgba(255, 255, 255, 0.1);">
                                    {{ item.title }}</el-button>
                            </div>


                            <div style="flex: 1; display: flex; justify-content: center;">
                                <span style="font-size: 20px;">{{ item.slug }}{{ t('个') }}</span>
                            </div>

                            <div style="width: 690px; height: 100%; display: flex; flex-direction: column;">
                                <div style="flex: 1; font-size: 20px;">{{ item.summary }}</div>

                                <div class="overflow-auto" style="font-size: 16px; color: #989AA9; line-height: 28px;">
                                {{item.content}}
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
import img02 from '@/assets/images/tcm/img02.png'
import {useI18nStore} from "@/store/i18n";
import {watch, computed, ref, nextTick, onMounted} from "vue";
import { useI18n } from 'vue-i18n';
const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const i18nStore = useI18nStore()
const { t } = useI18n()

// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        loadData()
    })
})
const section1 = ref<any>({})
const section2 = ref<any>({})
const features = ref<any>([])
const bodySystems = ref<any>([])

onMounted(() => {
    loadData()
})

const loadData = () => {
    getCMSSections( {
        code: 'cm-feature',
        pageId:2
    }).then(res=>{
        if (res.rows && res.rows.length > 0){
            section1.value = res.rows[0]
            loadContent(0, res.rows[0].id)
        }

    })
    getCMSSections( {
        code: 'body-system',
        pageId:2
    }).then(res=>{
        if (res.rows && res.rows.length > 0){
            section2.value = res.rows[0]
            loadContent(1, res.rows[0].id)
        }
    })
}
const loadContent = (index: number, id: number) => {
    getCMSContents( {
        sectionId:id
    }).then(res=>{
        console.log(res)
        if (res.rows){
            if (index === 0) {
                features.value = res.rows
            } else {
                bodySystems.value = res.rows
            }
        }
    })
}

</script>

<style lang="css" scoped></style>
