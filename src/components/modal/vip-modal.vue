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
		<div v-if="isMobile" :class="['cu-modal', visible ? 'show' : '' ]" style="width: 90%; margin: 0 auto;">
			<div class="cu-dialog" style="background-color: #111120;">

				<div style="text-align: right; padding: 20px;" @click="hide">
					<el-icon :size="32">
						<Close />
					</el-icon>
				</div>

				<div class="" style="padding: 0 50px 0 50px;">
					<div class="b-title b-title--style" style="margin-bottom: 30px;">
						{{ t('开通会员解锁，更多功能') }}
					</div>

					<el-row style="margin-bottom: 50px;">
						<el-col v-for="i in 3" :span="24" style="margin-bottom: 20px;">
							<div class="b-card" style="">
								<div class="b-title--style" style="font-size: 24px;">{{t('特色')}}</div>

								<div style="font-size: 28px; color: #FFF;">每日站内健康保养推送</div>

								<div style="font-size: 18px; color: #989AA9;">一点详细描述一行或者两行一点详细描述一行或者两行，</div>
							</div>
						</el-col>
					</el-row>

					<div class="flex align-center" style="width: 100%; margin-bottom: 50px;">
						<div style="font-size: 32px; margin-right: 20px;">{{t('开通会员')}}</div>

						<div style="font-size: 60px; color: #FF9A67; font-weight: bold;">100</div>

						<div style="font-size: 36px; color: #989AA9; margin-left: 8px;">HN币</div>
					</div>


					<div class="flex justify-center" style="width: 100%; padding-bottom: 30px;">
						<el-button class="b-btn" size="large"
							style="width: 75%; height: 72px; border-radius: 50px; font-size: 28px;"
							@click="handleConfirmVip">
							{{ t('确定开通') }}
						</el-button>
					</div>
				</div>
			</div>
		</div>


		<el-dialog v-else v-model="visible" :before-close="hide">

			<div class="flex flex-direction align-center justify-between" style="">

				<div class="b-title b-title--style" style="margin-bottom: 50px;">{{ t('开通会员解锁，更多功能') }}</div>


				<el-row :gutter="30" style="margin-bottom: 50px;">
					<el-col v-for="(item,index) in vipPackages" :span="8">
						<div class="b-card" style="" @click="selectPackage(item)">
							<div class="b-title--style" style="font-size: 14px;">{{t('特色')}}</div>
							<div style="font-size: 18px; color: #FFF;">{{getLanguage(item.data.title)}}</div>
							<div style="font-size: 12px; color: #989AA9;">{{getLanguage(item.data.desc)}}</div>
						</div>
					</el-col>
				</el-row>


				<div class="flex align-center" style="width: 100%; margin-bottom: 50px;">
					<div style="font-size: 16px; margin-right: 20px;">{{t('开通会员')}}</div>

					<div style="font-size: 40px; color: #FF9A67; font-weight: bold;">{{ selectVip.price }}</div>

					<div style="font-size: 14px; color: #989AA9; margin-left: 8px;">HN币</div>
				</div>
			</div>

			<template #footer>
				<div class="flex justify-center" style="width: 100%;">
					<el-button class="b-btn" round size="large" style="width: 300px;" @click="handleConfirmVip">
						{{ t('确定开通') }}
					</el-button>
				</div>
			</template>
		</el-dialog>


		<!-- 二维码 -->
		<QrModal ref="QrModalRef" />
	</section>
</template>

<script setup lang="ts">
	import {
		sendTransaction,
	} from '@/utils/solanaService';
	import { ElMessage, ElLoading } from "element-plus";
	import { openWalletPay } from '@/utils/reown.js'
	import { getMembershipPackages, purchaseMembership, getSystemConfigs} from "@/api/user";
	import { useUserStore } from "@/store/user";
	import { useI18nStore } from "@/store/i18n";
	import { useI18n } from "vue-i18n";
	import { nextTick, watch } from "vue";
	const userStore = useUserStore()
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})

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

	// 处理确定开通按钮点击
	const handleConfirmVip = async () => {
		purchaseMembership({
			userId: userStore.userId,
			packageId: selectVip.value.id,
			paymentMethod: "et dolore"
		}).then(async (ress) => {
			console.log(ress);
			const loadingInstance = ElLoading.service({
				lock: true,
				text: t('支付中'),
				background: 'rgba(0, 0, 0, 0.7)',
			})
			const wallet = {
				...payInfo.value,
				// mint: '4fW6pwYN7KY5qst6JNjTfepo5tQMMx74S8HDemhFrmbJ',
				// to: 'J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ',
				amount: selectVip.value.price,
			}
			const res = await sendTransaction(wallet);
			console.log(res);
			if (res.success) {
				ElMessage.success(t('支付成功'))
			} else {
				ElMessage.error(t('支付失败！'))
			}
			nextTick(() => {
				// Loading should be closed asynchronously
				loadingInstance.close()
			})
			hide();
			// QrModalRef.value.show()
		})

		return

		// 先不打开Reown对话框
		// try {
		//     await openWalletPay()
		//     hide()
		// } catch (error) {
		//     console.error('❌ 打开钱包支付失败:', error)
		// }
	}
	const vipPackages = ref<any>([])
	const loadData = () => {
		getMembershipPackages(userStore.userId).then(res => {
			let datas = res
			datas.map(item => {
				item.data = JSON.parse(item.description)
			})
			vipPackages.value = datas
			if (datas.length > 0) {
				selectVip.value = datas[0]
			}
		})
		getSystemConfigs(['ai.blockchain.spl.mint','ai.blockchain.operation.public.key']).then(res => {
			if(res){
				payInfo.value.mint=res['ai.blockchain.spl.mint']
				payInfo.value.to=res['ai.blockchain.operation.public.key']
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
	const buyVIP = () => {

	}
	onMounted(() => {

	})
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
		color: #4F1E12;
		background-image: linear-gradient(#FFD3BC, #FF9A67);
		border-color: 1px solid #FF9A67;
		height: 48px;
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