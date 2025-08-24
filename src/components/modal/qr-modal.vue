<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-11 21:30:26
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\modal\qr-modal.vue
 *
-->
<template>
    <section>
        <el-dialog v-model="visible" :width="480" :top=" isMobile ? '35vh' : '15vh' " :before-close="hide">

            <div class="flex flex-direction align-center justify-between" style="">

                <div style="margin-bottom: 30px; font-size: 24px; font-weight: bold;">接收地址</div>

                <!-- 二维码 -->
                <div style="width: 144px; height: 144px; background-color: #FFF; border-radius: 10px;">
                    <img src="@/assets/images/dashboard/wallet.png" width="100%">
                </div>

                <div style="font-size: 18px; font-weight: bold; margin-top: 30px;">您的 Solana Devent 地址</div>

                <div style="width: 70%; margin-top: 30px;border: 1px solid #555;">
                    <div style="text-align: center; font-size: 14px; line-height: 28px; padding: 5%;">
                        FQnMNMoQJmMT9G6eZfUADXnyizX1vo2gMo4JBQjeWPU5
                    </div>
                    <el-button size="large" style="width: 100%;">复制</el-button>
                </div>

                <div style="margin-top: 10px; display: flex; align-items: center;">
                    <div style="color: #777;">此地址只能用于接收兼容的代币。</div>
                    <el-button type="text">了解详情</el-button>
                </div>


                <el-button round size="large" style="width: 80%; background-color: #333; margin-top: 50px;" @click="hide">关闭</el-button>
            </div>
        </el-dialog>
    </section>
</template>

<script setup lang="ts">
const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


const visible = ref(false)

const show = () => {
    visible.value = true
}

const hide = () => {
    visible.value = false
}


defineExpose({
    show, hide
})

</script>


<style lang="css" scoped>

::v-deep(.el-dialog) {
    background-color: #111120;
    border-radius: 25px;
    /* padding: 15px 30px 15px 30px; */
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

::v-deep(.el-input__wrapper) {
    color: #ABAFBC;
    box-shadow: none;
}


::v-deep(.el-table) .el-table__header {
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
}

::v-deep(.el-table) td {
    background-color: transparent !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
    font-size: 12px;
}

::v-deep(.el-progress-bar__outer) {
    background-color: #232331;
}
</style>
