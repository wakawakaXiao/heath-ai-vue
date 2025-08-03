<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 23:26:06
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\dashboard\record.vue
 * 
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%;  display: flex; flex-direction: column; margin: 0 auto;">

            <div class="flex justify-between align-center"
                style="font-size: 28px; font-weight: bold; line-height: 56px;">
                <div>我的档案</div>
                <div>
                    <el-button round class="ex-button" style="width: 108px; height: 40px; font-size: 20px;" @click="openRecordModal">编辑</el-button>
                </div>
            </div>

            <div class="flex flex-direction align-center"
                style="height: auto; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <!-- 头像 -->
                <div class="flex-sub flex flex-direction justify-around align-center"
                    style="height: 100%; padding: 20px 0;">
                    <div style="position: relative;">
                        <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
                            style="width: 128px; height: 128px;"></el-avatar>
                        <div style="position: absolute; top: -4px; right: 0px;transform: rotate(45deg);">
                            <img src="@/assets/images/dashboard/img01.png" :width="32" :height="28" alt="">
                        </div>
                    </div>

                    <div style="font-size: 28px; margin-top: 30px;">Jane cooper</div>
                </div>

                <!-- 数值 -->
                <div class="flex" style="width: 100%; height: 140px;">
                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            >
                            <div style="font-size: 20px; color: #989AA9;">身高</div>
                            <div style="font-size: 22px; color: #F8FBFB;">187 cm</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">体重</div>
                            <div style="font-size: 22px; color: #F8FBFB;">88 kg</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">年龄</div>
                            <div style="font-size: 22px; color: #F8FBFB;">23 岁</div>
                        </div>
                    </div>
                </div>
                
                <div class="flex" style="width: 100%; height: 140px;">
                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            >
                            <div style="font-size: 20px; color: #989AA9; ">是否有基础病</div>
                            <div style="font-size: 22px; color: #F8FBFB;">否</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">基础病</div>
                            <div style="font-size: 22px; color: #F8FBFB;">心脏病</div>
                        </div>
                    </div>

                    <div class="flex-sub flex" style="height: 100%; padding: 30px 0; box-sizing: border-box; ">
                        <div class="flex-sub flex flex-direction align-center justify-around"
                            style="border-left: 1px solid #232331;">
                            <div style="font-size: 20px; color: #989AA9; ">其他描述</div>
                            <div style="font-size: 22px; color: #F8FBFB;">无</div>
                        </div>
                    </div>
                </div>
                
            </div>
        </div>

        
        <div v-else style="width: 100%; display: flex; flex-direction: column; ">

            <div class="flex justify-between align-center"
                style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>我的档案</div>
                <div>
                    <el-button round class="ex-button" style="width: 86px;" @click="openRecordModal">编辑</el-button>
                </div>
            </div>

            <div class="flex align-center"
                style="height: 156px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <!-- 头像 -->
                <div class="flex-sub flex flex-direction justify-around align-center"
                    style="height: 100%; padding: 0 20px;">
                    <div style="position: relative;">
                        <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
                            style="width: 64px; height: 64px;"></el-avatar>
                        <div style="position: absolute; top: -10px; right: -6px;transform: rotate(45deg);">
                            <img src="@/assets/images/dashboard/img01.png" :width="24" :height="20" alt="">
                        </div>
                    </div>

                    <div style="font-size: 14px;">Jane cooper</div>
                </div>

                <!-- 数值 -->
                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">身高</div>
                        <div style="font-size: 18px; color: #F8FBFB;">187 cm</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">体重</div>
                        <div style="font-size: 18px; color: #F8FBFB;">88 kg</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">年龄</div>
                        <div style="font-size: 18px; color: #F8FBFB;">23 岁</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">是否有基础病</div>
                        <div style="font-size: 18px; color: #F8FBFB;">否</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">基础病</div>
                        <div style="font-size: 18px; color: #F8FBFB;">心脏病</div>
                    </div>
                </div>

                <div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
                    <div class="flex-sub flex flex-direction align-center justify-around"
                        style="border-left: 1px solid #232331;">
                        <div style="font-size: 16px; color: #989AA9; ">其他描述</div>
                        <div style="font-size: 18px; color: #F8FBFB;">无</div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 弹窗 -->
        <RecordModal ref="RecordModalRef" />
    </div>
</template>

<script setup lang="ts">
const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


const RecordModalRef = ref()
const openRecordModal = ()=> {
    RecordModalRef.value.show()
}

</script>


<style lang="css" scoped>

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}
</style>