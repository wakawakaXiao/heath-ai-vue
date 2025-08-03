<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 13:54:38
 * @LastEditTime: 2025-08-03 20:30:01
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\pages\home.vue
 * 
-->
<template>
    <section>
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
            <div class="Body-wrapper anchor" :style="{ height: isMobile ? '1000px' : '1000px' }">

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
</style>