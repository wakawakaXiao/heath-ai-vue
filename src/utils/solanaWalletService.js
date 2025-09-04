import {
	PublicKey,
	clusterApiUrl,
	SystemProgram,
	Keypair,
	Transaction,
} from '@solana/web3.js';
import {
	createAssociatedTokenAccountInstruction,
	getAssociatedTokenAddress,
	getMint,
	createTransferCheckedInstruction,
} from "https://esm.sh/@solana/spl-token";

// 发送SOL交易
export const sendSOLTransaction = async (wallet, connection, sendTransaction) => {
	try {
		// 转账数量（单位 	转账数量（单位是 lamports，1 SOL = 10^9 lamports）
		const amount = Number(wallet.amount) * 1000000000; // 例如，1 SOL
		const fromPublicKey = new PublicKey(wallet.from)
		const toPublicKey = new PublicKey(wallet.to)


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
		return {
			sig: signature,
			success: true
		};

		// // 获取最近的区块哈希
		// const {
		// 	blockhash
		// } = await connection.getLatestBlockhash();
		// // 创建交易
		// const transaction = new Transaction({
		// 	'recentBlockhash': blockhash,
		// 	feePayer: fromPublicKey,
		// }).add(
		// 	SystemProgram.transfer({
		// 		fromPubkey: fromPublicKey, // 发送者的公钥
		// 		toPubkey: toPublicKey, // 接收者的公钥
		// 		lamports: amount, // 转账数量
		// 	})
		// );
		// console.log(transaction);
		// // 签名交易
		// const signature = await connection.signAndSendTransaction(transaction);
		// console.log(signature);
		// const res = await connection.confirmTransaction(signature);
		// console.log('Transaction confirmed:', res);
		// return {
		// 	sig: signature,
		// 	success: true
		// };
	} catch (error) {
		console.error('Error sending transaction:', error);
		return {
			error,
			success: false
		};
	}
};
// 发送交易
export const sendTransaction = async (wallet, connection) => {
	try {
		// 需要获取配置
		const MINT_ADDRESS = new PublicKey(wallet.mint);
		const MERCHANT_OWNER = new PublicKey(wallet.to);
		const rawAmount = 0.75;
		const {
			publicKey: payerPubkey,
			signTransaction
		} = await connectWallet();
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
		// 让钱包签名并发送
		const signed = await signTransaction(tx);
		const sig = await connection.sendRawTransaction(signed.serialize(), {
			skipPreflight: false
		});
		const res = await connection.confirmTransaction(sig);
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