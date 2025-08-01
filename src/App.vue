<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-07-31 23:42:10
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\App.vue
 * 
-->
<template>
     <div id="container">
         <div class="full" style="position: absolute; background-color: #000;">

            <div class="full flex flex-direction">
                <div class="header">
                    <Navbar />
                </div>

                <div id="main" class="main">

                    <router-view />

                    <div :style="{ height: isMobile ? '1080px' : '360px' }">
                        <Footer />
                    </div>
                </div>
            </div>
         </div>
     </div>
</template>

<script setup lang="ts">
import { ScreenAdapter, ScreenAdapterMode } from '@jyostudio/screen-adapter';


const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))

onMounted(() => {
    const screenAdapter = new ScreenAdapter('#container');

    if (isMobile) {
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

        if (isMobile != /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent)) {
            window.location.reload()
        }
    })
})

</script>

<style lang="css">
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


@keyframes scrollText {
    from {
        transform: translateX(10%);
        opacity: 0;
    }

    to {
        transform: translateX(0);
        opacity: 1;
    }
}
</style>
