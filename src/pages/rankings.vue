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
                <div style="display: flex; align-items: center;font-size: 22px;">
                    <div style="color: #6AB9FF;  margin-right: 10px;">{{ t('已邀请人数') }}</div>
                    <div class="font-headlineA" style="font-size: 68px; margin-right: 5px;">{{ inviteUsers.length }}</div>
                    <div style=" padding-top: 20px;">({{ t('人)') }})</div>
					<div style="color: #6AB9FF; margin-left: 30px;">{{ t('当前排行') }}</div>
                    <div  class="font-headlineA" style="font-size: 68px; margin-left: 20px;">{{ 0 }}</div>
                </div>
                <el-button class="ex-btn btn--primary" @click="onInviteModal"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去邀请') }}
                </el-button>
            </div>


            <!-- 持币数量 -->
            <div v-else class="cost--mobile" style="height: 120px; width: 100%; display: flex; justify-content: space-between; align-items: center; ">
                <div style="display: flex; align-items: center;">
                    <div style="color: #6AB9FF; font-size: 22px; margin-right: 10px;">{{ t('持币数量') }}</div>
                    <div class="font-headlineA" style="font-size: 68px; margin-right: 5px;">{{userAsset.tokenAmount}}</div>
                    <div style="font-size: 22px; padding-top: 20px;">({{ t('个') }})</div>
                    <div style="color: #6AB9FF; margin-left: 50px;">{{ t('当前排行') }}</div>
                    <div  class="font-headlineA" style="font-size: 68px; margin-left: 20px;">{{ 0 }}</div>
                </div>

                <el-button class="ex-btn btn--primary"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去买币') }}
                </el-button>
            </div>


            <!-- 奖牌 -->
            <el-row :gutter="20" style="display: flex; align-items: flex-end;">
                <!-- 第二名-->
                <el-col :span="8">
                    <div class="card-item--mobile bg002" style="color: #000;  height: 240px;">
                        <img src="@/assets/images/rankings/img002.png" alt="" style="position: absolute;top: -45px;">
                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; padding-bottom: 20px;">
                            <div class="word-break" style="font-size: 20px; flex: 1;padding: 0 10px;">{{ getTopItemName(1) }}</div>
                            <div  style="font-size: 32px; margin-bottom: 10px; color: #748EA2; font-weight: bold;">
                                {{ getTopItemValue(1) }}
                            </div>
                            <div style="font-size: 20px; color: #748EA2;">
                                {{ t('持币数量') }}
                            </div>
                        </div>
                    </div>
                </el-col>
                <!-- 第一名-->
                <el-col :span="8">
                    <div class="card-item--mobile bg001" style="color: #000; height: 260px;">
                        <img src="@/assets/images/rankings/img001.png" alt="" style="position: absolute;top: -45px;">
                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; padding-bottom: 20px;">
                            <div class="word-break" style="font-size: 20px; flex: 1;padding: 0 10px;">{{ getTopItemName(0) }}</div>
                            <div  style="font-size: 32px; margin-bottom: 10px; color: #748EA2; font-weight: bold;">
                                {{ getTopItemValue(0) }}
                            </div>

                            <div style="font-size: 20px; color: #748EA2;">
                                {{ t('持币数量') }}
                            </div>
                        </div>
                    </div>
                </el-col>
                <!-- 第三名-->
                <el-col :span="8">
                    <div class="card-item--mobile bg003" style="color: #000;">
                        <img src="@/assets/images/rankings/img003.png" alt="" style="position: absolute;top: -45px;">
                        <div style="flex: 1; display: flex; flex-direction: column; align-items: center; padding-bottom: 20px;">
                            <div class="word-break" style="font-size: 20px; flex: 1;padding: 0 10px;">{{ getTopItemName(2) }}</div>
                            <div  style="font-size: 32px; margin-bottom: 10px; color: #748EA2; font-weight: bold;">
                                {{ getTopItemValue(2) }}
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
                    <el-table-column type="index" :label="t('序号')" width="100px" align="center" />
                    <el-table-column :label="t('用户')" prop="walletAddress" align="center"></el-table-column>
                    <el-table-column :label="t('状态')" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">{{t('已激活')}}</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
                <el-table  v-if="active==2" :data="userTokenHoldingRankings" :border="false" :max-height="640" size="large"
                          style="width: 100%" show-overflow-tooltip>
                    <el-table-column type="index" :label="t('序号')" width="100px" align="center" />
                    <el-table-column :label="t('用户')" prop="walletAddress" align="center"></el-table-column>
                    <el-table-column :label="t('状态')" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">{{t('已激活')}}</el-tag>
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
                <div style="display: flex; align-items: center;font-size: 22px; " >
                    <div style="color: #6AB9FF; margin-right: 10px;">{{ t('已邀请人数') }}</div>
                    <div  class="font-headlineA" style="font-size: 68px; margin-right: 5px;">{{ inviteUsers.length }}</div>
                    <div style=" padding-top: 20px;">({{ t('人') }})</div>
                    <div style="color: #6AB9FF; margin-left: 50px;">{{ t('当前排行') }}</div>
                    <div  class="font-headlineA" style="font-size: 68px; margin-left: 20px;">{{ 0 }}</div>
                </div>

                <el-button class="ex-btn btn--primary" @click="onInviteModal"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去邀请') }}
                </el-button>
            </div>


            <!-- 持币数量 -->
            <div v-else class="cost" style="height: 96px; width: 100%; display: flex; justify-content: space-between; align-items: center;">
                <div style="display: flex; align-items: center;">
                    <div style="color: #6AB9FF; font-size: 22px; margin-right: 10px;">{{ t('持币数量') }}</div>
                    <div class="font-headlineA" style="font-size: 68px; margin-right: 5px;">{{ userAsset.tokenAmount }}</div>
                    <div style="font-size: 22px; padding-top: 20px;">({{ t('个') }})</div>
                    <div style="color: #6AB9FF; font-size: 22px; margin-left: 50px;">{{ t('当前排行') }}</div>
                    <div class="font-headlineA" style="font-size: 68px; margin-left: 20px;">{{ 0 }}</div>
                </div>

                <el-button class="ex-btn btn--primary"
                    style="font-size: 22px; border-radius: 25px; line-height:50px; width: 132px; height: 50px;">
                    {{ t('去买币') }}
                </el-button>
            </div>

            <!-- 奖牌 -->
            <el-row :gutter="20">
                <el-col v-for="(item,index) in tops" :span="8">
                    <div :class="'card-item bg00'+(index+1)" style="color: #000;">
                        <img :src="getRankingImage(index)" alt="">
                        <div style="flex: 1; padding-left: 10px; line-height: 24px;">
                            <div class="word-break" style="font-size: 23px; margin-bottom: 20px;height: 60px;">
                                {{ item.walletAddress }}
                            </div>
                            <div v-if="active==1" style="font-size: 16px;">
                                {{ t('邀请人数') }}:{{item.inviteCount}}
                            </div>
                            <div v-else style="font-size: 16px;">
                                {{ t('持币数量') }}:{{item.holdingAmount}}
                            </div>
                        </div>
                    </div>
                </el-col>

<!--                <el-col :span="8">-->
<!--                    <div class="card-item bg002" style="color: #000;">-->
<!--                        <img src="@/assets/images/rankings/img002.png" alt="">-->
<!--                        <div style="flex: 1; padding-left: 10px; line-height: 24px;">-->
<!--                            <div style="font-size: 23px; margin-bottom: 20px;">{{ t('开膛手小章章') }}</div>-->
<!--                            <div style="font-size: 16px;">-->
<!--                                {{ t('持币数量') }}:{{1890}}-->
<!--                            </div>-->
<!--                        </div>-->
<!--                    </div>-->
<!--                </el-col>-->

<!--                <el-col :span="8">-->
<!--                    <div class="card-item bg003" style="color: #000;">-->
<!--                        <img src="@/assets/images/rankings/img003.png" alt="">-->
<!--                        <div style="flex: 1; padding-left: 10px; line-height: 24px;">-->
<!--                            <div style="font-size: 23px; margin-bottom: 20px;">{{ t('开膛手小章章') }}</div>-->
<!--                            <div style="font-size: 16px;">-->
<!--                                {{ t('持币数量') }}:{{1890}}-->
<!--                            </div>-->
<!--                        </div>-->
<!--                    </div>-->
<!--                </el-col>-->
            </el-row>

            <div
                style="width: 1300px; height: 640px; color: #FFF; display: flex; margin: 0 auto; background-color: #031132;padding: 20px; box-sizing: border-box;">

                <el-table class="rank-table" v-if="active==1" :data="userInviteRankings" :border="false" :max-height="580" size="large"
                    style="width: 100%" show-overflow-tooltip>
                    <el-table-column type="index" :label="t('序号')" width="100px" align="center" />
                    <el-table-column :label="t('用户')" prop="walletAddress" align="center"></el-table-column>
                    <el-table-column :label="t('状态')" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">{{t('已激活')}}</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
                <el-table v-if="active==2" :data="userTokenHoldingRankings" :border="false" :max-height="580" size="large"
                          style="width: 100%" show-overflow-tooltip>
                    <el-table-column type="index" :label="t('序号')" width="100px" align="center" />
                    <el-table-column :label="t('用户')" prop="walletAddress" align="center"></el-table-column>
                    <el-table-column :label="t('状态')" prop="status" width="140px">
                        <template #="scope">
                            <el-tag type="success">{{t('已激活')}}</el-tag>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>

		<!-- 邀请弹窗 -->
		<InviteModal ref="InviteModalRef" />
    </section>
</template>

<script setup lang="ts">
import { useI18n } from "vue-i18n";
import { useUserStore } from "@/store/user";
import { ref } from "vue";
import {userInviteRanking, userInviteRankNum, userTokenHoldingRanking} from "@/api/report";
import {getUserAssets} from "@/api/solana";
const { t } = useI18n()

import topImage01 from '@/assets/images/rankings/img001.png'
import topImage02 from '@/assets/images/rankings/img002.png'
import topImage03 from '@/assets/images/rankings/img003.png'
import {getInvitedUsers} from "@/api/user";

const userStore = useUserStore()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const active = ref(1)
const switchButton = (index: number) => {
    active.value = index
    if (active.value===1){
        tops.value = top3_1.value
    }else{
        tops.value = top3_2.value
    }
}
const inviteUsers = ref<any>([])
const userAsset = ref<any>({})
const top3_1 = ref<any>([])
const top3_2 = ref<any>([])
const tops = ref<any>([])

const rankingNum = ref<any>(0)

const userInviteRankings = ref<any>([])
const userTokenHoldingRankings = ref<any>([])

const InviteModalRef = ref()
const onInviteModal = ()=> {
    InviteModalRef.value.show()
}


const getTopItemName = (index) => {
    let info:any = {}
    try {
        info = tops.value[index]
    }catch (error) {
        info = {
            walletAddress: '**',
            amount: 0
        }
    }
    if (info==undefined){
        return '**'
    }
    return info.walletAddress;
}
const getTopItemValue = (index) => {
    let info:any = {}
    try {
        info = tops.value[index]
    }catch (error) {
        info = {
            walletAddress: '**',
            amount: 0
        }
    }
    if (info==undefined){
        return '0'
    }
    if (active.value == 1) {
        return info.inviteCount;
    }
    return info.holdingAmount;
}
const getRankingImage = (index) => {
    if (index===1){
        return topImage02
    }else if (index===2){
        return topImage03
    }else{
        return topImage01
    }
}
const loadData = () => {
    userInviteRankNum(userStore.userId).then(res=>{
        debugger
        rankingNum.value = res.data
    })
    userInviteRanking({pageNum:1, pageSize:13}).then(res=>{
        if (res.rows!=null&&res.rows.length>0){
            for (let i = 0; i < res.rows.length; i++) {
                let node = res.rows[i]
                if (i<3){
                    top3_1.value.push(node)
                }else {
                    userInviteRankings.value.push(node)
                }
            }
            if (top3_1.value.length<3){
                for (let i = top3_1.value.length; i < 3; i++) {
                    top3_1.value.push({
                        userId: 0,
                        walletAddress: '***',
                        inviteCount: 0,
                        holdingAmount:0,
                    })
                }
            }
            if (active.value===1){
                tops.value = top3_1.value
            }
        }
    })
    userTokenHoldingRanking({pageNum:1, pageSize:13}).then(res=>{
        if (res.rows!=null&&res.rows.length>0){
            for (let i = 0; i < res.rows.length; i++) {
                let node = res.rows[i]
                if (i<3){
                    top3_2.value.push(node)
                }else {
                    userTokenHoldingRankings.value.push(node)
                }
            }
            if (top3_2.value.length < 3){
                for (let i = top3_2.value.length; i < 3; i++) {
                    top3_2.value.push({
                        userId: 0,
                        walletAddress: '***',
                        holdingAmount: 0
                    })
                }
            }
            if (active.value===2){
                tops.value = top3_2.value
            }
        }
    })
    getInvitedUsers(userStore.userId as any).then(res=>{
        inviteUsers.value = res
    })
    getUserAssets(userStore.address).then(res=>{
        console.log(res)
        userAsset.value = res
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
::v-deep(.rank-table){
	.el-table__header {
	    background-color: #111e5b;
	    border-radius: 8px;
	}
}
/* ::v-deep(.el-table) .el-table__header {
    background-color: #111e5b;
    border-radius: 8px;
} */
</style>
