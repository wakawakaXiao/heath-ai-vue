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
	createTransferCheckedInstruction,
	createTransferInstruction,
	getAssociatedTokenAddress,
	TOKEN_PROGRAM_ID,
	getMint,
} from "https://esm.sh/@solana/spl-token";

import {
	useUserStore
} from "@/store/user";
import {
	ElMessage,
	ElLoading
} from "element-plus";
// 发送SOL交易
export const sendSOLTransaction = async (wallet) => {
	return new Promise(async (resolve, reject) => {
		try {
			const userStore = useUserStore()
			const {
				connection,
				publicKey,
				sendTransaction,
			} = userStore.getAdapter
			const {
				blockhash
			} = await connection.getLatestBlockhash();
			// 接收地址
			const fromPubkey = publicKey
			const recipientPublicKey = new PublicKey(wallet.to);
			// console.log(userStore.address,'===' , fromPubkey.toSting());
			// if ( new PublicKey(userStore.address) !== fromPubkey) {
			// 	return resolve({
			// 		message: '请使用授权登录钱包交易',
			// 		state:1,
			// 		success: false
			// 	})
			// }
			// 创建交易&添加指令
			const transaction = new Transaction({
				'recentBlockhash': blockhash,
				feePayer: fromPubkey,
			}).add(
				SystemProgram.transfer({
					fromPubkey: fromPubkey,
					toPubkey: recipientPublicKey,
					lamports: wallet.amount * LAMPORTS_PER_SOL,
				})
			);
			// 发送交易
			console.log('transaction', transaction);
			const signature = await sendTransaction(transaction, connection);
			console.log('signature', signature);
			resolve({
				sign: signature,
				message: '交易成功',
				success: true
			})
		} catch (error) {
			console.error(error);
			let msg = String(error);
			let state = 0;
			if (msg.indexOf('User rejected the request') != -1) {
				msg = '取消支付'
				state = 1;
			} else if (msg.indexOf('WalletSendTransactionError') != -1) {
				msg = '交易失败';
				state = 1;
			}
			resolve({
				state,
				message: msg,
				success: false
			})
		}
	})
};
// 发送SOL交易
export const sendPDATransaction = async (wallet) => {
	return new Promise(async (resolve, reject) => {
		try {
			const userStore = useUserStore()
			const {
				connection,
				publicKey,
				PublicKey,
				sendTransaction,
			} = userStore.getAdapter
			// =======================
			// 获取源 Token 账户
			const MINT_ADDRESS = new PublicKey(wallet.mint);
			const mintInfo = await getMint(connection, MINT_ADDRESS);
			const decimals = mintInfo.decimals;
			const amount = BigInt(Math.round(wallet.amount * Math.pow(10, decimals)));
			// 获取源地址
			const sourceTokenAccount = await getAssociatedTokenAddress(MINT_ADDRESS, publicKey);
			// const destinationTokenAccount = await getAssociatedTokenAddress(MINT_ADDRESS,toPdaAddress);
			const destinationTokenAccount = new PublicKey(wallet.to)
			// 创建转账指令
			const transferInstruction = createTransferInstruction(
				sourceTokenAccount, // 源 Token 账户地址
				destinationTokenAccount, // 目标 Token 账户地址
				publicKey, // 发送者的公钥
				Number(amount),
				[] // 签名者（留空）
			);
			// 创建交易
			const transaction = new Transaction().add(transferInstruction);
			// 发送交易
			const signature = await sendTransaction(transaction, connection);
			console.log('Transaction sent:', signature);
			resolve({
				sign: signature,
				message: '支付成功',
				success: true
			})
		} catch (error) {
			console.error(error);
			let msg = String(error);
			let state = 0;
			if (msg.indexOf('User rejected the request') != -1) {
				msg = '取消支付'
				state = 1;
			} else if (msg.indexOf('WalletSendTransactionError') != -1) {
				msg = '交易失败';
				state = 1;
			}
			resolve({
				state,
				message: msg,
				success: false
			})
		}
	})
};

// 发送交易
export const sendMintTransaction = async (wallet) => {
	return new Promise(async (resolve, reject) => {
		try {
			const userStore = useUserStore()
			const {
				connection,
				publicKey,
				sendTransaction,
			} = userStore.getAdapter
			// 需要获取配置
			const MINT_ADDRESS = new PublicKey(wallet.mint);
			const MERCHANT_OWNER = new PublicKey(wallet.to);
			const payerPubkey = publicKey;
			// if (userStore.address !== new PublicKey(publicKey).toString()) {
			// 	return resolve({
			// 		message: '请使用授权登录钱包交易',
			// 		state:1,
			// 		success: false
			// 	})
			// }
			const mintInfo = await getMint(connection, MINT_ADDRESS);
			const decimals = mintInfo.decimals;
			const amount = BigInt(Math.round(wallet.amount * Math.pow(10, decimals)));
			// 3) 计算双方 ATA
			const payerAta = await getAssociatedTokenAddress(MINT_ADDRESS, payerPubkey,
				false);
			const merchantAta = await getAssociatedTokenAddress(MINT_ADDRESS,
				MERCHANT_OWNER,
				false);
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

			// 检查买家 ATA
			const payerAtaInfo = await connection.getAccountInfo(payerAta);
			if (!payerAtaInfo) {
				return resolve({
					message: '您还未用户该代币的 ATA，请先接收过一次该代币',
					state: 1,
					success: false
				})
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
			tx.recentBlockhash = (await connection.getLatestBlockhash("finalized"))
				.blockhash;
			tx.feePayer = payerPubkey;
			const signature = await sendTransaction(tx, connection);
			console.log('signature', signature);
			// 支付成功
			resolve({
				sign: signature,
				message: '支付成功',
				success: true
			})
		} catch (error) {
			console.error(error);
			let msg = String(error);
			let state = 0;
			if (msg.indexOf('User rejected the request') != -1) {
				msg = '取消支付'
				state = 1;
			} else if (msg.indexOf('WalletSendTransactionError') != -1) {
				msg = '交易失败';
				state = 1;
			}
			resolve({
				state,
				message: msg,
				success: false
			})
		}
	})

};