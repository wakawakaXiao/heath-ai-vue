<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 23:26:06
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\dashboard\record.vue
 *
-->
<template>
	<section>
		<div>
			<div class="text-white flex-row justify-between align-center" style="padding: 0 20px; height: 80px;">
				<div style="position: relative;">
					<el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
						style="width: 80px; height: 80px;"></el-avatar>
					<!-- <div style="position: absolute; top: -10px; right: -6px;transform: rotate(45deg);">
						<img src="@/assets/images/dashboard/img01.png" :width="24" :height="20" alt="">
					</div> -->
				</div>
				<div class="flex-direction flex-1" style="margin:auto 20px;">
					<div v-if="isMobile" class="flex align-center pointer" @click.stop="handleOpenUser">
						<div style="font-size: 20px;margin-right: 10px;">{{ patientProfile?.name || t('未设置姓名') }}</div>
						<img :src="arraw" alt="" :height="8"
							:style="{transform: `rotate(${!userVisible?0:180}deg)`,transition:'0.5s  '}"
							class="arraw pointer">
					</div>
					<div v-else class="flex align-center pointer relative" @click.stop="userVisible=!userVisible">
						<div style="font-size: 20px;margin-right: 10px;">{{ patientProfile?.name || t('未设置姓名') }}
						</div>
						<img :src="arraw" alt="" :height="8"
							:style="{transform: `rotate(${!userVisible?0:180}deg)`,transition:'0.5s  '}"
							class="arraw pointer">
						<div v-if="userVisible"
							style="position: absolute;z-index: 10;; top: 50px;width: 1200px;">
							<div
								style="border-radius: 15px; padding: 20px; border: 1px solid #2D6C9D;background-color: rgba(7, 13, 50, 0.33);backdrop-filter:  blur(5px);">
								<div class="flex align-center w-full" :class="isMobile?'flex-direction':''">
									<!-- 数值 -->
									<div class="flex-sub flex"
										style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
										<div class="flex-sub flex flex-direction align-center justify-around"
											style="border-left: 1px solid #232331;">
											<div style="font-size: 16px; color: #989AA9; ">{{ t('身高') }}</div>
											<div style="font-size: 18px; color: #F8FBFB;">
												{{ patientProfile?.heightCm || '--' }}
												{{ t('cm') }}
											</div>
										</div>
									</div>

									<div class="flex-sub flex"
										style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
										<div class="flex-sub flex flex-direction align-center justify-around"
											style="border-left: 1px solid #232331;">
											<div style="font-size: 16px; color: #989AA9; ">{{ t('体重') }}</div>
											<div style="font-size: 18px; color: #F8FBFB;">
												{{ patientProfile?.weightKg || '--' }}
												{{ t('kg') }}
											</div>
										</div>
									</div>

									<div class="flex-sub flex"
										style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
										<div class="flex-sub flex flex-direction align-center justify-around"
											style="border-left: 1px solid #232331;">
											<div style="font-size: 16px; color: #989AA9; ">{{ t('年龄') }}</div>
											<div style="font-size: 18px; color: #F8FBFB;">
												{{ patientProfile?.age || '--' }}
												{{ t('岁') }}
											</div>
										</div>
									</div>

									<div class="flex-sub flex"
										style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
										<div class="flex-sub flex flex-direction align-center justify-around"
											style="border-left: 1px solid #232331;">
											<div style="font-size: 16px; color: #989AA9; ">{{ t('是否有基础病') }}</div>
											<div style="font-size: 18px; color: #F8FBFB;">
												{{ patientProfile?.hasUnderlyingDisease === '1' ? t('是') : t('no') }}
											</div>
										</div>
									</div>

									<div class="flex-sub flex"
										style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
										<div class="flex-sub flex flex-direction align-center justify-around"
											style="border-left: 1px solid #232331;">
											<div style="font-size: 16px; color: #989AA9; ">{{ t('基础病') }}</div>
											<div style="font-size: 18px; color: #F8FBFB;">
												{{ patientProfile?.underlyingDisease || t('无') }}
											</div>
										</div>
									</div>

									<div class="flex-sub flex"
										style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
										<div class="flex-sub flex flex-direction align-center justify-around"
											style="border-left: 1px solid #232331;">
											<div style="font-size: 16px; color: #989AA9; ">{{ t('其他描述') }}</div>
											<div style="font-size: 18px; color: #F8FBFB;">
												{{ patientProfile?.otherDescription || t('无') }}
											</div>
										</div>
									</div>
								</div>
								<div class="flex justify-center">
									<el-button style="border:1px solid #0090FF;color: #0090FF;" round size="large"
										type="plain" @click="openRecordModal">{{t('编辑资料')}}</el-button>
								</div>
							</div>
						</div>
					</div>
					<div style="margin-top: 6px;">
						<img v-if="vipInfo?.durationDays" :src="iconMap[i18nStore.locale+'_'+vipInfo?.durationDays]"
							:height="30" alt="">
					</div>
				</div>
				<VipIcon class="userVip pointer" v-if="isMobile" @click="openVipModal" />
			</div>
			<el-dialog v-if="isMobile" v-model="userVisible" :show-close="false" top="15vh"
				:width="isMobile?'90%':'50%'">
				<div style="background-color: #111120; border-radius: 15px; padding: 20px; border: 1px solid #555;">
					<div class="flex align-center w-full " :class="isMobile?'flex-direction':''">
						<!-- 数值 -->
						<div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
							<div class="flex-sub flex flex-direction align-center justify-around"
								style="border-left: 1px solid #232331;">
								<div style="font-size: 16px; color: #989AA9; ">{{ t('身高') }}</div>
								<div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.heightCm || '--' }}
									{{ t('cm') }}
								</div>
							</div>
						</div>

						<div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
							<div class="flex-sub flex flex-direction align-center justify-around"
								style="border-left: 1px solid #232331;">
								<div style="font-size: 16px; color: #989AA9; ">{{ t('体重') }}</div>
								<div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.weightKg || '--' }}
									{{ t('kg') }}
								</div>
							</div>
						</div>

						<div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
							<div class="flex-sub flex flex-direction align-center justify-around"
								style="border-left: 1px solid #232331;">
								<div style="font-size: 16px; color: #989AA9; ">{{ t('年龄') }}</div>
								<div style="font-size: 18px; color: #F8FBFB;">{{ patientProfile?.age || '--' }}
									{{ t('岁') }}
								</div>
							</div>
						</div>

						<div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
							<div class="flex-sub flex flex-direction align-center justify-around"
								style="border-left: 1px solid #232331;">
								<div style="font-size: 16px; color: #989AA9; ">{{ t('是否有基础病') }}</div>
								<div style="font-size: 18px; color: #F8FBFB;">
									{{ patientProfile?.hasUnderlyingDisease === '1' ? t('是') : t('no') }}
								</div>
							</div>
						</div>

						<div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
							<div class="flex-sub flex flex-direction align-center justify-around"
								style="border-left: 1px solid #232331;">
								<div style="font-size: 16px; color: #989AA9; ">{{ t('基础病') }}</div>
								<div style="font-size: 18px; color: #F8FBFB;">
									{{ patientProfile?.underlyingDisease || t('无') }}
								</div>
							</div>
						</div>

						<div class="flex-sub flex" style="height: 100%; padding: 20px 0; box-sizing: border-box; ">
							<div class="flex-sub flex flex-direction align-center justify-around"
								style="border-left: 1px solid #232331;">
								<div style="font-size: 16px; color: #989AA9; ">{{ t('其他描述') }}</div>
								<div style="font-size: 18px; color: #F8FBFB;">
									{{ patientProfile?.otherDescription || t('无') }}
								</div>
							</div>
						</div>
					</div>
					<div class="flex justify-center">
						<el-button style="border:1px solid #0090FF;color: #0090FF;" round size="large" type="plain"
							@click="openRecordModal">{{t('编辑资料')}}</el-button>
					</div>
				</div>
			</el-dialog>
			<!-- 开通vip -->
			<Vip-modal ref="VipModalRef" />
			<!-- 弹窗 -->
			<RecordModal ref="RecordModalRef" @profile-updated="loadPatientProfile" />
		</div>
	</section>

</template>

<script setup lang="ts">
	import { ref, computed, onMounted, watch } from 'vue'
	import { ElMessage } from 'element-plus'
	import { getPatientProfile } from '@/api/medical.js'
	import { useUserStore } from '@/store/user.js'
	import { getCurrentVipInfo } from "@/api/user";
	import { useI18n } from 'vue-i18n'
	const { t } = useI18n()

	import { useI18nStore } from "@/store/i18n";
	const i18nStore = useI18nStore()

	const getImageUrl = (path) => {
		return new URL(`@/assets/images/${path}.png`, import.meta.url).href;
	}
	import en_US_3 from '@/assets/images/dashboard/en_US_3.png'
	import en_US_7 from '@/assets/images/dashboard/en_US_7.png'
	import en_US_30 from '@/assets/images/dashboard/en_US_30.png'
	import en_US_365 from '@/assets/images/dashboard/en_US_365.png'

	import zh_TW_3 from '@/assets/images/dashboard/zh_TW_3.png'
	import zh_TW_7 from '@/assets/images/dashboard/zh_TW_7.png'
	import zh_TW_30 from '@/assets/images/dashboard/zh_TW_30.png'
	import zh_TW_365 from '@/assets/images/dashboard/zh_TW_365.png'

	const iconMap = {
		en_US_3, en_US_7, en_US_30, en_US_365, zh_TW_3, zh_TW_7, zh_TW_30, zh_TW_365
	};
	import arraw from '@/assets/images/dashboard/arraw.png'
	const userVisible = ref(false)

	const userStore = useUserStore()

	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})

	const RecordModalRef = ref()
	const patientProfile = ref<any>(null)
	const loading = ref(false)
	const VipModalRef = ref()
	const vipInfo = ref<any>({
		durationDays: ''
	})
	const openVipModal = () => {
		VipModalRef.value.show()
	}
	const handleOpenUser = () => {
		userVisible.value = true
	}

	// 获取患者档案
	const loadPatientProfile = async () => {
		if (!userStore.userId) {
			console.warn('用户未登录，无法获取档案')
			return
		}

		try {
			loading.value = true
			// console.log('开始获取患者档案，用户ID:', userStore.userId)

			const data = await getPatientProfile(userStore.userId)
			// console.log('API返回的原始数据:', data)

			// 检查数据是否为空或undefined
			if (data && Object.keys(data).length > 0) {
				patientProfile.value = data
				// console.log('设置患者档案数据成功:', patientProfile.value)
			} else {
				// console.log('API返回空数据，设置为null')
				patientProfile.value = null
			}
		} catch (error) {
			console.error('获取患者档案失败:', error)
			// 如果档案不存在，设置为null
			patientProfile.value = null
		} finally {
			loading.value = false
		}
	}
	const searchVipInfo = () => {
		getCurrentVipInfo(userStore.userId).then(res => {
            debugger
			if (res) {
				vipInfo.value = res
			}
		}).catch(error => {
			console.error('获取会员信息失败:', error)
		})
	}

	const openRecordModal = () => {
		userVisible.value = false;
		if (!userStore.userId) {
			ElMessage.warning('请先登录')
			return
		}

		// 确保使用正确的用户ID，而不是档案数据中可能错误的userId
		const profileDataToSend = patientProfile.value ? {
			...patientProfile.value,
			userId: userStore.userId  // 强制使用当前登录用户的ID
		} : null

		// 传递修正后的档案数据到弹窗
		RecordModalRef.value.show(profileDataToSend)
	}

	// 组件挂载时获取档案
	onMounted(() => {
		loadPatientProfile()
		searchVipInfo();
	})
	const main = document.getElementById('main')
	main?.addEventListener('click', function () {
		userVisible.value = false;
	});

	// 监听用户登录状态变化
	watch(() => userStore.userId, (newUserId) => {
		if (newUserId) {
			loadPatientProfile()
			searchVipInfo();
		} else {
			patientProfile.value = null
			vipInfo.value = {}
		}
	})
</script>


<style lang="css" scoped>
	::v-deep(.ex-button) {
		background: rgba(40, 86, 250, 1);
		border: none;
		color: #FFF;
	}

	.el-popper {
		padding: 0 !important;
		background-color: red !important;

		.el-popover__title {
			display: none;
		}
	}

	::v-deep(.el-popper) {
		padding: 0 !important;
		background-color: red !important;

		.el-popover__title {
			display: none;
		}
	}
</style>
