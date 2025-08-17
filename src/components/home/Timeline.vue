<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 10:44:37
 * @LastEditTime: 2025-08-03 20:16:12
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\home\Timeline.vue
 *
-->
<script setup lang="ts">
import { computed, ref } from 'vue';
import {getCMSSections} from "@/api/cms";


const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const active = ref(2)
// const cards = ref([
//     {
//         year: '2022',
//         title: '第一季度 1月-3月',
//     }, {
//         year: '2023',
//         title: '第二季度 4月-6月',
//     }, {
//         year: '2024',
//         title: '第三季度 7月-9月',
//     }, {
//         year: '2025',
//         title: '第四季度 10月-12月',
//     },
// ])
const cards = ref<any>([])

const onSelected = (index: number) => {
    active.value = index
}


const activities = [
  {
    content: 'Custom icon',
    timestamp: '2018-04-12 20:46',
    size: 'large',
    type: 'primary',
  },
  {
    content: 'Custom color',
    timestamp: '2018-04-03 20:46',
    color: '#0bbd87',
  },
  {
    content: 'Custom size',
    timestamp: '2018-04-03 20:46',
    size: 'large',
  },
  {
    content: 'Custom hollow',
    timestamp: '2018-04-03 20:46',
    type: 'primary',
    hollow: true,
  },
  {
    content: 'Default node',
    timestamp: '2018-04-03 20:46',
  },
]


const loadData = async () => {
    try {
        const mainRes = await getCMSSections({
            code: 'timeline',
            parentId: 0
        });

        if (!mainRes.rows) return;

        // 并行加载所有子节点
        const subPromises = mainRes.rows.map(async (item) => {
            const subRes = await getCMSSections({
                code: 'timeline',
                parentId: item.id // 假设 item 有 id 字段
            });
            return {
                year: item.title,
                title: item.description,
                subs: subRes.rows || []
            };
        });

        // 等待所有子节点加载完成
        const cardsData = await Promise.all(subPromises);

        // 更新 cards.value
        cards.value = cardsData;
    } catch (error) {
        console.error('加载数据失败:', error);
        // 可以添加用户友好的错误提示
    }
};

onMounted(()=>{
    loadData()
})

</script>


<template>
    <!-- <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 50px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 72px; font-weight: bold;">
            <div class="flex align-center">
                <div>项目</div>
                <div style="color: rgba(40, 86, 250, 1);">路线图</div>
            </div>

            <div
                style="color: rgba(152, 154, 169, 1); font-size: 32px; font-weight: normal; width: 750px; text-align: center; line-height: 64px;">
                PROJECT ROADMAP
            </div>
        </div>

        <div style="flex: 1; margin-top: 140px;">
            <div style="position: relative;">
                <div class="line"></div>

                <div style="width: 1480px; margin: 0 auto;">
                    <el-row :gutter="40">
                        <el-col v-for="(card, i) in cards" :key="i" :span="6"
                            style="display: flex; flex-direction: column; align-items: center;" @click="onSelected(i)">
                            <div class="dig">
                                <div class="lt-dig"></div>
                            </div>

                            <div :class="['card', active == i ? 'card-active' : '']">

                                <div :class="[active == i ? 'inner-card-active' : '' ]" style="display: flex; flex-direction: column; width: 100%; height: 100%;">
                                    <div
                                        style="font-size: 32px; text-indent: 1em; color: rgba(40, 86, 250, 1); font-weight: bold;">
                                        {{ card.year }}
                                    </div>

                                    <div
                                        style="flex: 1; display: flex; flex-direction: column; padding: 20px; box-sizing: border-box;">
                                        <div
                                            style="font-size: 24px; border-bottom: 1px solid #FFf; height: 60px; line-height: 60px;">
                                            {{ card.title }}
                                        </div>

                                        <div style="flex: 1; display: flex; flex-direction: column; margin-top: 10px;">
                                            <div v-for="i in 3"
                                                style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
                                                <div style="color: #FFF; font-size: 18px; line-height: 28px;">
                                                    <el-icon>
                                                        <CaretRight style="color: rgba(40, 86, 250, 1);" />
                                                    </el-icon>
                                                    基础标题
                                                </div>
                                                <div
                                                    style="font-size: 16px; padding-left: 22px;">
                                                    描述性文字小字，大概准备这一行。</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </div>
        </div>
    </div> -->

    <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 50px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex align-center">
                <div>项目</div>
                <div style="color: rgba(40, 86, 250, 1);">路线图</div>
            </div>

            <div
                style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 750px; text-align: center; line-height: 32px;">
                PROJECT ROADMAP
            </div>
        </div>

        <div style="flex: 1; width: 90%;">
            <el-timeline >
                <el-timeline-item v-for="(activity, index) in cards" :key="index" placement="top"
                    type="primary" color="#2856FA" size="large" :hollow="true"
                    :timestamp="activity.year">

                    <div style="color: #FFF; background-color: #111120; border-radius: 15px;">
                        <div style="font-size: 18px; padding: 20px;">{{ activity.title }}</div>

                        <div>
                            <div style="display: flex; flex-direction: column; padding: 10px;">
                                <div v-for="i in 3"
                                    style="flex: 1; display: flex; flex-direction: column; justify-content: center; margin-bottom: 20px;">
                                    <div style="color: #FFF; font-size: 16px; line-height: 28px; color: #bbb;">
                                        <el-icon>
                                            <CaretRight style="color: rgba(40, 86, 250, 1);" />
                                        </el-icon>
                                        基础标题
                                    </div>
                                    <div
                                        style="font-size: 14px; padding-left: 22px; color: #666;">
                                        描述性文字小字，大概准备这一行。</div>
                                </div>
                            </div>
                        </div>
                    </div>

                </el-timeline-item>
            </el-timeline>
        </div>

        <!-- <div style="flex: 1; margin-top: 80px;">
            <div style="position: relative;">
                <div class="line"></div>

                <div style="width: 1480px; margin: 0 auto;">
                    <el-row :gutter="40">
                        <el-col v-for="(card, i) in cards" :key="i" :span="6"
                            style="display: flex; flex-direction: column; align-items: center;" @click="onSelected(i)">
                            <div class="dig">
                                <div class="lt-dig"></div>
                            </div>

                            <div :class="['card', active == i ? 'card-active' : '']">

                                <div :class="[active == i ? 'inner-card-active' : '' ]" style="display: flex; flex-direction: column; width: 100%; height: 100%;">
                                    <div
                                        style="font-size: 32px; text-indent: 1em; color: rgba(40, 86, 250, 1); font-weight: bold;">
                                        {{ card.year }}
                                    </div>

                                    <div
                                        style="flex: 1; display: flex; flex-direction: column; padding: 20px; box-sizing: border-box;">
                                        <div
                                            style="font-size: 24px; border-bottom: 1px solid #FFf; height: 60px; line-height: 60px;">
                                            {{ card.title }}
                                        </div>

                                        <div style="flex: 1; display: flex; flex-direction: column; margin-top: 10px;">
                                            <div v-for="i in 3"
                                                style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
                                                <div style="color: #FFF; font-size: 18px; line-height: 28px;">
                                                    <el-icon>
                                                        <CaretRight style="color: rgba(40, 86, 250, 1);" />
                                                    </el-icon>
                                                    基础标题
                                                </div>
                                                <div
                                                    style="font-size: 16px; padding-left: 22px;">
                                                    描述性文字小字，大概准备这一行。</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </div>
        </div> -->
    </div>

    <div v-else class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 50px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex align-center">
                <div>项目</div>
                <div style="color: rgba(40, 86, 250, 1);">路线图</div>
            </div>

            <div
                style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 750px; text-align: center; line-height: 32px;">
                PROJECT ROADMAP
            </div>
        </div>

        <div style="flex: 1; margin-top: 80px;">
            <div style="position: relative;">
                <div class="line"></div>

                <div style="width: 1480px; margin: 0 auto;">
                    <el-row :gutter="40">
                        <el-col v-for="(card, i) in cards" :key="i" :span="6"
                            style="display: flex; flex-direction: column; align-items: center;" @click="onSelected(i)">
                            <div class="dig">
                                <div class="lt-dig"></div>
                            </div>

                            <div :class="['card', active == i ? 'card-active' : '']">

                                <div :class="[active == i ? 'inner-card-active' : '']"
                                    style="display: flex; flex-direction: column; width: 100%; height: 100%;">
                                    <div
                                        style="font-size: 32px; text-indent: 1em; color: rgba(40, 86, 250, 1); font-weight: bold;">
                                        {{ card.year }}
                                    </div>

                                    <div
                                        style="flex: 1; display: flex; flex-direction: column; padding: 20px; box-sizing: border-box;">
                                        <div
                                            style="font-size: 24px; border-bottom: 1px solid #FFf; height: 60px; line-height: 60px;">
                                            {{ card.title }}
                                        </div>

                                        <div style="flex: 1; display: flex; flex-direction: column; margin-top: 10px;">
                                            <div v-for="(sub,subIndex) in card.subs" style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
                                                <div style="color: #FFF; font-size: 18px; line-height: 28px;">
                                                    <el-icon>
                                                        <CaretRight style="color: rgba(40, 86, 250, 1);" />
                                                    </el-icon>
                                                    {{ sub.title }}
                                                </div>
                                                <div style="font-size: 16px; padding-left: 22px;">
                                                    {{sub.description}}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </div>
        </div>
    </div>
</template>

<style lang="css" scoped>
.timeline-wrapper {
    padding: 0 80px;
    box-sizing: border-box;
}

.line {
    width: 100%;
    height: 1px;
    background: repeating-linear-gradient(to right, #666, #666 15px, transparent 15px, transparent 20px);
    position: absolute;
    top: 10px;
    left: 0;
}

.dig {
    width: 20px;
    height: 20px;
    background-color: rgba(40, 86, 250, 1);
    border-radius: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.lt-dig {
    width: 10px;
    height: 10px;
    background-color: #000;
    border-radius: 100%;
}

.card {
    width: 342px;
    height: 395px;
    background-image: url('@/assets/images/timeline03.png');
    margin-top: 80px;
    cursor: pointer;
    color: rgba(152, 154, 169, 1);
}



.card-active {
    background-image: url('@/assets/images/timeline01.png');
    margin-top: 40px;
    color: #bbb !important;
}

.inner-card-active {
    background-image: url('@/assets/images/timeline02.png');
}

::v-deep(.el-timeline) {
    --el-timeline-node-color: #999;
}

::v-deep(.el-timeline-item__timestamp) {
    font-size: 32px;
    color: rgba(40, 86, 250, 1);
    font-weight: bold;
}

</style>
