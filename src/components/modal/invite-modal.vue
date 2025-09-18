<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-10 09:40:38
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\modal\invite-modal.vue
 *
-->
<template>
	<section>
		<el-dialog v-model="visible" :width="isMobile?'90%':880" :before-close="hide">
			<div class="flex">
				<img class="gift" src="../../assets/images/activity/gift.png " :width="191" :height="151" />
				<div style="font-size: 24px; margin-bottom: 50px;">
					<div class="flex flex-wrap">
						<img src="../../assets/images/activity/switch.png " :width="34" :height="34" />
						{{t('邀请')}}
						<span style="color: #2856FA;">{{ requiredInviteCount }}{{t('位')}}</span>
						{{t('好友可以获得')}}
                        <span style="color: #2856FA;">20$HAN</span>
                        {{t('代币')}}！
					</div>
<!--					<div>-->
<!--                        {{t('并获得')}}-->
<!--						<span style="color: #2856FA;">20$HAN</span>-->
<!--						{{t('代币')}}！-->
<!--					</div>-->
				</div>
			</div>
			<div class="flex flex-direction align-center justify-between" style="margin-top: -50px;">
				<!-- <div class="b-title b-title--style" style="margin-bottom: 50px;">开通会员解锁，更多功能</div> -->

				<!-- <div style="display: flex; align-items: center; margin-bottom: 10px;">
                    <img src="@/assets/images/logo.png" :width="60" :height="22" alt="">
                    <div style="font-size: 20px; margin-left: 4px;">HEALTH N</div>
                </div> -->

				<!-- 邀请链接部分 - 只有登录用户且有邀请码时才显示 -->
				<div v-if="userStore.isLoggedIn && userInviteCode" style="width: 100%; margin-bottom: 30px;">
					<el-row :gutter="20">
						<el-col :span="24" :md="12">
							<div class="flex justify-between align-end">
								<div class="flex-direction">
									<span>{{t('共获得')}}</span>
									<span>{{userRewardTotal}}{{t('$HAN')}}</span>
								</div>
								<div class="flex-direction align-center flex-1">
									<span>{{t('已领取')}}</span>
									<span>{{userRewarded}}{{t('$HAN')}}</span>
								</div>
								<div class="flex-direction">
									<span>{{t('可领取')}}</span>
									<span>{{userRewardSurplus}}{{t('$HAN')}}</span>
								</div>
								<el-button class="ex-button" size="small" v-if="canReward"
									style="border-radius: 50px; margin-left: 15px; background: #2856FA; border: 0;color: white;"
									@click="onUserRewardClick" :loading="copyLoading">
									{{ t('领取')}}
								</el-button>
							</div>
						</el-col>
						<el-col :span="24" :md="12">
							<div style="margin-bottom: 15px;">
								<div class="flex justify-end">
									<div style="font-size: 14px; color: #A6AFD4;">{{ percentage }}%</div>
								</div>
								<el-progress :stroke-width="12" color="#2856FA" striped :show-text="false"
									:percentage="percentage"></el-progress>
							</div>
						</el-col>
					</el-row>

					<div class="flex align-center" style="width: 100%; height: 50px; font-size: 14px;">
						<span
							style="white-space: nowrap; margin-right: 12px; font-size: 16px; color: #FFF;">{{t('您的邀请链接')}}：</span>
						<div class="invite-link-display" :title="inviteLink">
							{{ displayInviteLink }}
						</div>
						<el-button class="ex-button"
							style="width: 94px; height: 36px; border-radius: 50px; margin-left: 15px;"
							@click="copyInviteLink" :loading="copyLoading">
							{{ copyLoading ? t('复制中') : t('复制') }}
						</el-button>
					</div>
					<div class="flex flex-direction" style="margin-top: 15px; font-size: 12px;line-height: 1.5">
                        <span>{{t('1.邀请用户需完成NFT铸造才算做有效数据')}}</span>
                        <span>{{t('2.被邀请用户消费$HAN购买服务，可以获得20%代币分润，另外80%销毁')}}</span>
                    </div>
				</div>

				<!-- 未登录或无邀请码时的提示 -->
				<div v-else
					style="width: 100%; margin-bottom: 30px; text-align: center; color: #A6AFD4; font-size: 14px;">
					{{ userStore.isLoggedIn ? t('暂无邀请码，请联系客服获取') : t('请先登录后查看邀请链接') }}
				</div>


				<div class="flex flex-direction align-center"
					style="width: 100%; height: auto; background-color: rgba(255, 255, 255, 0.1); border-radius: 15px; padding: 15px; box-sizing: border-box; border: 1px solid #555;">

					<el-table :data="tableData" :border="false" :max-height="300" size="large" style="width: 100%">
						<el-table-column type="index" :label="t('序号')" width="100px" align="center" />
						<el-table-column :label="t('地址')" prop="a" />
						<el-table-column :label="t('状态')" prop="b" width="140px" />
					</el-table>

				</div>

				<!-- <div style="width: 100%;"> -->



				<!-- <div v-for="i in 4" style="margin-bottom: 15px;">
                        <div class="flex align-center justify-between" style="height: 62px; padding: 0 20px; background-color: #232331; border-radius: 15px;">
                            <div class="flex align-center">
                                <img src="@/assets/images/login001.png" :width="28" :height="28" alt="">
                                <div style="font-size: 16px; margin-left: 8px;">MetaMask</div>
                            </div>

                            <div>
                                <el-button round>Recommended</el-button>
                            </div>
                        </div>
                    </div> -->
				<!-- </div> -->
			</div>
		</el-dialog>
	</section>
</template>

<script setup lang="ts">
	import { Search } from '@element-plus/icons-vue'
	import { useUserStore } from '@/store/user.js'
    import {ElLoading, ElMessage} from 'element-plus'
	import { getInvitedUsers } from '@/api/user.js'

	import { useI18n } from "vue-i18n";
	import { useI18nStore } from "@/store/i18n";
    import {distributeRewardToWallet, getUserInvitationCount, getUserInvitationRewardList} from "@/api/activity";
	const { t } = useI18n()
	const userStore = useUserStore()
	const i18nStore = useI18nStore()
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	// 监听语言切换
	watch(() => i18nStore.locale, (newValue) => {
		//刷新组件
		nextTick(() => {
			loadData()
		})
	})
    const canRewardIds = ref<any>([])
    // 是否能领取
    const canReward = computed(() => {
        return userRewardSurplus.value > 0
    })
    // 总奖励
    const userRewardTotal = ref(0)
    // 已领取
    const userRewarded = ref(0)
    // 待领取
    const userRewardSurplus = ref(0)

	//所需邀请人数
	const requiredInviteCount = ref(0)
	//被邀请人数量
	const activatedInviteCount = ref(0)

	// 计算进度百分比
	const percentage = computed(() => {
		if (requiredInviteCount.value <= 0) return 0
		return Math.min(Math.round((activatedInviteCount.value / requiredInviteCount.value) * 100), 100)
	})

	const tableData = ref<Array<{ a : string, b : string }>>([])

	// 计算属性：用户自己的邀请码（用于分享）
	const userInviteCode = computed(() => userStore.getMyInviteCode())

	// 计算属性：用户自己的邀请链接（用于分享）
	const inviteLink = computed(() => {
		if (!userInviteCode.value) return ''
		// 优先使用后端返回的邀请链接
		const backendInviteLink = userStore.getMyInviteLink()
		if (backendInviteLink) {
			return backendInviteLink
		}
		// 如果没有后端链接，生成简单格式作为备选
		const baseUrl = window.location.origin + window.location.pathname
		return `${baseUrl}?invite=${userInviteCode.value}`
	})

	// 计算属性：显示的邀请链接（截断版本）
	const displayInviteLink = computed(() => {
		if (!inviteLink.value) return ''

		// 如果链接长度超过45个字符，则截断显示
		const maxLength = 45
		if (inviteLink.value.length > maxLength) {
			return inviteLink.value.substring(0, maxLength) + '...'
		}
		return inviteLink.value
	})

	// 复制状态
	const copyLoading = ref(false)

	// 获取被邀请用户列表
	const fetchInvitedUsers = async () => {
		if (!userStore.isLoggedIn || !userStore.userId) {
			console.log('用户未登录或无用户ID，无法获取被邀请用户列表')
			return
		}

		try {
			const invitedUsers = await getInvitedUsers(userStore.userId)
			if (invitedUsers && Array.isArray(invitedUsers)) {
				// 将后端数据转换为表格需要的格式
				tableData.value = invitedUsers.map(user => ({
					a: user.walletAddress || t('未知地址'),
					b: user.isMember ? t('激活') : t('未激活')
				}))
			} else {
				tableData.value = []
			}
		} catch (error) {
			console.error('获取被邀请用户列表失败:', error)
			ElMessage.error(t('获取被邀请用户列表失败'))
			tableData.value = []
		}
	}
    const rewardAmount = ref(0)
	const loadData = async () => {
		const res = await getUserInvitationCount(userStore.userId, 'INVITE_MEMBER_002')
		if (res) {
            let rewardList = await getUserInvitationRewardList(userStore.userId, 'INVITE_MEMBER_002')
			let s = res.strategy
			let rewardConditions = JSON.parse(s.rewardConditions)
			if (rewardConditions) {
				requiredInviteCount.value = rewardConditions.invite_count
			} else {
				requiredInviteCount.value = 0
			}
			if (res.inviteCount >= rewardConditions.invite_count) {
				requiredInviteCount.value = res.inviteCount
			}
			activatedInviteCount.value = res.inviteCount
            let rv = 20;
            if (res.reward) {
                rv = Number(res.reward.value);
                rewardAmount.value = rv
            }
            if (res.conditionCount > 0) {
                let userTotal1 = 0;
                let userTotal2 = 0;
                userRewardTotal.value = res.conditionCount*rv
                if (res.inviteCount > 0) {
                    let maxCount = res.inviteCount;
                    if (maxCount > 3) {
                        maxCount = 3
                    }
                    for (let i = 1; i <= maxCount; i++) {

                        let reward:any = {}
                        if (rewardList){
                            reward = rewardList[i-1];
                        }
                        if (reward) {
                            // pending 待领取 claimed 已领取 failed 领取失败
                            if (reward.rewardStatus == "claimed" || reward.rewardStatus == "sent") {
                                userTotal1 += rv
                            } else {
                                userTotal2 += rv
                                canRewardIds.value.push(reward.id)
                            }
                        }

                        // let value:any = {}
                        // if (rewardList){
                        //     value = rewardList[i]
                        // }
                        // if (value && value !== '') {
                        //     userTotal1 += rv
                        // } else {
                        //     userTotal2 += rv
                        // }
                    }
                }
                userRewarded.value = userTotal1
                userRewardSurplus.value = userTotal2
            }
		}
		await fetchInvitedUsers()
	}
    const onUserRewardClick = async () => {
		if (activatedInviteCount.value>0){
            // let indexs:any = [];
            // for (let i = 1; i <= activatedInviteCount.value; i++) {
            //     indexs.push(i)
            // }

            if (canRewardIds.value.length>0){
                let isSuccess = true;
                const loadingInstance = ElLoading.service({
                    lock: true,
                    text: t('领取中')+'...',
                    background: 'rgba(0, 0, 0, 0.7)',
                })
                for (let i = 0; i < canRewardIds.value.length; i++) {
                    const element = canRewardIds.value[i];
                    let res:any = null
                    try {
                        res = await distributeRewardToWallet({
                            userId: userStore.userId,
                            rewardId:element
                        })
                    }catch (e) {
                        console.log(e)
                    }
                    if (res==null || res.success===false) {
                        isSuccess = false
                    }
                }
                loadingInstance.close()
                if (isSuccess) {
                    userRewarded.value = activatedInviteCount.value*20;
                    userRewardSurplus.value = 0;
                    ElMessage.success(t('领取成功'))
                }else{
                    ElMessage.error(t('领取失败'))
                }
            }


            // claimInviteReward( {
            //     userId: userStore.userId,
            //     strategyCode: 'INVITE_MEMBER_001',
            //     steps: indexs,
            //     amount: rewardAmount.value
            // }).then((res) => {
            //     debugger
            //     userRewarded.value = activatedInviteCount.value*20;
            //     userRewardSurplus.value = 0;
            //     ElMessage.success(t('领取成功'))
            // })

        }
	}
	// 复制邀请链接到剪贴板
	const copyInviteLink = async () => {
		if (!inviteLink.value) return

		copyLoading.value = true
		try {
			if (navigator.clipboard && window.isSecureContext) {
				// 使用现代 Clipboard API
				await navigator.clipboard.writeText(inviteLink.value)
				ElMessage.success(t('邀请链接已复制到剪贴板'))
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
					ElMessage.success(t('邀请链接已复制到剪贴板'))
				} else {
					ElMessage.error(t('复制失败，请手动复制'))
				}
			}
		} catch (error) {
			console.error('复制邀请链接失败:', error)
			ElMessage.error(t('复制失败，请手动复制'))
		} finally {
			copyLoading.value = false
		}
	}

	const visible = ref(false)

	const show = () => {
		visible.value = true
		// 显示模态框时获取被邀请用户列表
		loadData()
	}

	const hide = () => {
		visible.value = false
	}

	defineExpose({
		show, hide
	})
</script>


<style lang="css" scoped>
	.gift {
		position: relative;
		transform: translate(-50px, -80px);
	}

	.ipt {
		width: 100%;
		height: 54px;
		border-radius: 15px;
		border: 1px solid #393948;
		overflow: hidden;
	}

	::v-deep(.el-dialog) {
		background-color: #111120;
		border-radius: 25px;
		padding: 15px 30px 15px 30px;
	}

	::v-deep(.el-dialog__title) {
		font-size: 20px;
	}

	::v-deep(.el-dialog__close) {
		font-size: 24px;
	}

	::v-deep(.el-dialog__title),
	::v-deep(.el-dialog__body) {
		color: #FFF;
	}

	::v-deep(.el-form-item__label),
	::v-deep(.el-input__inner) {
		color: #ABAFBC;
	}

	::v-deep(.el-input__wrapper) {
		color: #ABAFBC;
		box-shadow: none;
	}


	::v-deep(.el-table) .el-table__header {
		background-color: rgba(255, 255, 255, 0.1);
		border-radius: 8px;
	}

	::v-deep(.el-table) td {
		background-color: transparent !important;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
		color: #FFF;
		font-size: 12px;
	}

	::v-deep(.el-progress-bar__outer) {
		background-color: #232331;
	}

	.invite-link-display {
		flex: 1;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		color: #FFFFFF;
		font-family: 'Courier New', monospace;
		font-size: 14px;
		font-weight: 500;
		background-color: rgba(40, 86, 250, 0.15);
		padding: 8px 12px;
		border-radius: 6px;
		border: 2px solid rgba(40, 86, 250, 0.4);
		cursor: pointer;
		transition: all 0.3s ease;
		line-height: 1.2;
		letter-spacing: 0.3px;
		text-shadow: 0 0 8px rgba(40, 86, 250, 0.3);
	}

	.invite-link-display:hover {
		background-color: rgba(40, 86, 250, 0.25);
		border-color: rgba(40, 86, 250, 0.7);
		box-shadow: 0 0 20px rgba(40, 86, 250, 0.3);
		transform: translateY(-1px);
	}
</style>
