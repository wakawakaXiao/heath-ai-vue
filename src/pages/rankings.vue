<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-28 00:04:21
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\pages\rankings.vue
 *
-->
<template>
    <section>

        <div v-if="isMobile" class=" flex flex-direction text-white"
            style="width: 90%; height: 100%; margin: 0 auto; padding: 40px 0; box-sizing: border-box; position: relative;">

            <div style="font-size: 62px; font-weight: bold; text-align: center; width: 100%; padding-top: 80px;">
                <div>{{ t('排行榜') }}</div>
            </div>


            <div style="color: rgba(152, 154, 169, 1); font-weight: normal; width: 100%;">
                <div class="btn-wrapper">
                    <div :class="['btn-item', active == 1 ? 'btn-active' : '']" @click="switchButton(1)">{{ t('邀请人数') }}
                    </div>
                    <div :class="['btn-item', active == 2 ? 'btn-active' : '']" @click="switchButton(2)">{{ t('持币数量') }}
                    </div>
                </div>
            </div>

            <!-- 邀请人数 -->
            <div v-if="active == 1" class="cost--mobile" style="height: 120px; width: 100%; display: flex; justify-content: space-between; align-items: center; ">
                <div style="display: flex; align-items: center;">
                    <div style="color: #6AB9FF; font-size: 22px; margin-right: 10px;">{{ t('已邀请人数') }}</div>
                    <div style="font-size: 68px; margin-right: 5px;">{{ t('78') }}</div>
                    <div style="font-size: 22px; padding-top: 20px;">{{ t('(人)') }}</div>
                </div>

                <el-button class="ex-btn btn--primary"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去邀请') }}
                </el-button>
            </div>


            <!-- 持币数量 -->
            <div v-else class="cost--mobile" style="height: 120px; width: 100%; display: flex; justify-content: space-between; align-items: center; ">
                <div style="display: flex; align-items: center;">
                    <div style="color: #6AB9FF; font-size: 22px; margin-right: 10px;">{{ t('持币数量') }}</div>
                    <div style="font-size: 68px; margin-right: 5px;"></div>
                    <div style="font-size: 22px; padding-top: 20px;">{{ t('(个)') }}</div>
                </div>

                <el-button class="ex-btn btn--primary"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去买币') }}
                </el-button>
            </div>


            <!-- 奖牌 -->
            <el-row :gutter="20" style="display: flex; align-items: flex-end;">

                <el-col :span="8">
                    <div class="card-item--mobile bg002" style="color: #000;  height: 240px;">
                        <img src="@/assets/images/rankings/img002.png" alt="" style="position: absolute;top: -45px;">

                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; padding-bottom: 20px;">
                            <div style="font-size: 26px; flex: 1;">{{ t('开膛手小章章') }}</div>

                            <div style="font-size: 32px; margin-bottom: 10px; color: #748EA2; font-weight: bold;">
                                {{ t('1890') }}
                            </div>

                            <div style="font-size: 20px; color: #748EA2;">
                                {{ t('持币数量') }}
                            </div>
                        </div>
                    </div>
                </el-col>


                <el-col :span="8">
                    <div class="card-item--mobile bg001" style="color: #000; height: 260px;">
                        <img src="@/assets/images/rankings/img001.png" alt="" style="position: absolute;top: -45px;">
                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; padding-bottom: 20px;">
                            <div style="font-size: 26px; flex: 1;">{{ t('开膛手小章章') }}</div>

                            <div style="font-size: 32px; margin-bottom: 10px; color: #748EA2; font-weight: bold;">
                                {{ t('1890') }}
                            </div>

                            <div style="font-size: 20px; color: #748EA2;">
                                {{ t('持币数量') }}
                            </div>
                        </div>
                    </div>
                </el-col>


                <el-col :span="8">
                    <div class="card-item--mobile bg003" style="color: #000;">
                        <img src="@/assets/images/rankings/img003.png" alt="" style="position: absolute;top: -45px;">
                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; padding-bottom: 20px;">
                            <div style="font-size: 26px; flex: 1;">{{ t('开膛手小章章') }}</div>

                            <div style="font-size: 32px; margin-bottom: 10px; color: #748EA2; font-weight: bold;">
                                {{ t('1890') }}
                            </div>

                            <div style="font-size: 20px; color: #748EA2;">
                                {{ t('持币数量') }}
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>

            <div
                style="width: 98%; height: auto; overflow: hidden; color: #FFF; display: flex; margin: 0 auto; background-color: #031132;padding: 20px; box-sizing: border-box;">
                <el-table v-if="active==1" :data="userInviteRankings" :border="false" :max-height="640" size="large"
                    style="width: 100%" show-overflow-tooltip>
                    <el-table-column type="index" label="序号" width="100px" align="center" />
                    <el-table-column label="用户" prop="username" align="center"></el-table-column>
                    <el-table-column label="状态" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">已激活</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
                <el-table  v-if="active==2" :data="userTokenHoldingRankings" :border="false" :max-height="640" size="large"
                          style="width: 100%" show-overflow-tooltip>
                    <el-table-column type="index" label="序号" width="100px" align="center" />
                    <el-table-column label="用户" prop="username" align="center"></el-table-column>
                    <el-table-column label="状态" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">已激活</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>


        <div v-else class=" flex flex-direction text-white"
            style="width: 1300px; height: 100%; margin: 0 auto; padding: 40px 0; box-sizing: border-box; position: relative;">

            <div style="font-size: 62px; font-weight: bold; text-align: center; width: 100%; padding-top: 80px;">
                <div>{{ t('排行榜') }}</div>
            </div>


            <div style="color: rgba(152, 154, 169, 1); font-weight: normal; width: 100%;">
                <div class="btn-wrapper">
                    <div :class="['btn-item', active == 1 ? 'btn-active' : '']" @click="switchButton(1)">{{ t('邀请人数') }}
                    </div>
                    <div :class="['btn-item', active == 2 ? 'btn-active' : '']" @click="switchButton(2)">{{ t('持币数量') }}
                    </div>
                </div>
            </div>


            <!-- 邀请人数 -->
            <div v-if="active == 1"  class="cost" style="height: 96px; width: 100%; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center;">
                    <div style="color: #6AB9FF; font-size: 22px; margin-right: 10px;">{{ t('已邀请人数') }}</div>
                    <div style="font-size: 68px; margin-right: 5px;">{{ t('78') }}</div>
                    <div style="font-size: 22px; padding-top: 20px;">{{ t('(人)') }}</div>
                </div>

                <el-button class="ex-btn btn--primary"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去邀请') }}
                </el-button>
            </div>


            <!-- 持币数量 -->
            <div v-else class="cost" style="height: 96px; width: 100%; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center;">
                    <div style="color: #6AB9FF; font-size: 22px; margin-right: 10px;">{{ t('持币数量') }}</div>
                    <div style="font-size: 68px; margin-right: 5px;">{{ t('156') }}</div>
                    <div style="font-size: 22px; padding-top: 20px;">{{ t('(个)') }}</div>
                </div>

                <el-button class="ex-btn btn--primary"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去买币') }}
                </el-button>
            </div>

            <!-- 奖牌 -->
            <el-row :gutter="20">
                <el-col :span="8">
                    <div class="card-item bg001" style="color: #000;">
                        <img src="@/assets/images/rankings/img001.png" alt="">
                        <div style="flex: 1; padding-left: 10px; line-height: 24px;">
                            <div style="font-size: 23px; margin-bottom: 20px;">{{ t('开膛手小章章') }}</div>
                            <div style="font-size: 16px;">
                                {{ t('持币数量: 1890') }}
                            </div>
                        </div>
                    </div>
                </el-col>

                <el-col :span="8">
                    <div class="card-item bg002" style="color: #000;">
                        <img src="@/assets/images/rankings/img002.png" alt="">
                        <div style="flex: 1; padding-left: 10px; line-height: 24px;">
                            <div style="font-size: 23px; margin-bottom: 20px;">{{ t('开膛手小章章') }}</div>
                            <div style="font-size: 16px;">
                                {{ t('持币数量: 1890') }}
                            </div>
                        </div>
                    </div>
                </el-col>

                <el-col :span="8">
                    <div class="card-item bg003" style="color: #000;">
                        <img src="@/assets/images/rankings/img003.png" alt="">
                        <div style="flex: 1; padding-left: 10px; line-height: 24px;">
                            <div style="font-size: 23px; margin-bottom: 20px;">{{ t('开膛手小章章') }}</div>
                            <div style="font-size: 16px;">
                                {{ t('持币数量: 1890') }}
                            </div>
                        </div>
                    </div>
                </el-col>
            </el-row>

            <div
                style="width: 1300px; height: 640px; color: #FFF; display: flex; margin: 0 auto; background-color: #031132;padding: 20px; box-sizing: border-box;">

                <el-table v-if="active==1" :data="userInviteRankings" :border="false" :max-height="580" size="large"
                    style="width: 100%" show-overflow-tooltip>
                    <el-table-column type="index" label="序号" width="100px" align="center" />
                    <el-table-column label="用户" prop="username" align="center"></el-table-column>
                    <el-table-column label="状态" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">已激活</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
                <el-table v-if="active==2" :data="userTokenHoldingRankings" :border="false" :max-height="580" size="large"
                          style="width: 100%" show-overflow-tooltip>
                    <el-table-column type="index" label="序号" width="100px" align="center" />
                    <el-table-column label="用户" prop="username" align="center"></el-table-column>
                    <el-table-column label="状态" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">已激活</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUserStore } from "@/store/user";
import { ref } from "vue";
import {userInviteRanking, userTokenHoldingRanking} from "@/api/report";
const { t } = useI18n()
const userStore = useUserStore()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const active = ref(1)
const switchButton = (index: number) => {
    active.value = index
}

const userInviteRankings = ref<any>([])
const userTokenHoldingRankings = ref<any>([])

// 奖牌
const cards = ref([
    {
        title: '开膛手小章章',
        coin: 1890
    }, {
        title: '开膛手小章章',
        coin: 1890
    }, {
        title: '开膛手小章章',
        coin: 1890
    },
])


const tableData = ref([
    {
        username: '开膛手小杰克xhk789',
        status: '已激活'
    }
])


for(let i = 0; i < 9; i ++) {
    tableData.value.push(tableData.value[0])
}

const loadData = () => {
    userInviteRanking({pageNum:1, pageSize:10}).then(res=>{
        userInviteRankings.value = res.rows
    })
    userTokenHoldingRanking({pageNum:1, pageSize:10}).then(res=>{
        userTokenHoldingRankings.value = res.rows
    })
}

onMounted(() => {
    loadData()
})

</script>


<style lang="css" scoped>



.cost {
    background-image: url('@/assets/images/rankings/bg001.png');
    background-repeat: no-repeat;
    background-size: 100%;
    padding: 20px 30px;
    box-sizing: border-box;
    margin-bottom: 20px;
}

.cost--mobile {
    background-image: url('@/assets/images/rankings/bg001.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    padding: 20px 30px;
    box-sizing: border-box;
    margin-bottom: 80px;
}


.btn-wrapper {
    width: 370px;
    height: 70px;
    background-color: rgba(32, 35, 45, 0.6);
    border-radius: 50px;
    font-size: 16px;
    display: flex;
    padding: 10px;
    box-sizing: border-box;
    align-items: center;
    text-align: center;
    cursor: pointer;
    margin: 80px auto 40px auto;
}

.btn-item {
    flex: 1;
    height: 100%;
    /* padding: 5px; */
    font-size: 20px;
    line-height: 56px;
}

.btn-active {
    background-color: rgba(40, 86, 250, 1);
    color: #FFF;
    border-radius: 50px;
}


.card-item {
    width: 100%;
    height: 150px;

    background-repeat: no-repeat;
    background-size: contain;
    padding: 20px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
}


.bg001 {
    background-image: url('@/assets/images/rankings/bg002.png');
}

.bg002 {
    background-image: url('@/assets/images/rankings/bg003.png');
}

.bg003 {
    background-image: url('@/assets/images/rankings/bg004.png');
}


.card-item--mobile {
    width: 100%;
    height: 226px;
    background-repeat: no-repeat;
    background-size: 100% 100%;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    position: relative;
    padding-top: 60px;
}





::v-deep(.ex-btn) {
    background: linear-gradient(#029AFF, #0B3CFF);
    border: none;
    color: #FFF;
}

::v-deep(.el-table) .el-table__header {
    background-color: #111e5b;
    border-radius: 8px;
}
</style>
