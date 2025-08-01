<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:51:37
 * @LastEditTime: 2025-08-01 00:27:18
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\chinese-medicine\health-record.vue
 * 
-->
<template>

    <section class="content text-white" style="margin-top: 60px;">

        <!-- 关于中医 -->
        <div style="width: 100%; height: 430px; display: flex; flex-direction: column; margin-bottom: 60px;">

            <div style="font-size: 28px; font-weight: bold; line-height: 72px;">关于中医</div>

            <div class="flex" style="flex: 1; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                <img src="@/assets/images/tcm/img01.png" :height="320" alt="" style="border-radius: 15px;">

                <div style="margin-right: 30px;"></div>
                
                <div style="display: flex; flex-direction: column; justify-content: space-around;">
                    <div style="font-size: 28px;">中医介绍</div>
                    
                    <div style="color: rgba(152, 154, 169, 1); font-size: 18px; line-height: 36px; text-align: justify;">
                        在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑就医模式，为用户提供便捷、个性化的诊疗建议，引领医疗科技新风向，开启健康新纪元。在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑就医模式，为用户提供便捷、个性化的诊疗建议，引领医疗科技新风向，开启健康新纪元。
                    </div>
                </div>
            </div>
        </div>

        <!-- 场景痛点 -->
        <div style="width: 100%; height: 430px; display: flex; flex-direction: column;">

            <div style="font-size: 28px; font-weight: bold; line-height: 72px;">场景痛点</div>

            <el-row :gutter="20">
                <el-col v-for="i in 3" :span="8" style="height: 530px;">
                    <div style="height: 100%; display: flex; flex-direction: column; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box;">

                        <img src="@/assets/images/tcm/img01.png" width="100%" alt="" style="border-radius: 15px;">

                        <div style="margin-bottom: 30px;"></div>

                        <div style="flex: 1; display: flex; flex-direction: column; justify-content: space-around;">
                            <div style="font-size: 24px;">{{ `痛点${i}` }}</div>
                            
                            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; line-height: 36px; text-align: justify;">
                                在医疗智能化浪潮中，本项目应运而生。我们融合前沿 AI 技术与深厚医学知识，打造精准高效的 AI 问诊系统，旨在重塑开启健康新纪元。在医疗智能化浪潮中，我们融合前沿 AI 技术与深厚医学。
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>
        </div>
    </section>
    
</template>
<script setup lang="ts">



</script>

<style lang="css" scoped>


</style>