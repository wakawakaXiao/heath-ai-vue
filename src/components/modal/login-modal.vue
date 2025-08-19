<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-03 14:03:08
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\modal\login-modal.vue
 * 
-->
<template>
    <section>
        <el-dialog v-model="visible" :width="530" :before-close="hide">

            <div class="flex flex-direction align-center justify-between" style="">

                <!-- <div class="b-title b-title--style" style="margin-bottom: 50px;">开通会员解锁，更多功能</div> -->

                <div style="display: flex; align-items: center; margin-bottom: 10px;">
                    <img src="@/assets/images/logo.png" :width="60" :height="22" alt="">
                    <div style="font-size: 20px; margin-left: 4px;">HEALTH N</div>
                </div>

                <div style="font-size: 24px; margin-bottom: 50px;">{{ t('登录与注册') }}</div>

                <div style="width: 100%; margin-bottom: 30px;">
                    <div class="ipt" style="margin-bottom: 15px;">
                        <el-input v-model="keywords" style="width: 100%; height: 100%;" size="large" :placeholder="t('搜索钱包')" :prefix-icon="Search"  />
                    </div>

                    <div class="flex align-center justify-center" style="width: 100%; height: 42px; background-color: rgba(255, 59, 48, 0.1);">
                        <span style="color: #FF4D4D;">{{ t('用户拒绝了请求') }}</span>
                    </div>
                </div>

                <div style="width: 100%;">
                    <div v-for="i in 4" style="margin-bottom: 15px;">
                        <div class="flex align-center justify-between" style="height: 62px; padding: 0 20px; background-color: #232331; border-radius: 15px;">
                            <div class="flex align-center">
                                <img src="@/assets/images/login001.png" :width="28" :height="28" alt="">
                                <div style="font-size: 16px; margin-left: 8px;">MetaMask</div>
                            </div>
                            
                            <div>
                                <el-button round>{{ t('Recommended') }}</el-button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- <el-row :gutter="30" style="margin-bottom: 50px;">
                    <el-col v-for="i in 3" :span="8">
                        <div class="b-card" style="">
                            <div class="b-title--style" style="font-size: 14px;">特色</div>

                            <div style="font-size: 18; color: #FFF;">每日站内健康保养推送</div>

                            <div style="font-size: 12px; color: #989AA9;">一点详细描述一行或者两行一点详细描述一行或者两行，</div>
                        </div>
                    </el-col>
                </el-row> -->

                <!-- 
                <div class="flex align-center" style="width: 100%; margin-bottom: 50px;">
                    <div style="font-size: 16px; margin-right: 20px;">开通会员</div>

                    <div style="font-size: 40px; color: #FF9A67; font-weight: bold;">100</div>

                    <div style="font-size: 14px; color: #989AA9; margin-left: 8px;">HN币</div>
                </div> -->
            </div>

            <!-- <template #footer>
                <div class="flex justify-center" style="width: 100%;">
                    <el-button class="b-btn" round size="large" style="width: 300px;" @click="hide">
                        确定开通
                    </el-button>
                </div>
            </template> -->
        </el-dialog>
    </section>
</template>

<script setup lang="ts">
import { Search } from '@element-plus/icons-vue'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()


const keywords = ref()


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
</style>