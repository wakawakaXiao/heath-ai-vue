<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:07:45
 * @LastEditTime: 2025-08-27 00:40:09
 * @LastEditors: JiangYK
 * @Description: 活动板块
 * @FilePath: \ai-healthn-vue\src\pages\activity.vue
 *
-->
<template>
    <section>
        <div v-if="isMobile" style="width: 100%;">
            <div class="flex text-white"
                 style="width: 750px; height: 100%; padding-top: 140px; box-sizing: border-box; margin: 0 auto;">
                <!-- class="bg001" -->
                <div style="flex: 1; text-align: center; display: flex; flex-direction: column; align-items: center;">
                    <div style="font-size: 74px; font-weight: bold;">
                        <div>{{ t('您的健康') }}</div>
                        <div style="color: rgba(40, 86, 250, 1);">HealthN AI<span
                            style="margin-left: 20px;">{{ t('买单') }}</span></div>
                    </div>
                    <div class="" style="font-size: 24px; font-weight: normal; margin-top: 20px; width: 500px; ">
                        {{
                            t('HealthN AI 致力于健康管理领域，守护您的健康。我们鼓励您专注于身体健康，每天更新您的身体状况，可以获得$HAN奖励。')
                        }}
                    </div>
                </div>
            </div>

            <!-- content -->
            <div style="width: 90%; margin: 70px auto 30px auto;">

                <!-- 守护健康 -->
                <div class="safe-health" style="flex-direction: column; height: auto;">
                    <div class="safe-health-left" style="width: 100%; background-size: 100% 100%;">

                        <div class="flex flex-direction align-center justify-center"
                             style="flex: 1.5; font-size: 20px; ">
                            <div style="color: #FFF; line-height: 60px;">
								<span class="font-headlineA"
                                      style="font-size: 60px; font-family: JCHEadA;">{{ userContinuousDay }}</span>
                                <span>({{ t('天') }})</span>
                            </div>

                            <div class="text-center" style="color: #B3A2FF;padding: 10px;">
                                {{ t('已坚持守护健康') }}
                            </div>
                        </div>

                        <div class="flex flex-direction justify-around" style=" width: 380px;padding-right: 20px;">
                            <div class="flex justify-between">
                                <div style="font-size: 20px; color: #B3A2FF; width: 6em;">{{ t('总奖励') }}</div>
                                <div style="font-size: 16px; color: #FFF;">{{ userRewardTotal.usdt }} $USDT + {{ userRewardTotal.han }} $HAN</div>
                            </div>
                            <div class="flex justify-between">
                                <div style="font-size: 20px; color: #B3A2FF; width: 6em;">{{ t('已领取') }}</div>
                                <div style="font-size: 16px; color: #FFF;">{{ userRewarded.usdt }} $USDT + {{ userRewarded.han }} $HAN</div>
                            </div>
                            <div class="flex justify-between">
                                <div style="font-size: 20px; color: #B3A2FF; width: 6em;">{{ t('剩余可领') }}</div>
                                <div style="font-size: 16px; color: #FFF;">{{ userRewardSurplus.usdt }} $USDT + {{ userRewardSurplus.han }} $HAN</div>
                            </div>
                        </div>
                    </div>

                    <div class="safe-health-right"
                         style="width: 100%; height: 140px; background-size: 100% 100%; margin-top: 30px;">

                        <div class="flex flex-direction justify-between" style="flex: 2; height: 100%; color: #FFF;">
                            <div class="flex align-center">
                                <div style="font-size: 24px; margin-right: 1em;">{{ t('健康奖励体验包') }}</div>
                                <el-button round
                                           :style="{backgroundColor:isFeeActivity?'#16C3B5':'#40A3FF',color:'white !important',cursor:'text'}">
                                    {{ isFeeActivity ? t('已激活') : t('未激活') }}
                                </el-button>
                            </div>

                            <div style="font-size: 20px;">
                                {{ t('完成21天打卡，可获得') }}
                                <span style="color: #40A3FF;">{{ avtivity_0.reward }}</span>
                                {{ t('美元奖励') }}
                            </div>
                        </div>

                        <div style="flex: 1; display: flex; justify-content: flex-end; align-items: center;">
                            <el-button class="ex-btn btn--primary" :disabled="isFeeActivity"
                                       @click="doRegister('EXPERIENCE_ACTIVITY_001')"
                                       style="width: 200px; height: 50px; font-size: 22px; border-radius: 25px;">
                                {{ t('免费激活') }}
                            </el-button>
                        </div>
                    </div>
                </div>

                <!-- 更多奖励 -->
                <div style="color: #FFF; margin-top: 90px; width: 100%;">
                    <div style="font-size: 26px; margin-bottom: 30px; text-align: center;">{{ t('升级更多奖励') }}</div>
                    <div class="reward" style="height: auto; display: flex; flex-direction: column;">
                        <!-- 7天 -->
                        <div class="reward reward-item--bg1 flex-wrap"
                             style="width: 100%; background-size: 100% 100%; align-items: center; padding: 0 30px; box-sizing: border-box; margin-bottom: 30px;">
                            <div class="is-buy" v-if="isBuyCode=='CHECKIN_PACKAGE_001'"><span>{{ t('已购买') }}</span>
                            </div>
                            <div class="flex">
                                <img src="@/assets/images/activity/img02.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 50px;">({{
                                        t('天')
                                    }})</span>
                            </div>

                            <div style="flex: 1; margin: 0 30px;">
                                <div
                                    :style="`font-size: ${global.$i18n.locale=='zh_TW'?26:25}px;line-height: 1;font-weight: 900;`">
                                    {{ getActivityTitle('7', '4.99') }}
                                </div>

                                <div class="activity-sub h5">
                                    <!--                                    {{ t('包含价值') }}-->
                                    <!--                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>-->
                                    <!--                                    {{ t('的奖励仅需保证金10USDT') }}-->
                                    <span>1.{{ getActivitySubTitle('7') }}</span>
                                    <span>2.{{ t('智能合约执行') }}:{{ getActivityRewardTitle('4.99', '33') }}</span>
                                </div>

                                <el-button round class="ex-btn btn--primary" v-if="avtivity_1.priceDifference>0"
                                           @click="doRegister('CHECKIN_PACKAGE_002')">
                                    {{
                                        avtivity_1.feeAmount == avtivity_1.priceDifference ? t('确认购买') : t('升级活动')
                                    }}
                                </el-button>
                            </div>

                        </div>

                        <!-- 21天 -->
                        <div class="reward reward-item--bg2 flex-wrap"
                             style="width: 100%; background-size: 100% 100%; align-items: center; padding: 0 30px; box-sizing: border-box; margin-bottom: 30px;">
                            <div class="is-buy" v-if="isBuyCode=='CHECKIN_PACKAGE_002'"><span>{{ t('已购买') }}</span>
                            </div>
                            <div class="flex">
                                <img src="@/assets/images/activity/img03.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 50px;">({{
                                        t('天')
                                    }})</span>
                            </div>

                            <div style="flex: 1; margin: 0 30px;">
                                <div
                                    :style="`font-size: ${global.$i18n.locale=='zh_TW'?26:25}px;line-height: 1;font-weight: 900;`">
                                    <!--                                    {{ t('升级打卡权益包') }}-->
                                    {{ getActivityTitle('21', '13.99') }}
                                </div>

                                <div class="activity-sub h5">
                                    <!--                                    {{ t('包含价值') }}-->
                                    <!--                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>-->
                                    <!--                                    {{ t('的奖励仅需保证金10USDT') }}-->
                                    <span>1.{{ getActivitySubTitle('21') }}</span>
                                    <span>2.{{ t('智能合约执行') }}:{{ getActivityRewardTitle('13.99', '186') }}</span>
                                </div>

                                <el-button round class="ex-btn btn--primary" v-if="avtivity_2.priceDifference>0"
                                           @click="doRegister('CHECKIN_PACKAGE_002')">
                                    {{
                                        avtivity_2.feeAmount == avtivity_2.priceDifference ? t('确认购买') : t('升级活动')
                                    }}
                                </el-button>
                            </div>

                        </div>

                        <!-- 180天 -->
                        <div class="reward reward-item--bg3 flex-wrap" @mouseenter="rewardIndex = '7'"
                             style="width: 100%; background-size: 100% 100%; align-items: center; padding: 0 30px; box-sizing: border-box;"
                             @mouseleave="rewardIndex = ''">
                            <div class="is-buy" v-if="isBuyCode=='CHECKIN_PACKAGE_003'"><span>{{ t('已购买') }}</span>
                            </div>
                            <div class="flex">
                                <img src="@/assets/images/activity/img04.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 50px;">({{
                                        t('天')
                                    }})</span>
                            </div>

                            <div style="flex: 1; margin: 0 20px;">
                                <div
                                    :style="`font-size: ${global.$i18n.locale=='zh_TW'?26:25}px;line-height: 1;font-weight: 900;`">
                                    <!--                                    {{ t('升级打卡权益包') }}-->
                                    {{ getActivityTitle('180', '119.99') }}
                                </div>

                                <div class="activity-sub h5">
                                    <!--                                    {{ t('包含价值') }}-->
                                    <!--                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>-->
                                    <!--                                    {{ t('的奖励仅需保证金10USDT') }}-->
                                    <span>1.{{ getActivitySubTitle('190') }}</span>
                                    <span>2.{{ t('智能合约执行') }}:{{ getActivityRewardTitle('119.99', '9599') }}</span>
                                </div>

                                <el-button round class="ex-btn btn--primary" v-if="avtivity_3.priceDifference>0"
                                           @click="doRegister('CHECKIN_PACKAGE_003')">
                                    {{
                                        avtivity_3.feeAmount == avtivity_3.priceDifference ? t('确认购买') : t('升级活动')
                                    }}
                                </el-button>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="color: #FFF; margin-top: 20px;">
                    <div style="display: flex; align-items: center;">
                        <div style="line-height: 32px;">
                            <div style="font-size: 18px; color: #999;">
                                <div style="display: flex;flex-direction: column;">
                                    <span>
                                        1.{{ t('激励规则和奖励发放都由智能合约执行，代码已经写入合约。') }}
                                        <el-button
                                            @click="goContract()"
                                            type="text"
                                            style="background-color: transparent; color: #7FB1FF;">
                                            {{ t('查看智能合约') }}
                                            <el-icon class="el-icon--right" style="font-size: 16px;">
                                                <ArrowRight/>
                                            </el-icon>
                                        </el-button>
                                    </span>
                                    <span>2.{{ t('打卡成功返还质押的USDT和对应的$HAN奖励到钱包。') }}</span>
                                    <span>3.{{ t('打卡失败返还部分质押的USDT（质押USDT/总天数*已打卡天数）和对应的$HAN奖励（总奖励$HAN/总天数*已打卡天数）到钱包。') }}</span>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                <!-- 打卡 -->
                <div class="clock-in" style="flex-direction: column; color: #FFF; height: auto; width: 100%;">
                    <!-- align-center justify-center -->
                    <div class="flex align-center " style="padding: 20px; width: 100%; box-sizing: border-box;">
                        <img src="@/assets/images/activity/img05.png" :height="100" alt="">

                        <div style="flex: 1; padding: 0 30px;">
                            <div style="font-size: 26px;">
                                {{ t('去签到') }}
                            </div>

                            <div style="font-size: 20px; color: #999; margin-bottom: 30px;">
                                {{ t('填写今日身体数据完成打卡') }}
                            </div>
                        </div>

                        <div>
                            <el-button class="ex-btn" style="border-radius: 25px; font-size: 24px; padding: 24px 28px;"
                                       @click="openHistoryModal" :disabled="signType===0">
                                {{ signType == 1 ? t('去签到') : t('去补卡') }}
                            </el-button>
                        </div>
                    </div>


                    <div
                        style="flex: 1; display: flex; flex-direction: column; border-top: 1px solid #999; padding-top: 30px;">
                        <div style="color: #6DBAFF; font-size: 24px; line-height: 45px; text-align: center;">
                            {{ t('签到日历') }}
                        </div>
                        <div class="clock-in-calendar">

                            <VCalendar isDark transparent expanded borderless title-position="left"
                                       :attributes="attrs"
                                       :locale="locale"
                                       :key="locale"
                                       @update:pages="onMonthlyChange">
                                <template #day-content="e">
                                    <div @click="onDay(e.day)" style="cursor: pointer;">
                                        <div :class="isChecked(e.day)"
                                             style="text-align: center; font-size: 20px; line-height: 40px;">
                                            {{ e.day.label }}
                                        </div>
                                    </div>
                                </template>
                            </VCalendar>
                        </div>
                    </div>
                </div>


                <!-- 邀请 -->
                <div class="invite"
                     style="width: 100%; border: none; background-color: transparent; flex-direction: column;">

                    <div class="invite-left" style="width: 100%;">

                        <img class="invite-bg" src="@/assets/images/activity/bg06.png" alt=""
                             style="width: 100%; height: 500px;"></img>

                        <div class="invite-content" style="width: 80%; height: 100%;">
                            <div style="padding-top: 40px;">
                                <img v-if="i18nStore.locale.startsWith('zh')" src="@/assets/images/activity/img06.png"
                                     :height="38" alt=""></img>
                                <img v-else src="@/assets/images/activity/img06-en.png" :height="38" alt=""></img>
                            </div>

                            <div style="color: #D8D8D8; font-size: 24px; margin-top: 10px;">
                                <span>{{ getInviteTitle }}</span>
                            </div>

                            <div class="invite-progress" style="width: 100%; margin-top: 40px;">
                                <div class="progress-bar"
                                     :style="{bottom:'9px',height:'20px',width:`${(invitedUsers.length)/(3 * inviteMemberActivity) *100}%`}">
                                </div>
                                <div v-for="(item, i) in steps" :key="i" class="invite-progress-item">
                                    <div :class="[
                                        i>0?'invite-progress-item-badge--mobile':'',
                                        item.state==1 ? 'invite-progress-item-badge--active' : '',
                                        item.state==2 ? 'invite-progress-item-badge--current' : '']"
                                         @click="onReceive(i)">
										<span class="invite-span" v-if="i>0"
                                              style="font-size: 20px;">{{ stepText(item, i) }}</span>
                                    </div>

                                    <div>
                                        <img v-if="item.state>0 && i > 0" src="@/assets/images/activity/img17.png"
                                             :width="34" alt=""/>
                                        <img v-else src="@/assets/images/activity/img09.png" :width="34" alt=""/>
                                    </div>
                                </div>
                            </div>

                            <div class="invite-btn flex " style="margin-top: 40px;" id="share-btn">

                                <el-button type="primary" class="ex-btn" @click="handleCopyShare"
                                           style="border-radius: 50px; font-size: 24px; padding: 32px 40px;">
                                    <img src="@/assets/images/activity/img11.png" :height="20" alt="" srcset=""
                                         style="margin-right: 15px;">
                                    {{ t('复制链接邀请好友') }}
                                </el-button>

                                <el-button type="primary" class="ex-btn--dark" @click="handleShare"
                                           style="border-radius: 50px; font-size: 24px; padding: 32px 40px;">
                                    <img src="@/assets/images/activity/img12.png" :height="18" :width="18" alt=""
                                         srcset="" style="margin-right: 10px;">
                                    {{ t('生成海报') }}
                                </el-button>
                            </div>
                        </div>
                    </div>
                </div>


                <div class="" style="height: 400px; margin-top: 150px;">
                    <div style="color: #6DBAFF; font-size: 24px; text-align: center; margin-bottom: 30px;">
                        {{ t('已邀请好友') }}
                    </div>
                    <div class="flex align-center justify-between"
                         style="color: #6DBAFF; font-size: 24px; line-height: 45px;margin-bottom: 30px;">
                        <div>{{ t('已邀请好友') }}</div>
                        <div class="flex align-center pointer" @click="$router.push('/rankings')">
                            {{ t('排行榜') }}
                            <el-icon>
                                <ArrowRight/>
                            </el-icon>
                        </div>
                    </div>

                    <el-table :data="invitedUsers" :border="false" :max-height="240" size="large" style="width: 100%"
                              show-overflow-tooltip>
                        <el-table-column type="index" :label="t('序号')" width="100px" align="center"/>
                        <el-table-column :label="t('地址')" prop="walletAddress" align="center">
                            <template #default="scope">
                                <div>{{ scope.row.walletAddress || '--' }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column :label="t('状态')" prop="isMember" width="140px">
                            <template #default="scope">
                                <div>{{ scope.row.isMember ? t('激活') : t('未激活') }}</div>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>

                <!-- 关注 -->
                <div class="attention"
                     style="width: 100%; height: auto; flex-direction: column; align-items: flex-start; padding: 20px;">
                    <div class="" style="font-size: 20px;font-weight: bold;">
                        <!-- <img src="@/assets/images/activity/img13.png" :height="30" alt="" style="margin-bottom: 20px;"> -->
                        {{ t('关注官方账号 获得更多奖励') }}
                    </div>

                    <div style="width: 100%; display: flex; justify-content: space-between;margin-top: 20px;">
                        <a class="flex align-center " target="_blank" style="text-decoration:none;color: white;"
                           href="https://x.com/HealthN_ai">
                            <img src="@/assets/images/activity/img15.png" :width="34"
                                 :height="28" alt="" style="margin-right: 20px;">
                            {{ t('去关注X') }} >
                        </a>
                        <a target="_blank" class="flex align-center" style="text-decoration:none;color: white;"
                           href="https://www.youtube.com/channel/UCm9cqlrPH0xoJxU7pwQarfg">
                            <img src="@/assets/images/activity/img16.png" alt="" style="margin-right: 20px;">
                            {{ t('去关注YouTube账号') }} >
                        </a>
                    </div>
                </div>
            </div>

            <!-- <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div> -->
        </div>
        <!--   PC   -->
        <div v-else style="width: 100%; ">
            <div class="flex text-white"
                 style="width: 1300px; height: 100%; padding-top: 100px; box-sizing: border-box; margin: 0 auto;">

                <div class="bg001" style="flex: 1; ">
                    <div style="font-size: 62px; font-weight: bold; padding-top: 140px;">
                        <div>{{ t('您的健康') }}</div>
                        <div style="color: rgba(40, 86, 250, 1);">HealthN AI<span
                            style="margin-left: 20px;">{{ t('买单') }}</span></div>
                    </div>

                    <div class=""
                         style="font-size: 18px; font-weight: normal; margin-top: 50px; width: 500px; text-align: justify;">
                        {{
                            t('HealthN AI 致力于健康管理领域，守护您的健康。我们鼓励您专注于身体健康，每天更新您的身体状况，可以获得$HAN奖励。')
                        }}
                    </div>

                </div>
            </div>
            <!-- content -->
            <div style="width: 1300px; margin: 30px auto;">
                <!-- 守护健康 -->
                <div class="safe-health">
                    <div class="safe-health-left">
                        <div class="flex flex-direction align-center justify-center"
                             style="flex: 1.5; font-size: 20px; ">
                            <div style="color: #FFF; line-height: 60px;">
                                <span class="font-headlineA" style="font-size: 60px; ">{{ userContinuousDay }}</span>
                                <span>({{ t('天') }})</span>
                            </div>
                            <div class="text-center" style="color: #B3A2FF;padding:0 10px;">
                                {{ t('已坚持守护健康') }}
                            </div>
                        </div>
                        <div class="flex flex-direction justify-around" style=" width: 300px;padding-right: 20px;">
                            <div class="flex justify-between">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('总奖励') }}</div>
                                <div style="font-size: 16px; color: #FFF;">{{ userRewardTotal.usdt }} $USDT + {{ userRewardTotal.han }} $HAN</div>
                            </div>
                            <div class="flex justify-between">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('已领取') }}</div>
                                <div style="font-size: 16px; color: #FFF;">{{ userRewarded.usdt }} $USDT + {{ userRewarded.han }} $HAN</div>
                            </div>
                            <div class="flex justify-between">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('剩余可领') }}</div>
                                <div style="font-size: 16px; color: #FFF;">{{ userRewardSurplus.usdt }} $USDT + {{ userRewardSurplus.han }} $HAN</div>
                            </div>
                        </div>
                    </div>

                    <div class="safe-health-right">

                        <div class="flex flex-direction justify-between" style="flex: 1; height: 100%; color: #FFF;">
                            <div class="flex align-center" style="padding-top: 6px;">
                                <div style="font-size: 24px; margin-right: 1em; line-height: 24px;">
                                    {{ t('健康奖励体验包') }}
                                </div>
                                <!-- :style="{ color: isActive ? '#999' : '#ff9800' }" -->
                                <el-button round
                                           :style="{backgroundColor:isFeeActivity?'#16C3B5':'#40A3FF',color:'white !important',cursor:'text'}">
                                    {{ isFeeActivity ? t('已激活') : t('未激活') }}
                                </el-button>
                            </div>

                            <div style="font-size: 20px;">
                                {{ t('完成21天打卡，可获得') }}
                                <span style="color: #40A3FF;">{{ avtivity_0.reward }}</span>
                                {{ t('美元奖励') }}
                            </div>
                        </div>
                        <div style="flex: 1; display: flex; justify-content: flex-end; align-items: center;">
                            <el-button class="ex-btn btn--primary" :disabled="isFeeActivity"
                                       @click="doRegister('EXPERIENCE_ACTIVITY_001')"
                                       style=" height: 50px; font-size: 22px; border-radius: 25px; line-height:50px;">
                                {{ t('免费激活') }}
                                <!-- <a href="#share-btn">{{ t('免费激活') }}</a> -->
                                <el-popover effect="light" placement="bottom-end" :width="220">
                                    <template #reference>
                                        <img src="@/assets/images/icon-avtivity.png" :height="24" alt=""
                                             style="margin-left: 10px;">
                                    </template>
                                    <div>
                                        <div style="font-size: 20px; color: #0296ff; margin-bottom: 10px;">
                                            {{ t('如何激活') }}
                                        </div>
                                        <div style="font-size: 14px; ">
                                            {{
                                                t('成功邀请新用户加入HealthN.AI即可免费激活（成功铸造NFT才算有效新用户）。')
                                            }}
                                        </div>
                                    </div>
                                </el-popover>
                            </el-button>
                        </div>
                    </div>
                </div>

                <!-- 更多奖励 -->
                <div style="color: #FFF; margin-top: 90px;">
                    <!-- <div style="font-size: 26px; margin-bottom: 30px; text-align: center;">{{ t('升级更多奖励') }}</div> -->

                    <div style="display: flex; align-items: center;">
                        <img src="@/assets/images/activity/img20.png" alt="" style="margin-right: 10px;">
                        <div style="line-height: 32px;">
                            <div style="font-size: 24px;">{{ t('升级健康存钱罐') }}</div>
                            <div style="font-size: 18px; color: #DFECFF;">
                                <span>{{ t('资金在链上合约质押，完成打卡任务自动释放') }}</span>
                                <el-button
                                    @click="goContract()"
                                    type="text" class="mx-20"
                                    style="background-color: transparent; color: #7FB1FF;">
                                    {{ t('查看智能合约') }}
                                    <el-icon class="el-icon--right" style="font-size: 16px;">
                                        <ArrowRight/>
                                    </el-icon>
                                </el-button>
                            </div>
                        </div>
                    </div>

                    <div class="reward">

                        <!-- 7天 -->
                        <div class="reward-item reward-item--bg1" @mouseenter="rewardIndex = '7'"
                             @mouseleave="rewardIndex = ''">
                            <div class="is-buy" v-if="isBuyCode=='CHECKIN_PACKAGE_001'"><span>{{ t('已购买') }}</span>
                            </div>
                            <div class="flex-sub flex">
                                <img src="@/assets/images/activity/img02.png" :height="98" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">
									({{ t('天') }})</span>
                            </div>
                            <div style="width: 200px;" class="h-full flex-direction justify-around">
                                <div
                                    :style="`font-size: ${global.$i18n.locale=='zh_TW'?23:22}px;line-height: 1;font-weight: 900;word-break:break-all;`">
                                    {{ getActivityTitle('7', '4.99') }}
                                </div>
                                <div class="activity-sub">
                                    <!--                                    {{ t('包含价值') }}-->
                                    <!--                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>-->
                                    <!--                                    {{ t('的奖励仅需保证金10USDT') }}-->
                                    <span>1.{{ getActivitySubTitle('7') }}</span>
                                    <span>2.{{ t('智能合约执行') }},{{ getActivityRewardTitle('4.99', '33') }}</span>
                                </div>
                                <div class="">
                                    <el-button v-if="rewardIndex == '7'" round class="ex-btn btn--primary"
                                               :disabled="avtivity_1.priceDifference<=0"
                                               @click="doRegister('CHECKIN_PACKAGE_001')">{{
                                            avtivity_1.feeAmount == avtivity_1.priceDifference ? t('确认购买') : t('升级活动')
                                        }}
                                    </el-button>
                                </div>
                            </div>
                        </div>

                        <!-- 21天 -->
                        <div class="reward-item reward-item--bg2" @mouseenter="rewardIndex = '21'"
                             @mouseleave="rewardIndex = ''">
                            <div class="is-buy" v-if="isBuyCode=='CHECKIN_PACKAGE_002'"><span>{{ t('已购买') }}</span>
                            </div>
                            <div class="flex-sub flex">
                                <img src="@/assets/images/activity/img03.png" :height="112" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">
									({{ t('天') }})</span>
                            </div>
                            <div style="width: 200px;" class="h-full flex-direction justify-around">
                                <div
                                    :style="`font-size: ${global.$i18n.locale=='zh_TW'?23:22}px;line-height: 1;font-weight: 900;word-break:break-all;`">
                                    {{ getActivityTitle('21', '13.99') }}
                                </div>
                                <div class="activity-sub">
                                    <!--                                    {{ t('包含价值') }}-->
                                    <!--                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>-->
                                    <!--                                    {{ t('的奖励仅需保证金10USDT') }}-->
                                    <span>1.{{ getActivitySubTitle('21') }}</span>
                                    <span>2.{{ t('智能合约执行') }},{{ getActivityRewardTitle('13.99', '186') }}</span>
                                </div>
                                <div class="">
                                    <el-button v-if="rewardIndex == '21'" round class="ex-btn btn--primary"
                                               :disabled="avtivity_2.priceDifference<=0"
                                               @click="doRegister('CHECKIN_PACKAGE_002')">{{
                                            avtivity_2.feeAmount == avtivity_2.priceDifference ? t('确认购买') : t('升级活动')
                                        }}
                                    </el-button>
                                </div>
                            </div>
                        </div>

                        <!-- 180天 -->
                        <div class="reward-item reward-item--bg3" @mouseenter="rewardIndex = '180'"
                             @mouseleave="rewardIndex = ''">
                            <div class="is-buy" v-if="isBuyCode=='CHECKIN_PACKAGE_003'">
                                <span><span>{{ t('已购买') }}</span></span></div>
                            <div class="flex-sub flex">
                                <img src="@/assets/images/activity/img04.png" :height="90" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">
									({{ t('天') }})</span>
                            </div>
                            <div style="width: 200px;" class="h-full flex-direction justify-around">
                                <div
                                    :style="`font-size: ${global.$i18n.locale=='zh_TW'?23:22}px;line-height: 1;font-weight: 900;word-break:break-all;`">
                                    {{ getActivityTitle('180', '119.99') }}
                                </div>
                                <div class="activity-sub">
                                    <!--                                    {{ t('包含价值') }}-->
                                    <!--                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>-->
                                    <!--                                    {{ t('的奖励仅需保证金10USDT') }}-->
                                    <span>1.{{ getActivitySubTitle('180') }}</span>
                                    <span>2.{{ t('智能合约执行') }},{{ getActivityRewardTitle('119.99', '9599') }}</span>
                                </div>
                                <div class="">
                                    <el-button v-if="rewardIndex == '180'" round class="ex-btn btn--primary"
                                               :disabled="avtivity_3.priceDifference<=0"
                                               @click="doRegister('CHECKIN_PACKAGE_003')">{{
                                            avtivity_3.feeAmount == avtivity_3.priceDifference ? t('确认购买') : t('升级活动')
                                        }}
                                    </el-button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div style="color: #FFF; margin-top: 20px;">
                    <div style="display: flex; align-items: center;">
                        <div style="line-height: 32px;">
                            <div style="font-size: 18px; color: #999;">
                                <div style="display: flex;flex-direction: column;">
                                    <span>
                                        1.{{ t('激励规则和奖励发放都由智能合约执行，代码已经写入合约。') }}
                                        <el-button
                                            @click="goContract()"
                                            type="text" class="mx-20"
                                            style="background-color: transparent; color: #7FB1FF;">
                                            {{ t('查看智能合约') }}
                                            <el-icon class="el-icon--right" style="font-size: 16px;">
                                                <ArrowRight/>
                                            </el-icon>
                                        </el-button>
                                    </span>
                                    <span>2.{{ t('打卡成功返还质押的USDT和对应的$HAN奖励到钱包。') }}</span>
                                    <span>3.{{ t('打卡失败返还部分质押的USDT（质押USDT/总天数*已打卡天数）和对应的$HAN奖励（总奖励$HAN/总天数*已打卡天数）到钱包。') }}</span>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
                <!-- 打卡 -->
                <div class="clock-in" style="color: #FFF;">
                    <div class="flex flex-direction align-center justify-center" style="width: 374px;">
                        <img src="@/assets/images/activity/img05.png" alt="" style="margin-bottom: 20px;">

                        <div style="font-size: 26px;">
                            {{ t('去签到') }}
                        </div>

                        <div class="text-center"
                             style="font-size: 20px; color: #999; margin-bottom: 30px;padding: 0 30px;">
                            {{ t('填写今日身体数据完成打卡') }}
                        </div>

                        <div>
                            <el-button class="ex-btn" :disabled="signType===0" @click="openHistoryModal"
                                       style="width: 142px; height: 42px; border-radius: 25px; font-size: 20px;">
                                {{ signType == 1 ? t('去签到') : t('去补卡') }}
                            </el-button>
                        </div>
                    </div>

                    <div style="flex: 1; display: flex; flex-direction: column;">
                        <div style="color: #6DBAFF; font-size: 16px; line-height: 45px;">{{ t('签到日历') }}</div>
                        <div class="clock-in-calendar">

                            <!-- border: 1px solid #2542A4; -->
                            <!-- borderless -->
                            <VCalendar isDark transparent expanded borderless title-position="left"
                                       :attributes="attrs"
                                       :locale="locale"
                                       :key="locale"
                                       @update:pages="onMonthlyChange">
                                <template #day-content="e">
                                    <div @click="onDay(e.day)" style="cursor: pointer;">
                                        <div :class="isChecked(e.day)"
                                             style="text-align: center; font-size: 20px; line-height: 40px;">
                                            {{ e.day.label }}
                                        </div>
                                    </div>
                                </template>
                            </VCalendar>
                        </div>
                    </div>
                </div>


                <!-- 邀请 -->
                <div class="invite">

                    <div class="invite-left">

                        <img class="invite-bg" src="@/assets/images/activity/bg06.png" alt=""></img>

                        <div class="invite-content">
                            <div style="padding-top: 20px;">
                                <img v-if="i18nStore.locale.startsWith('zh')" src="@/assets/images/activity/img06.png"
                                     alt=""></img>
                                <img v-else src="@/assets/images/activity/img06-en.png" alt=""></img>
                            </div>

                            <div style="color: #D8D8D8; font-size: 20px;">
                                <span>{{ getInviteTitle }}</span>
                            </div>
                            <div class="invite-progress">
                                <div class="progress-bar"
                                     :style="{width:`${(invitedUsers.length)/(3 * inviteMemberActivity) *100}%`}"></div>
                                <div v-for="(item, i) in steps" :key="i" class="invite-progress-item">
                                    <div :class="[
                                        i > 0 ? 'invite-progress-item-badge':'',
                                        item.state==1 ? 'invite-progress-item-badge--active' : '',
                                        item.state==2 ? 'invite-progress-item-badge--current' : ''
                                        ]" @click="onReceive(i)">
                                        <span v-if="i > 0" class="invite-span">{{ stepText(item, i) }}</span>
                                    </div>
                                    <div>
                                        <img v-if="item.state>0 && i > 0" src="@/assets/images/activity/img17.png"
                                             :width="28" alt=""/>
                                        <img v-else src="@/assets/images/activity/img09.png" :width="28" alt=""/>
                                    </div>
                                </div>
                            </div>

                            <div class="invite-btn" id="share-btn">

                                <el-button type="primary" class="ex-btn" @click="handleCopyShare"
                                           style="width: 268px; height: 42px; border-radius: 25px;">
                                    <img src="@/assets/images/activity/img11.png" :height="20" alt="" srcset=""
                                         style="margin-right: 10px;">
                                    {{ t('复制链接邀请好友') }}
                                </el-button>

                                <el-button type="primary" class="ex-btn--dark" @click="handleShare"
                                           style="width: 148px; height: 42px; border-radius: 25px;">
                                    <img src="@/assets/images/activity/img12.png" :height="18" :width="18" alt=""
                                         srcset="" style="margin-right: 10px;">
                                    {{ t('生成海报') }}
                                </el-button>
                            </div>
                        </div>
                    </div>

                    <div class="invite-right">
                        <div class="flex align-center justify-between"
                             style="color: #6DBAFF; font-size: 16px; line-height: 45px;">
                            <div>{{ t('已邀请好友') }}</div>
                            <div class="flex align-center pointer" @click="$router.push('/rankings')">
                                {{ t('排行榜') }}
                                <el-icon>
                                    <ArrowRight/>
                                </el-icon>
                            </div>
                        </div>
                        <el-table :data="invitedUsers" :border="false" :max-height="240" size="large"
                                  style="width: 100%" show-overflow-tooltip>
                            <el-table-column type="index" :label="t('序号')" width="100px" align="center"/>
                            <el-table-column :label="t('地址')" prop="walletAddress" align="center">
                                <template #default="scope">
                                    <div>{{ scope.row.walletAddress || '--' }}</div>
                                </template>
                            </el-table-column>
                            <el-table-column :label="t('状态')" prop="isMember" width="140px">
                                <template #default="scope">
                                    <div>{{ scope.row.isMember ? t('激活') : t('未激活') }}</div>
                                </template>
                            </el-table-column>
                        </el-table>
                    </div>
                </div>

                <!-- 关注 -->
                <div class="attention">

                    <div class="" style="font-size: 20px;font-weight: bold;">
                        <!-- <img src="@/assets/images/activity/img13.png" alt=""> -->
                        {{ t('关注官方账号 获得更多奖励') }}
                    </div>

                    <div>
                        <img src="@/assets/images/activity/img14.png" alt="">
                    </div>
                    <a class="flex align-center " target="_blank" style="text-decoration:none;color: white;"
                       href="https://x.com/HealthN_ai"><img src="@/assets/images/activity/img15.png" :width="34"
                                                            :height="28" alt="" style="margin-right: 20px;">
                        {{ t('去关注X') }} >
                    </a>
                    <a target="_blank" class="flex align-center" style="text-decoration:none;color: white;"
                       href="https://www.youtube.com/channel/UCm9cqlrPH0xoJxU7pwQarfg">
                        <img src="@/assets/images/activity/img16.png" alt="" style="margin-right: 20px;">
                        {{ t('去关注YouTube账号') }} >
                    </a>
                </div>
            </div>

            <!-- <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div> -->
        </div>
    </section>
    <share-modal ref="shareModalRef"></share-modal>
    <!-- 新增 -->
    <HistoryModal ref="HistoryModalRef" @success="fetchHealthRecords" :is-replace="signType===1?false:true"/>
</template>


<script setup lang="ts">
import {
    sendPDATransaction
} from '@/utils/solanaWallet';

import {ElMessage, ElLoading} from "element-plus";
import {nextTick, ref} from "vue";
import {useI18n} from 'vue-i18n'
import {useUserStore} from "@/store/user";

const global = inject('global') as any
import {
    distributeRewardToWallet,
    getAllStrategys,
    getUserActivityProgress,
    getUserInvitationCount, getUserInvitationRewardList,
    getUserPendingReward,
    registerActivity
} from "@/api/activity";
import {getInvitedUsers, getSystemConfigs} from "@/api/user";
import {getUserContinuousDays, getUserMeasurementsDates} from "@/api/medical";
import {getTodayDate, getYesterdayDate} from "@/utils/dateUtils";

import {useI18nStore} from "@/store/i18n";

const i18nStore = useI18nStore()

const shareModalRef = ref()
const {t} = useI18n()
const userStore = useUserStore()

const locale = ref('en')
nextTick(() => {
    buildLocale()
})
// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        buildLocale()
    })
})
const buildLocale = () => {
    let lang = i18nStore.locale
    switch (lang) {
        case 'zh_CN':
            locale.value = 'zh'
            break;
        case 'zh_TW':
            locale.value = 'zh'
            break;
        case 'en_US':
            locale.value = 'en'
            break;
        default:
            locale.value = 'en'
            break;
    }
}

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})
const isBuyCode = ref('')
const rewardIndex = ref()

// 未激活
const isActive = ref(false)

// 日历
const attrs = ref([
    {
        highlight: true,
        dates: [
            new Date()
        ],
    }
]);

// 已打卡日期
const checked = ref<any>([])
const isChecked = (e: any) => {
    // console.log('isCheck:', e)
    const id = e.id as any
    return checked.value.includes(id) ? 'checked' : ''
}

// 日历-点击日期
const onDay = (daily: any) => {
    console.log(daily)
}

// 日历-点击分页-月份
const onMonthlyChange = (monthly: any) => {
    console.log(monthly)
    const {id, month} = monthly[0]
    console.log(id) // 年-月
    console.log(month) // 月
}

/**
 * 步骤 {valeu:值，state:状态【0未达标1已达标2已领取】}
 */
const steps = ref([
    {value: 0, state: 2, rewardId: 0},
    {value: 20, state: 0, rewardId: 0},
    {value: 20, state: 0, rewardId: 0},
    {value: 20, state: 0, rewardId: 0}
])

// 格式化显示文本
const stepText = (item, i) => {
    if (item.state == 1) {
        return t('领取奖励')
    } else if (item.state == 2) {
        return t('已领取')
    } else {
        return item.value + 'HAN'
    }
}

const onReceive = (index: number) => {
    let step = steps.value[index]
    if (step.state == 2) {
        ElMessage.warning(t('已领取'))
        return
    }
    if (step.state == 0) {
        ElMessage.warning(t('未达标,请先邀请用户'))
        return
    }
    const loadingInstance = ElLoading.service({
        lock: true,
        text: t('领取中') + '...',
        background: 'rgba(0, 0, 0, 0.7)',
    })
    distributeRewardToWallet({
        userId: userStore.userId,
        rewardId: step.rewardId,
    }).then((res) => {
        steps.value[index].state = 2
        loadingInstance.close()
        ElMessage.success(t('领取成功'))
    }).catch(() => {
        loadingInstance.close()
    })

    //localStorage.setItem(`receive_step_${userStore.userId}_${index}`, 'true')
}
const loadInvitedUsers = async () => {
    // 检查用户是否已登录
    if (!userStore.userId) {
        return
    }
    const listRes = await getInvitedUsers(userStore.userId as any)
    invitedUsers.value = listRes
    const rewardList = await getUserInvitationRewardList(userStore.userId, 'INVITE_MEMBER_002')
    steps.value = [
        {value: 0, state: 2, rewardId: 0},
        {value: 20, state: 0, rewardId: 0},
        {value: 20, state: 0, rewardId: 0},
        {value: 20, state: 0, rewardId: 0}
    ]
    const res = await getUserInvitationCount(userStore.userId as any, 'INVITE_MEMBER_002')
    serInvitationCount.value = res
    if (res) {
        //
        let rv = 20;
        if (res.reward) {
            rv = Number(res.reward.value);
            steps.value[0].value = res.reward.value
            steps.value[1].value = res.reward.value
            steps.value[2].value = res.reward.value
            steps.value[3].value = res.reward.value
        }
        if (res.conditionCount == 0) {
            steps.value[0].state = 2
            steps.value[1].state = 2
            steps.value[2].state = 2
            steps.value[3].state = 2
        } else {
            inviteMemberActivity.value = res.conditionCount
            let userTotal1 = 0;
            let userTotal2 = 0;
            if (res.inviteCount > 0) {
                let maxCount = res.inviteCount;
                if (maxCount > 3) {
                    maxCount = 3;
                }
                for (let i = 1; i <= maxCount; i++) {
                    let reward: any = {}
                    if (rewardList) {
                        reward = rewardList[i - 1];
                    }
                    if (reward) {
                        steps.value[i].rewardId = reward.id
                        // pending 待领取 claimed 已领取 failed 领取失败
                        if (reward.rewardStatus == "claimed" || reward.rewardStatus == "sent") {
                            steps.value[i].state = 2
                            userTotal1 += rv
                        } else {
                            steps.value[i].state = 1
                            userTotal2 += rv
                        }
                    } else {
                        steps.value[i].state = 0
                    }
                }
            }
        }
    }
}

const strategys = ref<any>([])
// 邀请用户列表
const invitedUsers = ref<any>([])
// 邀请用户数
const serInvitationCount = ref<any>({})

const contractAddress = ref('')
const goContract = () => {
    if (contractAddress.value) {
        window.open(contractAddress.value)
    }
}
const userPendingReward = ref({
    mintableNftCount: 0,//待领取的NFT数量
    claimableTokens: [],//可以领取的Token数量列表
    availableActivities: []//可以参与的活动列表
})
const payInfo = ref<any>({
    mint: '',
    to: '',
})
// 总奖励
const userRewardTotal = ref({usdt: 0, han: 0})
// 已领取
const userRewarded = ref({usdt: 0, han: 0})
// 待领取
const userRewardSurplus = ref({usdt: 0, han: 0})

// 签到类型【0不用签到1今日签到2补卡】
const signType = ref(0)
// 用户连续签到天数
const userContinuousDay = ref(0)
const avtivity_0 = ref({
    reward: 10,
    feeAmount: 0,
    priceDifference: 0
})
const avtivity_1 = ref({
    feeAmount: 0,
    priceDifference: 0
})
const avtivity_2 = ref({
    feeAmount: 0,
    priceDifference: 0
})
const avtivity_3 = ref({
    feeAmount: 0,
    priceDifference: 0
})

const inviteMemberActivity = ref(4)
// 是否包名免费活动
const isFeeActivity = ref(false)
// 监听语言切换
watch(() => i18nStore.locale, (newValue) => {
    //刷新组件
    nextTick(() => {
        loadData()
    })
})
// 监听用户登录状态变化
watch(() => userStore.userId, (newUserId) => {
    if (newUserId) {
        loadData()
    } else {
        isFeeActivity.value = false;
    }
})
onMounted(() => {
    loadData()
})

const getActivityTitle = (day: string, v: string) => {
    let title = t('X1天X2USDT升级');
    return title.replace('X1', day).replace('X2', v);
}
const getActivitySubTitle = (day: string) => {
    let title = t('连续完成X次健康打卡任务，即可触发系统奖励。');
    return title.replace('X', day);
}
const getActivityRewardTitle = (x1: string, x2: string) => {
    let title = t('X1USDT和X2枚$HAN代币');
    return title.replace('X1', x1).replace('X2', x2);
}
const loadData = () => {
    // 检查用户是否已登录
    if (!userStore.userId) {
        return
    }
    // 查询用户待领取的奖励
    getUserPendingReward(userStore.userId as any).then((res: any) => {
        if (res) {
            userPendingReward.value = res
        }
    })
    // 查询用户参与的活动进度
    isFeeActivity.value = false;
    getUserActivityProgress(userStore.userId as any).then((res: any) => {
        if (res) {
            const obj = res.find(item => {
                return item.strategyId == 2
            })
            if (obj != undefined) isFeeActivity.value = true;
        }
    })
    loadAllStrategys(userStore.userId);
    // 获取支付钱包信息
    getSystemConfigs(['ai.blockchain.usdt.mint', 'PDA_USDT', 'contract.address']).then(res => {
        if (res) {
            payInfo.value.mint = res['ai.blockchain.usdt.mint']
            payInfo.value.to = res['PDA_USDT']
            let ca = res['contract.address'];
            if (ca != undefined) {
                let caObjc = JSON.parse(ca);
                contractAddress.value = caObjc.program_id;
            }
        }
    })
    getUserContinuousDays(userStore.userId).then(res => {
        userContinuousDay.value = res
    })
    loadInvitedUsers()
    loadDates()
}
/**
 * 获取用户邀请列表
 * @param userId
 */
const loadAllStrategys = (userId: string | number) => {
    // 获取策略列表
    getAllStrategys(userId).then(res => {
        strategys.value = res;
        try {
            console.log(res)
            // strategys.value.forEach((item:any) => {
            //     if (item.strategyCode == 'EXPERIENCE_ACTIVITY_001') {
            //         const rewardContent = JSON.parse(item.rewardContent)
            //         avtivity_0.value.reward = rewardContent.amount
            //     }
            // });
            avtivity_1.value = strategys.value.find((item: { strategyCode: any; }) => {
                return item.strategyCode == 'CHECKIN_PACKAGE_001'
            })
            avtivity_2.value = strategys.value.find((item: { strategyCode: any; }) => {
                return item.strategyCode == 'CHECKIN_PACKAGE_002'
            })
            avtivity_3.value = strategys.value.find((item: { strategyCode: any; }) => {
                return item.strategyCode == 'CHECKIN_PACKAGE_003'
            })
            let temp:any = null;
            if (avtivity_1.value.priceDifference == null) {
                temp = avtivity_1.value
                isBuyCode.value = 'CHECKIN_PACKAGE_001'
            }
            if (avtivity_2.value.priceDifference == null) {
                temp = avtivity_2.value
                isBuyCode.value = 'CHECKIN_PACKAGE_002'
            }
            if (avtivity_3.value.priceDifference == null) {
                temp = avtivity_3.value
                isBuyCode.value = 'CHECKIN_PACKAGE_003'
            }
            if (temp != null) {
                let rewardContent = JSON.parse(temp.rewardContent)
                rewardContent.forEach((item:any) => {
                    //"[{"amount": 119.99, "reward_type": "USDT"}, {"amount": 9599, "reward_type": "HAN"}]"
                    if (item.reward_type === 'USDT') {
                        userRewardTotal.value.usdt = item.amount
                    }
                    if (item.reward_type === 'HAN') {
                        userRewardTotal.value.han = item.amount
                    }
                })
            }
            console.log('当前购买的套餐：', isBuyCode.value)
            console.log('当前购买的套餐：', userRewardTotal.value)
        } catch (error) {
            //TODO handle the exception
        }
    }).catch(err => {
        console.log(err)
    })
}
const loadDates = () => {
    getUserMeasurementsDates(userStore.userId).then(res => {
        if (res) {
            checked.value = res
            let today = getTodayDate()
            let yesterday = getYesterdayDate()
            let isToday = false;
            let isYesterday = false;
            for (let i = 0; i < res.length; i++) {
                const element = res[i];
                if (element == today) {
                    isToday = true
                }
                if (element == yesterday) {
                    isYesterday = true
                }
            }
            if (!isToday) {
                signType.value = 1;
            } else if (isToday && !isYesterday) {
                signType.value = 2;
            } else {
                signType.value = 0;
            }
        } else {
            checked.value = []
            signType.value = 0
        }
    })
}

const getStrategy = (strategyCode) => {
    if (strategys.value && strategys.value.length > 0) {
        for (let i = 0; i < strategys.value.length; i++) {
            const item = strategys.value[i];
            if (item.strategyCode == strategyCode) {
                return item;
            }
        }
    }
    return null;
}

const copyLoading = ref(false)
/**
 * 复制分享链接
 */
const handleCopyShare = async () => {
    const inviteLink = userStore.myInviteLink || ''
    if (!inviteLink) return
    copyLoading.value = true
    try {
        if (navigator.clipboard && window.isSecureContext) {
            // 使用现代 Clipboard API
            await navigator.clipboard.writeText(inviteLink)
            ElMessage.success(t('邀请链接已复制到剪贴板'))
        } else {
            // 降级到传统方法
            const textArea = document.createElement('textarea')
            textArea.value = inviteLink
            textArea.style.position = 'fixed'
            textArea.style.left = '-999999px'
            textArea.style.top = '-999999px'
            document.body.appendChild(textArea)
            textArea.focus()
            textArea.select()

            const result = document.execCommand('copy')
            document.body.removeChild(textArea)

            if (result) {
                ElMessage.success(t('邀请链接已复制到剪贴板'))
            } else {
                ElMessage.error(t('复制失败，请手动复制'))
            }
        }
    } catch (error) {
        console.error('复制邀请链接失败:', error)
        ElMessage.error('复制失败，请手动复制')
    } finally {
        copyLoading.value = false
    }
}
/**
 * 分享海报
 */
const handleShare = () => {
    if (!userStore.userId) {
        ElMessage.error(t('请先登录'))
        return
    }
    shareModalRef.value.show()
}

const isLoading = ref(false)
/**
 * 注册活动
 * @param code []
 */
const doRegister = async (code: any) => {
    if (!userStore.userId) {
        ElMessage.error(t('请先登录'))
        return
    }
    // 免费激活
    if (code == 'EXPERIENCE_ACTIVITY_001') {
        // 默认需要邀请人数
        let inviteQuantity = 1;
        // 获取免费激活策略
        const obj = strategys.value.find((item: { strategyCode: string; }) => {
            return item.strategyCode == 'EXPERIENCE_ACTIVITY_001'
        })
        try {
            if (obj.strategyCode) inviteQuantity = JSON.parse(obj.participationConditions).invite_count
        } catch (error) {
            //TODO handle the exception
            console.log(error);
        }
        if (inviteQuantity > 0) {
            // 获取邀请过的用户
            let inviteUsers = await getInvitedUsers(userStore.userId as any)
            if (inviteUsers == null) {
                inviteUsers = []
            }
            if (inviteQuantity > inviteUsers.length) {
                const element = document.getElementById('share-btn');
                if (element) {
                    // 使用 scrollIntoView 滚动到该元素
                    element.scrollIntoView({behavior: 'smooth'});
                }

                return
            }
        }
    }

    let strategy = getStrategy(code) as any;
    if (!strategy) {
        ElMessage.error(t('请选择正确的策略'))
        return
    }
    let id = strategy.id;
    // 检查用户是否已登录
    if (!userStore.userId) {
        ElMessage.error(t('请先登录'))
        return
    }
    if (isLoading.value) return;
    isLoading.value = true
    await registerActivity({
        strategyId: id,
        userId: userStore.userId,
        registrationSource: 'web',
        registrationChannel: 'direct',
        inviterId: Number(0)
    }).then(async ress => {
        if (ress) {
            console.log(ress);
            if (ress.feeAmount > 0) {
                const loadingInstance = ElLoading.service({
                    lock: true,
                    text: t('支付中'),
                    background: 'rgba(0, 0, 0, 0.7)',
                })
                const wallet = {
                    ...payInfo.value,
                    amount: ress.feeAmount,
                }
                const res = await sendPDATransaction(wallet);
                if (res.success) {
                    ElMessage.success(t('支付成功'))
                } else {
                    if (res.state == 1) {
                        ElMessage.error(t(res.message))
                    } else {
                        ElMessage.error(t('支付失败'))
                    }
                }
                nextTick(() => {
                    loadingInstance.close()
                })
                loadData()
            } else {
                ElMessage.success(t('报名成功'))
                loadData()
            }

        }
    }).catch(async err => {
        // 现在接口返回错误，临时统一
        ElMessage.error(err.message)
    })
    setTimeout(() => {
        isLoading.value = false
    }, 2000)
}

const HistoryModalRef = ref()
const openHistoryModal = () => {
    HistoryModalRef.value.show()
}
const fetchHealthRecords = () => {
    loadDates()
}
const getInviteTitle = computed(() => {
    let title = t('再邀请X人即可获得');
    let iv = inviteMemberActivity.value;
    let ic = 0;
    let v = inviteMemberActivity.value;
    if (invitedUsers.value != null) {
        ic = invitedUsers.value.length;
        v = Math.trunc(ic / iv);
    }
    if (v >= 3) {
        return t('已完成所有邀请奖励');
    }
    console.log('ic:', ic)
    console.log('iv:', iv)
    v = iv - (ic % iv);
    title = title.replace('X', String(v))
    return title + `${steps.value[1].value} $HAN`;
})
</script>


<style lang="css" scoped>
.bg001 {
    background-image: url('@/assets/images/activity/img18.png');
    background-repeat: no-repeat;
    background-position: right;
    background-size: 713px;
}


.checked {
    background-image: url('@/assets/images/activity/img19.png');
    background-repeat: no-repeat;
    background-position: center;
    color: transparent;
    margin-top: 2px;
}

::v-deep(.vc-highlight) {
    height: 30px !important;
    width: 30px !important;
}

.safe-health {
    width: 100%;
    height: 150px;
    display: flex;
    justify-content: space-between;
}

.safe-health .safe-health-left {
    width: 511px;
    height: 100%;
    background-image: url('@/assets/images/activity/bg01.png');
    background-size: contain;
    background-repeat: no-repeat;
    display: flex;
    justify-content: space-between;
    padding: 20px 0;
    box-sizing: border-box;
}


.safe-health .safe-health-right {
    width: 714px;
    height: 100%;
    background-image: url('@/assets/images/activity/bg02.png');
    background-size: contain;
    background-repeat: no-repeat;
    display: flex;
    padding: 20px 30px;
    box-sizing: border-box;
    align-items: center;
}


.reward {
    width: 100%;
    height: 178px;
    height: 200px;
    display: flex;
    justify-content: space-between;
    position: relative;
}

.reward .reward-item {
    width: 410px;
    height: 100%;
    display: flex;
    padding: 20px 20px;
    align-items: center;
    box-sizing: border-box;
    transition: .4s;
    position: relative;
}

.reward .is-buy {
    position: absolute;
    top: 10px;
    left: 0;
    width: 115px;
    line-height: 38px;
    background-image: url('@/assets/images/activity/is-buy.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
    font-size: 18px;
    text-align: center;

    span {
        margin-left: -10px;
    }

    /* padding: 0 20px;
    font-size: 18px;
    line-height: 36px;
    background-image: linear-gradient(#2856FA, #183394);
    border-top-right-radius: 50px;
    border-bottom-right-radius: 50px; */
}

.reward .reward-item:hover {
    transform: scale(1.1);
    transition: .4s;
}

.reward .reward-item--bg1 {
    background-image: url('@/assets/images/activity/bg03.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
}

.reward .reward-item--bg2 {
    background-image: url('@/assets/images/activity/bg04.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
}

.reward .reward-item--bg3 {
    background-image: url('@/assets/images/activity/bg05.png');
    background-size: 100% 100%;
    background-repeat: no-repeat;
}

.clock-in {
    width: 100%;
    height: 440px;
    margin-top: 20px;
    /* border: 1px solid #FFF; */
    display: flex;
    background-color: #182357;
    background-image: linear-gradient(#0A0F27, #011749);
}

.clock-in .clock-in-calendar {
    /* background: rgba(3,6,20,0.18); */
    height: 336px;
    box-sizing: border-box;
}

::v-deep(.clock-in-calendar--active) {
    background-image: url('@/assets/images/activity/img17.png');
    background-repeat: no-repeat;
    background-size: cover;
}


.invite {
    width: 100%;
    height: 315px;
    margin-top: 70px;
    border-radius: 0px 8px 8px 0px;
    border: 1px solid #355BEE;
    border-left: none;
    display: flex;
    background-color: #08102d;
}

.invite .invite-left {
    width: 520px;
    height: 100%;
    position: relative;
    flex-shrink: 0;
}

.invite .invite-bg {
    width: 520px;
    height: 370px;
    position: absolute;
    top: -55px;
    left: 0;
}

.invite-content {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 66;
    padding: 30px;
}

.progress-bar {
    position: absolute;
    bottom: 5px;
    height: 15px;
    border-radius: 50px;
    max-width: 100%;
    background-image: linear-gradient(90deg, #0E59FD, #2EE3FF);;
}

.invite .invite-progress {
    position: relative;
    width: 400px;
    height: 105px;
    font-size: 14px;
    color: #FFF;
    margin-left: 20px;

    background-image: url('@/assets/images/activity/img07.png');
    background-repeat: no-repeat;
    background-size: contain;
    background-position: bottom;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
}

.invite .invite-progress-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: -4px;
    position: relative;
}

.invite .invite-progress-item-badge {
    position: absolute;
    top: -40px;
    left: -25px;
    z-index: 55;
    width: 76px;
    height: 34px;
    background-image: url('@/assets/images/activity/img10.png');
    text-align: center;

    line-height: 1;

    .invite-span {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 76px;
        height: 30px;
    }
}

.invite .invite-progress-item-badge--mobile {
    position: absolute;
    top: -60px;
    left: -36px;
    z-index: 55;
    width: 110px;
    height: 62px;
    background-image: url('@/assets/images/activity/img10.png');
    background-repeat: no-repeat;
    background-size: 100% 50px;
    text-align: center;
    line-height: 44px;

    .invite-span {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 110px;
        height: 42px;
        line-height: 1;
    }
}

.invite .invite-progress-item-badge--active {
    background-image: url('@/assets/images/activity/img08.png');
}

.invite .invite-progress-item-badge--active--mobile {
    background-image: url('@/assets/images/activity/img08.png');
}

.invite .invite-progress-item-badge--current {
    cursor: pointer;
}

.invite-btn {
    margin-top: 30px;
}


.invite .invite-right {
    padding: 0 30px;
    flex: 1;
}


.attention {
    width: 1300px;
    height: 85px;
    background-color: #0A0F27;
    background-image: linear-gradient(#182357, #011749);
    margin-top: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 30px;
    font-size: 14px;
    color: #FFF;
    box-sizing: border-box;
}

.activity-sub {
    font-size: 10px;
    color: #999;
    width: 100%;
    margin: 5px 0;
    display: flex;
    flex-direction: column;
}

/*  */
::v-deep(.vc-weekday) {
    font-size: 22px;
}

::v-deep(.vc-weekdays) {
    margin-top: 30px;
}

/* vc-weekdays */

::v-deep(.vc-day) {
    height: 44px !important;
}

::v-deep(.vc-day-content) {
    font-size: 20px;
}

::v-deep(.vc-highlight) {
    height: 36px;
    width: 36px;
}

::v-deep(.vc-title) {
    font-size: 20px;
    height: 40px;
    padding: 0 16px;
}

::v-deep(.vc-arrow) {
    font-size: 40px;
    height: 40px;
    width: 40px;
}


::v-deep(button) {
    background-color: #111e5b;
    color: #FFF;
}

::v-deep(.vc-header) {
    width: 38%;
    padding-left: 30px;
}


::v-deep(.el-table) .el-table__header {
    background-color: #111e5b;
    border-radius: 8px;
}


::v-deep(.ex-btn) {
    background: linear-gradient(#029AFF, #0B3CFF);
    border: none;
    color: #FFF;
}

::v-deep(.ex-btn--dark) {
    background: rgba(0, 0, 0, 0.5);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button-active) {
    background: linear-gradient(#2856FA, #183394);
}

::v-deep(.ex-button):hover {
    background: linear-gradient(#2856FA, #183394);
}
</style>
