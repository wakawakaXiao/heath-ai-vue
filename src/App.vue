<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-07-28 22:48:22
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\App.vue
 * 
-->
<script setup lang="ts">
import { ScreenAdapter, ScreenAdapterMode } from "@jyostudio/screen-adapter";
import NavBar from './layouts/navbar.vue'
import Footer from './layouts/footer.vue'
import { onMounted, ref } from "vue";


const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))



onMounted(() => {
    const screenAdapter = new ScreenAdapter('#container');

    if(isMobile) {
        screenAdapter.setMode(ScreenAdapterMode.fixedWidth, {
            width: 1560,
            height: 1080
        });
    }
    else {
        screenAdapter.setMode(ScreenAdapterMode.fixedWidth, {
            width: 1920,
            height: 1080
        });
    }
    
    window.addEventListener('resize', (event: any) => {
        localStorage.setItem('ratio', window.devicePixelRatio + '')

        if(isMobile != /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent)) {
            window.location.reload()
        }
    })
})


</script>

<template>
    <div id="container">

        <div style="position: absolute; width: 100%; height: 100%; background-color: #000;">
            
            <div style="width: 100%; height: 100%; display: flex; flex-direction: column;">
                <div class="header">
                    <NavBar />
                </div>

                <div id="main" class="main">
                    <!-- NTF -->
                    <div class="NTF-wrapper" :style="{ height: isMobile ? '1100px' : '960px' }">
                        <NTF />
                    </div>

                    <!-- Body -->
                    <div class="Body-wrapper" :style="{ height: isMobile ? '1400px' : '1100px' }">
                        <Body />
                    </div>

                    <!-- More -->
                    <div class="More-wrapper">
                        <!-- Ask -->
                        <div :style="{ height: isMobile ? '840px' : '700px' }">
                            <Ask />
                        </div>

                        <!-- 数字健康点NTF -->
                        <div :style="{ height: isMobile ? '840px' : '700px' }">
                            <Dig-NTF />
                        </div>

                        <!-- 关于 -->
                        <div :style="{ height: isMobile ? '1280px' : '1000px' }">
                            <About />
                        </div>

                        <!-- 线路图 -->
                        <div :style="{ height: isMobile ? '1080px' : '880px' }">
                            <Timeline />
                        </div>

                        <!-- 特色 -->
                        <div :style="{ height: isMobile ? '2320px' : '1240px' }">
                            <Features />
                        </div>

                        <!-- 说 -->
                        <div :style="{ height: isMobile ? '1240px' : '850px' }">
                            <Say />
                        </div>

                        <!-- 新闻 -->
                        <div :style="{ height: isMobile ? '1680px' : '990px' }">
                            <News />
                        </div>


                        <!-- 合作 -->
                        <div :style="{ height: isMobile ? '1780px' : '620px' }">
                            <Partners />
                        </div>
                    </div>

                    <div :style="{ height: isMobile ? '1080px' : '360px' }">
                        <Footer />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
#container {
    /* background-color: #000; */
}

.header {
    width: 100%;
    height: 60px;
    position: fixed;
    top: 0px;
    left: 0;
    border-bottom: 1px solid rgba(40, 86, 250, 0.2);
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 9999;
}

.main {
    overflow: auto;
    flex: 1;
    padding: 0;
}

.main .NTF-wrapper {
    
    background-image: url('./assets/images/bg01.gif');
    background-size: cover;
    background-repeat: no-repeat;
    padding-top: 60px;

}

.main .Body-wrapper {
    background-image: url('./assets/images/bg02.png');
    background-size: cover;
    background-repeat: no-repeat;
}

.main .More-wrapper {
    /* height: 7240px; */
    background-image: url('./assets/images/bg03.png');
    background-size: contain;
    background-repeat: no-repeat;
    background-position: top center;
}
</style>
