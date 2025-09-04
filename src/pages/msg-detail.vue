<template>
	<div class="flex-direction " style="padding: 50px;">
		<h1>Vue3 + React 混合项目</h1>
		<p>下面是从 Vue 调用的 React 组件：</p>
		<ReactHost />
		<div class="flex justify-between">
			<el-button style="padding: 50px; font-size: 50px;" @click="handleClose">断开链接</el-button>
			<el-button style="padding: 50px; font-size: 50px;" @click="handleSOLTransaction">SOL交易</el-button>
			<el-button style="padding: 50px; font-size: 50px;" @click="handleTransaction">交易</el-button>
		</div>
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
		sendTransaction,
		sendSOLTransaction
	} from '@/utils/solanaService';
	
	const userStore = useUserStore()
	const handleClose=()=>{
		const {
			disconnect,
		} = userStore.getAdapter
		return disconnect()
	}
	
	const handleSOLTransaction= async()=>{
		const {
			connection,
			sendTransaction,
			publicKey
		} = userStore.getAdapter
		const wallet = {
			from:publicKey.toString(),//当前钱包
			to:'J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ',
			amount:0.525
		}
		sendSOLTransaction(wallet,connection,sendTransaction)
	}
	const handleTransaction = async () => {
		try {
			const {
				connection,
				publicKey,
				// sendTransaction,
				PublicKey,
				disconnect,
				setVisible
			} = userStore.getAdapter
			
			return sendTransaction({
				mint:'5SWf8B895w5C2fDG4KXmEAE2ZZaeU6VYckWJ9BNbarBC',
				to:'J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ',
				amount:0.125
			},connection)
			 
			// return setVisible(true)
			// return disconnect()
			console.log(connection, publicKey);
			const {
				blockhash
			} = await connection.getLatestBlockhash();
			const mint = {
				"ai.blockchain.operation.public.key": "J5mJAiDSfm5CoHbY5a6TpFQ1LxRHmDShQuzzh8iit8VQ",
				"ai.blockchain.usdt.mint": "5SWf8B895w5C2fDG4KXmEAE2ZZaeU6VYckWJ9BNbarBC"
			}
			console.log(blockhash);
			// 接收地址
			const recipientPublicKey = new PublicKey('8TvKUm9Vyj97Knk4oEhTxrE6oduUbbPvF37ZpNTAWhVi');
			console.log('555', new PublicKey(publicKey).toString())

			// 创建交易&添加指令
			const transaction = new Transaction({
				'recentBlockhash': blockhash,
				feePayer: publicKey,
			}).add(
				SystemProgram.transfer({
					fromPubkey: publicKey,
					toPubkey: recipientPublicKey,
					lamports: 0.011 * LAMPORTS_PER_SOL,
				})
			);

			//       // 发送交易
			console.log('transaction', transaction);
			const signature = await sendTransaction(transaction, connection);
			console.log("Transaction signature:", signature);
			return
		} catch (error) {
			//TODO handle the exception
			console.log(error);
		}
	}
</script>