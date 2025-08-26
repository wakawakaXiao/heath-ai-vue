<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:21:42
 * @LastEditTime: 2025-08-03 19:47:18
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\home\Partners.vue
 *
-->
<script setup lang="ts">

import {computed, ref, watch} from 'vue';
import {getCMSContents, getCMSSections} from "@/api/cms";
import {useI18nStore} from "@/store/i18n";
import {useI18n} from "vue-i18n";
const { t} = useI18n()
const i18nStore = useI18nStore()
// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        loadData()
    })
})

const datas = ref<any>([])

const isMobile = computed(()=> {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const loadData = ()=>{
    getCMSSections( {pageId:1, code:'partners'}).then(res=>{
        if (res.rows && res.rows.length > 0) {
            loadContents(res.rows[0].id)
        }
    })
}

const loadContents = (id)=>{
    getCMSContents({
        sectionId:id
    }).then(res=>{
        if (res.rows && res.rows.length > 0) {
            datas.value = res.rows
        }
    })
}

onMounted(()=>{
    loadData()
})

function goTo(item:any){
    console.log('linkTo:'+item.linkTo)
    if (item.linkTo==null||item.linkTo==''){
        return
    }
    window.location.href = item.linkTo
}

</script>


<template>
    <!-- <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 72px; font-weight: bold;">
            <div class="flex">
                <div>合作</div>
                <div style="color: rgba(40, 86, 250, 1);">机构</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 32px; font-weight: normal; line-height: 64px;">
                PARTNERS
            </div>
        </div>

        <div style="flex: 1; display: flex; justify-content: center; align-items: center;">

            <div style="width: 1200px;">
                <el-row :gutter="12" style="display: flex; flex-wrap: wrap;">
                    <div v-for="i in 10" style="width: 50%; height: 268px; padding: 20px; box-sizing: border-box;">
                        <div style="width: 100%; height: 100%; background-color: #111120; border-radius: 25px; border: 1px solid #444;">

                        </div>
                    </div>
                </el-row>
            </div>
        </div>
    </div> -->



    <div v-if="isMobile" class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('合作') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{t('机构')}}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                PARTNERS
            </div>
        </div>

        <div style="flex: 1; display: flex; justify-content: center; align-items: center;">

            <div style="width: 90%;">

                <el-row :gutter="12" style="display: flex; flex-wrap: wrap;">
                    <div v-for="(item, index) in datas" :key="index"
                         @click="goTo(item)"
                         style="width: 50%; height: 164px; padding: 10px; box-sizing: border-box;">
                        <div style="width: 100%; height: 100%; background-color: #111120; border-radius: 15px; border: 1px solid #444;overflow: clip;cursor: pointer;">
                            <img v-if="item.imageUrl!=null&&item.imageUrl!=''" :src="item.imageUrl" style="width: 100%; height: 100%;" :alt="item.title"/>
                            <span v-else style="width: 100%; height: 100%;text-align: center;display: flex;align-items: center;justify-content: center;">{{item.title}}</span>
                        </div>
                    </div>
                </el-row>
            </div>
        </div>
    </div>


    <div v-else class="flex flex-direction justify-between text-white"
        style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('合作') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('机构') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                PARTNERS
            </div>
        </div>

        <div style="flex: 1; display: flex; justify-content: center; align-items: center;">

            <div style="width: 1200px;">

                <el-row :gutter="12" style="display: flex; flex-wrap: wrap;">
                    <div v-for="(item,index) in datas" style="width: 20%; height: 132px; padding: 10px; box-sizing: border-box;"
                         :key="index"
                         @click="goTo(item)">
                        <div class="partner-item"  style="width: 100%; height: 100%; background-color: #111120; border-radius: 15px; border: 1px solid #444;overflow: clip;cursor: pointer;">
                            <img v-if="item.imageUrl!=null&&item.imageUrl!=''" :src="item.imageUrl" style="width: 100%; height: 100%;" :alt="item.title"/>
                            <span v-else style="width: 100%; height: 100%;text-align: center;display: flex;align-items: center;justify-content: center;">{{item.title}}</span>
                        </div>
                    </div>
                </el-row>
            </div>
        </div>
    </div>
</template>


<style lang="css" scoped>
.col-5 {
    max-width: calc(100% - 12px);
    margin: 0 auto;
}
.partner-item:hover {
    transform: scale(1.1);
    transition: .4s;
}
</style>
