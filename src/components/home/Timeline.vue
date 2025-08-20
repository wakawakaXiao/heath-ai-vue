<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 10:44:37
 * @LastEditTime: 2025-08-20 22:20:48
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\home\Timeline.vue
 *
-->
<script setup lang="ts">
import {computed, ref, watch, nextTick} from 'vue';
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

const active = ref('2025-2')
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
const sectionInfo = ref<any>({});
const cards = ref<any>([]);

const onSelected = (year: number,q:number) => {
    const s = year+"-"+q
    console.log(s)
    active.value = s;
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


const loadData =  () => {
    getCMSSections({
        code: 'timeline',
        pageId:1
    }).then(res=>{
        if (res.rows){
            sectionInfo.value = res.rows[0];
            loadContents();
        }
    })
};

const loadContents = () => {
    getCMSContents( {sectionId: sectionInfo.value.id}).then(res=>{
        if (res.rows){
            let years = buildTree(res.rows)
            cards.value = years;
        }
    })
}

const buildTree = (data: any) => {
    const years: any[] = [];
    const yearMap = new Map<string, any>(); // year -> { year, children: quarterMap }
    const quarterMapMap = new Map<string, Map<string, any>>(); // year -> (quarter -> { quarter, children: [...] })

    // 先按 summary 排序，保证顺序
    data
        .sort((a, b) => {
            const sa = a.summary.split('-');
            const sb = b.summary.split('-');
            if (sa[0] !== sb[0]) return parseInt(sa[0]) - parseInt(sb[0]); // 年
            if (sa[1] !== sb[1]) return parseInt(sa[1].slice(1)) - parseInt(sb[1].slice(1)); // Q1 -> 1
            return parseInt(sa[2]) - parseInt(sb[2]); // 月
        })
        .forEach(item => {
            const summary = item.summary;
            const ss = summary.split('-');
            if (ss.length !== 3) return; // 忽略格式错误的数据

            const yearStr = ss[0];
            const quarterStr = ss[1]; // Q1, Q2...
            const monthStr = ss[2];

            // 获取年节点
            if (!yearMap.has(yearStr)) {
                const yearNode = {
                    year: yearStr,
                    children: []
                };
                yearMap.set(yearStr, yearNode);
                years.push(yearNode);

                quarterMapMap.set(yearStr, new Map());
            }
            const yearNode = yearMap.get(yearStr);
            const quarterMap = quarterMapMap.get(yearStr)!;

            // 获取季度节点
            if (!quarterMap.has(quarterStr)) {
                const quarterNode = {
                    quarter: quarterStr,
                    children: []
                };
                quarterMap.set(quarterStr, quarterNode);
                yearNode.children.push(quarterNode);
            }
            const quarterNode = quarterMap.get(quarterStr);

            // 添加月节点
            quarterNode.children.push({
                month: monthStr,
                title: item.title,
                content: item.content,
            });
        });

    // 对年、季度、月进行排序（虽然插入时已排序，但确保顺序）
    years.sort((a, b) => parseInt(a.year) - parseInt(b.year));

    years.forEach(yearNode => {
        yearNode.children.sort((a: any, b: any) =>
            parseInt(a.quarter.slice(1)) - parseInt(b.quarter.slice(1))
        );
    });

    return years;
 }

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
                <div>{{ t('项目') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('路线图') }}</div>
            </div>

            <div
                style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; width: 750px; text-align: center; line-height: 32px;">
                PROJECT ROADMAP
            </div>
        </div>

        <div style="flex: 1; width: 90%;">
            <el-timeline >
                <el-timeline-item v-for="(year, index) in cards" :key="index" placement="top"
                    type="primary" color="#2856FA" size="large" :hollow="true"
                    :timestamp="year.year">

                    <div style="color: #FFF; background-color: #111120; border-radius: 15px;" v-for="(quarter,qIndex) in year.children">
                        <div style="font-size: 18px; padding: 20px;">{{ quarter.quarter }}{{ t('季度') }}</div>

                        <div>
                            <div style="display: flex; flex-direction: column; padding: 10px;">
                                <div v-for="(month,mIndex) in quarter.children" :key="mIndex"
                                    style="flex: 1; display: flex; flex-direction: column; justify-content: center; margin-bottom: 20px;">
                                    <div style="color: #FFF; font-size: 16px; line-height: 28px; color: #bbb;">
                                        <el-icon>
                                            <CaretRight style="color: rgba(40, 86, 250, 1);" />
                                        </el-icon>
                                        {{ month.title }}
                                    </div>
                                    <div
                                        style="font-size: 14px; padding-left: 22px; color: #666;">
                                        {{ month.content }}</div>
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
                <div>{{ t('项目') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('路线图') }}</div>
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
                        <template v-for="(card, i) in cards" :key="i">

                            <!-- @click="onSelected(card.year,quarter.quarter)" -->
                            <el-col v-for="(quarter, qIndex) in card.children" :span="6" style="display: flex; flex-direction: column; align-items: center;" >
                                <div class="dig">
                                    <div class="lt-dig"></div>
                                </div>

                                <!-- :class="['card', active === (card.year+'-'+quarter.quarter) ? 'card-active' : '']" -->
                                <div class="card">

                                    <!-- :class="[active === (card.year+'-'+quarter.quarter) ? 'inner-card-active' : '']" -->
                                    <div class="inner-card" 
                                         style="display: flex; flex-direction: column; width: 100%; height: 100%;">
                                        <div
                                            style="font-size: 32px; text-indent: 1em; color: rgba(40, 86, 250, 1); font-weight: bold;">
                                            {{ card.year }}
                                        </div>

                                        <div style="flex: 1; display: flex; flex-direction: column; padding: 20px; box-sizing: border-box;">
                                            <div
                                                style="font-size: 24px; border-bottom: 1px solid #FFf; height: 60px; line-height: 60px;">
                                                {{ quarter.quarter }} {{ t('季度') }}
                                            </div>

                                            <div style="flex: 1; display: flex; flex-direction: column; margin-top: 10px;">
                                                <div v-for="(sub,subIndex) in quarter.children" style="flex: 1; display: flex; flex-direction: column; justify-content: center;">
                                                    <div style="color: #FFF; font-size: 18px; line-height: 28px;">
                                                        <el-icon>
                                                            <CaretRight style="color: rgba(40, 86, 250, 1);" />
                                                        </el-icon>
                                                        {{ sub.title }}
                                                    </div>
                                                    <div style="font-size: 16px; padding-left: 22px;">
                                                        {{sub.content}}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </el-col>
                        </template>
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

.card:hover {
    background-image: url('@/assets/images/timeline01.png');
    margin-top: 40px;
    color: #bbb !important;
    transition: .6S;
}

.inner-card:hover {
    background-image: url('@/assets/images/timeline02.png');
}


/* .card-active {
    background-image: url('@/assets/images/timeline01.png');
    margin-top: 40px;
    color: #bbb !important;
} */

.inner-card-active {
    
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
