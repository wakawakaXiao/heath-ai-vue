<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:07:45
 * @LastEditTime: 2025-08-30 21:06:13
 * @LastEditors: JiangYK
 * @Description: 中医板块
 * @FilePath: \ai-healthn-vue\src\pages\chinese-medicine.vue
 *
-->
<template>
    <section>
        <div v-if="isMobile" class="bg1-mb" style="width: 100%; height: auto;">
            <div class="content flex flex-direction align-center text-white" style="width: 100%; height: 100%; padding: 30px 0; box-sizing: border-box;">
                <div style="font-size: 48px; font-weight: bold; padding-top: 140px; text-align: center;">
                    <div>{{ t('独特强大的Ai技术') }}</div>
                    <div>{{ t('解锁个性化中医技术新高度') }}</div>
                </div>

                <div class="" style="color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin: 30px 0; width: 56%; text-align: center;">
                    {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启健康资讯新范式，我们不提供医疗咨询，免责。') }}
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

           <!-- <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div> -->
        </div>


        <div v-else >
			<div  class="bg1" style="width: 100%; height: 748px;">
				<div class="content flex flex-direction justify-between text-white"
				    style="width: 100%; height: 100%; padding: 60px 0; box-sizing: border-box;">

				    <!-- style="opacity: 0" -->
				    <div style="font-size: 62px; font-weight: bold; padding-top: 140px;">
				        <div>{{ t('独特强大的Ai技术') }}</div>
				        <div>{{ t('解锁个性化中医技术新高度') }}</div>
				    </div>

				    <div class=""
				        style="color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px; width: 740px; text-align: justify;">
				        {{ t('依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启健康资讯新范式，我们不提供医疗咨询，免责。') }}
				    </div>

				    <div class="">
				        <!-- , active == i ? 'ex-button-active' : '' -->
				        <el-button v-for="(sector, i) in sectors" :key="i"
				            :class="['ex-button' ,active == i ? 'ex-button-active' : '']"
				            style="width: 230px; height: 74px; font-size: 28px; border-radius: 50px; margin: 0 20px;"
				            @click="onSector(sector, i)">{{ sector.title }}</el-button>
				    </div>
				</div>
			</div>

            <div style="margin: 30px 0;">
                <div class="bg2">
                    <HealthRecord v-if="active == 0" class="animation-ee" style="opacity: 0;" />
                    <BodyEncyc v-if="active == 1" class="animation-ee" style="opacity: 0;" />
                    <PhysicalAssess v-if="active == 2" class="animation-ee" style="opacity: 0;" />
                </div>
            </div>
           <!-- <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div> -->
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
//男性健康、中医传统医学、健康体态百科
const sectors = computed(()=>[
    {
        title: t('男性健康'),
        conponent: '',
    }, {
        title: t('中医传统医学'),
        conponent: '',
    }, {
        title: t('健康体态百科'),
        conponent: '',
    },
])

const onSector = (sector: any, index: number) => {
    active.value = index
}

</script>


<style lang="css" scoped>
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


::v-deep(.ex-button) {
    /* background: #171923; */
    border: none;
    color: #FFF;
    background: linear-gradient(#2856FA, #183394);

	background: #171923;
	color: #ABAFBC;
	transition: 0.8s;
}

::v-deep(.ex-button-active) {
    background: linear-gradient(#2856FA, #183394);
	background: #183394;
	color: #fff;
	transition: 0.8s;
}

::v-deep(.ex-button):hover {
    background: linear-gradient(#FFF, #FFF);
    color: #2856FA;
	background: #183394;
	color: #fff;
	transition: 0.8s;
}
</style>
