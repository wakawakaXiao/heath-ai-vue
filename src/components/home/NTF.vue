<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 01:38:22
 * @LastEditTime: 2025-08-03 20:29:41
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\home\NTF.vue
 * 
-->
<script setup lang="ts">


const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const show = ref(true)
setInterval(()=> {
    show.value = false
    nextTick(()=> {
        show.value = true
    })
}, 10000)

</script>


<template>
    <div v-if="show">

        <!-- <div v-if="isMobile" class="content flex flex-direction align-center justify-between text-white"
            style="height: 100%; padding: 40px 0; box-sizing: border-box;">

            <div
                style="font-size: 62px; font-weight: bold; width: 1300px; padding-top: 140px; text-align: center; display: flex; flex-direction: column; align-items: center;">
                <div class="flex animation-aa" style="justify-content: center; opacity: 0">
                    <div>智能</div>
                    <div style="color: rgba(40, 86, 250, 1);">AI问诊</div>
                    <div>, 健康咨询</div>
                </div>

                <div class="animation-bb" style="margin-bottom: 20px; opacity: 0">触手可及</div>

                <div
                    class="animation-cc"
                    style="color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px; width: 340px; opacity: 0">
                    依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。
                </div>


                <el-button class="ex-button animation-dd"
                    style="width: 420px; height: 108px; font-size: 42px; border-radius: 50px; opacity: 0">免费锻造NFT</el-button>
            </div>
        </div> -->


        <div v-if="isMobile" class="content flex flex-direction justify-between text-white text-center"
            style="height: 100%; padding: 40px 0; box-sizing: border-box;">

            <div class="flex flex-direction justify-center align-center animation-aa" style="font-size: 62px; font-weight: bold;  opacity: 0;">
                <div class="flex" style="">
                    <div>智能</div>
                    <div style="color: rgba(40, 86, 250, 1);">AI问诊</div>
                    <div>, 健康咨询</div>
                </div>

                <div class="animation-bb" style="margin-bottom: 20px; opacity: 0;">触手可及</div>

                <div class="animation-cc"
                    style=" color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px; width: 55%; opacity: 0;">
                    依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。
                </div>


                <el-button class="ex-button animation-dd"
                    style="width: 260px; height: 74px; font-size: 28px; border-radius: 50px; opacity: 0;">免费锻造NFT</el-button>
            </div>
        </div>


        <div v-else class="content flex flex-direction justify-between text-white"
            style="height: 100%; padding: 40px 0; box-sizing: border-box;">

            <div style="font-size: 62px; font-weight: bold; width: 650px; padding-top: 140px;">
                <div class="flex animation-a" style="opacity: 0">
                    <div>智能</div>
                    <div style="color: rgba(40, 86, 250, 1);">AI问诊</div>
                    <div>, 健康咨询</div>
                </div>

                <div class="animation-b" style="margin-bottom: 20px; opacity: 0">触手可及</div>

                <div class="animation-c"
                    style="opacity: 0; color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 80px;">
                    依托全球前沿人工智能与深度医学知识图谱，为您提供超越时空界限的精准健康初筛与专业级风险评估，开启智慧医疗新范式。
                </div>


                <el-button class="ex-button animation-d"
                    style="width: 260px; height: 74px; font-size: 28px; border-radius: 50px; opacity: 0;">免费锻造NFT</el-button>
            </div>
        </div>
    </div>
</template>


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