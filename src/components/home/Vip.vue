<template>
	<div class="bgImages text-white" :style="{backgroundImage:`url(${isMobile?vipMoblie:vipPc})`, }">
		<div class="content">
			<div class="flex">
				<div class="left" :class="isMobile?'':'flex-1'">
					<div class="flex-direction align-center justify-center ">
						<img :src="vipH" :height="isMobile?50:80" alt="">
						<span class="h-ai">HealthN.AI</span>
					</div>
				</div>
				<div class="right flex-direction flex-1">
					<div>
						<div>
							<span class="like">{{t('您所喜爱的')}}</span>
							<span class="nVip">{{t('HealthNAI会员')}}</span>
						</div>
						<span>{{t('每日仅需')}}</span>
						<span class="price"> 2.5 $HAN </span>
                        <span>{{t('每日仅需2')}}</span>
					</div>
					<template v-if="!isMobile">
						<div class="desc">{{t('保持健康和井然有序 — 免费试用我们的会员，立即开始改善您的生活')}}</div>
						<div class="flex">
							<div class="btn flex justify-center pointer" @click="openVipModal">{{t('去开通')}}
							</div>
						</div>
					</template>
				</div>
			</div>
			<div class="flex-direction align-center" style="padding: auto 20px;" v-if="isMobile">
				<div class="btn flex justify-center pointer" @click="openVipModal">{{t('去开通')}}
				</div>
				<div class="desc">{{t('保持健康和井然有序 — 免费试用我们的会员，立即开始改善您的生活')}}</div>
			</div>

		</div>
		<!-- 开通vip -->
		<Vip-modal ref="VipModalRef" />
	</div>
</template>

<script setup lang="ts">
	import vipMoblie from '@/assets/images/vip-mobile.png'
	import vipPc from '@/assets/images/vip-pc.png'
	import vipH from '@/assets/images/h-ai.png'

	import router from '@/router'
	import { useI18n } from 'vue-i18n'
	const { t } = useI18n()
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	const VipModalRef = ref()
	const openVipModal = () => {
		VipModalRef.value.show()
	}
</script>

<style scoped lang="css">
	.bgImages {
		height: 531px;
		position: relative;
		margin-top: 50px;
	}

	.content {
		position: relative;
		padding-top: 50px;

		.left {
			div {
				box-sizing: border-box;
				padding-left: 100px;
			}

			.h-ai {
				font-size: 40px;
				margin-top: 20px;
			}
		}

		.right {
			font-size: 40px;

			.nVip {
				color: #2856FA;
			}

			.desc {
				font-size: 18px;
				margin-top: 10px;
			}

			.price {
				border-bottom: 4px solid #2856FA;
			}
		}

		.btn {
			margin-top: 80px;
			background: #2856FA;
			border-radius: 100px;
			min-width: 230px;
			padding: auto 20px;
			font-size: 28px;
			height: 61px;
			line-height: 61px;
			transition: transform 0.3s ease;
		}

		.btn:hover {
			transform: scale(1.1);
		}
	}

	@media screen and (max-width:678px) {
		.content {
			padding-top: 100px;
			height: calc(100% - 100px);

			.left {
				margin: 0 20px;

				div {
					box-sizing: border-box;
					padding-left: 0px;
				}

				.h-ai {
					font-size: 34px;
					margin-top: 10px;
				}
			}

			.right {
				font-size: 34px;
				line-height: 55px;

				.nVip {
					color: #2856FA;
				}

				.price {
					border-bottom: 4px solid #2856FA;
				}
			}

			.desc {
				font-size: 22px;
				position: absolute;
				bottom: 20px;
				color: #A8D5FF;
				padding: 0 20px;
			}

			.btn {
				margin-top: 80px;
				background: #2856FA;
				border-radius: 100px;
				min-width: 230px;
				padding: auto 20px;
				font-size: 28px;
				height: 61px;
				line-height: 61px;
				transition: transform 0.3s ease;
			}

			.btn:hover {
				transform: scale(1.1);
			}
		}
	}
</style>
