<!--
 * @Author: JiangYK
 * @Date: 2025-07-26 14:07:16
 * @LastEditTime: 2025-08-27 22:40:44
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\layouts\navbar.vue
 *
-->
<template>
	<div>
		<div v-if="isMobile" class="mobile-bar">
			<div class="flex align-center">
				<img :src="Logo" alt="" :height="32" class="margin-right-xs" @click="router.push('/')">
			</div>
			<div class="flex align-center">
				<div>
					<div v-if="!userStore.isLoggedIn" class="login-btn" @click="connectWallet">{{ t('钱包登录') }}</div>
					<el-button v-else round size="small" class="wallet-info-button"
						style="height: 40px;font-size: 18px;">
						{{addressFormat(address)}}
					</el-button>
				</div>
				<div class="navs-btn active" style="margin: auto 30px;padding: 6px 20px;font-size: 18px"
					@click="router.push('/activity')">
					{{t('存钱罐')}}
				</div>
				<el-icon @click="handleOpenNav('menu')" :size="42" style="color: #FFF;">
					<Close v-if="navInfo.visible" />
					<MoreFilled v-else />
				</el-icon>
			</div>
			<el-dialog modal-class="navMenuDialog" v-model="navInfo.visible" width="100%" top="0" :show-close="false">
				<div class="w-full " style="">
					<el-menu>
						<template v-for="(nav ,index) in navList" :key="index">
							<el-sub-menu v-if="nav.childs?.length" :index="index">
								<template #title>
									<span>{{t(nav.title)}}</span>
								</template>
								<el-menu-item class="flex justify-between" v-for="(item ,cindex) in nav.childs"
									:key="cindex" :index="`${index}-${cindex}`">
<!--									<a class="flex justify-between w-full" v-if="item.state=='link'"-->
<!--										:href="item[locale]" rel="nofollow" target="_blank">-->
<!--										<span>{{t(item.title)}}</span>-->
<!--										<ArrowRight style="color: white; width: 30px;" />-->
<!--									</a>-->
									<div class="flex justify-between w-full"
										@click="handleClickPath(item,'visible')">
										<span :class="[{'menu__item':currentPath==item.path}]">
											{{t(item.title)}}
										</span>
										<ArrowRight style="color: white; width: 30px;" />
									</div>
								</el-menu-item>
							</el-sub-menu>
							<el-menu-item class="flex justify-between" v-else :index="index"
								@click="handleClickPath(nav,'visible')">
								<span :class="[{'menu__item':currentPath==nav.path}]">{{t(nav.title)}}</span>
								<ArrowRight style="color: white; width: 30px;" />
							</el-menu-item>
						</template>
						<div class="more-menu-item" @click="hadnleMoreItem('buy')">
							<span>{{ t('代币购买') }}</span>
							<el-icon>
								<ArrowRight />
							</el-icon>
						</div>
						<div class="more-menu-item" @click="hadnleMoreItem('msg')">
							<span>{{ t('消息') }}</span>
							<el-icon>
								<ArrowRight />
							</el-icon>
						</div>
						<div class="more-menu-item">
							<span>{{ t('语言切换') }}</span>
							<el-dropdown style="">
								<div class="text-white flex align-center pointer">
									<span style=" font-size: 26px;">{{ lang }}</span>
									<el-icon :size="30">
										<arrow-down />
									</el-icon>
								</div>
								<template #dropdown>
									<el-dropdown-menu>
										<el-dropdown-item v-for="(item, i) in locales" :key="i"
											@click="switchLanguage(item.value)">{{ item.text }}</el-dropdown-item>
									</el-dropdown-menu>
								</template>
							</el-dropdown>
						</div>
						<div class="more-menu-item" v-if="userStore.isLoggedIn" @click="handleSignOut">
							<span>{{ t('退出登录') }}</span>
							<el-icon>
								<ArrowRight />
							</el-icon>
						</div>
					</el-menu>
				</div>
			</el-dialog>
		</div>
		<div v-else class="flex align-center justify-between text-white"
			style="height: 100%; width: 1520px; margin: 0 auto;">
			<div class="flex align-center">
				<img :src="Logo" alt="" :height="32" class="margin-right-xs" @click="router.push('/')">
				<!-- <span class="text-bold">HEALTH N</span> -->
			</div>

			<div class="flex-sub flex justify-center">
				<div class=" flex align-center justify-between" style="width: 650px;">
					<div v-for="(nav, i) in navList" :key="i" style="font-size: 14px;">
						<template class="" v-if="nav.childs&&nav.childs.length">
							<el-dropdown class="text-white flex justify-center navs-btn">
								<div class="w-full text-white flex justify-center ">
									<span style="margin-right: 4px;">{{ t(nav.title) }}</span>
									<el-icon :size="16">
										<arrow-down />
									</el-icon>
								</div>
								<template #dropdown>
									<el-dropdown-menu>
										<el-dropdown-item v-for="(item, i) in nav.childs" :key="i">
<!--											<a v-if="item.state=='link'"-->
<!--                                                :href="item[locale]" rel="nofollow"-->
<!--												 target="_blank">{{t(item.title)}}</a>-->
											<span :class="[{'menu__item':currentPath==item.path}]"
												@click="handleClickPath(item)">
                                                {{t(item.title)}}
                                            </span>
										</el-dropdown-item>
									</el-dropdown-menu>
								</template>
							</el-dropdown>
						</template>


						<!-- <el-popover effect="light" placement="bottom">
							<template #reference>
								<el-icon style="margin-left: 6px;">
									<WarningFilled />
								</el-icon>
							</template>
							<div>
								<div style="font-size: 14px; color: #0296ff; margin-bottom: 6px;">如何激活</div>
								<div style="font-size: 12px;">
									免费激活 免费激活 免费激活
								</div>
							</div>
						</el-popover> -->

						<div v-else
							:class="['navs-btn',{active:nav.path=='/activity'}, currentPath==nav.path ? 'line' : '']">

							<div style="line-height: 40px; position: relative;">
								<div @click.stop="handleClickPath(nav)">{{t(nav.title)}}</div>

								<!-- 存钱罐弹窗 -->
								<div v-if="nav.title == '存钱罐' && piggy" class="tips"
									style="position: absolute; left: -135px; top: 45px;">
									<img src="@/assets/images/nav001.png" height="70%" alt="">

									<div style="flex: 1; line-height: 24px; padding-top: 10px; ">
										<div style="">{{t('点击上方')}} <span style="color: #50A6FF;">「{{t('存钱罐')}}」</span>
										</div>
										<div style="">{{t('领取豪华礼包，快来试试吧')}}</div>

										<div style="display: flex; margin-top: 10px;">
											<button
												style="margin-right: 15px; height: 32px; line-height: 20px; background-color: #394D6D; color: #FFF; border-radius: 6px;"
												@click="onPiggy('cancel')">{{t('我知道了')}}</button>
											<button
												style="flex: 1; background-color: #0064FF; color: #FFF; line-height: 20px; border-radius: 6px;"
												@click="onPiggy('navigator')">{{t('去领取')}}</button>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					<div style="margin-right: 20px;">
						<img v-if="!notifications.length" :src="Icon02" :width="24" alt="" @click="handleMsg()"
							style="cursor: pointer;">
						<el-popover v-else placement="bottom" :width="300">
							<div class="flex-direction">
								<div style="padding: 6px 0;" v-for="item in notifications" :key="item.id"
									@click="handleMsg()">
									<div class="truncate-1 pointer msg-item">
										<span v-text="item.title"></span>/
										<span v-text="item.content"></span>
									</div>
								</div>
								<div style="border-top: 1px solid #394D6D;color: #0064FF;margin-top:10px;padding-top:10px;"
									class="pointer flex justify-center" @click="handleMsg()">
									{{t('查看全部')}}
								</div>
							</div>
							<template #reference>
								<img :src="Icon02" :width="24" alt="" @click="handleMsg()" style="cursor: pointer;">
							</template>
						</el-popover>
						<!-- <img :src="Icon02" :width="24" alt="" @click="showNotificationDialog" style="cursor: pointer;"> -->
					</div>
				</div>
			</div>

			<div class="flex align-center">
				<el-dropdown style="margin-right: 30px;">
					<div class="text-white flex align-center pointer">
						<span style="margin-right: 4px;">{{ lang }}</span>
						<el-icon :size="16">
							<arrow-down />
						</el-icon>
					</div>

					<template #dropdown>
						<el-dropdown-menu>
							<el-dropdown-item v-for="(item, i) in locales" :key="i"
								@click="switchLanguage(item.value)">{{ item.text }}</el-dropdown-item>
						</el-dropdown-menu>
					</template>
				</el-dropdown>
				<el-button round style="margin-right: 10px;">{{ t('代币购买') }}</el-button>
				<!-- <div v-if="!userStore.isLoggedIn" class="login-btn" @click="handleWalletLogin">{{ t('钱包登录') }}</div> -->
				<div v-if="!userStore.isLoggedIn" class="login-btn" @click="connectWallet">{{ t('钱包登录') }}</div>
				<div class="flex align-center" v-else>
					<el-dropdown>
						<!-- @click="handleShowWallet" -->
						<el-button round size="small" class="wallet-info-button">
							<!-- {{ t('钱包信息') }} -->
							{{addressFormat(address)}}
						</el-button>
						<template #dropdown>
							<el-dropdown-menu>
								<el-dropdown-item @click="handleSignOut">{{t('退出登录')}}</el-dropdown-item>
							</el-dropdown-menu>
						</template>
					</el-dropdown>
				</div>
			</div>

			<LoginModal ref="LoginModalRef" />

			<!-- 通知消息对话框 -->
			<el-dialog v-model="notificationDialogVisible" :title="t('通知消息')" width="600px"
				:before-close="handleNotificationDialogClose">
				<div v-if="notificationLoading" class="text-center">
					<el-icon class="is-loading" :size="24">
						<Loading />
					</el-icon>
					<p>{{ t('加载中...') }}</p>
				</div>
				<div v-else-if="notifications.length === 0" class="text-center">
					<p>{{ t('暂无通知消息') }}</p>
				</div>
				<div v-else class="notification-list">
					<div v-for="(notification, index) in notifications" :key="index" class="notification-item">
						<div class="notification-header">
							<span class="notification-title">{{ notification.title || t('系统通知') }}</span>
							<span class="notification-time">{{ formatNotificationTime(notification.createTime) }}</span>
						</div>
						<div class="notification-content">
							{{ notification.content || t('暂无内容') }}
						</div>
					</div>
				</div>
			</el-dialog>
		</div>

		<div class="react-host" style="position: absolute;overflow: hidden; z-index: -1;opacity: 0;width: 0;height: 0;">
			<ReactHost />
		</div>
	</div>
</template>

<script setup lang="ts">
	import {
		connectToWallet,
	} from '@/utils/solanaService';
	import Logo from '@/assets/images/logo.png'
	import Icon02 from '@/assets/images/icon02.png'
	import { computed, onMounted, onUnmounted, ref } from 'vue';
	import { ElMessage, ElMessageBox } from 'element-plus';
	import router from '@/router';
	import { useUserStore } from '../store/user.js';
	import { loginWallet, openWallet, logoutWallet, initWalletMonitor, onWalletStatusChange, offWalletStatusChange } from '../utils/reown.js';
	import { getChallenge, login } from '../api/user.js';
	import { SignatureUtils } from '../utils/signature.js';
	import { queryUserNotificationList } from '../api/notification.js';
	import LoginModal from '../components/modal/login-modal.vue';
	import { useI18nStore } from "@/store/i18n";
	import { useI18n } from 'vue-i18n';
	import ReactHost from '@/components/ReactHost.vue'
	const userStore = useUserStore()
	const global = inject('global') as any
	const i18nStore = useI18nStore()
	const { t, locale } = useI18n()
	const address = computed(() => {
		return userStore.address || ''
	})
	const addressFormat = (value : String) => {
		return value.replace(/^(.{4})(?:\w+)(.{4})$/, "$1****$2");
	}
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})


	const navModalRef = ref()
	const navInfo = ref({
		type: 'menu',
		visible: false
	})
	const handleOpenNav = (type : string) => {
		navInfo.value.visible = true
	}
	const hadnleMoreItem = (type : any) => {
		navInfo.value.visible = false
		switch (type) {
			case 'login':
				return connectWallet()
			case 'sign':
				return handleSignOut()
			case 'msg':
				return handleMsg()
			case 'buy':
				return ''
			default:
				return 'English'
		}
	}
	const msgVisible = ref(false)
	const handleOpenMsg = async () => {
		// if(msgVisible.value) return msgVisible.value = false
		if (userStore.isLoggedIn) {
			await fetchNotifications();
		}
		// if (notifications.value.length) msgVisible.value = true;
	}
	const handleMsg = (id : string = '') => {
		if (!userStore.isLoggedIn) {
			ElMessage.warning(t('请先登录后再查看通知消息'));
			return;
		}
		msgVisible.value = false;
		if (id) {
			router.push({
				path: '/msg-detail',
				query: {
					id: id
				}
			})
		} else {
			router.push({
				path: '/msg-list'
			})
		}
	}
	// 中文可选项
	const zhLocales = [
		// { value: 'zh_CN', text: '中文' },
		{ value: 'zh_TW', text: '中文繁体' },
		{ value: 'en_US', text: '英文' },
	]

	// 中文繁体可选项
	const zhTWLocales = [
		// { value: 'zh_CN', text: '中文簡體' },
		{ value: 'zh_TW', text: '中文繁體' },
		{ value: 'en_US', text: '英文' },
	]

	// 英文可选项
	const enLocales = [
		// { value: 'zh_CN', text: 'Chinese' },
		{ value: 'zh_TW', text: 'Traditional Chinese' },
		{ value: 'en_US', text: 'English' },
	]

	// 当前语言
	const lang = computed(() => {
		switch (global.$i18n.locale) {
			// case 'zh_CN':
			// 	return '中文'
			case 'zh_TW':
				return '中文繁體'
			case 'en_US':
				return 'English'
			default:
				return 'English'
		}
	})


	// 根据当前语言 判断可选项
	const locales = computed(() => {
		switch (global.$i18n.locale) {
			// case 'zh_CN':
			// 	return zhLocales
			case 'zh_TW':
				return zhTWLocales
			case 'en_US':
				return enLocales
			default:
				return enLocales
		}
	})


	// 国际化切换
	const switchLanguage = (lang : string) => {
		console.log("语言切换：" + lang);
		// 使用正确的i18n实例
		locale.value = lang
		i18nStore.setLocale(lang)
		if (isMobile.value) navInfo.value.visible = false;
	}



	// 存钱罐开关
	const piggy = ref(true)
	const piggyStorage = localStorage.getItem('piggyStorage') as any
	if (piggyStorage) {
		piggy.value = JSON.parse(piggyStorage)?.value
	}

	const onPiggy = (type : string) => {
		if (type == 'navigator') {
			router.push({
				path: '/activity'
			})
		}

		localStorage.setItem('piggyStorage', JSON.stringify({
			value: false
		}))
		piggy.value = false
	}



	// 创建一个响应式的导航状态
	const active = ref(0)

	// 从 sessionStorage 初始化状态
	const initActiveState = () => {
		const sg = sessionStorage.getItem('nav') as string
		try {
			const value = JSON.parse(sg)?.value || 0
			active.value = value
		} catch (error) {
			console.error('解析导航状态失败:', error)
			active.value = 0
		}
	}

	// 更新导航状态的函数
	const updateActiveState = (index : number) => {
		active.value = index
		sessionStorage.setItem('nav', JSON.stringify({ value: index }))
	}

	// 监听全局导航状态变化事件
	const handleNavStateChange = (event : CustomEvent) => {
		if (event.detail && typeof event.detail.value === 'number') {
			updateActiveState(event.detail.value)
		}
	}
	const navList = ref([
		{
			title: '首页',
			path: '/',
		}, {
			title: 'AI健康管家',
			path: '/ai',
		}, {
			title: '更多',
			childs: [{
				title: '健康百科',
				path: '/chinese-medicine',
			}, {
				title: '白皮书',
				state: 'link',
				zh_TW: 'https://healthn-ai.gitbook.io/healthn.ai-whitepaper-zh-tw/',
				en_US: 'https://healthn-ai.gitbook.io/healthn.ai-whitepaper/',
			}, {
				title: '怎么赚钱',
				state: 'link',
				zh_TW: 'https://healthn-ai.gitbook.io/healthn.ai-whitepaper-zh-tw/ru-he-tou-guo-healthn.ai-zhuan-qian',
				en_US: 'https://healthn-ai.gitbook.io/healthn.ai-whitepaper/how-to-earn-with-healthn.ai',
			}, {
				title: 'nft铸造',
				path: '/forge-nft',
			}, {
				title: '排行榜',
				path: '/rankings',
			},]
		}, {
			title: '仪表盘',
			path: '/dashboard',
		}, {
			title: '存钱罐',
			path: '/activity',
		},
	])
	const currentPath = ref()
	watch(() => router.currentRoute.value, (to) => {
		if (router.currentRoute.value) {

			const data = router.currentRoute.value;
			currentPath.value = router.currentRoute.value.path
			if (data.path == '/chinese-medicine') active.value = 2;
			else {
				const index = navList.value.findIndex(item => {
					return item.path == data.path;
				})
				if (index != -1) active.value = index;
			}

			nextTick(() => {
				handleOpenMsg()
			});
		}
	}, {
		immediate: true,
		deep: true,
	})
	const handleClickPath = (nav : any, type : any = '') => {
		if (nav.state == 'link') {
			window.open(nav[locale.value], '_blank')
		} else if (nav.path === '/dashboard' && !userStore.isLoggedIn) {
			ElMessage.warning(t('请先登录后再访问个人中心'));
			return;
		} else if (nav.path) {
			if (type == 'visible') navInfo.value.visible = false;
			router.push({
				path: nav.path
			})
		}
	}
	const onNav = (nav : any, index : number) => {
		// 如果点击的是"我的"（个人中心），需要验证登录状态
		if (nav.path === '/dashboard' && !userStore.isLoggedIn) {
			ElMessage.warning(t('请先登录后再访问个人中心'));
			return;
		}

		updateActiveState(index)

		router.push({
			path: nav.path
		})
	}
	const handleSignOut = async () => {
		const {
			disconnect
		} = userStore.getAdapter;
		userStore.setIsAdapter(false);
		userStore.logout()
		disconnect()
		navInfo.value.visible = false
	}


	// 钱包状态变化处理函数
	const handleWalletStatusChange = (status) => {
		console.log('🔄 检测到钱包状态变化:', status);

		// 如果钱包断开连接且用户之前是登录状态
		if (!status.isConnected && status.wasConnected && userStore.isLoggedIn) {
			console.log('🚪 用户退出钱包，清除登录状态');
			userStore.logout();
		}
	}

	onMounted(() => {
		userStore.init()
		// 初始化钱包监控
		try {
			initWalletMonitor()
			// 添加钱包状态变化监听器
			onWalletStatusChange(handleWalletStatusChange)
		} catch (error) {
			console.error('❌ 钱包监控初始化失败:', error)
		}

		// 初始化导航状态
		initActiveState()

		// 添加全局导航状态变化监听器
		window.addEventListener('navStateChange', handleNavStateChange as EventListener)
	})

	onUnmounted(() => {
		// 清理监听器
		offWalletStatusChange(handleWalletStatusChange)
		// 移除全局导航状态变化监听器
		window.removeEventListener('navStateChange', handleNavStateChange as EventListener)
	})

	userStore.setIsAdapter(false)
	const connectWallet = async () => {
		userStore.setIsAdapter(true)
		const {
			setVisible,
		} = userStore.getAdapter;
		console.log('登录');
		setVisible(true)

		// let walletAddress : string | null = null;
		// try {
		// 	walletAddress = await connectToWallet();
		// 	if (!walletAddress) {
		// 		throw new Error(t('钱包连接失败'));
		// 	}

		// 	// 获取后台challenge
		// 	const challenge = await getChallenge(walletAddress, 'solana');

		// 	// 生成签名
		// 	const signature = SignatureUtils.signLoginRequest(walletAddress, 'solana', challenge.nonce);

		// 	// 获取要使用的邀请码（来自URL，这是别人的邀请码）
		// 	const inviteCode = localStorage.getItem('invite_code');

		// 	// 注意：这里不使用 userStore.getInviteCode()，因为那是用户自己的邀请码
		// 	// 而登录时需要的是要使用的邀请码（别人的）
		// 	// 这个 invite_code 是从URL解析出来的，用于建立邀请关系

		// 	// 后台登录
		// 	const loginResponse = await login(walletAddress, 'solana', challenge.nonce, signature, inviteCode || undefined);

		// 	if (loginResponse.success) {
		// 		// 记录到user store，包含邀请信息
		// 		userStore.setLogin(
		// 			walletAddress,
		// 			loginResponse.token,
		// 			loginResponse.userId,
		// 			loginResponse.inviteCode,    // 用户B自己的邀请码
		// 			loginResponse.inviteLink     // 用户B自己的邀请链接
		// 		);
		// 		// 显示登录成功提示
		// 		ElMessage.success(t('钱包登录成功！'));
		// 	} else {
		// 		throw new Error(loginResponse.message || t('后台认证失败'));
		// 	}
		// } catch (error) {
		// 	//TODO handle the exception
		// }
	};
	// 钱包登录按钮点击
	const handleWalletLogin = async () => {
		let walletAddress : string | null = null;

		try {
			// 调用钱包登录
			walletAddress = await loginWallet();

			if (!walletAddress) {
				throw new Error(t('钱包连接失败'));
			}

			// 获取后台challenge
			const challenge = await getChallenge(walletAddress, 'solana');

			// 生成签名
			const signature = SignatureUtils.signLoginRequest(walletAddress, 'solana', challenge.nonce);

			// 获取要使用的邀请码（来自URL，这是别人的邀请码）
			const inviteCode = localStorage.getItem('invite_code');

			// 注意：这里不使用 userStore.getInviteCode()，因为那是用户自己的邀请码
			// 而登录时需要的是要使用的邀请码（别人的）
			// 这个 invite_code 是从URL解析出来的，用于建立邀请关系

			// 后台登录
			const loginResponse = await login(walletAddress, 'solana', challenge.nonce, signature, inviteCode || undefined);

			if (loginResponse.success) {
				// 记录到user store，包含邀请信息
				userStore.setLogin(
					walletAddress,
					loginResponse.token,
					loginResponse.userId,
					loginResponse.inviteCode,    // 用户B自己的邀请码
					loginResponse.inviteLink     // 用户B自己的邀请链接
				);
				// 显示登录成功提示
				ElMessage.success(t('钱包登录成功！'));
			} else {
				throw new Error(loginResponse.message || t('后台认证失败'));
			}
		} catch (error) {
			console.error('❌ 钱包登录失败:', error);

			const errorMessage = (error as any)?.message || '';
			const errorStatus = (error as any)?.status || 0;

			// 显示用户友好的错误提示
			let userMessage = t('登录失败，请重试');

			if (errorMessage.includes('连接超时') || errorMessage.includes('超时')) {
				userMessage = t('钱包连接超时，请重试');
			} else if (errorMessage.includes('challenge') || errorMessage.includes('挑战')) {
				userMessage = t('获取登录凭证失败，请稍后重试');
			} else if (errorMessage.includes('签名') || errorMessage.includes('signature')) {
				userMessage = t('签名验证失败，请重试');
			} else if (errorMessage.includes('认证') || errorMessage.includes('后台')) {
				userMessage = t('服务器认证失败，请稍后重试');
			} else if (errorMessage.includes('网络') || errorStatus >= 500) {
				userMessage = t('网络连接异常，请检查网络后重试');
			} else if (errorStatus === 401) {
				userMessage = t('身份验证失败，请重试');
			} else if (errorStatus === 403) {
				userMessage = t('权限不足，请联系管理员');
			} else if (errorStatus >= 400 && errorStatus < 500) {
				userMessage = t('请求参数错误，请重试');
			} else if (errorMessage.includes('用户取消') || errorMessage.includes('cancelled')) {
				userMessage = t('用户取消登录');
			}

			// 显示错误提示
			ElMessage.error(userMessage);

			// 如果钱包已连接但后台服务失败，则退出钱包登录
			if (walletAddress) {
				const isBackendError =
					errorMessage.includes('challenge') ||
					errorMessage.includes('登录') ||
					errorMessage.includes('认证') ||
					errorMessage.includes('后台') ||
					errorMessage.includes('失败') ||
					errorMessage.includes('错误') ||
					errorStatus >= 400; // HTTP错误状态码

				if (isBackendError) {
					console.log('🔄 检测到后台服务错误，正在退出钱包登录...');
					try {
						await logoutWallet();
						console.log('✅ 已自动退出钱包登录');
					} catch (logoutError) {
						console.error('❌ 自动退出钱包失败:', logoutError);
					}
				} else {
					console.log('ℹ️ 钱包连接成功但存在其他错误，保持钱包连接状态');
				}
			}
		}
	}

	// 显示钱包信息按钮点击
	const handleShowWallet = async () => {
		try {
			await openWallet();
		} catch (error) {
			console.error('❌ 打开钱包失败:', error);
			ElMessage.error(t('打开钱包界面失败，请重试'));
		}
	}

	// 通知相关状态
	const notificationDialogVisible = ref(false);
	const notifications = ref<Array<{
		title ?: string;
		createTime ?: string;
		content ?: string;
		[key : string] : any;
	}>>([]);
	const notificationLoading = ref(false);

	// 显示通知对话框
	const showNotificationDialog = async () => {
		if (!userStore.isLoggedIn) {
			ElMessage.warning(t('请先登录后再查看通知消息'));
			return;
		}

		notificationDialogVisible.value = true;
		await fetchNotifications();
	};

	// 获取通知消息列表
	const fetchNotifications = async () => {
		try {
			notificationLoading.value = true;

			const queryDto = {
				userId: userStore.userId,
				lang: i18nStore.locale
			};

			const pageQuery = {
				pageNum: 1,
				pageSize: 10,
				orderByColumn: 'createTime',
				isAsc: 'desc'
			};

			const response = await queryUserNotificationList(queryDto, pageQuery);

			if (response && response.rows) {
				notifications.value = response.rows;
			} else {
				notifications.value = [];
			}
		} catch (error) {
			console.error('获取通知消息失败:', error);
			// ElMessage.error(t('获取通知消息失败，请稍后重试'));
			notifications.value = [];
		} finally {
			if (notificationLoading.value) notificationLoading.value = false;
			if (msgVisible.value) msgVisible.value = false
		}
	};

	// 关闭通知对话框
	const handleNotificationDialogClose = () => {
		notificationDialogVisible.value = false;
		notifications.value = [];
	};

	// 格式化通知时间
	const formatNotificationTime = (timeString) => {
		if (!timeString) return '';
		try {
			const date = new Date(timeString);
			return date.toLocaleString('zh-CN');
		} catch (error) {
			return timeString;
		}
	};


	const setActive = (path : string) => {
		active.value = navList.value.findIndex(nav => nav.path == path)
	}

	defineExpose({
		setActive
	})
</script>

<style lang="css">
	.el-dropdown-menu__item:not(.is-disabled):focus,
	.el-dropdown-menu__item:not(.is-disabled):hover {
		background-color: transparent;
	}
    ::v-deep(.el-dropdown-menu__item){
        width: 200px !important;
    }
</style>
<style lang="css" scoped>
	::v-deep(.navMenuDialog) {
		.el-dialog {
			padding: 0 !important;
			margin: 0 !important;
		}

		.el-dialog__title,
		.el-dialog__header {
			display: none !important;
		}

		.more-menu {
			background-color: rgba(7, 13, 50, 0.73);
			backdrop-filter: blur(5px);
		}

		.more-menu-item {
			display: flex;
			flex-direction: row;
			align-items: center;
			justify-content: space-between;
			height: 100px;
			border: 1px solid #565865;
			font-size: 28px;
			color: white !important;
			padding: 0 20px !important;

		}
	}



	::v-deep(.el-menu) {
		background-color: rgba(7, 13, 50, 0.73);
		backdrop-filter: blur(5px);
		span {
			font-size: 28px !important;
			color: white;
		}
		.el-sub-menu__title,
		.el-menu-item {
			height: 100px;
		}

		.el-menu-item {
			border: 1px solid #565865;
		}

		.el-sub-menu__title:hover,
		.el-menu-item:hover {
			background-color: transparent !important;
		}

		.el-icon {
			font-size: 30px;
			color: white !important;
		}

	}


	.tips {
		width: 350px;
		height: 140px;
		background-image: url('@/assets/images/nav002.png');
		background-repeat: no-repeat;
		background-size: contain;
		z-index: 99999;
		display: flex;
		align-items: center;
		padding: 10px;
		box-sizing: border-box;
		line-height: 100%;
		font-size: 16px !important;
	}


	.mobile-bar {
		height: 60px;
		display: flex;
		background-color: #02051B;
		color: #FFF;
		padding: 0 30px;
		box-sizing: border-box;
		font-size: 32px;
		align-items: center;
		justify-content: space-between;

		.more {
			font-size: 20px;
		}
	}


	::v-deep(.nav-btn) {
		background: transparent;
		border: none;
		color: #FFF;
	}

	::v-deep(.button-shadow) {
		border: 1px solid rgba(40, 86, 250, 1);
		box-shadow: 0px 4px 11.2px 0px rgba(40, 86, 250, 0.8);
	}


	::v-deep(.ex-button) {
		background: rgba(40, 86, 250, 1);
		border: none;
		color: #FFF;
	}

	::v-deep(.ex-button):hover {
		color: #aaa;
	}

	::v-deep(.wallet-info-button) {
		background: #67C23A;
		border: none;
		color: #FFF;
		height: 30px;
		font-size: 16px;
	}

	::v-deep(.wallet-info-button):hover {
		background: #85CE61;
		color: #FFF;
	}


	@media (min-width: 750) {
		body {
			display: flex;
			      : center;
		}

		#app {
			display: grid;
			grid-template-columns: 1fr 1fr;
			padding: 0 2rem;
		}
	}

	/* 通知对话框样式 */
	.notification-list {
		max-height: 400px;
		overflow-y: auto;
		background-color: #1a1a1a;
		border-radius: 8px;
		padding: 8px;
		border: 1px solid #333;
	}

	.notification-item {
		padding: 16px;
		border-bottom: 1px solid #333;
		margin-bottom: 8px;
		background-color: #2a2a2a;
		border-radius: 6px;
		transition: all 0.2s ease;
		border: 1px solid #3a3a3a;
	}

	.notification-item:hover {
		background-color: #333;
		border-color: #2856FA;
		transform: translateY(-1px);
		box-shadow: 0 4px 12px rgba(40, 86, 250, 0.2);
	}

	.notification-item:last-child {
		border-bottom: none;
		margin-bottom: 0;
	}

	.notification-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 8px;
	}

	.notification-title {
		font-weight: bold;
		color: #ffffff;
		font-size: 15px;
	}

	.notification-time {
		color: #b0b0b0;
		font-size: 12px;
		background-color: #333;
		padding: 4px 8px;
		border-radius: 12px;
		font-weight: 500;
		border: 1px solid #444;
	}

	.notification-content {
		color: #e0e0e0;
		font-size: 14px;
		line-height: 1.6;
		word-break: break-word;
		background-color: #222;
		padding: 12px;
		border-radius: 4px;
		border-left: 3px solid #2856FA;
		border: 1px solid #3a3a3a;
	}

	.text-center {
		text-align: center;
		padding: 20px;
		color: #b0b0b0;
		font-size: 14px;
	}

	::v-deep(.el-tooltip__trigger) {
		outline: none !important;
	}

	.msg-item:hover {
		color: #60BEFF;
		cursor: pointer;
	}

	.navs-btn {
		font-size: 16px;
		line-height: 20px;
		height: 30px;
		margin: 6px;
		display: flex;
		flex-direction: row;
		justify-content: center;
		align-items: center;
		cursor: pointer;
	}

	.line {
		border-bottom: 1px solid #0064FF;
	}

	.navs-btn.active {
		padding: 0 10px;
		background-color: #2856FA;
		color: white;
		border-radius: 5px;
	}

	.menu__item {
		color: #409eff !important;
	}

	.sign-out {
		font-size: 18px;
		margin: 0 20px;
		color: #999;
		cursor: pointer;
	}

	.login-btn {
		font-size: 16px;
		min-width: 60px;
		line-height: 38px;
		font-size: 14px;
		border-radius: 5px;
		padding: 0 20px;
		text-align: center;
		cursor: pointer;
		border: 1px solid #125D9D
	}

	.el-button {
		border: none !important;
	}

	.truncate-1 {
		display: -webkit-box;
		-webkit-line-clamp: 1;
		-webkit-box-orient: vertical;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
