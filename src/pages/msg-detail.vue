<template>
	<div class="flex-direction " style="padding: 50px;">
		<h1>Vue3 + React 混合项目</h1>
		<p>下面是从 Vue 调用的 React 组件：</p>
		<ReactHost />
		<el-button style="padding: 50px; font-size: 50px;" @click="handleSOLTransaction">sol交易</el-button>
		<el-button style="padding: 50px; font-size: 50px;" @click="handleTransaction">其他交易</el-button>
		<el-button style="padding: 50px; font-size: 50px;" @click="handleClose">断开</el-button>
		<el-button style="padding: 50px; font-size: 50px;" @click="handleOpen">授权</el-button>
	</div>
</template>

<script setup>
	import ReactHost from '@/components/ReactHost.vue'
	import {
		clusterApiUrl,
		LAMPORTS_PER_SOL,
		PublicKey,
		SystemProgram,
		Transaction
	} from "@solana/web3.js";
	import {
		useUserStore
	} from '../store/user.js';
	import {
		sendSOLTransaction,
		sendMintTransaction
	} from '@/utils/solanaWallet';

import { useI18n } from 'vue-i18n'
const { t } = useI18n()

	const userStore = useUserStore()
	const handleClose=()=>{
		const {
			disconnect
		} = userStore.getAdapter
		disconnect();
	}
	const handleOpen=()=>{
		const {
			setVisible,
		} = userStore.getAdapter;
		setVisible(true)
	}
	const handleTransaction = async () => {
		try {
			const {
				connection,
				publicKey,
				sendTransaction,
			} = userStore.getAdapter
			const res=await sendMintTransaction({
				from: publicKey,
				mint: '5SWf8B895w5C2fDG4KXmEAE2ZZaeU6VYckWJ9BNbarBC',
				to: 'J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ',
				amount: 0.125
			}, connection, sendTransaction)
			console.log(66565);
			console.log(res,555);
		} catch (error) {
			//TODO handle the exception
			console.log(566);
			console.log(error);
		}
	}
	const handleSOLTransaction = async () => {
		try {
			const {
				connection,
				publicKey,
				PublicKey,
				disconnect,
				setVisible,
				sendTransaction,
			} = userStore.getAdapter
			const amount = 1;
			const wallet = {
				amount: 0.011,
				from: publicKey,
				to: '8TvKUm9Vyj97Knk4oEhTxrE6oduUbbPvF37ZpNTAWhVi'
			}
			return sendSOLTransaction(wallet, connection, sendTransaction)
			// const {
			// 	blockhash
			// } = await connection.getLatestBlockhash();
			// console.log(blockhash);
			// // 接收地址
			// const recipientPublicKey = new PublicKey(recipientAddress);
			// console.log('555', new PublicKey(publicKey).toString())

			// // 创建交易&添加指令
			// const transaction = new Transaction({
			// 	'recentBlockhash': blockhash,
			// 	feePayer: publicKey,
			// }).add(
			// 	SystemProgram.transfer({
			// 		fromPubkey: publicKey,
			// 		toPubkey: recipientPublicKey,
			// 		lamports: amount * LAMPORTS_PER_SOL,
			// 	})
			// );

			// // 发送交易
			// console.log('transaction', transaction);
			// const signature = await sendTransaction(transaction, connection);
			// console.log("Transaction signature:", signature);
		} catch (error) {
			//TODO handle the exception
			alert(t(error.msg))
			console.log(error);
		}
	}
</script>