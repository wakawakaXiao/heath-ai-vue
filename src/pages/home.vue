<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 13:54:38
 * @LastEditTime: 2025-08-10 10:39:21
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\pages\home.vue
 * 
-->
<template>
    <section style="position: relative;">
        <div>
            <!-- NTF -->
            <div class="NTF-wrapper anchor"
                style="display: flex; flex-direction: column; justify-content: space-between;"
                :style="{ height: isMobile ? '500px' : ' 960px' }">
                <NTF v-if="show" />

                <div v-if="!isMobile" class="flex justify-center" style="width: 100%; cursor: pointer; height: 40px;">
                    <img :src="Icon01" :width="42" :height="42" alt="" @click="scrollToAnchor">
                </div>

                <img src="" alt="" srcset="">
            </div>

            <!-- Body -->
            <div class="Body-wrapper anchor" :style="{ height: isMobile ? '1000px' : '1300px' }">

                <Body />
            </div>

            <!-- More -->
            <div class="More-wrapper">

                <div class="anchor" :style="{ height: isMobile ? '600px' : '700px' }">
                    <Ask />
                </div>

                <!-- 数字健康点NTF -->
                <div class="anchor" :style="{ height: isMobile ? '700px' : '700px' }">
                    <Dig-NTF />
                </div>

                <!-- 关于 -->
                <div :style="{ height: isMobile ? '840px' : '1000px' }">
                    <About />
                </div>

                <!-- 线路图 -->
                <div :style="{ height: isMobile ? '1580px' : '880px' }">
                    <Timeline />
                </div>

                <!-- 特色 -->
                <div :style="{ height: isMobile ? '1340px' : '1240px' }">
                    <Features />
                </div>

                <!-- 说 -->
                <div :style="{ height: isMobile ? '850px' : '850px' }">
                    <Say />
                </div>

                <!-- 新闻 -->
                <div :style="{ height: isMobile ? '990px' : '990px' }">
                    <News />
                </div>


                <!-- 合作 -->
                <div a="合作" :style="{ height: isMobile ? '1020px' : '720px' }">
                    <Partners />
                </div>
            </div>
        </div>

        <div :style="{ height: isMobile ? '560px' : '360px' }">
            <Footer />
        </div>



        <!-- 悬浮框 -->
        <div class="shortcuts">
            <div class="shortcuts-item">
                <img src="@/assets/images/shortcuts001.png" :width="32" alt="">
            </div>

            <div class="shortcuts-item" @click="shortcuts = true">
                <img src="@/assets/images/shortcuts002.png" :width="32" alt="">
            </div>
        </div>

         <!-- 悬浮框 弹出层 -->
        <div v-if="shortcuts" class="shortcuts-extend">
            <div class="shortcuts-extend-title">
                <span>领取任务</span>
                <el-icon :size="16" style="color: #666; cursor: pointer;" @click="shortcuts = false">
                    <ArrowRightBold />
                </el-icon>
            </div>

            <div class="shortcuts-extend-content">
                <div v-for="i in 2" class="shortcuts-extend-item">
                    <div class="shortcuts-extend-label">
                        <div class="shortcuts-extend-dot">{{ i }}</div>
                        <div>关注X</div>
                    </div>

                    <div>
                        <el-button class="ex-button"
                            style="width: 70px; height: 31px; font-size: 12px; border-radius: 50px;">去关注</el-button>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import Icon01 from '@/assets/images/icon01.png'
// import bg001 from '@/assets/images/bg001.gif'

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

/**
 * 跳转
 */
const scrollToAnchor = () => {
    const main = document.getElementById('main') as Element
    const scrollTop = main.scrollTop

    const anchors = document.querySelectorAll('.anchor');
    for (const anchor of anchors) {
        const rect = anchor.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= scrollTop) {
            if (anchor.nextElementSibling) {
                anchor.nextElementSibling?.scrollIntoView({ behavior: 'smooth' });
            }
            else {
                anchor?.scrollIntoView({ behavior: 'smooth' });
            }
            break
        }
    }
}

const show = ref(true)
setInterval(() => {
    show.value = false
    nextTick(() => {
        show.value = true
    })
}, 100000)


// 悬浮框
const shortcuts = ref(false)

// const openShortcuts
</script>

<style lang="css" scoped>
.NTF-wrapper {
    background-image: url('@/assets/images/bg001.gif');
    background-size: cover;
    background-repeat: no-repeat;
    padding-top: 60px;
}

.Body-wrapper {
    background-image: url('@/assets/images/bg02.png');
    background-size: cover;
    background-repeat: no-repeat;
}

.More-wrapper {
    background-image: url('@/assets/images/bg03.png');
    background-size: cover;
    background-repeat: no-repeat;
}



.shortcuts {
    position: fixed;
    right: 20px;
    top: 40%;
    z-index: 999;
}

.shortcuts-item {
    width: 50px;
    height: 50px;
    border-radius: 100%;
    background-image: linear-gradient(#2E59ED, #1D255B);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 15px;
    cursor: pointer;
}

.shortcuts-extend {
    position: fixed;
    right: 0;
    top: 40%;
    z-index: 9999;
    width: 186px;
    height: auto;
    background-color: #343A4D;
    border-radius: 15px 0 0 15px;
    color: #FFF;
    max-height: 320px;
    overflow: hidden;
}

.shortcuts-extend-title {
    font-size: 16px;
    border-bottom: 1px solid #999;
    padding: 10px 15px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.shortcuts-extend-content {
    max-height: 240px;
    overflow: auto;
}

.shortcuts-extend-item {
    padding: 15px;
    box-sizing: border-box;
}

.shortcuts-extend-dot {
    width: 16px;
    height: 16px;
    background-color: #FFF;
    border-radius: 100%;
    color: #000;
    text-align: center;
    line-height: 16px;
    margin-right: 10px;
    font-size: 12px;
}

.shortcuts-extend-label {
    font-size: 14px;
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}
</style>