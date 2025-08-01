<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:07:45
 * @LastEditTime: 2025-07-31 23:54:41
 * @LastEditors: JiangYK
 * @Description: 中医板块
 * @FilePath: \health\src\pages\chinese-medicine.vue
 * 
-->
<template>
    <section>

        <!-- class="NTF-wrapper anchor" style="display: flex; flex-direction: column; justify-content: space-between;" :style="{ height: isMobile ? '1100px' : ' 960px' }" -->


        <div class="content flex flex-direction justify-between text-white"
            style="height: 748px; padding: 60px 0; box-sizing: border-box;">

            <!-- style="opacity: 0" -->

            <!-- animation-a -->

            <div style="font-size: 62px; font-weight: bold; padding-top: 140px;">
               <div>独特强大的Ai技术</div>
                    <div>解锁个性化<span style="color: rgba(40, 86, 250, 1);">中医</span>技术新高度</div>
            </div>

            <div class="animation-c"
                style="color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px; width: 740px; text-align: justify;">
                依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。
            </div>

            <div class="animation-d">
                <el-button v-for="(sector, i) in sectors" :key="i" :class="['ex-button', active == i ? 'ex-button-active' : '']"
                    style="width: 230px; height: 74px; font-size: 28px; border-radius: 50px; margin: 0 20px;" @click="onSector(sector, i)">{{ sector.title }}</el-button>
            </div>
        </div>


        <div>

            <!-- 3D健康档案 -->
            <HealthRecord />
        </div>
    </section>
</template>


<script setup lang="ts">


const active = ref(0)
const sectors = ref([
    {
        title: '3D健康档案',
        conponent: '',
    },  {
        title: '3D人体百科',
        conponent: '',
    },  {
        title: '体态评估',
        conponent: '',
    }, 
])

const onSector = (sector: any, index:number)=> {

    active.value = index
}

</script>


<style lang="css" scoped>
::v-deep(.ex-button) {
    background: #171923;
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