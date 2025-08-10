<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-08-10 10:13:24
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\App.vue
 * 
-->
<script setup lang="ts">
import { createAppKit } from '@reown/appkit/vue';
import { solanaWeb3JsAdapter, networks, projectId } from './config/reown';
import { ScreenAdapter, ScreenAdapterMode } from '@jyostudio/screen-adapter';
import { onMounted } from 'vue';

try {
  createAppKit({
    adapters: [solanaWeb3JsAdapter],
    networks: networks as any,
    projectId,
    themeMode: 'dark',
    features: {
      analytics: true, // Optional - defaults to your Cloud configuration
      email: false,
      socials: []
    },
    metadata: {
      name: 'AI HEALTHN',
      description: 'AI HEALTHN',
      url: window.location.origin,
      icons: ['https://avatars.githubusercontent.com/u/179229932?s=200&v=4']
    },
    themeVariables: {
      '--w3m-accent': '#2856FA',
    }
  });
  
  // 在生产环境中添加额外的错误监听
  if (import.meta.env.PROD) {
    console.log('🔗 AppKit initialized for production');
    console.log('🌐 Current origin:', window.location.origin);
    console.log('🔑 Project ID:', projectId.substring(0, 8) + '...');
  }
} catch (error) {
  console.error('❌ Failed to initialize AppKit:', error);
  
  // 提供用户友好的错误提示
  const errorMessage = error instanceof Error ? error.message : String(error);
  if (errorMessage && errorMessage.includes('not found on Allowlist')) {
    console.error('💡 解决方案: 请在 https://cloud.reown.com 的项目设置中添加当前域名到白名单');
  }
}

const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))

onMounted(() => {
    const screenAdapter = new ScreenAdapter('#container');

    if (isMobile) {
        screenAdapter.setMode(ScreenAdapterMode.fixedWidth, {
            width: 750,
            height: 1334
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

<template>
     <div id="container">
         <div class="full" style="position: absolute; background-color: #000;">

            <div class="full flex flex-direction">
                <div class="header">
                    <Navbar />
                </div>

                <div id="main" class="main">
                    <router-view />
                </div>
            </div>
         </div>
     </div>
</template>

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
    position: relative;
}

.base-dropdown {
    max-width: 320px;
    overflow: hidden;
}

.animation-a {
    overflow: hidden;
    animation: scrollText 0.5s linear forwards;
}

.animation-b {
    overflow: hidden;
    animation: scrollText 0.8s linear forwards;
    animation-delay: 0.5s;
}

.animation-c {
    overflow: hidden;
    animation: scrollText 0.8s linear forwards;
    animation-delay: 1s;
}

.animation-d {
    overflow: hidden;
    animation: scrollText 0.8s linear forwards;
    animation-delay: 1.5s;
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


.animation-aa {
    white-space: nowrap;
    overflow: hidden;
    animation: scrollText-y 0.5s linear forwards;
}

.animation-bb {
    white-space: nowrap;
    overflow: hidden;
    animation: scrollText-y 1s linear forwards;
    animation-delay: 0.3s;
}

.animation-cc {
    white-space: nowrap;
    overflow: hidden;
    animation: scrollText-y 1.2s linear forwards;
    animation-delay: 0.6s;
}

.animation-dd {
    white-space: nowrap;
    overflow: hidden;
    animation: scrollText-y 1.5s linear forwards;
    animation-delay: 0.8s;
}


.animation-ee {
    overflow: hidden;
    animation: scrollText-y1 0.5s linear forwards;
}

@keyframes scrollText-y {
    from {
        transform: translateY(10%);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

@keyframes scrollText-y1 {
    from {
        transform: translateY(5%);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

</style> 