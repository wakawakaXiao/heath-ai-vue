import {
	useDisconnect,
	useAppKit,
	useAppKitNetwork,
	useAppKitAccount,
} from "@reown/appkit/vue";
import {
	computed
} from 'vue';

const accountInfo = useAppKitAccount();

// 移除组件外部的 watch，改为在需要时动态创建
const isLoggedIn = computed(() => {
	return !!(accountInfo.value && accountInfo.value.address);
});

export function getLoginStatus() {
	return {
		isLoggedIn: isLoggedIn.value,
		accountInfo: accountInfo.value,
		address: accountInfo.value?.address || null
	};
}

export function loginWallet() {
	try {
		const { open } = useAppKit();
		return open({
			view: "Connect",
			namespace: "solana"
		}).then(() => {
			return getLoginStatus();
		}).catch((error) => {
			console.error('Login failed:', error);
			throw error;
		});
	} catch (error) {
		console.error('Failed to open AppKit:', error);
		throw error;
	}
}

export function showWallet() {
	try {
		const { open } = useAppKit();

		if (isLoggedIn.value) {
			// 如果已登录，显示钱包信息界面
			return open({
				view: "Account",
				namespace: "solana"
			});
		} else {
			// 如果未登录，显示连接界面
			return open({
				view: "Connect",
				namespace: "solana"
			});
		}
	} catch (error) {
		console.error('Failed to show wallet:', error);
		throw error;
	}
}

export function payByWallet() {
	try {
		const { open } = useAppKit();
		
		console.log('🔄 正在打开转账对话框...');
		
		// 使用 AppKit 的 open 方法打开转账对话框
		return open({
			view: "WalletSend",
			namespace: "solana"
		}).then(() => {
			console.log('✅ 转账对话框已打开');
			return getLoginStatus();
		}).catch((error) => {
			console.error('❌ 打开转账对话框失败:', error);
			throw error;
		});
	} catch (error) {
		console.error('❌ payByWallet 函数错误:', error);
		throw error;
	}
}

export {
	accountInfo,
	isLoggedIn
}; 