import {
	defineStore
} from 'pinia'
import {
	connectSSE,
	closeSSE
} from '../api/notification.js'

import {
	ElMessage,
	ElMessageBox
} from 'element-plus';
import {
	getChallenge,
	login
} from '../api/user.js';
import {
	SignatureUtils
} from '../utils/signature.js';
export const useUserStore = defineStore('user', {
	state: () => ({
		// 钱包地址
		address: '',
		// 认证token
		token: '',
		// 用户ID
		userId: null,
		// 是否已登录
		isLoggedIn: false,
		// AI会话ID
		aiSessionId: '',
		// 用户自己的邀请码（用于分享给其他人）
		myInviteCode: '',
		// 用户自己的邀请链接（用于分享给其他人）
		myInviteLink: '',
		// SSE通知连接
		notificationEventSource: null,
		// 重连定时器
		reconnectTimer: null,
		// 重连次数
		reconnectCount: 0,
		// 最大重连次数
		maxReconnectAttempts: 10,
		scrollTop: 0, //页面滚动，用于首页加载到线路图动效
		getAdapter: {
			setVisible: (e) => {},
			disconnect: () => {},
		},
		isAdapter: false, //是否点击钱包插件授权登录
		isAdapterCount: 0,
	}),

	getters: {
		// 用户信息
		userInfo: (state) => ({
			address: state.address,
			token: state.token,
			userId: state.userId,
			isLoggedIn: state.isLoggedIn,
			myInviteCode: state.myInviteCode,
			myInviteLink: state.myInviteLink,
			aiSessionId: state.aiSessionId
		})
	},

	actions: {
		/**
		 * 设置登录状态
		 * @param {string} address - 钱包地址
		 * @param {string} token - 认证token
		 * @param {number} userId - 用户ID
		 * @param {string} myInviteCode - 用户自己的邀请码（可选）
		 * @param {string} myInviteLink - 用户自己的邀请链接（可选）
		 */
		setLogin(address, token, userId, myInviteCode = null, myInviteLink = null) {
			this.address = address
			this.token = token
			this.userId = userId
			this.isLoggedIn = true

			// 保存用户自己的邀请信息（用于分享）
			if (myInviteCode) {
				this.myInviteCode = myInviteCode
			}
			if (myInviteLink) {
				this.myInviteLink = myInviteLink
			}

			// 保存token到localStorage，供request.js使用
			localStorage.setItem('auth_token', token)
			localStorage.setItem('auth_user_id', userId)
			localStorage.setItem('auth_user_address', address)
			localStorage.setItem('auth_user_invite_code', myInviteCode)
			localStorage.setItem('auth_user_invite', myInviteLink)


			// 为新用户生成AI会话ID
			this.generateAiSessionId()

			// 重置重连状态
			this.resetReconnectState()

			// 建立通知连接
			this.connectNotification()
		},
		/**
		 * 页面滚动scrollTop
		 * @param {number} scrollTop
		 */
		setHomeScrollTop(scrollTop) {
			this.scrollTop = scrollTop
		},
		setIsAdapter(e) {
			this.isAdapter = e;
			this.isAdapterCount = 0;
		},
		/**
		 * 设置钱包项目信息并登录
		 * @param {Object} e
		 */
		setAdapter(e) {
			this.getAdapter = e;
			const {
				signMessage,
				publicKey,
				disconnect
			} = e;
			if (e.publicKey) {
				this.isAdapterCount++; //打开选择钱包弹窗时会调用一次 点击指定钱包授权时调用第二次
				new Promise(async (resolve, reject) => {
					// 有钱包地址但未登录时
					try {
						if (!this.isAdapter) return;
						if (e.publicKey && this.isLoggedIn == false && this.isAdapterCount == 1) {
							const message = new TextEncoder().encode("Al-Healthn");
							const signmsg = await signMessage(message);
							console.log(signmsg);
							let walletAddress = new(e.PublicKey)(e.publicKey).toString();
							if (!walletAddress) {
								throw new Error(t('钱包连接失败'));
							}
							// 获取后台challenge
							const challenge = await getChallenge(walletAddress, 'solana');
							// 生成签名
							const signature = SignatureUtils.signLoginRequest(walletAddress,
								'solana', challenge.nonce);
							// 获取要使用的邀请码（来自URL，这是别人的邀请码）
							const inviteCode = localStorage.getItem('invite_code');
							// 后台登录
							const loginResponse = await login(walletAddress, 'solana', challenge
								.nonce, signature,
								inviteCode || undefined);
							if (loginResponse.success) {
								// 记录到user store，包含邀请信息
								this.setLogin(
									walletAddress,
									loginResponse.token,
									loginResponse.userId,
									loginResponse.inviteCode, // 用户B自己的邀请码
									loginResponse.inviteLink // 用户B自己的邀请链接
								);
								// 显示登录成功提示
								// ElMessage.success(t('钱包登录成功！'));
							} else {
								throw new Error(loginResponse.message || t('后台认证失败'));
							}
						}
					} catch (error) {
						//TODO handle the exception
						if(String(error).indexOf('User rejected the request.')!=-1){
							disconnect();
						}
						console.log(error);
					}
				});
			}
		},
		/**
		 * 设置用户自己的邀请码
		 * @param {string} myInviteCode - 用户自己的邀请码
		 */
		setMyInviteCode(myInviteCode) {
			this.myInviteCode = myInviteCode
		},

		/**
		 * 获取用户自己的邀请码
		 * @returns {string} 邀请码
		 */
		getMyInviteCode() {
			return this.myInviteCode
		},

		/**
		 * 获取用户自己的邀请链接
		 * @returns {string} 邀请链接
		 */
		getMyInviteLink() {
			return this.myInviteLink
		},

		/**
		 * 退出登录
		 */
		logout() {
			this.address = ''
			this.token = ''
			this.userId = null
			this.isLoggedIn = false
			this.myInviteCode = ''
			this.myInviteLink = ''

			// 清理localStorage中的token
			localStorage.removeItem('auth_token')
			localStorage.removeItem('auth_user_id')
			localStorage.removeItem('auth_user_address')
			localStorage.removeItem('auth_user_invite')
			localStorage.removeItem('auth_user_invite_code')

			// 清理AI会话ID
			this.aiSessionId = ''

			// 断开通知连接
			if (this.notificationEventSource) {
				closeSSE(this.notificationEventSource)
				this.notificationEventSource = null
				console.log('通知连接已断开')
			}

			// 清理重连状态
			this.resetReconnectState()
		},

		/**
		 * 初始化状态
		 * 注意：页面刷新后需要重新登录，状态不会持久化
		 */
		init() {
			// 页面刷新后，所有状态都会重置
			// 用户需要重新登录才能获取状态
			console.log('用户状态已初始化，需要重新登录')
			this.token = localStorage.getItem('auth_token')
			this.userId = localStorage.getItem('auth_user_id')
			this.address = localStorage.getItem('auth_user_address')
			this.myInviteLink = localStorage.getItem('auth_user_invite')
			this.myInviteCode = localStorage.getItem('auth_user_invite_code')

			if (this.userId || this.token) {
				this.isLoggedIn = true
			}
		},

		/**
		 * 生成唯一的AI会话ID
		 */
		generateAiSessionId() {
			if (!this.isLoggedIn) return

			const sessionId = `ai-session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
			this.aiSessionId = sessionId
			console.log('生成新的AI会话ID:', sessionId)
			return sessionId
		},

		/**
		 * 建立通知连接
		 */
		connectNotification() {
			if (!this.isLoggedIn || !this.userId) {
				console.log('用户未登录，跳过通知连接')
				return
			}

			try {
				// 如果已有连接，先断开
				if (this.notificationEventSource) {
					closeSSE(this.notificationEventSource)
					this.notificationEventSource = null
				}

				// 清除之前的重连定时器
				if (this.reconnectTimer) {
					clearTimeout(this.reconnectTimer)
					this.reconnectTimer = null
				}

				// 建立新的通知连接，传递回调函数和错误处理函数
				this.notificationEventSource = connectSSE(
					this.userId,
					(data) => this.showNotificationAlert(data),
					(error) => this.handleConnectionError()
				)

				console.log('通知连接已建立，用户ID:', this.userId)

			} catch (error) {
				console.error('建立通知连接失败:', error)
				// 连接失败，启动重连
				this.scheduleReconnect()
			}
		},



		/**
		 * 处理连接错误
		 */
		handleConnectionError() {
			// 重置连接状态
			this.notificationEventSource = null

			// 如果用户仍然登录，尝试重连
			if (this.isLoggedIn && this.userId) {
				this.scheduleReconnect()
			} else {
				// 用户已退出登录，清理重连状态
				this.resetReconnectState()
			}
		},

		/**
		 * 安排重连
		 */
		scheduleReconnect() {
			// 如果用户已退出登录，停止重连
			if (!this.isLoggedIn || !this.userId) {
				console.log('用户已退出登录，停止重连')
				this.resetReconnectState()
				return
			}

			// 如果已达到最大重连次数，停止重连
			if (this.reconnectCount >= this.maxReconnectAttempts) {
				console.error('已达到最大重连次数，停止重连')
				return
			}

			// 计算重连延迟时间（指数退避）
			const delay = Math.min(1000 * Math.pow(2, this.reconnectCount), 30000)

			console.log(`安排重连，${delay}ms后重试，第${this.reconnectCount + 1}次`)

			this.reconnectTimer = setTimeout(() => {
				// 再次检查用户登录状态
				if (!this.isLoggedIn || !this.userId) {
					console.log('重连前检查：用户已退出登录，停止重连')
					this.resetReconnectState()
					return
				}

				this.reconnectCount++
				console.log(`开始第${this.reconnectCount}次重连`)
				this.connectNotification()
			}, delay)
		},

		/**
		 * 重置重连状态
		 */
		resetReconnectState() {
			this.reconnectCount = 0
			if (this.reconnectTimer) {
				clearTimeout(this.reconnectTimer)
				this.reconnectTimer = null
			}
		},



		/**
		 * 显示通知提示
		 * @param {Object} notification - 通知数据
		 */
		showNotificationAlert(notification) {
			const {
				title,
				content
			} = notification

			// 如果title和content都为空，不显示提示
			if (!title && !content) return

			// 构建提示内容
			let message = ''
			if (title) {
				message += title
			}
			if (content) {
				if (message) message += '\n\n'
				message += content
			}

			// 在页面顶部显示提示条
			const toast = document.createElement('div')
			toast.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                background: #007bff;
                color: white;
                padding: 12px 20px;
                text-align: center;
                font-size: 14px;
                z-index: 9999;
                transform: translateY(-100%);
                transition: transform 0.3s ease;
                box-shadow: 0 2px 10px rgba(0,0,0,0.1);
              `
			toast.textContent = message

			// 添加到页面
			document.body.appendChild(toast)

			// 显示动画
			setTimeout(() => {
				toast.style.transform = 'translateY(0)'
			}, 100)

			// 自动隐藏
			setTimeout(() => {
				toast.style.transform = 'translateY(-100%)'
				setTimeout(() => {
					if (document.body.contains(toast)) {
						document.body.removeChild(toast)
					}
				}, 300)
			}, 4000)
		},



	}
})