import {
  useDisconnect,
  useAppKit,
  useAppKitNetwork,  
  useAppKitAccount,
} from "@reown/appkit/vue";
import { watch, computed } from 'vue';

const openAppKit = () => {
  try {
    const { open } = useAppKit();
    return open({ view: "Connect", namespace: "solana" });
  } catch (error) {
    console.error('Failed to open AppKit:', error);
    throw error;
  }
};

const accountInfo = useAppKitAccount();

watch(accountInfo, (newAccountInfo, oldAccountInfo) => {
  console.log('Account info changed:', newAccountInfo);
  
  if (newAccountInfo && newAccountInfo.address) {
    console.log('User logged in successfully:', newAccountInfo.address);
  } else if (!newAccountInfo || !newAccountInfo.address) {
    console.log('User logged out or not connected');
  }
}, { immediate: true, deep: true });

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
  return openAppKit().then(() => {
    return getLoginStatus();
  }).catch((error) => {
    console.error('Login failed:', error);
    throw error;
  });
}

export function showWallet() {
  try {
    const { open } = useAppKit();
    
    if (isLoggedIn.value) {
      // 如果已登录，显示钱包信息界面
      return open({ view: "Account", namespace: "solana" });
    } else {
      // 如果未登录，显示连接界面
      return open({ view: "Connect", namespace: "solana" });
    }
  } catch (error) {
    console.error('Failed to show wallet:', error);
    throw error;
  }
}

export { accountInfo, isLoggedIn };