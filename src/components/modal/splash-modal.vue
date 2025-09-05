<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-28 01:43:16
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\splash-modal.vue
 * 
-->
<template>
    <section>

        <!-- 弹窗1 -->
        <div :class="['cu-modal', visible[0] ? 'show' : '']" style="width: 100%; margin: 0 auto; z-index: 99999;">
            <div class="cu-dialog splash1">
                <div style="padding: 60px; box-sizing: border-box; text-align: left;">

                    <div style="margin: 40px 0; display: flex; justify-content: flex-start;">
                        <img src="@/assets/images/splash/img006.png" alt="">
                    </div>


                    <div style="height: 80px; width: 360px; padding: 0 20px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between;">
                        <img src="@/assets/images/splash/img007.png" :width="54" alt="">

                        <div style="flex: 1; padding-left: 5px;">
                            <div style="font-size: 22px; font-weight: bold;">Health N NFT</div>
                        </div>
                        

                        <img src="@/assets/images/splash/img008.png" :width="32" alt="">
                    </div>


                    <div style="height: 80px; width: 360px; padding: 0 20px; box-sizing: border-box; display: flex; align-items: center; justify-content: space-between;">
                        <img src="@/assets/images/splash/img009.png" :width="54" alt="">

                        <div style="flex: 1;">
                            <div style="font-size: 22px; font-weight: bold;">{{t('健康奖励包')}}</div>
                        </div>

                        <img src="@/assets/images/splash/img008.png" :width="32" alt="">
                    </div>


                    <div style="display: flex; margin-top: 30px;">
                        <el-button
                            style="width: 360px; height: 42px; background: linear-gradient(141deg, #2E6AFF 0%, #113BFD 100%); border-radius: 25px; color: #FFFFFF; border: none;"
                            @click="nextStep(1)">{{t('立即领取')}}</el-button>
                    </div>
                </div>



                <!-- <div style="padding-left: 10px;">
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

    
                    <div class="progress" style="margin-top: 50px;">
                        <div class="progress-bar" style="margin-right: 10px;">
                            <div class="progress-inner-bar" :style="{ width: splash2Percent + '%' }">

                                <div class="progress-inner-bar-cur">{{ splash2Percent }}%</div>
                            </div>
                        </div>

                        <div class="progress-remaining" style="margin-right: 10px;">剩余{{ 100 - splash2Percent }}%</div>

                        <div style="font-size: 16px;font-weight: bold; color: #424242;">即将获得大礼包</div>
                    </div>

                    <div style="display: flex; margin-top: 40px;">
                        <el-button
                            style="flex: 1; height: 42px; background: linear-gradient( 141deg, #2E6AFF 0%, #113BFD 100%); border-radius: 25px; color: #FFFFFF; border: none;"
                            @click="nextStep(1)">立即领取</el-button>
                    </div>
                </div> -->
            </div>
        </div>


        <!-- 弹窗2 -->
        <div :class="['cu-modal', visible[1] ? 'show' : '']" style="width: 100%; margin: 0 auto; z-index: 99999;">
            <div class="cu-dialog splash2">
                <div style="padding-left: 10px;">
                    <div style="margin-top: 30px; display: flex; justify-content: flex-start;">
                        <img src="@/assets/images/splash/img001.png" alt="">
                    </div>

                    <el-row :gutter="20" style="margin-top: 10px;">
                        <el-col v-for="(item, i) in rewardList" :key="i" :span="24">
                            <div class="reward-item">
                                <div class="reward-item-content">
                                    <img v-if="i == 0" src="@/assets/images/splash/img002.png" :width="65" alt="">
                                    <img v-else-if="i == 1" src="@/assets/images/splash/img003.png" :width="65" alt="">
                                    <img v-else src="@/assets/images/nav001.png" :width="65" alt="">

                                    <div style="width: 130px; text-align: left; padding-left: 10px;">
                                        <div style="font-size: 14px; color: #324A7C;">{{ item.label }}</div>
                                        <div style="font-size: 18px; font-weight: bold;">
                                            {{ item.subText }}
                                        </div>
                                    </div>
                                        
                                    <div class="overflow-auto " style="flex: 1; font-size: 11px; color: #324A7C; text-align: left; line-height: 18px; max-height: 80px;">
                                        <div v-for="(cld, idx) in item.children">{{ idx + 1 }}. {{ cld }}</div>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>

                    <!-- 进度条 -->
                    <div class="progress flex-wrap" style="margin-top: 40px;">
                        <div class="progress-bar" style="margin-right: 10px;min-width: 200px;">
                            <div class="progress-inner-bar" :style="{ width: splash2Percent + '%' }">

                                <div class="progress-inner-bar-cur">{{ splash2Percent }}%</div>
                            </div>
                        </div>

                        <!-- <div style="margin-right: 10px;">
                            <img src="@/assets/images/activity/img09.png" :height="36" alt="">
                        </div> -->

                        <div class="progress-remaining" style="margin-right: 10px;">{{t('剩余')}}{{ 100 - splash2Percent }}%</div>

                        <div style="font-size: 16px;font-weight: bold; color: #424242;">{{t('即将获得大礼包')}}</div>
                    </div>

                    <div style="display: flex; margin-top: 20px;">
                        <!-- <el-button
                            style="width: 162px; height: 42px; background-color: #FFF; border-radius: 25px; color: #143FFD; border: none;" @click="prevStep(0)">上一步</el-button> -->

                        <el-button
                            style="flex: 1; height: 42px; background: linear-gradient( 141deg, #2E6AFF 0%, #113BFD 100%); border-radius: 25px; color: #FFFFFF; border: none;" @click="nextStep(2)">{{t('去领取')}}</el-button>
                    </div>
                </div>
            </div>
        </div>

        <!-- 弹窗3 -->
        <div :class="['cu-modal', visible[2] ? 'show' : '']" style="width: 100%; margin: 0 auto; z-index: 99999;">
            <div class="cu-dialog splash2">
                <div style="padding-left: 10px;">
                    <div style="margin-top: 30px; display: flex; justify-content: flex-start;">
                        <img src="@/assets/images/splash/img010.png" :height="88" alt="">
                    </div>

                    <el-row :gutter="20" style="margin-top: 10px;">
                        <el-col v-for="(item, i) in rewardList" :key="i" :span="24">
                            <div class="reward-item">
                                <div class="reward-item-content">
                                    <img v-if="i == 0" src="@/assets/images/splash/img002.png" :width="65" alt="">
                                    <img v-else-if="i == 1" src="@/assets/images/splash/img003.png" :width="65" alt="">
                                    <img v-else src="@/assets/images/nav001.png" :width="65" alt="">

                                    <div style="width: 130px; text-align: left; padding-left: 10px;">
                                        <div style="font-size: 14px; color: #324A7C;">{{ item.label }}</div>
                                        <div style="font-size: 18px; font-weight: bold;">
                                            {{ item.subText }}
                                        </div>
                                    </div>
                                        
                                    <div class="overflow-auto" style="flex: 1; font-size: 11px; color: #324A7C; text-align: left; line-height: 18px;max-height: 80px;">
                                        <div v-for="(cld, idx) in item.children">{{ idx + 1 }}. {{ cld }}</div>
                                    </div>
                                </div>
                            </div>
                        </el-col>
                    </el-row>

                    <!-- 进度条 -->
                    <div class="progress flex-wrap" style="margin-top: 40px;">
                        <div class="progress-bar" style="margin-right: 10px;min-width: 200px;">
                            <div class="progress-inner-bar" :style="{ width: splash3Percent + '%' }">

                                <div class="progress-inner-bar-cur">{{ splash3Percent }}%</div>
                            </div>
                        </div>

                        <!-- <div style="margin-right: 10px;">
                            <img src="@/assets/images/activity/img09.png" :height="36" alt="">
                        </div> -->

                        <div class="progress-remaining" style="margin-right: 10px;">{{t('剩余')}}{{ 100 - splash3Percent }}%</div>

                        <div style="font-size: 16px;font-weight: bold; color: #424242;">{{t('即将获得大礼包')}}</div>
                    </div>

                    <div style="display: flex; margin-top: 20px;">
                        <el-button
                            style="width: 162px; height: 42px; background-color: #FFF; border-radius: 25px; color: #143FFD; border: none;" @click="prevStep(1)">{{t('上一步')}}</el-button>

                        <el-button
                            style="flex: 1; height: 42px; background: linear-gradient( 141deg, #2E6AFF 0%, #113BFD 100%); border-radius: 25px; color: #FFFFFF; border: none;" @click="nextStep(3)">{{t('免费领取')}}</el-button>
                    </div>
                </div>
            </div>
        </div>
    </section>

</template>

<script setup lang="ts">

	import { useRouter } from 'vue-router'
	// 路由实例
	const router = useRouter()
// const step = ref(1)

	import { useI18n } from 'vue-i18n';
	const { t, locale } = useI18n()


const splash2Percent = ref(45) // 弹窗2 进度条
const splash3Percent = ref(90) // 弹窗3 进度条


const rewardList = ref([
    {
        label: t('免费获得'),
        subText:t( 'Health N会员'),
        children: [
            t('有效期21天（激活健康存钱罐后自动生效）'),
            t('会员可以无限次使用医疗AI大模型'),
            t('会员可以获得私人定制每日健康日历和提醒'),
        ]
    }, {
        label: t('免费铸造'),
        subText: 'Health N NET',
        children: [
            t('NFT与地址绑定'),
            t('NFT记录数据会用于DAO身份判断'),
            t('健康大使身份绑定'),
        ]
    }, {
        label: t('免费获得'),
        subText: t('健康存钱罐'),
        children: [
           t('每天健康打卡领取HAN代币'),
            t('21天打卡结束获得XX HAN'),
            t('邀请一个用户加入即可免费获得'),
        ]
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

    if(index == 3) {
        localStorage.setItem('splashValue', JSON.stringify({
            value: false
        }))
		router.push('/activity')
    }
}

const prevStep = (index: number) => {
    for(let i = 0; i < visible.value.length; i ++) {
        visible.value[i] = false
    }
    
    nextTick(()=> {
        visible.value[index] = true
    })
}


const show = () => {
    const splashStoragee = localStorage.getItem('splashValue')
    if(!splashStoragee) {
        visible.value[0] = true
    }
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

.splash1 {
    width: 560px;
    height: 500px;
    background-image: url('@/assets/images/splash/bg003.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-color: transparent;
}

.splash2 {
    width: 530px;
    height: 580px;
    background-image: url('@/assets/images/splash/bg001.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    background-color: transparent;
    padding: 30px;
    box-sizing: border-box;
}


.content {
    width: 560px;
    height: 500px;
    background-color: transparent;
    padding: 30px;
    box-sizing: border-box;
}

.reward-item {
    width: 100%;
    height: 80px;
    background: linear-gradient(180deg, #A6E1FF 0%, #EBF8FF 100%);
    border-radius: 15px;
    border: 1px solid #FFFFFF;
    color: #3A3A3A;
    /* padding: 0 20px; */
    
    margin-bottom: 10px;
    padding: 0 10px;
    box-sizing: border-box;
}

.reward-item-content {
    height: 100%;
    width: 100%;
    display: flex;
    align-items: center;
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
    height: 14px;
    background: linear-gradient(270deg, #2EE3FF 0%, #0D57FF 100%);
    border-radius: 8px;
    /* border: 1px solid; */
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
    min-width: 64px;
    height: 24px;
	padding: 0 10px;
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