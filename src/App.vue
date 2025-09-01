<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-08-30 20:31:04
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\App.vue
 * 
-->
<script setup lang="ts">
import { createAppKit } from "@reown/appkit/vue";
import { solanaWeb3JsAdapter, networks, projectId } from "./config/reown";
import { ScreenAdapter, ScreenAdapterMode } from "@jyostudio/screen-adapter";
import { useUserStore } from '@/store/user.js'
const userStore = useUserStore()
import { onMounted } from "vue";
import router from "./router";
import {useI18n} from "vue-i18n";

const { t } = useI18n()

try {
    createAppKit({
        adapters: [solanaWeb3JsAdapter],
        networks: networks as any,
        projectId,
        themeMode: "dark",
        features: {
            analytics: true, // Optional - defaults to your Cloud configuration
            email: false,
            socials: [],
        },
        metadata: {
            name: "AI HEALTHN",
            description: "AI HEALTHN",
            url: window.location.origin,
            icons: [
                "https://avatars.githubusercontent.com/u/179229932?s=200&v=4",
            ],
        },
        themeVariables: {
            "--w3m-accent": "#2856FA",
        },
    });

    // 在生产环境中添加额外的错误监听
    if (import.meta.env.PROD) {
        console.log("🔗 AppKit initialized for production");
        console.log("🌐 Current origin:", window.location.origin);
        console.log("🔑 Project ID:", projectId.substring(0, 8) + "...");
    }
} catch (error) {
    console.error("❌ Failed to initialize AppKit:", error);

    // 提供用户友好的错误提示
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (errorMessage && errorMessage.includes("not found on Allowlist")) {
        console.error(
            "💡 解决方案: 请在 https://cloud.reown.com 的项目设置中添加当前域名到白名单"
        );
    }
}

const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem(
    "isMobile",
    JSON.stringify({
        value: isMobile,
    })
);



// 悬浮框
const shortcuts = ref(false)


// 引导页
const SplashModalRef = ref()


onMounted(() => {
    const screenAdapter = new ScreenAdapter("#container");

    if (isMobile) {
        screenAdapter.setMode(ScreenAdapterMode.fixedWidth, {
            width: 750,
            height: 1334,
        });
    } else {
        screenAdapter.setMode(ScreenAdapterMode.fixedWidth, {
            width: 1920,
            height: 1080,
        });
    }

    window.addEventListener("resize", (event: any) => {
        localStorage.setItem("ratio", window.devicePixelRatio + "");

        if (
            isMobile !=
            /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent)
        ) {
            window.location.reload();
        }
    });


    // 打开引导页
    SplashModalRef.value.show()
});


const NavbarRef = ref()
router.beforeEach((to)=> {
    NavbarRef.value.setActive(to.path)
})

router.afterEach((to)=> {
    shortcuts.value = false
    if(to.path == '/ai') {
        nextTick(()=> {
            const bg3 = document.querySelector('.bg3')
            bg3?.addEventListener('click', ()=> {
                shortcuts.value = false
            }) 
        })
    }
})

const isHome=computed(()=>{
return router.currentRoute.value.path=='/'
})
const handleScroll=(e)=>{
	if( router.currentRoute.value.path=='/'){
		const scrollTop=e.target.scrollTop
		userStore.setHomeScrollTop(scrollTop)
	}
}
</script>

<template>
    <div id="container">
        <div class="full" style="position: absolute; background-color: #000" @click.stop="shortcuts = false">
            <div class="full flex flex-direction">
                <div class="header">
                    <Navbar ref="NavbarRef" />
                </div>

                <div id="main" class="main" @scroll="handleScroll" >
                   <div class="" style="min-height: 100vh;">
					    <router-view />
				   </div>
					<div :style="{ height: isMobile ? '560px' : '360px' }">
						<Footer />
					</div> 
                    <!-- 悬浮框 -->
                    <div v-if="!isMobile" class="shortcuts">
                        <div class="shortcuts-item" @click="router.push('/ai')">
                            <img
                                src="@/assets/images/shortcuts001.png"
                                width="100%"
                                alt=""
                                style="margin-left: -14px;"
                            />
                        </div>

                        <div class="shortcuts-item" @click.stop="shortcuts = true">
                            <img
                                src="@/assets/images/shortcuts002.png"
                                :width="64"
                                :height="64"
                                alt=""
                            />
                        </div>
                    </div>

                    <!-- 悬浮框 弹出层 -->
                    <div v-if="shortcuts" class="shortcuts-extend" @click.stop="shortcuts = true">
                        <div class="shortcuts-extend-title" >
                            <el-icon
                                :size="16"
                                style="color: #666; cursor: pointer"
                                @click.stop="shortcuts = false"
                            >
                                <ArrowLeftBold />
                            </el-icon>
							<span>{{t('领取任务')}}</span>
                        </div>

                        <div class="shortcuts-extend-content">
                            <div v-for="i in 2" class="shortcuts-extend-item">
                                <div class="shortcuts-extend-label">
                                    <div class="shortcuts-extend-dot">
                                        {{ i }}
                                    </div>
                                    <div>{{t('关注X')}}</div>
                                </div>

                                <div>
                                    <el-button
                                        style="
                                            width: 70px;
                                            height: 31px;
                                            font-size: 12px;
                                            border-radius: 50px;
                                            background: rgba(40, 86, 250, 1);
                                            border: none;
                                            color: #FFF;
                                        "
                                        >{{t('去关注')}}</el-button
                                    >
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 引导弹窗 -->
        <SplashModal ref="SplashModalRef" />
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

.shortcuts {
    position: fixed;
    left: 20px;
    top: 60%;
    z-index: 999;
}

.shortcuts-item {
    width: 86px;
    height: 86px;
    /* border-radius: 100%; */
    /* background-image: linear-gradient(#2e59ed, #1d255b); */
    display: flex;
    /* align-items: center; */
    /* justify-content: center; */
    margin-bottom: 15px;
    cursor: pointer;
}

.shortcuts-extend {
    position: fixed;
    left: 0;
    top: 60%;
    z-index: 9999;
    width: 186px;
    height: auto;
    background-color: #343a4d;
    border-radius: 0 15px 15px 0;
    color: #fff;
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
    background-color: #fff;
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
