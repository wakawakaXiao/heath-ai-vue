<!--
 * @Author: JiangYK
 * @Date: 2025-07-31 23:07:45
 * @LastEditTime: 2025-08-27 00:40:09
 * @LastEditors: JiangYK
 * @Description: 中医板块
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
                        <div><span style="color: rgba(40, 86, 250, 1);">{{ t('HealthN买单') }}</span></div>
                    </div>

                    <div class=""
                        style="font-size: 24px; font-weight: normal; margin-top: 20px; width: 500px; ">
                        {{
                            t('HEALTH N致力于健康管理领域，我们用我们的方式一直守护您的健康，那么下面我们会用我们的方式来改变您的身体状态及您对您的身体状态的监控及管理')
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
                                <span style="font-size: 60px; font-family: JCHEadA;">12</span>
                                <span>({{ t('天') }})</span>
                            </div>

                            <div style="color: #B3A2FF;">
                                {{ t('已坚持守护您的健康') }}
                            </div>
                        </div>

                        <div class="flex flex-direction justify-around" style=" width: 280px;">
                            <div class="flex">
                                <div style="font-size: 20px; color: #B3A2FF; width: 6em;">{{ t('总奖励') }}</div>
                                <div style="font-size: 24px; color: #FFF;">10HAN</div>
                            </div>
                            <div class="flex">
                                <div style="font-size: 20px; color: #B3A2FF; width: 6em;">{{ t('已领取') }}</div>
                                <div style="font-size: 24px; color: #FFF;">10HAN</div>
                            </div>
                            <div class="flex">
                                <div style="font-size: 20px; color: #B3A2FF; width: 6em;">{{ t('剩余可领') }}</div>
                                <div style="font-size: 24px; color: #FFF;">10HAN</div>
                            </div>
                        </div>
                    </div>

                    <div class="safe-health-right" style="width: 100%; height: 140px; background-size: 100% 100%; margin-top: 30px;">

                        <div class="flex flex-direction justify-between" style="flex: 2; height: 100%; color: #FFF;">
                            <div class="flex align-center">
                                <div style="font-size: 24px; margin-right: 1em;">{{ t('健康奖励体验包') }}</div>
                                <div style="font-size: 20px; " :style="{ color: isActive ? '#999' : '#ff9800' }">
                                    {{t('未激活') }}</div>
                            </div>

                            <div style="font-size: 20px;">
                                {{ t('完成21天打卡，可获得') }}
                                <span style="color: #40A3FF;">10</span>
                                {{ t('美元奖励') }}
                            </div>
                        </div>

                        <div style="flex: 1; display: flex; justify-content: flex-end; align-items: center;">
                            <el-button class="ex-btn btn--primary" @click="doRegister('EXPERIENCE_ACTIVITY_001')"
                                style="width: 200px; height: 50px; font-size: 22px; border-radius: 25px;">
                                {{ t('免费激活') }}


                                <!-- <el-popover effect="light" placement="right">
                                    <template #reference>
                                        <el-icon style="margin-left: 6px;">
                                            <WarningFilled />
                                        </el-icon>
                                    </template>
                                    <div>
                                        免费激活 免费激活 免费激活
                                    </div>
                                </el-popover> -->
                            </el-button>
                        </div>
                    </div>
                </div>

                <!-- 更多奖励 -->
                <div style="color: #FFF; margin-top: 90px; width: 100%;">
                    <div style="font-size: 26px; margin-bottom: 30px; text-align: center;">{{ t('升级更多奖励') }}</div>
                    <div class="reward" style="height: auto; display: flex; flex-direction: column;">
                        <!-- 7天 -->
                        <div class="reward reward-item--bg1"
                            style="width: 100%; background-size: 100% 100%; align-items: center; padding: 0 30px; box-sizing: border-box; margin-bottom: 30px;"
                            >
                            <div class="flex">
                                <img src="@/assets/images/activity/img02.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 50px;">({{
                                    t('天')
                                    }})</span>
                            </div>

                            <div style="flex: 1; margin: 0 30px;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" :width="240" alt="">
                                </div>

                                <div style="font-size: 18px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>

                                <div v-if="rewardIndex == '7'" style="margin-top: 10px;">
                                    <el-button round class="ex-btn btn--primary" @click="doRegister('CHECKIN_PACKAGE_001')">确认购买
                                    </el-button>
                                </div>
                            </div>

                            <div>
                                <el-button round class="ex-btn btn--primary" style="font-size: 24px; padding: 24px 28px;" @click="doRegister('CHECKIN_PACKAGE_001')">确认购买</el-button>
                            </div>
                        </div>

                        <!-- 21天 -->
                        <div class="reward reward-item--bg2"
                            style="width: 100%; background-size: 100% 100%; align-items: center; padding: 0 30px; box-sizing: border-box; margin-bottom: 30px;"
                        >
                            <div class="flex">
                                <img src="@/assets/images/activity/img03.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 50px;">({{
                                    t('天')
                                    }})</span>
                            </div>

                            <div style="flex: 1; margin: 0 30px;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" :width="240" alt="">
                                </div>

                                <div style="font-size: 18px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>

                                <div v-if="rewardIndex == '7'" style="margin-top: 10px;">
                                    <el-button round class="ex-btn btn--primary" @click="doRegister('CHECKIN_PACKAGE_001')">确认购买
                                    </el-button>
                                </div>
                            </div>

                            <div>
                                <el-button round class="ex-btn btn--primary" style="font-size: 24px; padding: 24px 28px;" @click="doRegister('CHECKIN_PACKAGE_001')">确认购买</el-button>
                            </div>
                        </div>

                        <!-- 180天 -->
                        <div class="reward reward-item--bg3" @mouseenter="rewardIndex = '7'"
                            style="width: 100%; background-size: 100% 100%; align-items: center; padding: 0 30px; box-sizing: border-box;"
                            @mouseleave="rewardIndex = ''">
                            <div class="flex">
                                <img src="@/assets/images/activity/img04.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 50px;">({{
                                    t('天')
                                    }})</span>
                            </div>

                            <div style="flex: 1; margin: 0 30px;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" :width="240" alt="">
                                </div>

                                <div style="font-size: 18px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>

                                <div v-if="rewardIndex == '7'" style="margin-top: 10px;">
                                    <el-button round class="ex-btn btn--primary" @click="doRegister('CHECKIN_PACKAGE_001')">确认购买
                                    </el-button>
                                </div>
                            </div>

                            <div>
                                <el-button round class="ex-btn btn--primary" style="font-size: 24px; padding: 24px 28px;" @click="doRegister('CHECKIN_PACKAGE_001')">确认购买</el-button>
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
                                       @click="openHistoryModal"
                                       :disabled="signType===0">
                                {{  signType==1? t('去签到') : t('去补卡') }}
                            </el-button>
                        </div>
                    </div>



                    <div style="flex: 1; display: flex; flex-direction: column; border-top: 1px solid #999; padding-top: 30px;">
                        <div style="color: #6DBAFF; font-size: 24px; line-height: 45px; text-align: center;">{{ t('签到日历') }}</div>
                        <div class="clock-in-calendar">

                            <VCalendar isDark transparent expanded borderless title-position="left" :attributes="attrs"
                                @update:pages="onMonthlyChange"
                            >
                                <template #day-content="e">
                                    <div @click="onDay(e.day)" style="cursor: pointer;">
                                        <div
                                            :class="isChecked(e.day)"
                                            style="text-align: center; font-size: 20px; line-height: 40px;">{{ e.day.label }}</div>
                                    </div>
                                </template>
                            </VCalendar>
                        </div>
                    </div>
                </div>


                <!-- 邀请 -->
                <div class="invite" style="width: 100%; border: none; background-color: transparent; flex-direction: column;">

                    <div class="invite-left" style="width: 100%;">

                        <img class="invite-bg" src="@/assets/images/activity/bg06.png" alt="" style="width: 100%; height: 500px;"></img>

                        <div class="invite-content" style="width: 80%; height: 100%;">
                            <div style="padding-top: 40px;">
                                <img src="@/assets/images/activity/img06.png" :height="38" alt=""></img>
                            </div>

                            <div style="color: #D8D8D8; font-size: 24px; margin-top: 10px;">
                                <span>{{ t('再邀请一人即可获得') }}</span>
                                <span>20HAN</span>
                            </div>

                            <div class="invite-progress" style="width: 100%; margin-top: 40px;">
                                <div v-for="(item, i) in steps" :key="i" class="invite-progress-item">
                                    <div :class="['invite-progress-item-badge--mobile', current >= i ? 'invite-progress-item-badge--active' : '', current == i ? 'invite-progress-item-badge--current' : '']"
                                        @click="onReceive(i)">
                                        <span style="font-size: 20px;">{{ stepText(item, i) }}</span>
                                    </div>

                                    <div>
                                        <img v-if="current >= i" src="@/assets/images/activity/img17.png" :width="34"
                                            alt="" />
                                        <img v-else src="@/assets/images/activity/img09.png" :width="34" alt="" />
                                    </div>
                                </div>
                            </div>

                            <div class="invite-btn" style="margin-top: 40px;"  id="share-btn">

                                <el-button type="primary" class="ex-btn" @click="handleCopyShare"
                                    style="border-radius: 50px; font-size: 24px; padding: 32px 40px;">
                                    <img src="@/assets/images/activity/img11.png" :height="20" alt="" srcset=""
                                        style="margin-right: 15px;">
                                    {{ t('复制链接邀请好友') }}
                                </el-button>

                                <el-button type="primary" class="ex-btn--dark" @click="handleShare"
                                    style="border-radius: 50px; font-size: 24px; padding: 32px 40px;">
                                    <img src="@/assets/images/activity/img12.png" :height="18" alt="" srcset=""
                                        style="margin-right: 10px;">
                                    {{ t('生成海报') }}
                                </el-button>
                            </div>
                        </div>
                    </div>
                </div>


                <div class="" style="height: 400px; margin-top: 150px;">
                    <div style="color: #6DBAFF; font-size: 24px; text-align: center; margin-bottom: 30px;">{{ t('已邀请好友') }}</div>

                    <el-table :data="invitedUsers" :border="false" :max-height="240" size="large"
                        style="width: 100%" show-overflow-tooltip>
                        <el-table-column type="index" :label="t('序号')" width="100px" align="center" />
                        <el-table-column :label="t('地址')" prop="walletAddress" align="center">
                            <template #default="scope">
                                <div>{{ scope.row.walletAddress || '--' }}</div>
                            </template>
                        </el-table-column>
                        <el-table-column :label="t('状态')" prop="isMember" width="140px">
                            <template #default="scope">
                                <div>{{ scope.row.isMember ? t('已加入') : t('未加入') }}</div>
                            </template>
                        </el-table-column>
                    </el-table>
                </div>

                <!-- 关注 -->
                <div class="attention" style="width: 100%; height: auto; flex-direction: column; align-items: flex-start; padding: 20px;">

                    <div>
                        <img src="@/assets/images/activity/img13.png" :height="30" alt="" style="margin-bottom: 20px;">
                    </div>

                    <div style="width: 100%; display: flex; justify-content: space-between;">
                        <div class="flex align-center">
                            <img src="@/assets/images/activity/img15.png" :width="40" alt=""
                                style="margin-right: 15px;">
                            <div class="flex flex-direction" style="font-size: 18px; line-height: 24px;">
                                <div>09548709234840238.com</div>

                                <div >
                                    <el-button type="text" style="font-size: 18px;">去关注推特账号 ></el-button>
                                </div>
                            </div>
                        </div>

                        <div class="flex align-center">
                            <img src="@/assets/images/activity/img16.png" :height="35" alt="" style="margin-right: 20px;">
                            <div class="flex flex-direction" style="font-size: 18px; line-height: 24px;">
                                <div>09548709234840238.com</div>

                                <div>
                                    <el-button type="text" style="font-size: 18px;">去关注YouaTube账号 ></el-button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div>
        </div>


        <div v-else style="width: 100%; height: 748px;">
            <div class="flex text-white"
                style="width: 1300px; height: 100%; padding-top: 100px; box-sizing: border-box; margin: 0 auto;">

                <div class="bg001" style="flex: 1; ">
                    <div style="font-size: 62px; font-weight: bold; padding-top: 140px;">
                        <div>{{ t('您的健康') }}</div>
                        <div><span style="color: rgba(40, 86, 250, 1);">{{ t('HealthN买单') }}</span></div>
                    </div>

                    <div class=""
                        style="font-size: 18px; font-weight: normal; margin-top: 50px; width: 500px; text-align: justify;">
                        {{
                            t('HEALTH N致力于健康管理领域，我们用我们的方式一直守护您的健康，那么下面我们会用我们的方式来改变您的身体状态及您对您的身体状态的监控及管理')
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
                                <span style="font-size: 60px; font-family: JCHEadA;">12</span>
                                <span>({{ t('天') }})</span>
                            </div>
                            <div style="color: #B3A2FF;">
                                {{ t('已坚持守护您的健康') }}
                            </div>
                        </div>
                        <div class="flex flex-direction justify-around" style=" width: 220px;">
                            <div class="flex">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('总奖励') }}</div>
                                <div style="font-size: 20px; color: #FFF;">10HAN</div>
                            </div>
                            <div class="flex">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('已领取') }}</div>
                                <div style="font-size: 20px; color: #FFF;">10HAN</div>
                            </div>
                            <div class="flex">
                                <div style="font-size: 18px; color: #B3A2FF; width: 6em;">{{ t('剩余可领') }}</div>
                                <div style="font-size: 20px; color: #FFF;">10HAN</div>
                            </div>
                        </div>
                    </div>

                    <div class="safe-health-right">

                        <div class="flex flex-direction justify-between" style="flex: 1; height: 100%; color: #FFF;">
                            <div class="flex align-center" style="padding-top: 6px;">
                                <div style="font-size: 24px; margin-right: 1em; line-height: 24px;">{{ t('健康奖励体验包') }}</div>
                                <!-- :style="{ color: isActive ? '#999' : '#ff9800' }" -->

                                <div class="ex-btn" style="font-size: 14px; padding: 3px 12px; border-radius: 25px;" >{{
                                    t('未激活') }}</div>
                            </div>

                            <div style="font-size: 20px;">
                                {{ t('完成21天打卡，可获得') }}
                                <span style="color: #40A3FF;">10</span>
                                {{ t('美元奖励') }}
                            </div>
                        </div>

                        <div style="flex: 1; display: flex; justify-content: flex-end; align-items: center;">
                            <el-button class="ex-btn btn--primary" @click="doRegister('EXPERIENCE_ACTIVITY_001')"
                                style="width: 200px; height: 50px; font-size: 22px; border-radius: 25px; line-height:50px;">
                                {{ t('免费激活') }}
								<!-- <a href="#share-btn">{{ t('免费激活') }}</a> -->

                                <el-popover effect="light" placement="bottom" :width="400">
                                    <template #reference>
                                        <el-icon style="margin-left: 6px;">
                                            <WarningFilled />
                                        </el-icon>
                                    </template>

                                    <!-- content -->
                                    <div>
                                        <div style="font-size: 24px; color: #0296ff; margin-bottom: 10px;">如何激活</div>
                                        <div style="font-size: 20px; text-align: justify;">
                                            免费激活 免费激活 免费激活
                                            免费激活 免费激活 免费激活
                                            免费激活 免费激活 免费激活
                                            免费激活 免费激活 免费激活
                                            免费激活 免费激活 免费激活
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
                            <div style="font-size: 24px;">升级健康存钱罐</div>
                            <div style="font-size: 18px; color: #DFECFF;">资金在链上合约质押，完成打卡任务自动释放

                                <el-button type="text" style="background-color: transparent; color: #7FB1FF;">查看智能合约

                                    <el-icon class="el-icon--right" style="font-size: 16px;"><ArrowRight /></el-icon>
                                </el-button>
                            </div>
                        </div>
                    </div>

                    <div class="reward">
                        <!-- 7天 -->
                        <div class="reward-item reward-item--bg1" @mouseenter="rewardIndex = '7'"
                            @mouseleave="rewardIndex = ''">
                            <div class="flex-sub flex">
                                <img src="@/assets/images/activity/img02.png" :height="88" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">({{
                                    t('天')
                                    }})</span>
                            </div>

                            <div style="width: 200px;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" alt="">
                                </div>

                                <div style="font-size: 15px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>

                                <div v-if="rewardIndex == '7'" style="margin-top: 10px;">
                                    <el-button round class="ex-btn btn--primary" @click="doRegister('CHECKIN_PACKAGE_001')">确认购买
                                    </el-button>
                                </div>
                            </div>
                        </div>

                        <!-- 21天 -->
                        <div class="reward-item reward-item--bg2" @mouseenter="rewardIndex = '21'"
                            @mouseleave="rewardIndex = ''">
                            <div class="flex-sub flex">
                                <img src="@/assets/images/activity/img03.png" :height="98" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">({{
                                    t('天')
                                    }})</span>
                            </div>

                            <div style="width: 200px;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" alt="">
                                </div>

                                <div style="font-size: 15px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>

                                <div v-if="rewardIndex == '21'" style="margin-top: 10px;">
                                    <el-button round class="ex-btn btn--primary" @click="doRegister('CHECKIN_PACKAGE_002')">{{ t('确认购买') }}
                                    </el-button>
                                </div>
                            </div>
                        </div>

                        <!-- 180天 -->
                        <div class="reward-item reward-item--bg3" @mouseenter="rewardIndex = '180'"
                            @mouseleave="rewardIndex = ''">
                            <div class="flex-sub">
                                <img src="@/assets/images/activity/img04.png" :height="68" alt="">
                                <span style="font-size: 20px; align-self: center; padding-top: 30px;">({{
                                    t('天')
                                    }})</span>
                            </div>

                            <div style="width: 200px; display: flex; flex-direction: column;">
                                <div>
                                    <img src="@/assets/images/activity/img01.png" alt="">
                                </div>

                                <div style="font-size: 15px; color: #999; margin-top: 10px; width: 90%;">
                                    {{ t('包含价值') }}
                                    <span style="color: #40A3FF;">{{ t('100美元') }}</span>
                                    {{ t('的奖励仅需保证金10USDT') }}
                                </div>

                                <div v-if="rewardIndex == '180'" style="margin-top: 10px;">
                                    <el-button round class="ex-btn btn--primary" @click="doRegister('CHECKIN_PACKAGE_003')">{{ t('确认购买') }}
                                    </el-button>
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

                        <div style="font-size: 20px; color: #999; margin-bottom: 30px;">
                            {{ t('填写今日身体数据完成打卡') }}
                        </div>

                        <div>
                            <el-button class="ex-btn"
                                       :disabled="signType===0"
                                       @click="openHistoryModal"
                                style="width: 142px; height: 42px; border-radius: 25px; font-size: 20px;">
                                {{ signType==1? t('去签到') : t('去补卡') }}
                            </el-button>
                        </div>
                    </div>

                    <div style="flex: 1; display: flex; flex-direction: column;">
                        <div style="color: #6DBAFF; font-size: 16px; line-height: 45px;">{{ t('签到日历') }}</div>
                        <div class="clock-in-calendar">

                            <!-- border: 1px solid #2542A4; -->
                            <!-- borderless -->
                            <VCalendar isDark transparent expanded borderless title-position="left" :attributes="attrs"
                                @update:pages="onMonthlyChange"
                            >
                                <template #day-content="e">
                                    <div @click="onDay(e.day)" style="cursor: pointer;">
                                        <div :class="isChecked(e.day)"
                                            style="text-align: center; font-size: 20px; line-height: 40px;">{{ e.day.label }}</div>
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
                                <img src="@/assets/images/activity/img06.png" alt=""></img>
                            </div>

                            <div style="color: #D8D8D8; font-size: 20px;">
                                <span>{{ t('再邀请一人即可获得') }}</span>
                                <span>20HAN</span>
                            </div>

                            <div class="invite-progress">
                                <div v-for="(item, i) in steps" :key="i" class="invite-progress-item">
                                    <div :class="['invite-progress-item-badge', current >= i ? 'invite-progress-item-badge--active' : '', current == i ? 'invite-progress-item-badge--current' : '']"
                                        @click="onReceive(i)">
                                        <span>{{ stepText(item, i) }}</span>
                                    </div>

                                    <div>
                                        <img v-if="current >= i" src="@/assets/images/activity/img17.png" :width="28"
                                            alt="" />
                                        <img v-else src="@/assets/images/activity/img09.png" :width="28" alt="" />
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
                                    <img src="@/assets/images/activity/img12.png" :height="18" alt="" srcset=""
                                        style="margin-right: 10px;">
                                    {{ t('生成海报') }}
                                </el-button>
                            </div>
                        </div>
                    </div>

                    <div class="invite-right">
                        <div style="color: #6DBAFF; font-size: 16px; line-height: 45px;">{{ t('已邀请好友') }}</div>

                        <el-table :data="invitedUsers" :border="false" :max-height="240" size="large"
                            style="width: 100%" show-overflow-tooltip>
                            <el-table-column type="index" :label="t('序号')" width="100px" align="center" />
                            <el-table-column :label="t('地址')" prop="walletAddress" align="center">
                                <template #default="scope">
                                    <div>{{ scope.row.walletAddress || '--' }}</div>
                                </template>
                            </el-table-column>
                            <el-table-column :label="t('状态')" prop="isMember" width="140px">
                                <template #default="scope">
                                    <div>{{ scope.row.isMember ? t('已加入') : t('未加入') }}</div>
                                </template>
                            </el-table-column>
                        </el-table>
                    </div>
                </div>

                <!-- 关注 -->
                <div class="attention">

                    <div>
                        <img src="@/assets/images/activity/img13.png" alt="">
                    </div>

                    <div>
                        <img src="@/assets/images/activity/img14.png" alt="">
                    </div>

                    <div class="flex align-center">
                        <img src="@/assets/images/activity/img15.png" :width="34" :height="28" alt=""
                            style="margin-right: 20px;">
                        <div class="flex flex-direction">
                            <div>09548709234840238.com</div>

                            <div>
                                <el-button type="text">去关注推特账号 ></el-button>
                            </div>
                        </div>
                    </div>

                    <div class="flex align-center">
                        <img src="@/assets/images/activity/img16.png" alt="" style="margin-right: 20px;">
                        <div class="flex flex-direction">
                            <div>09548709234840238.com</div>

                            <div>
                                <el-button type="text">去关注YouaTube账号 ></el-button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div :style="{ height: isMobile ? '560px' : '360px' }">
                <Footer />
            </div>
        </div>
    </section>
	<share-modal ref="shareModalRef" :text="inviteLink"></share-modal>
    <!-- 新增 -->
    <HistoryModal ref="HistoryModalRef" @success="fetchHealthRecords" :is-replace="signType===1?false:true" />
</template>


<script setup lang="ts">
import {
	sendTransaction,
} from '@/utils/solanaService';
import { ElMessage ,ElLoading} from "element-plus";
import {nextTick, ref} from "vue";
import { useI18n } from 'vue-i18n'
import { useUserStore } from "@/store/user";
import {getAllStrategys, getUserActivityProgress, getUserPendingReward, registerActivity} from "@/api/activity";
import { getInvitedUsers,getSystemConfigs } from "@/api/user";
import {getUserMeasurementsDates} from "@/api/medical";
import {getTodayDate, getYesterdayDate} from "@/utils/dateUtils";
const shareModalRef=ref()
const inviteLink=ref('http://localhost:3001/inviteCode=6598562657896546')
const { t } = useI18n()
const userStore = useUserStore()

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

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
    },
    // {
    //     dot: {
    //         color: 'red',
    //     },
    //     dates: [

    //     ],
    // }
]);


// 已打卡日期
const checked = ref<any>([])


const isChecked = (e: any)=> {
    console.log('isCheck:',e)
    const id = e.id as any
    return checked.value.includes(id) ? 'checked' : ''
}

// 日历-点击日期
const onDay = (daily: any)=> {
    console.log(daily)
}

// 日历-点击分页-月份
const onMonthlyChange = (monthly: any)=> {
    console.log(monthly)
    const { id, month } = monthly[0]
    console.log(id) // 年-月
    console.log(month) // 月
}



// 当前步骤
const current = ref<number>(1)
const steps = ref([
    {
        value: 60,
    }, {
        value: 60,
    }, {
        value: 60,
    }, {
        value: 60,
    },
])

// 格式化显示文本
const stepText = (item, i) => {
    if (current.value == i) {
        return t('领取奖励')
    } else if (current.value > i) {
        return t('已领取')
    } else {
        return item.value + 'HAN'
    }
}

const onReceive = (index: number) => {
    if (current.value == index) {
        current.value++
    }
}
const strategys = ref<any>([])
const invitedUsers = ref<any>([])

const userPendingReward = ref({
    mintableNftCount: 0,//待领取的NFT数量
    claimableTokens: [],//可以领取的Token数量列表
    availableActivities: []//可以参与的活动列表
})
const payInfo = ref<any>({
	mint: '',
	to: '',
})

// 签到类型【0不用签到1今日签到2补卡】
const signType = ref(0)

onMounted(() => {
    loadData()
})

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
    getUserActivityProgress(userStore.userId as any).then((res: any) => {

    })
    // 获取策略列表
    getAllStrategys(userStore.userId).then(res=>{
        strategys.value = res;
    }).catch(err=>{
        console.log(err)
    })
	// 获取支付钱包信息
	getSystemConfigs(['ai.blockchain.usdt.mint','ai.blockchain.operation.public.key']).then(res => {
		if(res){
			payInfo.value.mint=res['ai.blockchain.usdt.mint']
			payInfo.value.to=res['ai.blockchain.operation.public.key']
		}
	})
    loadInvitedUsers()
    loadDates()
}

const loadDates = () => {
    getUserMeasurementsDates(userStore.userId).then(res=>{
        if(res){
            checked.value = res
            let today = getTodayDate()
            let yesterday = getYesterdayDate()
            let isToday = false;
            let isYesterday = false;
            for (let i = 0; i < res.length; i++) {
                const element = res[i];
                if(element == today){
                    isToday = true
                }
                if(element == yesterday){
                    isYesterday = true
                }
            }
            if (!isToday){
                signType.value = 1;
            }else if(isToday && !isYesterday){
                signType.value = 2;
            }else {
                signType.value = 0;
            }
        }else{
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

const loadInvitedUsers = () => {
    // 检查用户是否已登录
    if (!userStore.userId) {
        return
    }
    getInvitedUsers(userStore.userId as any).then((res: any) => {
        if (res) {
            invitedUsers.value = res
        }
    })
}
const canRegister = (id: any) => {
    if (userPendingReward.value && userPendingReward.value.availableActivities && userPendingReward.value.availableActivities.length > 0) {
        userPendingReward.value.availableActivities.forEach((item: any) => {
            const activityId = item.activityId;
            if (activityId === id) {
                return true
            }
        })
    }
    return false;
}
const copyLoading=ref(false)
/**
 * 复制分享链接
 */
const handleCopyShare=async ()=>{
	if (!inviteLink.value) return
	copyLoading.value = true
	try {
		if (navigator.clipboard && window.isSecureContext) {
			// 使用现代 Clipboard API
			await navigator.clipboard.writeText(inviteLink.value)
			ElMessage.success('邀请链接已复制到剪贴板')
		} else {
			// 降级到传统方法
			const textArea = document.createElement('textarea')
			textArea.value = inviteLink.value
			textArea.style.position = 'fixed'
			textArea.style.left = '-999999px'
			textArea.style.top = '-999999px'
			document.body.appendChild(textArea)
			textArea.focus()
			textArea.select()
	
			const result = document.execCommand('copy')
			document.body.removeChild(textArea)
	
			if (result) {
				ElMessage.success('邀请链接已复制到剪贴板')
			} else {
				ElMessage.error('复制失败，请手动复制')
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
const handleShare=()=>{
	if (!userStore.userId) {
	    ElMessage.error(t('请先登录'))
	    return
	}
	shareModalRef.value.show()
}

/**
 * 注册活动
 * @param code []
 */
const doRegister =async (code: any) => {
    if (!userStore.userId) {
        ElMessage.error(t('请先登录'))
        return
    }
	if(code=='EXPERIENCE_ACTIVITY_001'){
		// 判断是否邀请过用户
		let inviteUsers = await getInvitedUsers(userStore.userId as any)
		console.log(inviteUsers);
		if (inviteUsers==null){
		    inviteUsers = []
		}
		if (!inviteUsers.length) {
			const element = document.getElementById('share-btn');
			if (element) {
			// 使用 scrollIntoView 滚动到该元素
				element.scrollIntoView({ behavior: 'smooth' });
			}
			return
		}
	}
	
    let strategy = getStrategy(code) as any;
    if (!strategy) {
        ElMessage.error(t('请选择正确的策略'))
        return
    }
    let id = strategy.id;
	// 购买会员套餐用这个币mint         4fW6pwYN7KY5qst6JNjTfepo5tQMMx74S8HDemhFrmbJ
	// 购买活动用这个币mint                5SWf8B895w5C2fDG4KXmEAE2ZZaeU6VYckWJ9BNbarBC
	// 平台收款地址          J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ

    // 检查用户是否已登录
    if (!userStore.userId) {
        ElMessage.error(t('请先登录'))
        return
    }

    registerActivity({
        strategyId: id,
        userId: userStore.userId,
        registrationSource: 'web',
        registrationChannel: 'direct',
        inviterId: Number(0)
    }).then(async ress => {
        debugger
        if (ress) {
			console.log(ress);
            ElMessage.success(t('注册成功'))
			if(ress.feeAmount>0){
				const loadingInstance = ElLoading.service({
						lock: true,
						text: t('支付中'),
						background: 'rgba(0, 0, 0, 0.7)',
					})
				const wallet = {
					...payInfo.value,
					// mint:'5SWf8B895w5C2fDG4KXmEAE2ZZaeU6VYckWJ9BNbarBC',
					// to: 'J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ',
					amount: ress.feeAmount,
				}
				const res = await sendTransaction(wallet);
				console.log(res);
				if(res.success){
					 ElMessage.success(t('支付成功'))
				}else{
					 ElMessage.error(t('支付失败！'))
				}
				nextTick(() => {
				  // Loading should be closed asynchronously
				  loadingInstance.close()
				})
			}
            loadData()
        }
    }).catch(async err => {
		// 现在接口返回错误，临时统一
        debugger
        ElMessage.error(err.message)
    })
}
const HistoryModalRef = ref()
const openHistoryModal = ()=> {
    HistoryModalRef.value.show()
}
const fetchHealthRecords = ()=>{
    debugger
    loadDates()
}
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
    display: flex;
    justify-content: space-between;
}

.reward .reward-item {
    width: 410px;
    height: 100%;
    display: flex;
    padding: 30px 20px;
    box-sizing: border-box;
}

.reward .reward-item:hover {
    transform: scale(1.2);
    transition: .4s;
}

.reward .reward-item--bg1 {
    background-image: url('@/assets/images/activity/bg03.png');
    background-size: contain;
    background-repeat: no-repeat;
}

.reward .reward-item--bg2 {
    background-image: url('@/assets/images/activity/bg04.png');
    background-size: contain;
    background-repeat: no-repeat;
}

.reward .reward-item--bg3 {
    background-image: url('@/assets/images/activity/bg05.png');
    background-size: contain;
    background-repeat: no-repeat;
}

.clock-in {
    width: 100%;
    height: 440px;
    margin-top: 70px;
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
    line-height: 32px;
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
