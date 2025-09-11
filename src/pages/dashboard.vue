<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 09:50:10
 * @LastEditTime: 2025-08-03 18:04:46
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\pages\dashboard.vue
 *
-->
<template>
	<section>

		<div class="bg1" style="padding-top: 100px;">
			<div class="user-box">
				<div class="left">
					<div class="">
						<div class="img-box flex justify-center align-center pointer"
							@click="handleChangeNav(item.code)" :class="[isActiveCode==item.code?'active':'']"
							v-for="item in navList" :key="item.code">
							<img :src="item.icon" alt="" :height="27" class="">
							<span> {{t(item.title)}}</span>
						</div>
						<VipIcon v-if="!isMobile" class="userVip pointer" style="margin-bottom: 50px;"
							@click="openVipModal" />
					</div>


					<!-- <img :src="userVip" alt="" :height="72" class="userVip pointer" style="margin-bottom: 50px;"
						@click="openVipModal"> -->

				</div>
				<div class="right">
					<!-- 档案 -->
					<div class="item-box" :class="isActiveCode=='user'?'active':''">
						<Record />
						<Trends :condition="calenderInfo.summary" />
						<Calendar :rmContent="calenderInfo.content" />
					</div>
					<!-- 档案管理 -->
					<div class="item-box" :class="isActiveCode=='archive'?'active':''">
						<History />
					</div>
					<!-- 对话记录 -->
					<div class="item-box" :class="isActiveCode=='record'?'active':''">
						<Chat />
					</div>
					<!-- 钱包 -->
					<div class="item-box" :class="isActiveCode=='wallet'?'active':''">
						<Wallet />
					</div>
				</div>
			</div>
			<div class="content flex flex-direction justify-between text-white">

			</div>
		</div>

		<!-- <div :style="{ height: isMobile ? '560px' : '360px' }">
			<Footer />
		</div> -->
		<!-- 开通vip -->
		<Vip-modal ref="VipModalRef" />
	</section>
</template>

<script setup lang="ts">
	import { useI18n } from 'vue-i18n'
	import { onMounted } from 'vue';
	import router from '@/router';
	const { t } = useI18n()

	import { useI18nStore } from "@/store/i18n";
	const i18nStore = useI18nStore()
	import { useUserStore } from '@/store/user.js';
	const userStore = useUserStore()

	import userVip from '@/assets/images/dashboard/user-vip.png'
	import icon_user from '@/assets/images/dashboard/user.png'
	import icon_archive from '@/assets/images/dashboard/user-archive.png'
	import icon_record from '@/assets/images/dashboard/user-record.png'
	import icon_wallet from '@/assets/images/dashboard/user-wallet.png'


	import { getRecommendInfo } from '@/api/user.js';
	const VipModalRef = ref()
	const openVipModal = () => {
		VipModalRef.value.show()
	}

	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	import { Marked } from 'marked';
	import { markedHighlight } from "marked-highlight"
	import hljs from 'highlight.js'
	const marked = new Marked(
		markedHighlight({
			langPrefix: 'hljs language-',
			highlight(code, lang) {
				const language = hljs.getLanguage(lang) ? lang : 'shell'
				return hljs.highlight(code, { language }).value
			}
		})
	)
	const buildMarkdownCode = (code : string) => {
		// console.log('markdown code:', code)
		return marked.parse(code);
	}


	const navList = ref([
		{
			title: '概况',
			code: 'user',
			icon: icon_user
		}, {
			title: '健康档案',
			code: 'archive',
			icon: icon_archive
		}, {
			title: '对话记录',
			code: 'record',
			icon: icon_record
		}, {
			title: '奖励明细',
			code: 'wallet',
			icon: icon_wallet
		}
	])
	const isActiveCode = ref<string>('user')
	const handleChangeNav = (code : string) => {
		isActiveCode.value = code
	}
	// 监听语言切换
	watch(() => i18nStore.locale, (newValue) => {
		//刷新组件
		nextTick(() => {
			searchInfo()
		})
	})
	const calenderInfo = ref<any>({
		content: ''
	})
	const searchInfo = async () => {
		const res = await getRecommendInfo(userStore.userId)
		if (res.length) {
			const data = res[0];
			calenderInfo.value = {
				content: buildMarkdownCode(data.content),
				summary:buildMarkdownCode(data.summary),
			}
		}
	}
	onMounted(() => {
		if (router.currentRoute.value.query?.type) {
			const code : any = router.currentRoute.value.query?.type;
			const obj = navList.value.find(item => {
				return item.code == code;
			})
			if (obj?.code) isActiveCode.value = code
		}
		searchInfo()
	})
</script>


<style lang="css" scoped>
	.bg1 {
		background-image: url('@/assets/images/dashboard/bg.png');
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		width: 100%;
		height: 100%;
	}

	@media screen and (max-width:678px) {
		.user-box {
			width: 100%;
			display: flex;
			flex-direction: column;
			margin-bottom: 50px;

			.left {
				>div {
					display: flex;
					flex-direction: row;
					align-items: center;
					justify-content: space-between;
					color: white;
					margin: auto 20px;
					border-radius: 8px;
				}

				.img-box {
					flex: 1;
					height: 48px;
					margin: 10px;
					padding: 0 20px;
					border-radius: 8px;
					background-color: #0d3987;
					font-size: 18px;

					img {
						margin-right: 10px;
					}

					span {
						flex: 1;
						text-align: center;
					}
				}

				.active {
					background-color: #0064FF;
				}

				.userVip {
					display: none;
				}
			}

			.right {
				flex: 1;
				padding: 20px 0;
				overflow: auto;
				background-color: #171726;

				.item-box {

					display: none;
				}

				.active {
					display: block;
				}
			}
		}
	}

	@media screen and (min-width:679px) {
		.user-box {
			margin: 0 20px;
			display: flex;
			flex-direction: row;
			margin-bottom: 50px;

			.left {
				width: 80px;
				display: flex;
				flex-direction: column;
				align-items: center;
				justify-content: space-between;
				margin-top: 20px;

				.img-box {
					width: 48px;
					height: 48px;
					margin: 10px;
					border-radius: 99px;
					margin-bottom: 30px;

					span {
						display: none;
					}
				}

				.active {
					background-color: #0064FF;
				}

			}

			.right {
				flex: 1;
				padding: 20px;
				overflow: auto;

				.item-box {
					display: none;
				}

				.active {
					display: block;
				}
			}
		}
	}
</style>