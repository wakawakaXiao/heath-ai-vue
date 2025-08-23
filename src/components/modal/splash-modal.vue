<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-22 00:18:41
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\splash-modal.vue
 * 
-->
<template>
    <section>

        <!-- 弹窗1 -->
        <div :class="['cu-modal', visible[0] ? 'show' : '']" style="width: 100%; margin: 0 auto;">
            <div class="cu-dialog content">
                <div style="padding-left: 10px;">
                    <div style="margin-top: 50px; display: flex; justify-content: flex-start;">
                        <img src="@/assets/images/splash/img005.png" alt="">
                    </div>

                    <el-row :gutter="20" style="margin-top: 30px;">
                        <el-col v-for="(item, i) in rewardList" :key="i" :span="8">
                            <div class="reward-item">
                                <div class="reward-item-content">
                                    <img v-if="i == 0" src="@/assets/images/splash/img002.png" :width="72" alt="">
                                    <img v-else-if="i == 1" src="@/assets/images/splash/img003.png" :width="72" alt="">
                                    <img v-else src="@/assets/images/splash/img004.png" :width="72" alt="">

                                    <div style="font-size: 16px;">
                                        {{ item.label }}
                                    </div>

                                    <div style="font-size: 18px; font-weight: bold;">
                                        <span style="color: #1542FD;">{{ item.value }}</span>
                                        {{ item.subText }}
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>

                    <!-- 进度条 -->
                    <div class="progress" style="margin-top: 50px;">
                        <div class="progress-bar" style="margin-right: 10px;">
                            <div class="progress-inner-bar" :style="{ width: currentPercent + '%' }">

                                <div class="progress-inner-bar-cur">{{ currentPercent }}%</div>
                            </div>
                        </div>

                        <div class="progress-remaining" style="margin-right: 10px;">剩余{{ 100 - currentPercent }}%</div>

                        <div style="font-size: 16px;font-weight: bold; color: #424242;">即将获得大礼包</div>
                    </div>

                    <div style="display: flex; margin-top: 40px;">
                        <el-button
                            style="flex: 1; height: 42px; background: linear-gradient( 141deg, #2E6AFF 0%, #113BFD 100%); border-radius: 25px; color: #FFFFFF; border: none;"
                            @click="nextStep(1)">立即领取</el-button>
                    </div>
                </div>
            </div>
        </div>


        <!-- 弹窗2 -->
        <div :class="['cu-modal', visible[1] ? 'show' : '']" style="width: 100%; margin: 0 auto;">
            <div class="cu-dialog content">
                <div style="padding-left: 10px;">
                    <div style="margin-top: 50px; display: flex; justify-content: flex-start;">
                        <img src="@/assets/images/splash/img001.png" alt="">
                    </div>

                    <el-row :gutter="20" style="margin-top: 30px;">
                        <el-col v-for="(item, i) in rewardList" :key="i" :span="8">
                            <div class="reward-item">
                                <div class="reward-item-content">
                                    <img v-if="i == 0" src="@/assets/images/splash/img002.png" :width="72" alt="">
                                    <img v-else-if="i == 1" src="@/assets/images/splash/img003.png" :width="72" alt="">
                                    <img v-else src="@/assets/images/splash/img004.png" :width="72" alt="">

                                    <div style="font-size: 16px;">
                                        {{ item.label }}
                                    </div>

                                    <div style="font-size: 18px; font-weight: bold;">
                                        <span style="color: #1542FD;">{{ item.value }}</span>
                                        {{ item.subText }}
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>

                    <!-- 进度条 -->
                    <div class="progress" style="margin-top: 50px;">
                        <div class="progress-bar" style="margin-right: 10px;">
                            <div class="progress-inner-bar" :style="{ width: currentPercent + '%' }">

                                <div class="progress-inner-bar-cur">{{ currentPercent }}%</div>
                            </div>
                        </div>

                        <!-- <div style="margin-right: 10px;">
                            <img src="@/assets/images/activity/img09.png" :height="36" alt="">
                        </div> -->

                        <div class="progress-remaining" style="margin-right: 10px;">剩余{{ 100 - currentPercent }}%</div>

                        <div style="font-size: 16px;font-weight: bold; color: #424242;">即将获得大礼包</div>
                    </div>

                    <div style="display: flex; margin-top: 40px;">
                        <el-button
                            style="width: 162px; height: 42px; background-color: #FFF; border-radius: 25px; color: #143FFD; border: none;" @click="prevStep(0)">上一步</el-button>

                        <el-button
                            style="flex: 1; height: 42px; background: linear-gradient( 141deg, #2E6AFF 0%, #113BFD 100%); border-radius: 25px; color: #FFFFFF; border: none;" @click="nextStep(2)">稍后免费领取</el-button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 弹窗3 -->
        <div :class="['cu-modal', visible[2] ? 'show' : '']" style="width: 100%; margin: 0 auto;">
            <div class="cu-dialog content">
                <div style="padding-left: 10px;">
                    <div style="margin-top: 50px; display: flex; justify-content: flex-start;">
                        <img src="@/assets/images/splash/img001.png" alt="">
                    </div>

                    <el-row :gutter="20" style="margin-top: 30px;">
                        <el-col v-for="(item, i) in rewardList" :key="i" :span="8">
                            <div class="reward-item">
                                <div class="reward-item-content">
                                    <img src="@/assets/images/splash/img002.png" :width="72" alt="">

                                    <div style="font-size: 16px;">
                                        {{ item.label }}
                                    </div>

                                    <div style="font-size: 18px; font-weight: bold;">
                                        <span style="color: #1542FD;">{{ item.value }}</span>
                                        {{ item.subText }}
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>

                    <!-- 进度条 -->
                    <div class="progress" style="margin-top: 50px;">
                        <div class="progress-bar" style="margin-right: 10px;">
                            <div class="progress-inner-bar" :style="{ width: currentPercent + '%' }">

                                <div class="progress-inner-bar-cur">{{ currentPercent }}%</div>
                            </div>
                        </div>

                        <!-- <div style="margin-right: 10px;">
                            <img src="@/assets/images/activity/img09.png" :height="36" alt="">
                        </div> -->

                        <div class="progress-remaining" style="margin-right: 10px;">剩余{{ 100 - currentPercent }}%</div>

                        <div style="font-size: 16px;font-weight: bold; color: #424242;">即将获得大礼包</div>
                    </div>

                    <div style="display: flex; margin-top: 40px;">
                        <el-button
                            style="width: 162px; height: 42px; background-color: #FFF; border-radius: 25px; color: #143FFD; border: none;" @click="prevStep(1)">上一步</el-button>

                        <el-button
                            style="flex: 1; height: 42px; background: linear-gradient( 141deg, #2E6AFF 0%, #113BFD 100%); border-radius: 25px; color: #FFFFFF; border: none;"
                            @click="finishStep">稍后免费领取</el-button>
                    </div>
                </div>
            </div>
        </div>
    </section>

</template>

<script setup lang="ts">

// const step = ref(1)




const currentPercent = ref(75)
const rewardList = ref([
    {
        icon: '',
        label: '免费获得',
        subText: 'Health N会员',
    }, {
        icon: '',
        label: '免费获得',
        subText: 'Health N NET',
    }, {
        icon: '',
        label: '免费获得',
        subText: '奖励',
        value: '1000美元'
    },
])


// const visible1 = ref(false)
// const visible2= ref(false)
// const visible3= ref(false)

const visible = ref([
    false, false, false,
])


const nextStep = (index: number) => {
    for(let i = 0; i < visible.value.length; i ++) {
        visible.value[i] = false
    }

    nextTick(()=> {
        visible.value[index] = true
    })
}

const prevStep = (index: number) => {
    for(let i = 0; i < visible.value.length; i ++) {
        visible.value[i] = false
    }
    
    nextTick(()=> {
        visible.value[index] = true
    })
}

const finishStep = ()=> {
    hide()
}


const show = () => {
    visible.value[0] = true
}

const hide = () => {
    for(let i = 0; i < visible.value.length; i ++) {
        visible.value[i] = false
    }
}


defineExpose({
    show, hide
})

</script>


<style lang="css" scoped>
.content {
    width: 560px;
    height: 500px;
    background-image: url('@/assets/images/splash/bg001.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-color: transparent;
    padding: 30px;
    box-sizing: border-box;
}

.reward-item {
    width: 100%;
    height: 100px;
    background: linear-gradient(180deg, #A6E1FF 0%, #EBF8FF 100%);
    border-radius: 15px;
    border: 1px solid #FFFFFF;
    position: relative;
    color: #3A3A3A;
}

.reward-item-content {
    position: absolute;
    top: -24px;
    width: 100%;
}

.progress {
    display: flex;
    align-items: center;
}

.progress .progress-bar {
    flex: 1;
    background: #FFFFFF;
    height: 15px;
    border-radius: 8px;
    /* background-image: url('@/assets/images/activity/bg002.png'); */
    /* overflow: hidden; */
}

.progress .progress-inner-bar {
    /* width: 75%; */
    height: 100%;
    background: linear-gradient(270deg, #2EE3FF 0%, #0D57FF 100%);
    border-radius: 8px;
    border: 1px solid;
    border-image: linear-gradient(270deg, rgba(255, 255, 255, 1), rgba(6, 49, 154, 0)) 1 1;
    position: relative;
}

.progress .progress-inner-bar-cur {
    width: 52px;
    height: 34px;
    background-image: url('@/assets/images/activity/img08.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: center;
    position: absolute;
    top: -36px;
    left: calc(100% - 26px);
    font-size: 12px;
    color: #FFF;
    line-height: 32px;
    text-align: center;
}

.progress .progress-remaining {
    width: 64px;
    height: 24px;
    background: #697291;
    border-radius: 26px;
    font-size: 12px;
    line-height: 24px;
    color: #FFF;
}


::v-deep(.el-dialog) {
    background-color: #111120;
    border-radius: 25px;
    padding: 15px 30px 30px 30px;
}

::v-deep(.el-dialog__title) {
    font-size: 20px;
}

::v-deep(.el-dialog__close) {
    font-size: 24px;
}

::v-deep(.el-dialog__title),
::v-deep(.el-dialog__body) {
    color: #FFF;
}

::v-deep(.el-form-item__label),
::v-deep(.el-input__inner) {
    color: #ABAFBC;
}

::v-deep(.el-checkbox__label) {
    color: #ABAFBC;
}
</style>