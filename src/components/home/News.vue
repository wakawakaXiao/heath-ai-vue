<script setup lang="ts">
import news01 from '@/assets/images/news01.png'
import {computed, ref, watch, nextTick} from 'vue';
import {getCMSContents, getCMSSections} from "@/api/cms";
import {useI18nStore} from "@/store/i18n";
import {useI18n} from 'vue-i18n';

const i18nStore = useI18nStore()
const {t} = useI18n()

// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        loadData()
    })
})

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const active = ref(0)

const sections = ref<any>([])
const newMaps = ref<any>({})
const selectNews = ref<any>([])
const newList = ref<any>([])
const contentInfo = ref<any>({
    title: '',
    content: ''
})


const onNewsItem = (index: number, item: any) => {
    active.value = index
    selectNews.value = newMaps.value[item]
}

const loadData = () => {
    getCMSSections({
        code: 'news',
        pageId: 1
    }).then(res => {
        getContentData(res.rows[0].id)
    })
}

const getContentData = (sectionId) => {
    console.log(sectionId)
    getCMSContents({
        sectionId: sectionId
    }).then(res => {
        if (res.rows.length > 0) {
            //buildData(res.rows)
            //selectNews.value = newMaps.value[sections.value[0]]
            newList.value = res.rows
        }
    })
}

const buildData = (datas: any) => {
    if (datas == null || datas.length == 0) {
        return
    }
    let titleArray: any = []
    let maps: any = {}
    datas.forEach(item => {
        let summary = item.summary;
        const list = maps[summary]
        if (list == null) {
            titleArray.push(summary)
            maps[summary] = [item]
        } else {
            list.push(item)
        }
    })
    sections.value = titleArray
    newMaps.value = maps
}

onMounted(() => {
    loadData()
})
</script>


<template>

    <div v-if="isMobile" class="flex flex-direction justify-between text-white"
         style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('新闻') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('资讯') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                NEWS AND INFORMATION
            </div>
        </div>

        <div style="flex: 1; display: flex; justify-content: center; align-items: center; width: 90%; margin: 0 auto;">

            <el-row :gutter="20">
                <el-col v-for="(item,index) in newList" :key="index" :span="12" class="news-item" style="margin-bottom: 20px;">
                    <div style="width: 100%; height: 320px; background-color: #111930; display: flex; flex-direction: column;">
                        <img :src="item.imageUrl || news01" style="width: 100%; height: 180px;"  alt="">

                        <div style="padding: 20px 15px; flex: 1;">
                            <div style="font-size: 20px; margin-bottom: 15px; text-overflow: ellipsis; width: 12em; overflow: hidden; white-space: nowrap;">{{ item.title }}</div>
                            <div style="font-size: 16px; color: #999;">{{item.createTime || '2025/08/08  12:34'}}</div>
                        </div>
                    </div>
                </el-col>
            </el-row>


            <!-- <div style="width: 90%; display: flex; flex-direction: column;">

                <div style="flex: 1;">
                    <el-row :gutter="30" style="margin-bottom: 30px;">
                        <el-col v-for="(item, i) in sections" :key="i" :span="6" @click="onNewsItem(i,item)">
                            <div style="width: 100%; height: 42px;">
                                <el-button round :class="['news-item-mb', active == i ? 'news-item--active' : '']"
                                           style="width: 100%; height: 100%; color: #FFF;">{{ item }}
                                </el-button>
                            </div>
                        </el-col>
                    </el-row>
                </div>

                <div style="flex: 1;" v-for="(news,index) in selectNews" :key="index">
                    <div style="font-size: 24px; margin-bottom: 20px;">{{ news.title }}</div>

                    <div
                        style="font-size: 16px; color: rgba(152, 154, 169, 1); margin-bottom: 30px; text-align: justify;">
                        {{ news.content }}
                    </div>

                    <img :src="news.imageUrl || news01" width="100%" alt="">
                </div>
            </div> -->
        </div>
    </div>

    <div v-else class="flex flex-direction justify-between text-white"
         style="height: 100%; padding: 60px 0; box-sizing: border-box;">

        <div class="flex flex-direction align-center" style="font-size: 46px; font-weight: bold;">
            <div class="flex">
                <div>{{ t('新闻') }}</div>
                <div style="color: rgba(40, 86, 250, 1);">{{ t('资讯') }}</div>
            </div>

            <div style="color: rgba(152, 154, 169, 1); font-size: 16px; font-weight: normal; line-height: 32px;">
                NEWS AND INFORMATION
            </div>
        </div>



        <div style="flex: 1; width: 1200px; margin: 0 auto; padding-top: 80px;">
            <el-row :gutter="20">
                <el-col v-for="(item,index) in newList" :key="index" :span="6" class="news-item" style="margin-bottom: 20px;">
                    <div style="width: 100%; height: 300px; background-color: #111930; display: flex; flex-direction: column;">
                        <img :src="item.imageUrl || news01" style="width: 100%; height: 180px;"  alt="">
                        <div style="padding: 20px 15px; flex: 1;">
                            <div style="font-size: 20px; margin-bottom: 15px; text-overflow: ellipsis; width: 12em; overflow: hidden; white-space: nowrap;">
                                {{ item.title }}</div>
                            <div style="font-size: 16px; color: #999;">{{item.createTime || '2025/08/08  12:34'}}</div>
                        </div>
                    </div>
                </el-col>
            </el-row>


            <!-- <div style="width: 1200px; display: flex;">

                <div style="flex: 1;">
                    <div class="news-list">
                        <div v-for="(item, i) in sections" :key="i"
                             :class="['news-item', active == i ? 'news-item--active' : '']" @click="onNewsItem(i,item)">
                            <div>{{ item }}</div>
                            <div>
                                <el-icon :size="32">
                                    <CaretRight/>
                                </el-icon>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="flex: 1;" v-for="(item, index) in selectNews">
                    <div style="font-size: 24px; margin-bottom: 20px;">{{ item.title }}</div>

                    <div
                        style="font-size: 16px; color: rgba(152, 154, 169, 1); margin-bottom: 30px; text-align: justify;">
                        {{ item.content }}
                    </div>

                    <img :src="item.imageUrl || news01" :width="630" :height="417" alt="">
                </div>
            </div> -->
        </div>
    </div>
</template>


<style lang="css" scoped>


.news-item:hover {
    margin-top: -40px;
    transition: 0.4s;
    cursor: pointer;
}


/* .news-item {
    width: 508px;
    height: 80px;
    border-radius: 15px;
    background-color: #111120;
    font-size: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    box-sizing: border-box;
    margin-bottom: 30px;
}


.news-item--active {
    background-image: linear-gradient(180deg, #2856fa 0%, #173294 100%);
    box-shadow: 0rem 0.25rem 0.7rem rgba(77, 116, 255, 0.8) inset;
} */

</style>
