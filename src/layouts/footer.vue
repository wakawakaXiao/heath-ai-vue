<!--
 * @Author: JiangYK
 * @Date: 2025-07-27 16:41:21
 * @LastEditTime: 2025-08-19 00:39:55
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\layouts\footer.vue
 * 
-->

<script setup lang="ts">
import logo from '@/assets/images/logo.png'
import footer01 from '@/assets/images/footer01.png'
import footer02 from '@/assets/images/footer02.png'
import footer03 from '@/assets/images/footer03.png'
import footer04 from '@/assets/images/footer04.png'
import footer05 from '@/assets/images/footer05.png'
import { computed } from 'vue'


const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


</script>


<template>

    <section style="border-top: 1px solid #999; padding-top: 50px; margin-top: 50px;">

        <div v-if="isMobile" class=""
            style="width: 90%; margin: 0 auto; padding: 20px 0; box-sizing: border-box; display: flex; flex-direction: column; height: 100%;">
            <div style="display: flex; flex-direction: column; flex: 1;">

                <div style=" display: flex; color: #FFF; margin-bottom: 60px;">
                    <div style="display: flex; margin-right: 40px;">
                        <img :src="logo" :width="80" :height="28" alt="">
                        <div style="margin-left: 4px; font-size: 28px;">HEALTH N</div>
                    </div>

                    <div style="display: flex; font-size: 16px;">
                        <div>智能</div>
                        <div style="color: rgba(40, 86, 250, 1);">AI问诊</div>
                        <div>，健康咨询触手可及。</div>
                    </div>
                </div>


                <div style="flex: 1; display: flex; flex-wrap: wrap; text-align: justify;">

                    <div style="width: 33.33%;">
                        <div class="label" style="font-size: 20px;">Health N 计划</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">怎么锻造NFT健康档案</div>
                    </div>

                    <div style="width: 33.33%;">
                        <div class="label" style="font-size: 20px;">您可能会问</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">失眠怎么调理?</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">头痛怎么调理?</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">增强免疫力的方法</div>
                    </div>

                    <div style="width: 33.33%;">
                        <div class="label" style="font-size: 20px;">公司</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">关于媒体</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">联系我们</div>
                    </div>

                    <div style="width: 33.33%;">
                        <div class="label" style="font-size: 20px;">内容</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">用户怎么说</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">新闻资讯</div>
                    </div>

                    <div style="width: 33.33%;">
                        <div class="label" style="font-size: 20px;">其他</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">隐私政策</div>
                        <div class="link" style="font-size: 18px; line-height: 36px;">使用条款</div>
                    </div>
                </div>

            </div>


            <div
                style="border-top: 1px solid rgba(40, 86, 250, 0.2); height: 60px; text-align: center; font-size: 14px; line-height: 60px;">
                <div>
                    ©2025 HEALTH N. All rights reserved.
                </div>
                <!-- <div>
                <img :src="footer01" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer02" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
                <img :src="footer05" :width="24" alt="" style="margin-right: 10px;">
            </div> -->
            </div>

        </div>



        <div v-else class="content"
            style="padding: 20px 0; box-sizing: border-box; display: flex; flex-direction: column; height: 100%; ">

            <div style="display: flex; flex: 1;">
                <div style="flex: 1; color: #FFF;">

                    <div style="display: flex; align-items: center; margin-bottom: 40px;">
                        <img :src="logo" :width="80" :height="34" alt="">
                        <div style="margin-left: 4px;">HEALTH N</div>
                    </div>

                    <div style="display: flex; font-size: 18px;">
                        <div>智能</div>
                        <div style="color: rgba(40, 86, 250, 1);">AI问诊</div>
                        <div>，健康咨询触手可及。</div>
                    </div>
                </div>


                <div style="flex: 2; display: flex; justify-content: space-around; text-align: justify;">

                    <div>
                        <div class="label">Health N 计划</div>
                        <div class="link">怎么锻造NFT健康档案</div>
                    </div>

                    <div>
                        <div class="label">您可能会问</div>
                        <div class="link">失眠怎么调理?</div>
                        <div class="link">头痛怎么调理?</div>
                        <div class="link">增强免疫力的方法</div>
                    </div>

                    <div>
                        <div class="label">公司</div>
                        <div class="link">关于媒体</div>
                        <div class="link">联系我们</div>
                    </div>

                    <div>
                        <div class="label">内容</div>
                        <div class="link">用户怎么说</div>
                        <div class="link">新闻资讯</div>
                    </div>

                    <div>
                        <div class="label">其他</div>
                        <div class="link">隐私政策</div>
                        <div class="link">使用条款</div>
                    </div>
                </div>

            </div>


            <div
                style="border-top: 1px solid rgba(40, 86, 250, 0.2); height: 80px; display: flex; justify-content: space-between; align-items: center; font-size: 14px;">
                <div>
                    ©2025 HEALTH N. All rights reserved.
                </div>
                <div>
                    <img :src="footer01" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer02" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer03" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer04" :width="24" alt="" style="margin-right: 10px;">
                    <img :src="footer05" :width="24" alt="" style="margin-right: 10px;">
                </div>
            </div>
        </div>
    </section>
</template>


<style scoped>
.label {
    font-size: 18px;
    color: #FFF;
    margin-bottom: 30px;
    font-weight: bold;
}

.link {
    font-size: 14px;
    line-height: 28px;
    color: rgba(152, 154, 169, 1);
    cursor: pointer;
}

.link:hover {
    color: rgba(40, 86, 250, 1);
}
</style>
<!-- color: rgba(152, 154, 169, 1) -->