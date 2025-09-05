<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-11 21:27:25
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\modal\vip-modal.vue
 *
-->
<template>
	<section>
		<el-dialog v-model="visible" :width="isMobile?'90%':'50%'" :before-close="hide">
			<div class="vip-box" style="">
				<div class="flex align-center">
					<img :src="vip" :height="162" alt="">
					<div class="title">
						<div class="flex flex-wrap " :class="isMobile?'flex-direction justify-center':''">
							<div class="open">{{t('开通会员')}}</div>
							<div class="">{{t('解锁更多功能')}}</div>
						</div>
						<div class="desc" v-if="!isMobile">
							<div class="flex">
								<img :src="vipPoint" :height="20" alt="">
								<span>{{t('无限次数使用Ai问诊，随时拥有私人医生')}}</span>
							</div>
							<div class="flex">
								<img :src="vipPoint" :height="20" alt="">
								<span>{{t('每日健康推送，让您随时监管自己的健康并提供专业的健康管理')}}</span>
							</div>
						</div>
					</div>
				</div>
				<div class="desc" v-if="isMobile">
					<div class="flex">
						<img :src="vipPoint" :height="20" alt="">
						<span>{{t('无限次数使用Ai问诊，随时拥有私人医生')}}</span>
					</div>
					<div class="flex">
						<img :src="vipPoint" :height="20" alt="">
						<span>{{t('每日健康推送，让您随时监管自己的健康并提供专业的健康管理')}}</span>
					</div>
				</div>
				<div style="width: 100%;overflow: auto;">
					<div class="vip-card ">
						<div :class="[item.id==selectVip.id?'active':'']"
							class="pointer vip-item  flex-direction justify-center align-center relative"
							v-for="(item,index) in vipPackages" :key="index" style="" @click="selectPackage(item)">
							<div class="tag" v-if="item.price&&item.data.tag">
								<span>{{getLanguage(item.data.tag)}}</span>
							</div>
							<div class="center flex-direction justify-center align-center">
								<div class="flex align-end ">
									<span class="trial">{{t('试用')}}</span>
									<div class="date">{{item.durationDays}}</div>
									<div class="day">{{t('天')}}</div>
								</div>
								<div class="price">
									<span>{{t('费用')}}：</span>
									<span>{{item.price}} HNA</span>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="flex justify-center">
					<!-- <div class="btn pointer" @click="handleConfirmVip">
						{{ selectVip.price }} HNA {{ t('确定开通') }}
					</div> -->
					<el-button class="b-btn" disabled
						v-if="isVip&&(selectVip.priceDifference==0||selectVip.priceDifference==null)" :loading="loading"
						round size="large" style="min-width: 300px;">
						{{t('升级会员')}}
					</el-button>
					<el-button class="b-btn" v-if="!isVip||(selectVip.priceDifference>0)" :loading="loading" round
						size="large" style="min-width: 300px;" @click="handleConfirmVip">
						{{ selectVip.priceDifference }} HNA {{isVip?t('升级会员'): t('确定开通') }}
					</el-button>
				</div>
			</div>

		</el-dialog>


		<!-- 二维码 -->
		<QrModal ref="QrModalRef" />
	</section>
</template>

<script setup lang="ts">
	import {
		sendTransaction,
	} from '@/utils/solanaService';
	import {
		sendMintTransaction
	} from '@/utils/solanaWallet';

	import vip from '@/assets/images/vip.png'
	import vipPoint from '@/assets/images/vip-point.png'

	import { ElMessage, ElLoading } from "element-plus";
	import { openWalletPay } from '@/utils/reown.js'
	import { getMembershipPackages, purchaseMembership, getSystemConfigs, getCurrentVipInfo } from "@/api/user";
	import { useUserStore } from "@/store/user";
	import { useI18nStore } from "@/store/i18n";
	import { useI18n } from "vue-i18n";
	import { nextTick, watch } from "vue";
	const userStore = useUserStore()
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	const isVip = ref(false)

	const QrModalRef = ref()
	const openQrModal = () => {
		QrModalRef.value.show()
	}
	const i18nStore = useI18nStore()
	const { t } = useI18n()

	// 监听语言切换
	watch(() => i18nStore.locale, (newValue) => {
		//刷新组件
		nextTick(() => {
			loadData()
		})
	})
	const visible = ref(false)
	const show = () => {
		visible.value = true
		loadData()
	}

	const hide = () => {
		visible.value = false
	}
	const loading = ref(false)
	// 处理确定开通按钮点击
	const handleConfirmVip = async () => {
		if (loading.value) return;
		loading.value = true;
		const loadingInstance = ref({})
		try {
			await purchaseMembership({
				userId: userStore.userId,
				packageId: selectVip.value.id,
				paymentMethod: "et dolore"
			}).then(async (ress) => {
				console.log(ress);
				if (ress.feeAmount > 0) {
					loadingInstance.value = ElLoading.service({
						lock: true,
						text: t('支付中'),
						background: 'rgba(0, 0, 0, 0.7)',
					})
					const wallet = {
						...payInfo.value,
						amount: ress.feeAmount,
					}
					const res = await sendMintTransaction(wallet);
					console.log(res);
					if (res.success) {
						ElMessage.success(t('支付成功'))
					} else {
						ElMessage.error(t('支付失败！'))
					}
					nextTick(() => {
						if (loadingInstance.value) loadingInstance.value.close()
					})
				} else {
					ElMessage.success(t('购买成功'))
				}
				setTimeout(() => {
					loading.value = false;
				}, 500)
				hide();
			})
		} catch (error) {
			console.log(error);
			ElMessage.error(t('购买失败'))
			//TODO handle the exception
			if (loadingInstance.value) loadingInstance.value.close()
			setTimeout(() => {
				loading.value = false;
			}, 500)
		}
	}
	const vipPackages = ref<any>([])
	const loadData = () => {
		getMembershipPackages(userStore.userId).then(res => {
			let datas = res.sort((a, b) => a.durationDays - b.durationDays);
			datas.map(item => {
				item.data = JSON.parse(item.description)
			})
			vipPackages.value = datas
			if (datas.length > 0) {
				selectVip.value = datas[0]
			}
		})
		getSystemConfigs(['ai.blockchain.spl.mint', 'ai.blockchain.operation.public.key']).then(res => {
			if (res) {
				payInfo.value.mint = res['ai.blockchain.spl.mint']
				payInfo.value.to = res['ai.blockchain.operation.public.key']
			}
		})
		isVip.value = false;
		getCurrentVipInfo(userStore.userId).then(res => {
			if (res) {
				isVip.value = true
				console.log(res);
			}
		})

	}

	const payInfo = ref<any>({
		mint: '',
		to: '',
	})
	const selectVip = ref<any>({})
	const selectPackage = (item : any) => {
		selectVip.value = item
	}
	onMounted(() => { })
	const getLanguage = (data : any) => {
		let v = ""
		let lang = i18nStore.locale
		switch (lang) {
			case "en_US":
				v = data.en_US
				break;
			case "zh_CN":
				v = data.zh_CN
				break;
			case "zh_TW":
				v = data.zh_TW
				break;
			default:
				break;
		}
		return v
	}
	defineExpose({
		show, hide
	})
</script>


<style lang="css" scoped>
	.vip-box {
		.title {
			font-size: 40px;
			margin-left: 20px;

			.open {
				color: #3DB8FF;
			}
		}

		.desc {
			line-height: 20px;
			font-size: 18px;

			div {
				margin: 20px 0;
			}
		}

		.vip-card {
			display: flex;
			width: fit-content;

			.vip-item {
				height: 153px;
				width: 200px;
				margin: 10px;
				background-image: url(../../assets/images/vip-card.png);
				line-height: 35px;
				border: 4px solid rgb(0, 160, 224, 0.2);
				border: 1px solid transparent;
				border-radius: 10px;
				box-sizing: border-box;
				position: relative;

				.tag {
					background-color: #0051FF;
					border-top-right-radius: 50px;
					border-bottom-right-radius: 50px;
					position: absolute;
					left: 0;
					top: 10px;
					height: 30px;
					line-height: 30px;
					font-size: 12px;
					padding: 0 20px 0 10px;

				}

				.center {
					margin-top: 30px;
				}

				.trial {
					font-size: 20px;
				}

				.date {
					font-size: 50px;
					line-height: 50px;
				}

				.day {
					font-size: 14px;
					margin-top: 2px;
					margin-left: 5px;
				}
			}

			.vip-item.active,
			.vip-item:hover {
				border: 1px solid #00A0E0;

			}
		}

		.btn {
			margin-top: 50px;
			background: #2856FA;
			border-radius: 100px;
			min-width: 200px;
			padding: 0 30px;
			font-size: 20px;
			height: 60px;
			line-height: 60px;
			text-align: center;
			transition: transform 0.3s ease;
		}

		.btn:hover {
			transform: scale(1.1);
		}
	}


	.b-title {
		font-size: 36px;
		font-weight: bold;
	}

	.b-title--style {
		background: -webkit-linear-gradient(#FFD3BC, #FFB590);
		-webkit-background-clip: text;
		color: transparent;
	}

	.b-card {
		width: 100%;
		height: 182px;
		border: 1px solid rgba(255, 183, 147, 0.1);
		box-shadow: 0px 1px 0px 0px rgba(255, 151, 98, 1) inset;
		border-radius: 20px;
		padding: 30px;
		box-sizing: border-box;
		background-image: url('@/assets/images/dashboard/bg002.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center center;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		text-align: justify;
	}

	.b-btn {
		background-color: #FFB590;
		color: #fff;
		background-image: linear-gradient(#2856FA, #183394);
		border: none;
		margin-top: 50px;
		font-size: 20px;
		height: 60px;
		line-height: 60px;
		transition: transform 0.3s ease;
	}

	.b-btn:hover {
		transform: scale(1.05);
	}

	::v-deep(.el-dialog) {
		background-color: #111120;
		border-radius: 25px;
		padding: 15px 30px 50px 30px;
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

	::v-deep(.el-checkbox__label) {
		color: #ABAFBC;
	}
</style>