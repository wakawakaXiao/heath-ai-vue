<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:21:42
 * @LastEditTime: 2025-07-28 21:24:13
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\home\Ask.vue
 * 
-->
<script setup lang="ts">
import bg04 from '@/assets/images/bg04.png'
import { computed } from 'vue'

const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

</script>


<template>

    <div v-if="isMobile" class="flex flex-direction justify-between text-white" style="height: 100%; padding: 60px 0; box-sizing: border-box; overflow: hidden;">
        
        <div class="flex flex-direction align-center" style="font-size: 72px; font-weight: bold;">
            <div class="flex">
                <div>你可能</div>
                <div style="color: rgba(40, 86, 250, 1);">会问的</div>
            </div>
            
            <div style="color: rgba(152, 154, 169, 1); font-size: 32px; font-weight: normal; line-height: 64px;">
                YOU MIGHT ASK
            </div>
        </div>
        
        <div style="flex: 1; display: flex; align-items: center;">
            <img :src="bg04" :height="480" alt=""></img>
        </div>
    </div>


    <div v-else class="flex flex-direction justify-between text-white" style="height: 100%; padding: 60px 0; box-sizing: border-box;">
        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>你可能</div>
                <div style="color: rgba(40, 86, 250, 1);">会问的</div>
            </div>
            
            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                YOU MIGHT ASK
            </div>
        </div>
        
        <div style="flex: 1; display: flex; align-items: center;">
            <img :src="bg04" :height="320" alt=""></img>
        </div>
    </div>
</template>


<style lang="css" scoped>
::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}

</style>