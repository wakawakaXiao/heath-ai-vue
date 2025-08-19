<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:07:45
 * @LastEditTime: 2025-08-18 00:59:51
 * @LastEditors: JiangYK
 * @Description: 中医板块
 * @FilePath: \ai-healthn-vue\src\pages\activity.vue
 * 
-->
<template>
    <section>

        <div v-if="isMobile" class="bg1-mb" style="width: 100%; height: auto;">
            <div class="content flex flex-direction align-center text-white"
                style="width: 100%; height: 100%; padding: 30px 0; box-sizing: border-box;">

                <div style="font-size: 48px; font-weight: bold; padding-top: 140px; text-align: center;">
                    <div>{{ t('您的健康') }}</div>
                    <div><span style="color: rgba(40, 86, 250, 1);">{{ t('我买单') }}</span></div>
                </div>

                <div class=""
                    style="color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin: 30px 0; width: 56%; text-align: center;">
                    {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式') }}
                </div>

                <el-row style="width: 90%; margin: 30px auto;">
                    <el-col v-for="(sector, i) in sectors" :key="i" :span="8">
                        <div>
                            <el-button :class="['ex-button', active == i ? 'ex-button-active' : '']"
                                style="width: 90%; height: 60px; font-size: 28px; border-radius: 50px; margin: 0 20px;"
                                @click="onSector(sector, i)">{{ sector.title }}</el-button>
                        </div>
                    </el-col>
                </el-row>
            </div>

            <div style="margin-top: 30px;">

                <div class="">

                    <!-- 3D健康档案 -->
                    <HealthRecord v-if="active == 0" class="animation-ee" style="opacity: 0;" />

                    <!-- 3D人体百科 -->
                    <BodyEncyc v-if="active == 1" class="animation-ee" style="opacity: 0;" />

                    <!-- 体态评估 -->
                    <PhysicalAssess v-if="active == 2" class="animation-ee" style="opacity: 0;" />

                </div>
            </div>

            <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div>
        </div>


        <div v-else class="bg1" style="width: 100%; height: 748px;">
            <div class="content flex flex-direction justify-between text-white"
                style="width: 100%; height: 100%; padding: 60px 0; box-sizing: border-box;">

                <!-- style="opacity: 0" -->
                <div style="font-size: 62px; font-weight: bold; padding-top: 140px;">
                    <div>{{ t('您的健康') }}</div>
                    <div><span style="color: rgba(40, 86, 250, 1);">{{ t('我买单') }}</span></div>
                </div>

                <div class=""
                    style="color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px; width: 740px; text-align: justify;">
                   {{ t('HEALTH N致力于健康管理领域，我们用我们的方式一直守护您的健康，那么下面我们会用我们的方式来改变您的身体状态及您对您的身体状态的监控及管理') }}
                </div>

                <div class="">
                    <el-button v-for="(sector, i) in sectors" :key="i"
                        :class="['ex-button', active == i ? 'ex-button-active' : '']"
                        style="width: 230px; height: 74px; font-size: 28px; border-radius: 50px; margin: 0 20px;"
                        @click="onSector(sector, i)">{{ sector.title }}</el-button>
                </div>
            </div>

            <!-- content -->
            <div style="width: 1300px; margin: 30px auto;">

                <!-- 守护健康 -->
                <div class="safe-health">
                    <div class="safe-health-left">
                        
                        <div class="flex flex-direction align-center justify-center" style="flex: 1.5; font-size: 20px; ">
                            <div style="color: #FFF; line-height: 60px;">
                                <span style="font-size: 60px; font-family: JCHEadA;">12</span>
                                <span>(天)</span>
                            </div>

                            <div style="color: #B3A2FF;">
                                已坚持守护您的健康
                            </div>
                        </div>

                        <div class="flex flex-direction justify-around" style=" width: 220px;">
                            <div class="flex">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('总奖励') }}</div>
                                <div style="font-size: 20px; color: #FFF;">10HAN</div>
                            </div>
                            <div class="flex">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('已领取') }}</div>
                                <div style="font-size: 20px; color: #FFF;">10HAN</div>
                            </div>
                            <div class="flex">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('剩余可领') }}</div>
                                <div style="font-size: 20px; color: #FFF;">10HAN</div>
                            </div>
                        </div>
                    </div>

                    <div class="safe-health-right">

                        <div class="flex flex-direction justify-between" style="flex: 1; height: 100%; color: #FFF;">
                            <div class="flex align-center">
                                <div style="font-size: 24px; margin-right: 1em;">{{ t('健康奖励体验包') }}</div>
                                <div style="font-size: 20px; color: #999;">{{ t('未激活') }}</div>
                            </div>

                            <div style="font-size: 20px;">
                                {{ t('完成21天打卡，可获得') }}
                                <span style="color: #40A3FF;">10</span>
                                {{ t('美元奖励') }}
                            </div>
                        </div>

                        <div style="flex: 1; display: flex; justify-content: flex-end;">
                            <el-button class="ex-btn btn--primary" style="width: 200px; height: 50px; font-size: 22px; border-radius: 25px;">{{ t('邀请1人激活') }}</el-button>
                        </div>
                    </div>
                </div>


                <!-- 更多奖励 -->
                <div style="color: #FFF; margin-top: 90px;">
                    <div style="font-size: 26px; margin-bottom: 30px; text-align: center;">{{ t('升级更多奖励') }}</div>

                    <div class="reward">

                        <!-- 7天 -->
                        <div class="reward-item reward-item--bg1">
                            <div class="flex-sub flex">
                                <img src="@/assets/images/activity/img02.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">({{ t('天') }})</span>
                            </div>

                            <div style="width: 200px;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" alt="">
                                </div>

                                <div style="font-size: 15px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>
                            </div>
                        </div>    

                        <!-- 21天 -->
                        <div class="reward-item reward-item--bg2">
                            <div class="flex-sub flex">
                                <img src="@/assets/images/activity/img03.png" :height="98" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">({{ t('天') }})</span>
                            </div>

                            <div style="width: 200px;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" alt="">
                                </div>

                                <div style="font-size: 15px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>
                            </div>
                        </div>

                        <!-- 180天 -->
                        <div class="reward-item reward-item--bg3">
                            <div class="flex-sub">
                                <img src="@/assets/images/activity/img04.png" :height="68" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">({{ t('天') }})</span>
                            </div>

                            <div style="width: 200px; display: flex; flex-direction: column; justify-content: space-between;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" alt="">
                                </div>

                                <div >
                                    <el-button class="ex-btn btn--primary" style="width: 126px; height: 40px; font-size: 20px; border-radius: 25px;">{{ t('确认购买') }}</el-button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                
                <!-- 打卡 -->
                <div class="clock-in">
                    <div style="width: 374px;">
                        <img src="@/assets/images/activity/img05.png" alt="">
                    </div>

                    <div style="flex: 1; display: flex; flex-direction: column;">
                        <div style="color: #6DBAFF; font-size: 16px; line-height: 45px;">{{ t('签到日历') }}</div>
                        <div class="clock-in-calendar"></div>
                    </div>
                </div>


                <!-- 邀请 -->
                <div class="invite">

                    <div class="invite-left">

                        <img class="invite-bg" src="@/assets/images/activity/bg06.png" alt=""></img>

                        <div class="invite-content">
                            <div style="padding-top: 80px;">
                                <img src="@/assets/images/activity/img06.png" alt=""></img>
                            </div>
                            
                            <div style="color: #D8D8D8; font-size: 20px;">
                                <span>{{ t('再邀请一人即可获得') }}</span>
                                <span>20HAN</span>
                            </div>

                            <div>
                                
                            </div>
                        </div>
                        
                    </div>

                    <div class="invite-right">
                        
                    </div>
                </div>
            </div>

            <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div>
        </div>
    </section>
</template>


<script setup lang="ts">

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


const active = ref(0)
const sectors = ref([
    {
        title: t('3D健康档案'),
        conponent: '',
    }, {
        title: t('3D人体百科'),
        conponent: '',
    }, {
        title: t('体态评估'),
        conponent: '',
    },
])

const onSector = (sector: any, index: number) => {
    active.value = index
}

</script>


<style lang="css" scoped>


.safe-health {
    width: 100%;
    height: 150px;
    display: flex;
    justify-content: space-between;
}

.safe-health .safe-health-left {
    width: 511px;
    height: 100%;
    background-image: url('@/assets/images/activity/bg01.png');
    background-size: contain;
    background-repeat: no-repeat;
    display: flex;
    justify-content: space-between;
    padding: 20px 0;
    box-sizing: border-box;
}


.safe-health .safe-health-right {
    width: 714px;
    height: 100%;
    background-image: url('@/assets/images/activity/bg02.png');
    background-size: contain;
    background-repeat: no-repeat;
    display: flex;
    padding: 20px 30px;
    box-sizing: border-box;
    align-items: center;
}


.reward {
    width: 100%;
    height: 178px;
    display: flex;
    justify-content: space-between;
}

.reward .reward-item {
    width: 410px;
    height: 100%;
    display: flex;
    padding: 30px 20px;
    box-sizing: border-box;
}

.reward .reward-item--bg1 {
    background-image: url('@/assets/images/activity/bg03.png');
    background-size: contain;
    background-repeat: no-repeat;
}

.reward .reward-item--bg2 {
    background-image: url('@/assets/images/activity/bg04.png');
    background-size: contain;
    background-repeat: no-repeat;
}

.reward .reward-item--bg3 {
    background-image: url('@/assets/images/activity/bg05.png');
    background-size: contain;
    background-repeat: no-repeat;
}

.clock-in {
    width: 100%;
    height: 400px;
    margin-top: 70px;
    border: 1px solid #FFF;
    display: flex;
}

.clock-in .clock-in-calendar {
    background: rgba(3,6,20,0.18);
    box-shadow: inset 0px 1px 0px 0px rgba(255,255,255,0.35);
    border-radius: 8px;
    border: 1px solid #2542A4;
    height: 336px;
}

.invite {
    width: 100%;
    height: 315px;
    margin-top: 70px;
    border-radius: 0px 8px 8px 0px;
    border: 1px solid #355BEE;
    border-left: none;
}

.invite .invite-left {
    width: 520px;
    height: 100%;
    position: relative;

    /* background-image: url('@/assets/images/activity/bg06.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: -20px -55px;
    padding: 30px;
    box-sizing: border-box; */
}

.invite .invite-bg {
    width: 520px;
    height: 370px;
    position: absolute;
    top: -55px;
    left: 0;
}

.invite-content {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 66;
}


.invite .invite-right {
    
}


.bg1-mb {
    background-image: url('@/assets/images/tcm/img13.png');
    background-size: contain;
    background-position: top;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
}


.bg1 {
    background-image: url('@/assets/images/tcm/img03.png');
    background-size: 100% auto;
    background-position: center;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
}

.bg2 {
    background-image: url('@/assets/images/tcm/img04.png');
    background-size: contain;
    background-position: top;
    background-repeat: no-repeat;
    width: 100%;
    height: 100%;
}


::v-deep(.ex-btn) {
    background:linear-gradient(#029AFF, #0B3CFF);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button-active) {
    background: linear-gradient(#2856FA, #183394);
}

::v-deep(.ex-button):hover {
    background: linear-gradient(#2856FA, #183394);
}
</style>