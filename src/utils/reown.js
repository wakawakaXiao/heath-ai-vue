import {
	useDisconnect,
	useAppKit,
	useAppKitNetwork,
	useAppKitAccount,
} from "@reown/appkit/vue";
import { ref, watch } from "vue";

/**
 * Reown AppKit 钱包工具类
 * 提供简单的钱包操作功能
 */

// 全局状态监控
let accountHook = null;
let isMonitoring = false;
const walletStatusCallbacks = [];

/**
 * 初始化钱包状态监控
 * 必须在Vue组件上下文中调用
 */
export function initWalletMonitor() {
	if (isMonitoring) return;
	
	try {
		accountHook = useAppKitAccount();
		isMonitoring = true;
		
		// 监控账户状态变化
		watch(
			() => accountHook.value?.address,
			(newAddress, oldAddress) => {
				console.log('🔄 钱包状态变化:', { oldAddress, newAddress });
				
				// 通知所有监听器
				walletStatusCallbacks.forEach(callback => {
					try {
						callback({
							isConnected: !!newAddress,
							address: newAddress || null,
							wasConnected: !!oldAddress
						});
					} catch (error) {
						console.error('❌ 钱包状态回调执行失败:', error);
					}
				});
			},
			{ immediate: false }
		);
		
		console.log('✅ 钱包状态监控已启动');
	} catch (error) {
		console.error('❌ 钱包状态监控启动失败:', error);
		isMonitoring = false;
	}
}

/**
 * 添加钱包状态变化监听器
 * @param {Function} callback 回调函数，参数为 { isConnected, address, wasConnected }
 */
export function onWalletStatusChange(callback) {
	if (typeof callback === 'function') {
		walletStatusCallbacks.push(callback);
		console.log('✅ 已添加钱包状态监听器');
	}
}

/**
 * 移除钱包状态变化监听器
 * @param {Function} callback 要移除的回调函数
 */
export function offWalletStatusChange(callback) {
	const index = walletStatusCallbacks.indexOf(callback);
	if (index > -1) {
		walletStatusCallbacks.splice(index, 1);
		console.log('✅ 已移除钱包状态监听器');
	}
}

/**
 * 钱包登录
 * 打开连接界面，等待用户连接，返回钱包地址
 * @returns {Promise<string|null>} 钱包地址或null
 */
export async function loginWallet() {
	try {
		const { open } = useAppKit();
		
		// 确保监控已启动
		if (!accountHook) {
			accountHook = useAppKitAccount();
		}
		
		// 打开连接界面
		await open({
			view: "Connect",
			namespace: "solana"
		});
		
		// 等待连接成功，轮询获取地址
		let attempts = 0;
		const maxAttempts = 20;
		
		while (attempts < maxAttempts) {
			await new Promise(resolve => setTimeout(resolve, 500));
			
			if (accountHook.value?.address) {
				return accountHook.value.address;
			}
			
			attempts++;
		}
		
		throw new Error('钱包连接超时');
	} catch (error) {
		console.error('❌ 钱包登录失败:', error);
		throw error;
	}
}

/**
 * 打开钱包界面
 * 显示已连接钱包的账户信息
 * @returns {Promise} 操作结果
 */
export async function openWallet() {
	try {
		const { open } = useAppKit();
		return await open({
			view: "Account",
			namespace: "solana"
		});
	} catch (error) {
		console.error('❌ 打开钱包失败:', error);
		throw error;
	}
}

/**
 * 查询钱包登录状态
 * @returns {Object} 钱包状态信息
 */
export function getWalletStatus() {
	try {
		// 如果监控未启动，尝试获取状态
		if (!accountHook) {
			const accountInfo = useAppKitAccount();
			return {
				isConnected: !!(accountInfo.value?.address),
				address: accountInfo.value?.address || null
			};
		}
		
		// 使用全局监控的accountHook
		return {
			isConnected: !!(accountHook.value?.address),
			address: accountHook.value?.address || null
		};
	} catch (error) {
		console.error('❌ 获取钱包状态失败:', error);
		return {
			isConnected: false,
			address: null
		};
	}
}

/**
 * 打开钱包支付界面
 * @returns {Promise} 操作结果
 */
export async function openWalletPay() {
	try {
		const { open } = useAppKit();
		return await open({
			view: "WalletSend",
			namespace: "solana"
		});
	} catch (error) {
		console.error('❌ 打开支付界面失败:', error);
		throw error;
	}
}

/**
 * 退出钱包登录
 * 断开钱包连接
 * @returns {Promise} 操作结果
 */
export async function logoutWallet() {
	try {
		const { disconnect } = useDisconnect();
		await disconnect();
		console.log('✅ 钱包已退出登录');
	} catch (error) {
		console.error('❌ 退出钱包失败:', error);
		throw error;
	}
}