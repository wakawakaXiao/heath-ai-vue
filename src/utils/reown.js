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

export { accountInfo, isLoggedIn };