<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-10 09:40:38
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\invite-modal.vue
 * 
-->
<template>
    <section>
        <el-dialog v-model="visible" title="邀请好友" :width="880" :before-close="hide">

            <div class="flex flex-direction align-center justify-between" style="">

                <!-- <div class="b-title b-title--style" style="margin-bottom: 50px;">开通会员解锁，更多功能</div> -->

                <!-- <div style="display: flex; align-items: center; margin-bottom: 10px;">
                    <img src="@/assets/images/logo.png" :width="60" :height="22" alt="">
                    <div style="font-size: 20px; margin-left: 4px;">HEALTH N</div>
                </div> -->

                <div style="font-size: 24px; margin-bottom: 50px;">
                    邀请
                    <span style="color: #2856FA;">3位</span>
                    好友可以免费铸造NFT！并获得
                    <span style="color: #2856FA;">20HN</span>
                    代币！
                </div>

                <div style="width: 100%; margin-bottom: 30px;">

                    <div style="margin-bottom: 15px;">
                        <div class="flex justify-end">
                            <div style="font-size: 14px; color: #A6AFD4;">{{ percentage }}%</div>
                        </div>
                        <el-progress :stroke-width="12" color="#2856FA" striped :show-text="false"
                            :percentage="percentage"></el-progress>
                    </div>

                    <div class="flex align-center justify-between" style="width: 100%; height: 42px; font-size: 14px;">
                        <div>您的邀请链接：whqidnakdjakdjajdkajdkajdkajdkadmkamlkaaa</div>
                        <div>
                            <el-button class="ex-button"
                                style="width: 94px; height: 36px; border-radius: 50px;">复制</el-button>
                        </div>
                    </div>
                </div>


                <div class="flex flex-direction align-center"
                    style="width: 100%; height: auto; background-color: rgba(255, 255, 255, 0.1); border-radius: 15px; padding: 15px; box-sizing: border-box; border: 1px solid #555;">

                    <el-table :data="tableData" :border="false" :max-height="300" size="large" style="width: 100%">
                        <el-table-column type="index" label="序号" width="100px" align="center" />
                        <el-table-column label="地址" prop="a" />
                        <el-table-column label="状态" prop="b" width="140px" />
                    </el-table>

                </div>

                <!-- <div style="width: 100%;"> -->



                    <!-- <div v-for="i in 4" style="margin-bottom: 15px;">
                        <div class="flex align-center justify-between" style="height: 62px; padding: 0 20px; background-color: #232331; border-radius: 15px;">
                            <div class="flex align-center">
                                <img src="@/assets/images/login001.png" :width="28" :height="28" alt="">
                                <div style="font-size: 16px; margin-left: 8px;">MetaMask</div>
                            </div>
                            
                            <div>
                                <el-button round>Recommended</el-button>
                            </div>
                        </div>
                    </div> -->
                <!-- </div> -->
            </div>
        </el-dialog>
    </section>
</template>

<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'




const percentage = ref<number>(80)
const tableData = [
    {
        a: 'wdwkqkqlqliqiwqwiqiuiwensjna',
        b: '激活',
    }, {
        a: 'wdwkqkqlqliqiwqwiqiuiwensjna',
        b: '激活',
    }, {
        a: 'wdwkqkqlqliqiwqwiqiuiwensjna',
        b: '激活',
    },
]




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
.ipt {
    width: 100%;
    height: 54px;
    border-radius: 15px;
    border: 1px solid #393948;
    overflow: hidden;
}

::v-deep(.el-dialog) {
    background-color: #111120;
    border-radius: 25px;
    padding: 15px 30px 15px 30px;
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