<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-03 23:12:22
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\modal\history-chat-modal.vue
 * 
-->
<template>
    <section>
        <el-dialog v-model="visible" top="25vh" :title="t('历史对话')" width="90%" :before-close="hide">


            <div class="history-chat-window">
                <div class="flex-sub" style="overflow: auto;">
                    <div style="padding: 20px; font-size: 20px;">
                        <div v-for="i in 30" :key="i" class="flex flex-direction align-start" style="margin-bottom: 30px;">
                            <div style="color: #A6AFD4; margin-bottom: 4px;">05-04</div>
                            <div style="background-color: #2B3145; padding: 15px; border-radius: 12px;">
                               {{t('感冒发烧吃什么药？感冒发烧吃什么药？')}}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </el-dialog>
    </section>
</template>

<script setup lang="ts">

import {useI18n} from "vue-i18n";
const {t} = useI18n()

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
    
}

::v-deep(.el-dialog__header) {
    font-size: 24px;
    padding: 20px;
}

::v-deep(.el-dialog__title) {
    font-size: 24px;
}

::v-deep(.el-dialog__close) {
    font-size: 32px;
    padding: 20px 20px 0 0;
}

::v-deep(.el-dialog__title),
::v-deep(.el-dialog__body) {
    color: #FFF;
}

.history-chat-window {
    border-radius: 15px 0 0 15px;
    color: #FFF;
    box-sizing: border-box;
    font-size: 24px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    height: 750px;
}

/* .b-title {
    font-size: 36px;
    font-weight: bold;
}

.b-title--style {
    background: -webkit-linear-gradient(#FFD3BC, #FFB590);
    -webkit-background-clip: text;
    color: transparent;
}

.b-card {
    width: 100%; 
    height: 152px;
    border: 1px solid rgba(255, 183, 147, 0.1);
    box-shadow: 0px 1px 0px 0px rgba(255, 151, 98, 1) inset;
    border-radius: 20px;
    padding: 20px;
    box-sizing: border-box;
    background-image: url('@/assets/images/dashboard/bg002.png');
    background-size: cover;
    background-repeat: no-repeat;
    background-position: center center;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    text-align: justify;
}

.b-btn {
    background-color: #FFB590;
    color: #4F1E12;
    background-image: linear-gradient(#FFD3BC, #FF9A67);
    border-color: 1px solid #FF9A67;
    height: 48px;
}



::v-deep(.el-form-item__label),
::v-deep(.el-input__inner) {
    color: #ABAFBC;
}

::v-deep(.el-checkbox__label) {
    color: #ABAFBC;
} */
</style>