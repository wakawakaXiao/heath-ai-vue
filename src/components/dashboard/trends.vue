<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 17:21:02
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\dashboard\trends.vue
 * 
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%; margin: auto; display: flex; flex-direction: column; ">
            <div style="font-size: 28px; font-weight: bold; line-height: 56px;">Symptom Trends Over Time</div>

            <div class="flex flex-direction"
                style="height: auto; background-color: #111120; border-radius: 15px;  box-sizing: border-box; border: 1px solid #555;">


                <div style="padding: 20px;">
                    <div class="flex" style="width: 100%; font-size: 14px; flex-wrap: wrap;">
                        <div v-for="(item, i) in Trends" :key="i" style="padding: 5px; box-sizing: border-box; width: 50%;;">
                            <div class="flex flex-direction justify-around" style="height: 108px; border-radius: 15px; border: 1px solid #555; padding: 15px 20px; box-sizing: border-box;">
                        
                                <div class="flex align-center justify-center">
                                    <img :src="item.icon" :width="36" alt="">
                                    <div style="font-size: 22px;">{{ item.title }}</div>
                                </div>

                                <div> 
                                    <el-progress :percentage="75" :color="item.color" :stroke-width="8" :show-text="false"  />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div class="flex" style="width: 100%; height: 320px;">
                    <div ref="echartRef" class="flex-sub"></div>
                </div>

                <div style="border-top: 1px solid #232331; padding: 20px;">
                    <div class="flex align-center" style="font-size: 14px; color: #FF9500; background-color: rgba(255, 149, 0, 0.05); padding: 10px 15px; border-radius: 10px; border: 1px solid rgba(255, 149, 0, 0.5);">
                        <el-icon :size="18"><Warning /></el-icon>
                        <span style="margin: 0 6px;">本时间段用户睡眠完好，皮肤方面也不错，消化系统稍微差了一些。</span>
                        <el-button class="ex-button"
                            style="height: 28; font-size: 12px; border-radius: 50px;">AI问诊</el-button>
                    </div>
                </div>
            </div>
        </div>


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">
            <div style="font-size: 20px; font-weight: bold; line-height: 56px;">Symptom Trends Over Time</div>

            <div class="flex flex-direction"
                style="height: 560px; background-color: #111120; border-radius: 15px;  box-sizing: border-box; border: 1px solid #555;">


                <div style="padding: 20px;">
                    <div class="flex" style="width: 100%; font-size: 14px;">
                        <div v-for="(item, i) in Trends" :key="i" class="flex-sub flex flex-direction justify-between" style="height: 88px; border-radius: 15px; border: 1px solid #555; padding: 15px; box-sizing: border-box;">
                    
                            <div class="flex align-center justify-center">
                                <img :src="item.icon" :width="32" alt="">
                                <div style="font-size: 16px;">{{ item.title }}</div>
                            </div>

                            <div> 
                                <el-progress :percentage="75" :color="item.color" :stroke-width="8" :show-text="false"  />
                            </div>
                        </div>
                    </div>
                </div>


                <div class="flex-sub flex">
                    <div ref="echartRef" class="flex-sub"></div>
                </div>

                <div style="border-top: 1px solid #232331; padding: 20px;">
                    <div class="flex align-center" style="font-size: 14px; color: #FF9500; background-color: rgba(255, 149, 0, 0.05); padding: 10px 15px; border-radius: 10px; border: 1px solid rgba(255, 149, 0, 0.5);">
                        <el-icon :size="18"><Warning /></el-icon>
                        <span style="margin: 0 6px;">本时间段用户睡眠完好，皮肤方面也不错，消化系统稍微差了一些。</span>
                        <el-button class="ex-button"
                            style="height: 28; font-size: 12px; border-radius: 50px;">AI问诊</el-button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
// import img02 from '@/assets/images/img02.png'
// import img03 from '@/assets/images/img03.png'

import img02 from '@/assets/images/dashboard/img02.png'
import img03 from '@/assets/images/dashboard/img03.png'
import img04 from '@/assets/images/dashboard/img04.png'
import img05 from '@/assets/images/dashboard/img05.png'
import img06 from '@/assets/images/dashboard/img06.png'

import * as echarts from 'echarts'


const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))

const Trends = ref([
    {
        title: 'Physical',
        icon: img02,
        color: '#FF3B30'
    }, {
        title: 'Digestive',
        icon: img03,
        color: '#FFCC00'
    }, {
        title: 'Respiratory',
        icon: img02,
        color: '#007AFF'
    }, {
        title: 'Mental/Emotional',
        icon: img02,
        color: '#34C759'
    }, {
        title: 'Sleep',
        icon: img04,
        color: '#32ADE6'
    }, {
        title: 'Skin',
        icon: img05,
        color: '#AF52DE'
    }, {
        title: 'Six Life',
        icon: img06,
        color: '#00C7BE'
    }, 
])


const echartRef = ref()
const option = ref({
    // tooltip: {
    //     trigger: 'item',
    //     formatter: '{a} <br/>{b} : {c} ({d}%)',
    // },
    legend: {
        data: ['Overall Severity', 'Mental/Emotional', 'Physical'],
        orient: 'horizontal',
        left: 'center',
        itemGap: 30,
        textStyle: {
            fontSize: 14
        },
        itemStyle: {
            opacity: 0,
        },
    },
    grid: {
        top: 30,
        left: 30,
        right: 30,
        bottom: 60,
        containLabel: true
    },
    xAxis: {
        type: 'category',
        data: ['8/05', '9/05', '10/04', '11/05', '12/05', '13/05', '13/05']
    },
    yAxis: {
        type: 'value',
        splitLine: {
            show: true,
            lineStyle: {
                type: 'dashed', // 设置分割线为虚线
                color: '#666', // 设置虚线颜色
                width: 1 // 设置虚线宽度
            }
        }
    },
    series: [
        {
            name: 'Overall Severity',
            type: 'line',
            data: [820, 932, 901, 934, 1290, 1330, 1320],
            symbol: 'none',
            smooth: true,
            lineStyle: {
                color: '#FF7070', // 红色
                width: 2
            },
        }, {
            name: 'Mental/Emotional',
            type: 'line',
            data: [420, 232, 201, 234, 390, 330, 420],
            symbol: 'none',
            smooth: true,
            lineStyle: {
                color: '#0077FF', // 蓝色
                width: 2
            },
        }, {
            name: 'Physical',
            type: 'line',
            data: [620, 332, 201, 334, 490, 530, 620],
            symbol: 'none',
            smooth: true,
            lineStyle: {
                color: '#0D7553', // 绿色
                width: 2
            },
        }, 
    ],
});


onMounted(()=> {
    
    const echart = echarts.init(echartRef.value)
    echart.setOption(option.value)
})
</script>


<style lang="css" scoped>

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}
</style>
