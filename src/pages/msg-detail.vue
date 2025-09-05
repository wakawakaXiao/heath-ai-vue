<template>
	<div class="flex-direction " style="padding: 50px;">
		<h1>Vue3 + React 混合项目</h1>
		<p>下面是从 Vue 调用的 React 组件：</p>
		<!-- <ReactHost /> -->
		<el-button style="padding: 50px; font-size: 50px;" @click="handleSOLTransaction">sol交易</el-button>
		<el-button style="padding: 50px; font-size: 50px;" @click="handleTransaction">其他交易</el-button>
		<el-button style="padding: 50px; font-size: 50px;" @click="handleClose">断开</el-button>
		<el-button style="padding: 50px; font-size: 50px;" @click="handleOpen">授权</el-button>
	</div>
</template>

<script setup>
	// import ReactHost from '@/components/ReactHost.vue'
	import {
		useUserStore
	} from '../store/user.js';
	import {
		sendSOLTransaction,
		sendMintTransaction
	} from '@/utils/solanaWallet';

	import { ElMessage, ElLoading } from "element-plus";
	import {
		useI18n
	} from 'vue-i18n'
	const {
		t
	} = useI18n()

	const userStore = useUserStore()
	const handleClose = () => {
		const {
			disconnect
		} = userStore.getAdapter
		disconnect();
	}
	const handleOpen = () => {
		const {
			setVisible,
		} = userStore.getAdapter;
		setVisible(true)
	}
	const handleTransaction = async () => {
		try {
			const res = await sendMintTransaction({
				mint: '5SWf8B895w5C2fDG4KXmEAE2ZZaeU6VYckWJ9BNbarBC',
				to: 'J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ',
				amount: 0.125
			})
			console.log(res);
		} catch (error) {
			//TODO handle the exception
			ElMessage.error(t(error.msg))
			console.log(error);
		}
	}
	const handleSOLTransaction = async () => {
		try {
			const amount = 1;
			const wallet = {
				amount: 0.011,
				to: 'CGSnVTViwBiZqnYrSq3mBa8t5Hgh6YuGBzuPU8ui45zh'
			}
			const res =await sendSOLTransaction(wallet)
			console.log(res);
		} catch (error) {
			//TODO handle the exception
			ElMessage.error(t(error.msg))
			console.log(error);
		}
	}
</script>