<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-20 22:25:38
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\dashboard\trends.vue
 *
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%; margin: auto; display: flex; flex-direction: column; ">
            <div class="text-white" style="font-size: 28px; font-weight: bold; line-height: 56px;margin: 20px 0;">Symptom Trends Over Time</div>

            <div class="flex flex-direction"
                style="height: auto; background-color: #111120; border-radius: 15px;  box-sizing: border-box; border: 1px solid #555;">


                <div style="padding: 20px;">
                    <div class="flex" style="width: 100%; font-size: 14px; flex-wrap: wrap;">
                        <div v-for="(item, i) in computedTrends" :key="i" style="padding: 5px; box-sizing: border-box; width: 50%;;" @click="handleChangeItem(item)">
                            <div class="flex flex-direction justify-around" style="height: 108px; border-radius: 15px; border: 1px solid #555; padding: 15px 20px; box-sizing: border-box;">

                                <div class="flex align-center justify-center">
                                    <img :src="item.icon" :width="36" alt="">
                                    <div style="font-size: 22px;">{{ item.title }}</div>
                                </div>

                                <div>
                                    <el-progress :percentage="item.percentage" :color="item.color" :stroke-width="8" :show-text="false"  />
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
                        <span style="margin: 0 6px;">{{ healthSummary }}</span>
                        <el-button class="ex-button"
                            style="height: 28; font-size: 12px; border-radius: 50px;" @click="router.push('/ai')">AI问诊</el-button>
                    </div>
                </div>
            </div>
        </div>


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">


            <div class="flex flex-direction"
                style="height: 560px; border-radius: 15px;  box-sizing: border-box; ">


                <div style="padding: 20px;">
                    <div class="flex" style="width: 100%; font-size: 14px;">
                        <div v-for="(item, i) in computedTrends" :key="i" class="pointer flex-sub flex flex-direction justify-between"
						 style="height: 88px; border-radius: 15px; border: 1px solid #555; padding: 15px; box-sizing: border-box; margin: auto 10px;" @click="handleChangeItem(item)">
                            <div class="flex align-center justify-center text-white">
                                <img :src="item.icon" :width="32" alt="">
                                <div style="font-size: 16px;">{{ item.title }}</div>
                            </div>

                            <div>
                                <el-progress :percentage="item.percentage" :color="item.color" :stroke-width="8" :show-text="false"  />
                            </div>
                        </div>
                    </div>
                </div>
				<div class="text-white" style="font-size: 20px; font-weight: bold; line-height: 56px; margin-left: 50px;">Symptom Trends Over Time</div>

                <div class="flex-sub flex">
                    <div ref="echartRef" class="flex-sub"></div>
                </div>

                <div style="border-top: 1px solid #232331; padding: 20px;">
                    <div class="flex align-center" style="font-size: 14px; color: #FF9500; background-color: rgba(255, 149, 0, 0.05); padding: 10px 15px; border-radius: 10px; border: 1px solid rgba(255, 149, 0, 0.5);">
                        <el-icon :size="18"><Warning /></el-icon>
                        <span style="margin: 0 6px;">{{ healthSummary }}</span>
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
import img22 from '@/assets/images/dashboard/img22.png'
import img23 from '@/assets/images/dashboard/img23.png'

import * as echarts from 'echarts'
import { getHealthRecords } from '../../api/medical.js'
import { useUserStore } from '../../store/user.js'
import { useI18n } from 'vue-i18n'
import router from '@/router/index.js'

const { t } = useI18n()

const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))

// 获取用户状态
const userStore = useUserStore()

// 定义健康记录的类型
interface HealthRecord {
    id?: number
    patientId?: number
    userId?: number
    recordTime?: string
    heightCm?: number
    weightKg?: number
    bodyTempC?: number
    bloodGlucoseMmol?: number
    bpSystolic?: number
    bpDiastolic?: number
    heartRateBpm?: number
    sleepMinutes?: number
    giStatus?: string
    skinStatus?: string
    mentalHealth?: string
    respirationStatus?: string
    sexActivityDesc?: string
    extra?: Record<string, any>
    createTime?: string
    [key: string]: any
}

// 响应式数据
const healthRecords = ref<HealthRecord[]>([])
const loading = ref(false)

// 基础趋势配置
const baseTrends = [
    {
        title: 'Physical',
        icon: img02,
        color: '#FF3B30',
        key: 'physical'
    }, {
        title: 'Digestive',
        icon: img03,
        color: '#FFCC00',
        key: 'digestive'
    }, {
        title: 'Respiratory',
        icon: img22,
        color: '#007AFF',
        key: 'respiratory'
    }, {
        title: 'Mental/Emotional',
        icon: img23,
        color: '#34C759',
        key: 'mental'
    }, {
        title: 'Sleep',
        icon: img04,
        color: '#32ADE6',
        key: 'sleep'
    }, {
        title: 'Skin',
        icon: img05,
        color: '#AF52DE',
        key: 'skin'
    }, {
        title: 'Six Life',
        icon: img06,
        color: '#00C7BE',
        key: 'sixLife'
    },
]

// 计算趋势数据
const computedTrends = computed(() => {
    if (!healthRecords.value || healthRecords.value.length === 0) {
        return baseTrends.map(trend => ({
            ...trend,
            percentage: 0
        }))
    }

    return baseTrends.map(trend => {
        let percentage = 0

        switch (trend.key) {
            case 'physical':
                // 基于身高体重、体温、血压、心率等计算身体状态
                percentage = calculatePhysicalHealth()
                break
            case 'digestive':
                // 基于肠胃情况计算
                percentage = calculateDigestiveHealth()
                break
            case 'respiratory':
                // 基于呼吸情况计算
                percentage = calculateRespiratoryHealth()
                break
            case 'mental':
                // 基于心理健康计算
                percentage = calculateMentalHealth()
                break
            case 'sleep':
                // 基于睡眠时间计算
                percentage = calculateSleepHealth()
                break
            case 'skin':
                // 基于皮肤情况计算
                percentage = calculateSkinHealth()
                break
            case 'sixLife':
                // 基于性生活情况计算
                percentage = calculateSixLifeHealth()
                break
        }

        return {
            ...trend,
            percentage: Math.min(100, Math.max(0, percentage))
        }
    })
})

// 计算身体健康指数
const calculatePhysicalHealth = () => {
    if (!healthRecords.value || healthRecords.value.length === 0) return 0

    const latest = healthRecords.value[0] // 最新记录
    let score = 0
    let count = 0

    // BMI计算
    if (latest.heightCm && latest.weightKg) {
        const heightM = latest.heightCm / 100
        const bmi = latest.weightKg / (heightM * heightM)
        if (bmi >= 18.5 && bmi <= 24.9) {
            score += 25
        } else if (bmi >= 17 && bmi <= 29) {
            score += 15
        } else {
            score += 5
        }
        count++
    }

    // 体温
    if (latest.bodyTempC) {
        if (latest.bodyTempC >= 36.0 && latest.bodyTempC <= 37.5) {
            score += 25
        } else if (latest.bodyTempC >= 35.5 && latest.bodyTempC <= 38.0) {
            score += 15
        } else {
            score += 5
        }
        count++
    }

    // 血压
    if (latest.bpSystolic && latest.bpDiastolic) {
        if (latest.bpSystolic < 140 && latest.bpDiastolic < 90) {
            score += 25
        } else if (latest.bpSystolic < 160 && latest.bpDiastolic < 100) {
            score += 15
        } else {
            score += 5
        }
        count++
    }

    // 心率
    if (latest.heartRateBpm) {
        if (latest.heartRateBpm >= 60 && latest.heartRateBpm <= 100) {
            score += 25
        } else if (latest.heartRateBpm >= 50 && latest.heartRateBpm <= 110) {
            score += 15
        } else {
            score += 5
        }
        count++
    }

    return count > 0 ? Math.round(score / count) : 0
}

// 计算肠胃健康指数
const calculateDigestiveHealth = () => {
    if (!healthRecords.value || healthRecords.value.length === 0) return 0

    const latest = healthRecords.value[0]
    if (!latest.giStatus) return 0

    const status = latest.giStatus.toLowerCase()
    if (status.includes('良好') || status.includes('正常') || status.includes('good')) {
        return 90
    } else if (status.includes('一般') || status.includes('中等') || status.includes('moderate')) {
        return 60
    } else if (status.includes('差') || status.includes('不好') || status.includes('poor')) {
        return 30
    }

    return 50
}

// 计算呼吸健康指数
const calculateRespiratoryHealth = () => {
    if (!healthRecords.value || healthRecords.value.length === 0) return 0

    const latest = healthRecords.value[0]
    if (!latest.respirationStatus) return 0

    const status = latest.respirationStatus.toLowerCase()
    if (status.includes('良好') || status.includes('正常') || status.includes('good')) {
        return 90
    } else if (status.includes('一般') || status.includes('中等') || status.includes('moderate')) {
        return 60
    } else if (status.includes('差') || status.includes('不好') || status.includes('poor')) {
        return 30
    }

    return 50
}

// 计算心理健康指数
const calculateMentalHealth = () => {
    if (!healthRecords.value || healthRecords.value.length === 0) return 0

    const latest = healthRecords.value[0]
    if (!latest.mentalHealth) return 0

    const status = latest.mentalHealth.toLowerCase()
    if (status.includes('良好') || status.includes('正常') || status.includes('good')) {
        return 90
    } else if (status.includes('一般') || status.includes('中等') || status.includes('moderate')) {
        return 60
    } else if (status.includes('差') || status.includes('不好') || status.includes('poor')) {
        return 30
    }

    return 50
}

// 计算睡眠健康指数
const calculateSleepHealth = () => {
    if (!healthRecords.value || healthRecords.value.length === 0) return 0

    const latest = healthRecords.value[0]
    if (!latest.sleepMinutes) return 0

    const sleepHours = latest.sleepMinutes / 60
    if (sleepHours >= 7 && sleepHours <= 9) {
        return 90
    } else if (sleepHours >= 6 && sleepHours <= 10) {
        return 70
    } else if (sleepHours >= 5 && sleepHours <= 11) {
        return 50
    } else {
        return 20
    }
}

// 计算皮肤健康指数
const calculateSkinHealth = () => {
    if (!healthRecords.value || healthRecords.value.length === 0) return 0

    const latest = healthRecords.value[0]
    if (!latest.skinStatus) return 0

    const status = latest.skinStatus.toLowerCase()
    if (status.includes('良好') || status.includes('正常') || status.includes('good')) {
        return 90
    } else if (status.includes('一般') || status.includes('中等') || status.includes('moderate')) {
        return 60
    } else if (status.includes('差') || status.includes('不好') || status.includes('poor')) {
        return 30
    }

    return 50
}

// 计算性生活健康指数
const calculateSixLifeHealth = () => {
    if (!healthRecords.value || healthRecords.value.length === 0) return 0

    const latest = healthRecords.value[0]
    if (!latest.sexActivityDesc) return 0

    const status = latest.sexActivityDesc.toLowerCase()
    if (status.includes('良好') || status.includes('正常') || status.includes('good')) {
        return 90
    } else if (status.includes('一般') || status.includes('中等') || status.includes('moderate')) {
        return 60
    } else if (status.includes('差') || status.includes('不好') || status.includes('poor')) {
        return 30
    }

    return 50
}

// 生成健康总结
const healthSummary = computed(() => {
    if (!healthRecords.value || healthRecords.value.length === 0) {
        return t('暂无健康数据，请先添加健康记录。')
    }

    const trends = computedTrends.value
    const goodCount = trends.filter(t => t.percentage >= 70).length
    const moderateCount = trends.filter(t => t.percentage >= 40 && t.percentage < 70).length
    const poorCount = trends.filter(t => t.percentage < 40).length

    if (goodCount >= 5) {
        return t('本时间段用户整体健康状况良好，各项指标表现优异。')
    } else if (goodCount >= 3 && moderateCount >= 2) {
        return t('本时间段用户健康状况良好，大部分指标表现正常，少数指标需要关注。')
    } else if (moderateCount >= 4) {
        return t('本时间段用户健康状况一般，建议加强健康管理，改善生活习惯。')
    } else {
        return t('本时间段用户健康状况需要关注，建议及时就医咨询，制定健康改善计划。')
    }
})

// 获取健康记录数据
const fetchHealthRecords = async () => {
    // 检查用户是否已登录
    if (!userStore.isLoggedIn || !userStore.userId) {
        console.log('用户未登录，跳过健康记录查询')
        healthRecords.value = []
        return
    }

    try {
        loading.value = true
        // 使用当前登录用户的ID查询健康记录
        const result = await getHealthRecords({
            patientId: String(userStore.userId),
            userId: String(userStore.userId)
        }, { pageNum: 1, pageSize: 10,orderByColumn: 'createTime', isAsc: "desc" })

        if (result && result.rows) {
            healthRecords.value = result.rows
        } else {
            healthRecords.value = []
        }
    } catch (error) {
        console.error('获取健康记录失败:', error)
        // 如果接口调用失败，清空数据
        healthRecords.value = []
    } finally {
        loading.value = false
    }
}

// 清空健康记录数据
const clearHealthRecords = () => {
    healthRecords.value = []
    loading.value = false
}

// 监听用户登录状态变化
watch(
    () => userStore.isLoggedIn,
    (newIsLoggedIn) => {
        if (newIsLoggedIn) {
            // 用户登录后，获取健康记录
            console.log('用户已登录，开始获取健康记录')
            fetchHealthRecords()
        } else {
            // 用户退出登录后，清空数据显示
            console.log('用户已退出登录，清空健康记录')
            clearHealthRecords()
        }
    },
    { immediate: true }
)

// 监听用户ID变化
watch(
    () => userStore.userId,
    (newUserId) => {
        if (newUserId && userStore.isLoggedIn) {
            // 用户ID变化且已登录，重新获取健康记录
            console.log('用户ID变化，重新获取健康记录')
            fetchHealthRecords()
        }
    }
)

const echartRef = ref()

// 计算ECharts图表数据
const chartOption = computed(() => {
    if (!healthRecords.value || healthRecords.value.length === 0) {
        return {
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
                data: [t('暂无数据')]
            },
            yAxis: {
                type: 'value',
                splitLine: {
                    show: true,
                    lineStyle: {
                        type: 'dashed',
                        color: '#666',
                        width: 1
                    }
                }
            },
            series: [
                {
                    name: 'Overall Severity',
                    type: 'line',
                    data: [0],
                    symbol: 'none',
                    smooth: true,
                    lineStyle: {
                        color: '#FF7070',
                        width: 2
                    },
                }, {
                    name: 'Mental/Emotional',
                    type: 'line',
                    data: [0],
                    symbol: 'none',
                    smooth: true,
                    lineStyle: {
                        color: '#0077FF',
                        width: 2
                    },
                }, {
                    name: 'Physical',
                    type: 'line',
                    data: [0],
                    symbol: 'none',
                    smooth: true,
                    lineStyle: {
                        color: '#0D7553',
                        width: 2
                    },
                },
            ],
        }
    }

    // 按时间排序，最新的在前面
    const sortedRecords = [...healthRecords.value].sort((a, b) => {
        const timeA = a.createTime || a.recordTime || ''
        const timeB = b.createTime || b.recordTime || ''
        return new Date(timeB).getTime() - new Date(timeA).getTime()
    })

    // 取最近7条记录
    const recentRecords = sortedRecords.slice(0, 7).reverse()

    // 生成时间标签
    const timeLabels = recentRecords.map(record => {
        const time = record.createTime || record.recordTime || ''
        if (!time) return t('未知时间')
        const date = new Date(time)
        const month = String(date.getMonth() + 1).padStart(2, '0')
        const day = String(date.getDate()).padStart(2, '0')
        return `${month}/${day}`
    })

    // 计算各项指标数据
    const overallData = recentRecords.map(record => {
        let score = 0
        let count = 0

        // 计算综合健康分数
        if (record.heightCm && record.weightKg) {
            const heightM = record.heightCm / 100
            const bmi = record.weightKg / (heightM * heightM)
            if (bmi >= 18.5 && bmi <= 24.9) score += 25
            else if (bmi >= 17 && bmi <= 29) score += 15
            else score += 5
            count++
        }

        if (record.bodyTempC) {
            if (record.bodyTempC >= 36.0 && record.bodyTempC <= 37.5) score += 25
            else if (record.bodyTempC >= 35.5 && record.bodyTempC <= 38.0) score += 15
            else score += 5
            count++
        }

        if (record.sleepMinutes) {
            const sleepHours = record.sleepMinutes / 60
            if (sleepHours >= 7 && sleepHours <= 9) score += 25
            else if (sleepHours >= 6 && sleepHours <= 10) score += 15
            else score += 5
            count++
        }

        return count > 0 ? Math.round(score / count) : 0
    })

    const mentalData = recentRecords.map(record => {
        if (!record.mentalHealth) return 0
        const status = record.mentalHealth.toLowerCase()
        if (status.includes('良好') || status.includes('正常') || status.includes('good')) return 90
        else if (status.includes('一般') || status.includes('中等') || status.includes('moderate')) return 60
        else if (status.includes('差') || status.includes('不好') || status.includes('poor')) return 30
        return 50
    })

    const physicalData = recentRecords.map(record => {
        let score = 0
        let count = 0

        if (record.heightCm && record.weightKg) {
            const heightM = record.heightCm / 100
            const bmi = record.weightKg / (heightM * heightM)
            if (bmi >= 18.5 && bmi <= 24.9) score += 25
            else if (bmi >= 17 && bmi <= 29) score += 15
            else score += 5
            count++
        }

        if (record.bodyTempC) {
            if (record.bodyTempC >= 36.0 && record.bodyTempC <= 37.5) score += 25
            else if (record.bodyTempC >= 35.5 && record.bodyTempC <= 38.0) score += 15
            else score += 5
            count++
        }

        if (record.bpSystolic && record.bpDiastolic) {
            if (record.bpSystolic < 140 && record.bpDiastolic < 90) score += 25
            else if (record.bpSystolic < 160 && record.bpDiastolic < 100) score += 15
            else score += 5
            count++
        }

        if (record.heartRateBpm) {
            if (record.heartRateBpm >= 60 && record.heartRateBpm <= 100) score += 25
            else if (record.heartRateBpm >= 50 && record.heartRateBpm <= 110) score += 15
            else score += 5
            count++
        }

        return count > 0 ? Math.round(score / count) : 0
    })

    return {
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
            data: timeLabels
        },
        yAxis: {
            type: 'value',
            splitLine: {
                show: true,
                lineStyle: {
                    type: 'dashed',
                    color: '#666',
                    width: 1
                }
            }
        },
        series: [
            {
                name: 'Overall Severity',
                type: 'line',
                data: overallData,
                symbol: 'none',
                smooth: true,
                lineStyle: {
                    color: '#FF7070',
                    width: 2
                },
            }, {
                name: 'Mental/Emotional',
                type: 'line',
                data: mentalData,
                symbol: 'none',
                smooth: true,
                lineStyle: {
                    color: '#0077FF',
                    width: 2
                },
            }, {
                name: 'Physical',
                type: 'line',
                data: physicalData,
                symbol: 'none',
                smooth: true,
                lineStyle: {
                    color: '#0D7553',
                    width: 2
                },
            },
        ],
    }
})
const handleChangeItem=(item)=>{
	item.active=!item.active
	echart.dispatchAction({
	        type: item.active ? 'legendSelect' : 'legendUnSelect',
	        name: item.title
	      });

}
let echart={}
onMounted(()=> {
    echart = echarts.init(echartRef.value)

    // 监听图表数据变化，更新图表
    watch(chartOption, (newOption) => {
        echart.setOption(newOption, true)
    }, { immediate: true })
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
