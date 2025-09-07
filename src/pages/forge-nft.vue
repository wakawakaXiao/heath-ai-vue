<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-27 00:35:05
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\pages\forge-nft.vue
 *
-->
<template>
	<section style="width: 100%; height: 100%; margin-top: 80px;">

		<div v-if="isMobile" class=" flex flex-direction text-white"
			style="width: 90%; height: 100%; margin: 0 auto; padding: 40px 0; box-sizing: border-box; position: relative;">

			<div
				style="font-size: 74px; font-weight: bold; width: 650px; padding-top: 0px; width: 100%; display: flex; flex-direction: column; align-items: center;">
				<div class="flex animation-a" style="opacity: 0">
					<div>{{ t('NFT铸造') }}</div>
				</div>

				<div class="animation-c"
					style="opacity: 0; text-align: center; color: rgba(152, 154, 169, 1); font-size: 24px; font-weight: normal; margin-bottom: 40px; width: 400px;">
					{{ t('nft铸造将在Health N 用于我们官方获得一些权益并为您带来更多价值') }}
				</div>


				<div class="cost" style="width: 60%; height: 120px; background-size: 100% 100%;">
					<div style="font-size: 28px; color: #6AB9FF; flex-shrink: 0;">{{ t('拥有NFT') }}:</div>
					<div style="flex: 1; display: flex;align-items: center; justify-content: center;">
						<span class="font-headlineA" style="font-size: 72px;">{{ nfts.length || 0 }}</span>
						<span style="font-size: 20px; padding-top: 20px;">({{t('个')}})</span>
					</div>
				</div>

				<!-- <img src="@/assets/images/forge/bg002.png"  alt="" style="height: 415px; position: absolute; top: 0; right: 0;"> -->
			</div>


			<div
				style="color: rgba(152, 154, 169, 1); font-weight: normal; line-height: 40px; margin-top: 20px; width: 100%;">
				<div class="btn-wrapper" style="height: auto;">
					<div :class="['btn-item', active == 1 ? 'btn-active' : '']"
						style="font-size: 24px; padding: 10px 0;" @click="switchButton(1)">{{ t('铸造NFT') }}
					</div>
					<div :class="['btn-item', active == 2 ? 'btn-active' : '']"
						style="font-size: 24px; padding: 10px 0;" @click="switchButton(2)">{{ t('我的NFT') }}
					</div>
				</div>
			</div>


			<div v-if="active ==1"
				style="width: 100%; height: auto; color: #FFF; display: flex; flex-direction: column; margin: 0 auto; padding-bottom: 140px;">

				<div
					style="width: 100%; height: 100%; background-color: #05194b; display: flex; align-items: center; padding: 20px; box-sizing: border-box; margin-bottom: 30px;">
					<div style="margin-right: 30px;">
						<el-card class="upload-view" @click="uploadImageClick" v-loading="uploading"
							style="background: #5D95FF;border-radius: 10px; margin-bottom: 30px; display: flex; flex-direction: column; align-items: center;overflow: clip;">
                            <div style="width: 200px;height: 260px;">
                                <input type="file" id="file" ref="inputFileRef" style="display: none;" accept="image/*"
                                    @change="handleImageChange">
                                <div v-if="nftImageUrl==null||nftImageUrl==''"
                                    style="width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; flex-direction: column; box-sizing: border-box; padding: 20px; box-sizing: border-box;">
                                    <div style="flex: 1.5; display: flex; align-items: center;">
                                        <el-icon :size="68">
                                            <Picture />
                                        </el-icon>
                                    </div>
                                    <div style="flex: 1;">
                                        <div style="font-size: 22px;">{{t('上传图片')}}</div>
                                        <div style="font-size: 16px; color: #eee;">{{t('图片可被压缩')}}</div>
                                    </div>
                                </div>
                                <div v-else style="width: 100%;height: 100%;position: relative;">
                                    <img :src="nftImageUrl" width="100%" height="100%">
                                    <el-button type="danger" :icon="Close" circle
                                        style="position: absolute;top: 10px;right: 10px;"
                                        @click.stop="removeImage"></el-button>
                                </div>
                            </div>
						</el-card>
					</div>


					<div style="flex: 1; height: 100%;">
						<div class="nft-input-left">
							<span>{{t('NFT名称')}}:</span>
							<el-input class="input-view" v-model="nftName" :placeholder="t('请填写NFT名称')"></el-input>
						</div>
						<div class="nft-input-left">
							<span>{{t('NFT描述(30字以内):')}}</span>
							<el-input class="input-view" type="textarea" v-model="nftDescription"
								:show-word-limit="true" maxlength="30" :placeholder="t('请填写NFT描述')"
								:autosize="{ minRows: 2, maxRows: 4 }"></el-input>
						</div>
					</div>
				</div>


				<div style="width: 100%;">
					<div
						style="width: 100%; height: auto; background-color: #05194b; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-around;">
						<div style="font-size: 24px; margin-bottom: 30px;">{{t('您将获得')}}</div>

						<div
							style="width: 100%; height: 74px; background-color: #0D3E71; border-radius: 10px; display: flex; justify-content: space-between; align-items: center; padding: 0 20px; box-sizing: border-box; margin-bottom: 50px;">
							<div style="font-size: 20px;">{{t('预估gas费用')}}</div>
							<div style="font-size: 36px;">$0.02
								<span style="font-size: 14px;">SOL</span>
							</div>

							<el-button @click="onInviteModal"
								style="width: 168px; height: 40px; background-color: #5D95FF; color: #FFF; font-size: 18px; border: none;">
								{{t('减免gas费用')}}
								<el-popover effect="light" placement="bottom-end" :width="220">
									<template #reference>
										<img src="@/assets/images/icon-avtivity.png" :height="24" alt=""
											style="margin-left: 10px;">
									</template>
									<div>
										<div style="font-size: 20px; color: #0296ff; margin-bottom: 10px;">{{t('如何减免')}}
										</div>
										<div style="font-size: 14px; ">
											{{ t('邀请一人并铸造NFT会减免铸造NFT手续费。') }}
										</div>
									</div>
								</el-popover>
							</el-button>
						</div>

						<div>
							<el-button
								style="width: 100%; height: 60px; background-image: linear-gradient( 180deg, #029AFF 0%, #0B3CFF 100%);; color: #FFF; font-size: 26px; border-radius: 30px; border: none;"
								@click="visible = false">
								{{t('立即铸造')}}
							</el-button>
						</div>
					</div>

					<div
						style="width: 100%; background-color: #05194b; font-size: 20px; padding: 20px; box-sizing: border-box;">
						<div style="font-size: 24px;">说明</div>
						<ol>
							<li>{{t('本次 NFT 铸造基于 Solana 公链，上链后永久记录，不可修改。')}}</li>
							<li>{{t('首次铸造完成任务可享 Gas 费用减免。')}}</li>
							<li>{{t('NFT 与当前钱包地址绑定，请确认账户安全。')}}</li>
						</ol>
					</div>
				</div>
			</div>


			<!-- 我的NFT -->
			<div v-else style="width: 100%;  color: #FFF; margin: 0 auto; padding-bottom: 140px;">
				<el-row>
					<el-col v-for="(nft,i) in nfts" :key="i" :span="24" style="margin-bottom: 20px;">
						<div class="item" @click="pushNftInfoWeb(nft)">
							<img :src="nft.nftImageUrl || defImage" alt=""
								style="flex-grow: 1;margin-right: 20px;width: 66px;height: 66px;border-radius: 8px;">
							<div style="overflow: hidden;">
								<span style="word-break: break-all;">{{nft.mintAddress}}</span>
								<el-button type="text">
									<el-icon class="el-icon--right" style="font-size: 24px;">
										<ArrowRight />
									</el-icon>
								</el-button>
							</div>
						</div>
					</el-col>
				</el-row>
			</div>
		</div>

		<div v-else class=" flex flex-direction text-white"
			style="width: 1300px; height: 100%; margin: 0 auto; padding: 40px 0; box-sizing: border-box; position: relative;">

			<div style="font-size: 62px; font-weight: bold; width: 650px; padding-top: 0px; width: 100%;">
				<div class="flex animation-a" style="opacity: 0">
					<div>{{ t('NFT铸造') }}</div>
				</div>

				<div class="animation-c"
					style="opacity: 0; color: rgba(152, 154, 169, 1); font-size: 18px; font-weight: normal; margin-bottom: 40px; width: 400px;">
					{{ t('nft铸造将在Health N 用于我们官方获得一些权益并为您带来更多价值') }}
				</div>


				<div class="cost">
					<div style="font-size: 22px; color: #6AB9FF; flex-shrink: 0;">{{ t('拥有NFT') }}:</div>
					<div style="flex: 1; display: flex;align-items: center; justify-content: center;">
						<span class="font-headlineA"
							style="font-size: 60px; margin-right: 10px;">{{ nfts.length || 0 }}</span>
						<span style="font-size: 20px; padding-top: 20px;">({{t('个')}})</span>
					</div>
				</div>

				<img src="@/assets/images/forge/bg002.png" alt=""
					style="height: 415px; position: absolute; top: 0; right: 0;">
			</div>


			<div
				style="color: rgba(152, 154, 169, 1); font-weight: normal; line-height: 40px; margin: 120px 0 40px 0; width: 100%;">
				<div class="btn-wrapper">
					<div :class="['btn-item', active == 1 ? 'btn-active' : '']" @click="switchButton(1)">
						{{ t('铸造NFT') }}
					</div>
					<div :class="['btn-item', active == 2 ? 'btn-active' : '']" @click="switchButton(2)">
						{{ t('我的NFT') }}
					</div>
				</div>
			</div>


			<!-- 铸造NFT -->
			<div v-if="active == 1"
				style="width: 1300px; height: 544px; color: #FFF; display: flex; margin: 0 auto; padding-bottom: 140px;">
				<div
					style="width: 396px; height: 100%; background-color: #05194b; display: flex; flex-direction: column; align-items: center; padding: 30px; box-sizing: border-box;">
					<div class="nft-input-left">
						<span>{{t('NFT名称')}}:</span>
						<el-input class="input-view" v-model="nftName" :placeholder="t('请填写NFT名称')"></el-input>
					</div>
					<div class="nft-input-left">
						<span>{{t('NFT描述(30字以内)')}}:</span>
						<el-input class="input-view" type="textarea" v-model="nftDescription" :show-word-limit="true"
							maxlength="30" :placeholder="t('请填写NFT描述')"></el-input>
					</div>

					<el-card class="upload-view" v-loading="uploading" @click="uploadImageClick"
						body-class="upload-view-body"
						style="background: #5D95FF; border-radius: 10px; display: flex; flex-direction: column; align-items: center; overflow: clip;">
						<div style="width: 354px;height: 223px;">
                            <input type="file" id="file" ref="inputFileRef" style="display: none;" accept="image/*"
                                   @change="handleImageChange">
                            <div v-if="!nftImageUrl || nftImageUrl==''"
                                 style="width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; flex-direction: row;">
                                <div style="display: flex; align-items: center;margin-right: 20px;">
                                    <el-icon :size="68">
                                        <Picture />
                                    </el-icon>
                                </div>
                                <div>
                                    <div style="font-size: 22px;">{{t('上传图片')}}</div>
                                    <div style="font-size: 16px; color: #eee;">{{t('图片可被压缩' +
                                        '')}}</div>
                                </div>
                            </div>
                            <div v-else style="width: 100%;height: 100%;position: relative;">
                                <img :src="nftImageUrl" width="100%" height="100%">
                                <el-button type="danger" :icon="Close" circle
                                           style="position: absolute;top: 10px;right: 10px;" @click.stop="removeImage"></el-button>
                            </div>
                        </div>
					</el-card>
				</div>


				<div style="flex: 1; margin-left: 20px; text-align: left;">
					<div
						style="width: 849px; height: 367px; background-color: #05194b; margin-bottom: 20px; padding: 20px; box-sizing: border-box; display: flex; flex-direction: column; justify-content: space-around;">
						<div style="font-size: 28px;">{{t('您将获得')}}</div>
						<div class="nft-input">
							<div style="font-size: 20px;">{{t('预估gas费用')}}</div>
							<div style="font-size: 36px;">$0.02
								<span style="font-size: 14px;">SOL</span>
							</div>

							<el-button @click="onInviteModal"
								style="width: 168px; height: 40px; background-color: #5D95FF; color: #FFF; font-size: 18px; border: none;">
								{{t('减免gas费用')}}
								<el-popover effect="light" placement="bottom-end" :width="220">
									<template #reference>
										<img src="@/assets/images/icon-avtivity.png" :height="24" alt=""
											style="margin-left: 10px;">
									</template>
									<div>
										<div style="font-size: 20px; color: #0296ff; margin-bottom: 10px;">{{t('如何减免')}}
										</div>
										<div style="font-size: 14px; ">
											{{ t('邀请一人并铸造NFT会减免铸造NFT手续费。') }}
										</div>
									</div>
								</el-popover>
							</el-button>
						</div>

						<div>
							<el-button
								style="width: 100%; height: 60px; background-image: linear-gradient( 180deg, #029AFF 0%, #0B3CFF 100%);; color: #FFF; font-size: 26px; border-radius: 30px; border: none;"
								@click="onSubmit">
								{{t('立即铸造')}}
							</el-button>
						</div>
					</div>

					<div
						style="width: 849px; height: 153px; background-color: #05194b; font-size: 16px; padding: 20px; box-sizing: border-box;">
						<div style="font-size: 18px;">{{ t('说明') }}</div>
						<ol>
							<li>{{t('本次 NFT 铸造基于 Solana 公链，上链后永久记录，不可修改。')}}</li>
							<li>{{t('首次铸造完成任务可享 Gas 费用减免。')}}</li>
							<li>{{t('NFT 与当前钱包地址绑定，请确认账户安全。')}}</li>
						</ol>
					</div>
				</div>
			</div>


			<!-- 我的NFT -->
			<div v-else style="width: 1300px;  color: #FFF; margin: 0 auto; padding-bottom: 140px;">
				<el-row :gutter="20">
					<el-col v-for="(nft,i) in nfts" :key="i" :span="12" style="margin-bottom: 20px;">
						<div class="item" @click="pushNftInfoWeb(nft)">
							<img :src="nft.nftImageUrl || defImage" alt=""
								style="margin-right: 20px;width: 66px;height: 66px;border-radius: 8px;">
							<div style="overflow: hidden;">
								<span style="word-break: break-all;">{{nft.mintAddress}}</span>
								<el-button type="text">
									<el-icon class="el-icon--right" style="font-size: 24px;">
										<ArrowRight />
									</el-icon>
								</el-button>
							</div>
						</div>
					</el-col>
				</el-row>
			</div>
		</div>
		
		<!-- 邀请弹窗 -->
		<InviteModal ref="InviteModalRef" />
	</section>
</template>

<script setup lang="ts">
	import {
		sendSOLTransaction,
	} from '@/utils/solanaWallet';
	import { requestCreateNFT, requestTransferNFT, requestGetTransactionStatus } from '@/utils/metaplex.js'
	import { getOperationalWalletAddress, getSystemWalletKeyPair, getSystemWalletKeyPairByConfig } from '@/config/metaplex.js'
	import { ElLoading, ElMessage } from 'element-plus'
	import { useI18n } from "vue-i18n";
	import { getInvitedUsers, getSystemConfigs, uploadImage } from "@/api/user";
	import { Close, Picture, PictureFilled } from "@element-plus/icons-vue";
	import { useUserStore } from "@/store/user";
    import {getAllStrategys, nftRegistration, nftRegistrationFinish, registerActivity} from "@/api/activity";
	import { ref } from "vue";
	import { getUserNftNints, saveNftMint } from "@/api/solana";
	import defImage from '@/assets/images/forge002.png'
	const { t } = useI18n()
	const userStore = useUserStore()

	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	const inputFileRef = ref<HTMLElement | null>(null)

	const active = ref(1)
	const switchButton = (index : number) => {
		active.value = index
	}

	const visible = ref(false)
	const uploading = ref(false) // 是否正在上传中
	const isLoading = ref(false)

	const show = () => {
		visible.value = true
	}
const InviteModalRef = ref()
const onInviteModal = ()=> {
    InviteModalRef.value.show()
}

	// 定义emit
	const emit = defineEmits(['close'])

	const hide = () => {
		visible.value = false
		// 触发close事件
		emit('close')
	}

	// const formData = reactive({
	//     name: 'HealthN AI 诊断报告',
	//     description: '基于人工智能的健康诊断报告 NFT，记录您的健康数据和诊断结果',
	//     imageUrl: 'https://images.pexels.com/photos/7567436/pexels-photo-7567436.jpeg',
	//     attributes: '',
	// })

	const rules = ref({
		name: { required: true, message: '', trigger: 'blur' },
		description: { required: true, message: '', trigger: 'blur' },
		imageUrl: { required: true, message: '', trigger: 'blur' },
		attributes: { required: false, message: '', trigger: 'blur' },
	})

	const uploadImageClick = () => {
		inputFileRef.value?.click()
	}
	const nftName = ref<any>('')
	const nftImageUrl = ref<any>('')
	// const nftImageUrl = ref<any>('https://pro.healthn.ai/ruoyi/2025/09/02/772716c3437547f2b0f17aef3cb8f30f.jpeg')
	const nftDescription = ref<any>('')

	const handleImageChange = (e : any) => {
		let img = e.target.files[0]
		if (!img) {
			return
		}
		uploading.value = true
		uploadImage(img).then(res => {
			uploading.value = false
			nftImageUrl.value = res
		}).catch(err => {
			uploading.value = false
			ElMessage.error(err.message)
		})
	}
    const checkCreateNFT = () => {
        if (!nftImageUrl.value || nftImageUrl.value === '') {
            ElMessage.error(t('请上传NFT图片'))
            return false
        }
        if (!nftName.value || nftName.value === '') {
            ElMessage.error(t('请填写NFT名称'))
            return false
        }
        if (!nftDescription.value || nftDescription.value === '') {
            ElMessage.error(t('请填写NFT描述'))
            return false
        }
        return  true
	}
    const checkCreateNFTInvite =  async () => {
        let limit = 3;
        if (rewardConditions.value != null) {
            limit = rewardConditions.value.invite_count
        }
        // 查询邀请人
        let inviteUsers = await getInvitedUsers(userStore.userId as any)
        if (inviteUsers == null) {
            inviteUsers = []
        }
        if (inviteUsers.length < limit) {
            // let msg = t(`请邀请至少X位好友`)
            // msg = msg.replace('X', limit.toString())
            // ElMessage.error(msg)
            return false
        }
        return  true
    }

	// 处理确认按钮点击
	const handleConfirm = async (_type='') => {
        let useFree = false
        if (!checkCreateNFT()) {
            return
        }
        let nftReg = await nftRegistration({userId:userStore.userId})
        if (nftReg == null) {
            ElMessage.error(t('参加活动失败'))
            return
        }
        let rewardId = nftReg.rewardId
        if (_type==null || _type === ''){
            if(nftReg.freeCount == 0){
                let inviteResult = await checkCreateNFTInvite()
                if (inviteResult) {
                    useFree = true
                }
            }
            if (useFree === false) {
                if (rewardId == null || rewardId == 0){
                    payInfo.value.amount = nftReg.amount
                    handleWalletPay()
                    return
                }
            }
        }
        if (_type!=null && _type === 'pay'){
            let res = await nftRegistrationFinish({
                userId:userStore.userId,
                strategyId:nftReg.strategyId
            })
            debugger
            rewardId = res;
        }
		let loading = ElLoading.service({
			background: 'rgba(0, 0, 0, 0.5)'
		});
		// 获取系统配置
		const configs = await getSystemConfigs(['ai.blockchain.system.public.key', 'ai.blockchain.system.keypair.address'])
		const public_key = configs['ai.blockchain.system.public.key'];
		const keypair_address = configs['ai.blockchain.system.keypair.address'];
		// 获取钱包地址
		// const walletAddress = getOperationalWalletAddress()

		let timeoutId : NodeJS.Timeout | null = null
		try {
			isLoading.value = true
			loading.setText('🚀 '+t('开始铸造NFT')+'...')
			// 设置超时保护
			const timeoutPromise = new Promise((_, reject) => {
				timeoutId = setTimeout(() => {
					reject(new Error('操作超时，请重试'))
				}, 90000) // 90秒超时，给铸造+确认+等待+转移的时间
			})
			const privateKeyBytes = getSystemWalletKeyPairByConfig(public_key, keypair_address)
			// 第一步：铸造NFT
			console.log('🚀 开始铸造NFT...')
			const createPromise = requestCreateNFT({
				name: nftName.value,
				description: nftDescription.value,
				image: nftImageUrl.value,
				attributes: [],
				privateKeyBytes: privateKeyBytes as any
			})

			const createResult = await Promise.race([createPromise, timeoutPromise]) as any

			if (!createResult.success) {
				throw new Error(`NFT铸造失败: ${createResult.error || '未知错误'}`)
			}
			loading.close()

			console.log('✅ NFT铸造成功，地址:', createResult.nftMintAddress)
			console.log('📋 交易签名:', createResult.signature)
			ElMessage.success(t('NFT铸造成功！等待确认')+'...')

			loading = ElLoading.service({
				background: 'rgba(0, 0, 0, 0.5)'
			});
			// 第二步：等待并验证NFT铸造交易最终确认
			console.log('⏳ 等待NFT铸造交易最终确认...')
			loading.setText('⏳ '+t('等待NFT铸造交易最终确认')+'...')
			// 等待5秒钟让交易开始确认
			console.log('⏳ 等待5秒钟让NFT铸造交易开始确认...')
			loading.setText('⏳ '+t('等待5秒钟让NFT铸造交易开始确认')+'...')
			await new Promise(resolve => setTimeout(resolve, 5000))

			// 验证交易状态，确保NFT最终确认
			let isFinalized = false
			let retryCount = 0
			const maxRetries = 20 // 最多重试20次，每次间隔3秒

			while (!isFinalized && retryCount < maxRetries) {
				try {
                    let msg = t('第X次检查NFT最终确认状态')
                    msg = msg.replace('X', (retryCount + 1).toString())
					console.log(`🔍 第${retryCount + 1}次检查NFT最终确认状态...`)
					loading.setText(`🔍 ${msg}...`)

					// 使用requestGetTransactionStatus查询交易状态
					const statusResult = await requestGetTransactionStatus({
						signature: createResult.signature,
						commitment: 'finalized'
					})

					if (statusResult.success && statusResult.finalized) {
						isFinalized = true
						console.log('✅ NFT铸造交易已最终确认')
						loading.setText('✅ '+t('NFT铸造交易已最终确认'))
						console.log('📋 最终确认详情:', {
							slot: statusResult.slot,
							blockTime: statusResult.blockTime,
							confirmations: statusResult.confirmations,
							confirmationStatus: statusResult.confirmationStatus
						})
						break
					} else {
						console.log('⏳ NFT铸造交易尚未最终确认，继续等待...')
						loading.setText(`⏳ ${t('NFT铸造交易尚未最终确认')}，${t('继续等待')}...`)
						if (statusResult.error) {
							console.log('⚠️ 查询错误:', statusResult.error)
						}
						retryCount++
						if (retryCount < maxRetries) {
							await new Promise(resolve => setTimeout(resolve, 3000)) // 等待3秒后重试
						}
					}
				} catch (statusError) {
					console.log('⚠️ 检查交易状态时出错，继续等待...', statusError)
					retryCount++
					if (retryCount < maxRetries) {
						await new Promise(resolve => setTimeout(resolve, 3000))
					}
				}
			}

			if (!isFinalized) {
				console.log('⚠️ NFT最终确认超时，但继续尝试转移...')
			}

			// 额外等待3秒钟，确保NFT元数据完全创建
			console.log('⏳ 额外等待3秒钟确保NFT元数据完全创建...')
			await new Promise(resolve => setTimeout(resolve, 3000))

			// 第三步：转移NFT到运营钱包
			console.log('🚀 开始转移NFT到用户钱包...')
			loading.setText('🚀 '+t('开始转移NFT到用户钱包')+'...')
			const operationalWalletAddress = getOperationalWalletAddress()
			const nft_address = createResult.nftMintAddress
			console.log('📋 新铸造的NFT地址:', createResult.nftMintAddress)
			console.log('📋 运营钱包地址:', operationalWalletAddress)

			const transferPromise = requestTransferNFT({
				nftMintAddress: nft_address,
				toAddress: userStore.address,
				privateKeyBytes: privateKeyBytes as any
			})

			const transferResult = await Promise.race([transferPromise, timeoutPromise]) as any

			if (!transferResult.success) {
				throw new Error(`NFT转移失败: ${transferResult.error || '未知错误'}`)
			}
			loading.close()
			console.log('✅ NFT转移成功')
            //清空输入框
            nftName.value = ''
            nftDescription.value = ''
            nftImageUrl.value = ''
			ElMessage.success(t('NFT铸造并转移成功')+'！')
			// 将 Uint8Array 转为 Base64 字符串
			const base64String = btoa(String.fromCharCode(privateKeyBytes as any));
			await saveNftMint({
				solAmount:_type=='pay'?payInfo.value.amount:"",
				signedTransaction: base64String,
				name: nftName.value,
				image: nftImageUrl.value,
				description: nftDescription.value,
				symbol: 'nft',
				metadataUri: createResult.metadataUri,
				externalUrl: nftImageUrl.value,
				recipientAddress: userStore.address,
				mintAddress: nft_address,
			})
            //
            await nftRegistrationFinish({
                userId: userStore.userId,
                strategyId:useFree?nftReg.freeStrategyId : nftReg.strategyId,
                rewardId: rewardId,
                nftAddress: nft_address,
                nftName: nftName.value,
                nftDescription: nftDescription.value,
                nftImage: nftImageUrl.value,
                nftExternalUrl: createResult.metadataUri,
            })
			// 关闭弹窗
			hide()
			loadNft()
            active.value = 2;
		} catch (error : any) {
			loading.close()
			console.error('❌ NFT处理失败:', error)

			// 检查是否是超时错误
			if (error.message && error.message.includes('超时')) {
				ElMessage.error(t('操作超时，请检查网络连接后重试'))
			} else {
				ElMessage.error(error.message)
			}
		} finally {
            // 关闭加载框
			if (loading) {
				loading.close()
			}
			// 清除超时定时器
			if (timeoutId) {
				clearTimeout(timeoutId)
			}
			isLoading.value = false
		}
	}

	const removeImage = () => {
		nftImageUrl.value = ''
	}

	const onSubmit = () => {
		if (!userStore.userId) {
			ElMessage.error(t('请先登录'))
			return
		}
		handleConfirm()
	}
	const handleWalletPay = async () => {
		if(Number(payInfo.value.amount)<=0) return ElMessage.success(t('支付金额错误'))
		const loadingInstance = ElLoading.service({
			lock: true,
			text: t('支付中'),
			background: 'rgba(0, 0, 0, 0.7)',
		})
		const wallet = {
			...payInfo.value,
			from:userStore.address,//当前钱包
		}
		const res = await sendSOLTransaction(wallet);
		nextTick(() => {
			loadingInstance.close()
		})
		if (res.success) {
			ElMessage.success(t('支付成功'))
			handleConfirm('pay')
		} else {
			if(res.state==1){
				ElMessage.error(t(res.message))
			}else{
				ElMessage.error(t('支付失败！'))
			}
		}
	}
	const strategy = ref<any>({})
	const rewardConditions = ref<any>({
		invite_count: 3
	})
    const nftInfoBaseUrl = ref('')
	const nfts = ref<any>([])
	const payInfo = ref({
		mint: "",
		to: "",
		amount: ""
	})
	onMounted(() => {
		loadNft()
		loadStrategy()
		// 获取支付钱包信息
		getSystemConfigs([ 'nft.baseurl','ai.blockchain.operation.public.key']).then(res => {
			if (res) {
                nftInfoBaseUrl.value = res['nft.baseurl']
				payInfo.value.to = res['ai.blockchain.operation.public.key']
			}
		})
	})
	const loadNft = () => {
		getUserNftNints(userStore.address as any).then(res => {
			if (res && res.length > 0) {
				nfts.value = res
			}
		})
	}
	const loadStrategy = () => {
		// 获取策略列表
		getAllStrategys(userStore.userId as any).then(res => {
			if (res && res.length > 0) {
				res.forEach((item: { strategyCode: string; feeAmount: string; rewardConditions: string; } ) => {
					if (item.strategyCode == 'CREATE_NFT') {
						payInfo.value.amount = item.feeAmount
					}
					if (item.strategyCode == 'INVITE_MEMBER_001') {
						if (item.rewardConditions) {
							rewardConditions.value = JSON.parse(item.rewardConditions)
						}
						strategy.value = item
					}
				})
			}
		})
	}

    const pushNftInfoWeb = (row: any)=>{
        let address = row.mintAddress
        let url = nftInfoBaseUrl.value;
        url = url.replace('#{address}', address);
        window.open(url)
    }

	defineExpose({
		show, hide
	})
</script>


<style lang="css" scoped>
	.item {
		width: 100%;
		height: 108px;
		background-image: url('@/assets/images/forge001.png');
		background-repeat: no-repeat;
		background-size: 100%;
		display: flex;
		padding: 20px;
		box-sizing: border-box;
		font-size: 24px;
		text-align: justify;
		line-height: 34px;
	}


	.cost {
		width: 295px;
		height: 96px;
		font-weight: normal;
		background-image: url('@/assets/images/forge/bg001.png');
		background-repeat: no-repeat;
		background-size: contain;
		padding: 20px;
		box-sizing: border-box;
		display: flex;
		align-items: center;
	}

	.btn-wrapper {
		width: 432px;
		height: 54px;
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
	}

	.btn-active {
		background-color: rgba(40, 86, 250, 1);
		color: #FFF;
		border-radius: 50px;
	}

	.nft-input {
		width: 100%;
		height: 74px;
		background-color: #0D3E71;
		border-radius: 10px;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0 20px;
		box-sizing: border-box;
	}

	.nft-input span {
		width: 120px;
		font-size: 16px;
	}

	.nft-input input {
		flex: 1;
	}

	.nft-input-left {
		width: 354px;
		display: flex;
		flex-direction: column;
		box-sizing: border-box;
		margin-bottom: 10px;
	}

	.nft-input-left span {
		font-size: 18px;
		margin-bottom: 10px;
	}

	.nft-input-left .input-view {
		min-height: 50px;
		background-color: #0D3E71;
		border-radius: 10px;
		margin-bottom: 10px;
	}

	::v-deep(.el-textarea__inner) {
		min-height: 120px !important;
	}

	::v-deep(.el-card__body) {
		padding: 0 !important;
		width: 100%;
		height: 100%;
		color: #fff;
	}

	::v-deep(.el-dialog) {
		background-color: #111120;
		border-radius: 25px;
		padding: 15px 30px 30px 30px;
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
