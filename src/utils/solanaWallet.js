import {
	useWallet,
	useConnection
} from "@solana/wallet-adapter-react";
import {
	clusterApiUrl,
	LAMPORTS_PER_SOL,
	PublicKey,
	SystemProgram,
	Transaction
} from "@solana/web3.js";
import {
	createAssociatedTokenAccountInstruction,
	getAssociatedTokenAddress,
	getMint,
	createTransferCheckedInstruction,
} from "https://esm.sh/@solana/spl-token";

import {
	ElMessage,
	ElLoading
} from "element-plus";
// 发送SOL交易
export const sendSOLTransaction = async (wallet, connection, sendTransaction) => {
	try {
		const {
			blockhash
		} = await connection.getLatestBlockhash();
		console.log(blockhash);
		// 接收地址
		const recipientPublicKey = new PublicKey(wallet.to);
		const publicKey = wallet.from;
		// 创建交易&添加指令
		const transaction = new Transaction({
			'recentBlockhash': blockhash,
			feePayer: publicKey,
		}).add(
			SystemProgram.transfer({
				fromPubkey: publicKey,
				toPubkey: recipientPublicKey,
				lamports: wallet.amount * LAMPORTS_PER_SOL,
			})
		);
		// 发送交易
		console.log('transaction', transaction);
		const signature = await sendTransaction(transaction, connection);
		console.log("Transaction signature:", signature);
	} catch (error) {
		let msg = String(error);
		if (msg.indexOf('User rejected the request') != -1) {
			msg = '用户拒绝签名'
		}
		return {
			success: false
		};
	}
};

// 发送交易
export const sendMintTransaction = async (wallet, connection, sendTransaction) => {
	try {
		// 需要获取配置
		const MINT_ADDRESS = new PublicKey(wallet.mint);
		const MERCHANT_OWNER = new PublicKey(wallet.to);
		const payerPubkey = wallet.from;
		const mintInfo = await getMint(connection, MINT_ADDRESS);
		const decimals = mintInfo.decimals;
		const amount = BigInt(Math.round(wallet.amount * Math.pow(10, decimals)));

		// 3) 计算双方 ATA
		const payerAta = await getAssociatedTokenAddress(MINT_ADDRESS, payerPubkey, false);
		const merchantAta = await getAssociatedTokenAddress(MINT_ADDRESS, MERCHANT_OWNER, false);

		// 4) 构建交易
		const tx = new Transaction();

		// 如果商户 ATA 不存在，买家代付创建
		const merchantAtaInfo = await connection.getAccountInfo(merchantAta);
		if (!merchantAtaInfo) {
			tx.add(
				createAssociatedTokenAccountInstruction(
					payerPubkey, // fee payer
					merchantAta,
					MERCHANT_OWNER,
					MINT_ADDRESS
				)
			);
		}
		console.log(new PublicKey(payerAta).toString(), '开始交易');
		// 检查买家 ATA
		const payerAtaInfo = await connection.getAccountInfo(payerAta);
		if (!payerAtaInfo) {
			throw new Error("买家没有该代币的 ATA，请先接收过一次该代币");
		}

		// 添加 transferChecked 指令
		tx.add(
			createTransferCheckedInstruction(
				payerAta,
				MINT_ADDRESS,
				merchantAta,
				payerPubkey,
				Number(amount),
				decimals
			)
		);

		// 设置近期区块哈希 & fee payer
		tx.recentBlockhash = (await connection.getLatestBlockhash("finalized")).blockhash;
		tx.feePayer = payerPubkey;

		const res = await sendTransaction(tx, connection);
		// // 让钱包签名并发送
		// const signed = await signTransaction(tx);
		// const sig = await connection.sendRawTransaction(signed.serialize(), {
		// 	skipPreflight: false
		// });
		// const res = await connection.confirmTransaction(sig);
		console.log(res);
		// 支付成功
		return {
			sig: sig,
			success: true
		};
	} catch (error) {
		console.error('Error sending transaction:', error);
		return {
			error,
			success: false
		};
	}
};