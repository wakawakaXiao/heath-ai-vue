import {
	createProgrammableNft,
	mplTokenMetadata,
	transferV1,
	fetchDigitalAssetWithAssociatedToken,
	findTokenRecordPda,
	TokenStandard,
	createFungible
} from "@metaplex-foundation/mpl-token-metadata";
import {
	createTokenIfMissing,
	findAssociatedTokenPda,
	getSplAssociatedTokenProgramId,
	getSplTokenProgramId,
	mintTokensTo,
	transferTokens,
	mplToolbox,
} from "@metaplex-foundation/mpl-toolbox";
import {
	createGenericFile,
	generateSigner,
	percentAmount,
	signerIdentity,
	sol,
	createSignerFromKeypair,
	keypairIdentity,
	publicKey,
	transactionBuilder,
	unwrapOptionRecursively,
} from "@metaplex-foundation/umi";
import {
	createUmi
} from "@metaplex-foundation/umi-bundle-defaults";
import {
	irysUploader
} from "@metaplex-foundation/umi-uploader-irys";

import bs58 from 'bs58';

import {
	getSystemWalletKeyPair,
	getSystemWalletPublicKey,
	getRpcUrl,
	METAPLEX_CONFIG
} from '../config/metaplex.js';



// 辅助函数：确保签名是 Base58 格式
function ensureBase58Signature(signature) {
	if (!signature) return null;

	// 如果是 Uint8Array，转换为 Base58
	if (signature instanceof Uint8Array) {
		return bs58.encode(signature);
	}

	// 其他情况，直接返回（假设已经是 Base58 字符串）
	return String(signature);
}

// 局部函数：处理图片上传到 Irys（暂时简化版本）
async function uploadImageToIrys(umi, image, fileNamePrefix = 'image') {
	let imageUri = image;

	// 暂时只支持 HTTP URL，base64 和 blob 需要 Irys 上传器
	if (image && (image.startsWith('http') || image.startsWith('https'))) {
		// HTTP/HTTPS URL 直接使用，无需上传
		console.log('🌐 使用 HTTP URL 图片:', image);
		imageUri = image;
	} else if (image && (image.startsWith('data:') || image.startsWith('blob:'))) {
		// 暂时不支持 base64 和 blob，需要 Irys 上传器
		console.log('⚠️ 暂时不支持 base64 和 blob 图片上传，请使用 HTTP URL');
		imageUri = image;
	}

	return imageUri;
}

// 错误分类函数：判断错误是否可重试
function isRetriableError(error) {
	const errorMessage = error.message?.toLowerCase() || '';

	// 可重试的错误类型
	const retriableErrors = [
		'timeout',
		'network',
		'connection',
		'rate limit',
		'too many requests',
		'service unavailable',
		'internal server error',
		'blockhash not found',
		'blockhash expired',
		'transaction simulation failed',
		'insufficient funds',
		'account not found',
		'node is behind',
		'connection reset',
		'connection refused',
		'econnreset',
		'enotfound',
		'etimedout',
		'socket hang up',
		'request timeout',
		'response timeout',
		'server error',
		'bad gateway',
		'gateway timeout',
		'service temporarily unavailable'
	];

	// 不可重试的错误类型
	const nonRetriableErrors = [
		'invalid signature',
		'signature mismatch',
		'invalid transaction',
		'invalid instruction',
		'invalid account',
		'invalid program',
		'invalid owner',
		'invalid mint',
		'invalid token account',
		'invalid metadata',
		'invalid authority',
		'unauthorized',
		'permission denied',
		'signature verification failed',
		'transaction signature mismatch',
		'invalid blockhash',
		'invalid recent blockhash',
		'duplicate signature',
		'already processed',
		'transaction already processed',
		'invalid base58 signature format',
		'failed to decode base58 signature',
		'transaction has no signatures',
		'transaction signature length mismatch',
		'no matching signature found'
	];

	// 检查是否为不可重试的错误
	for (const nonRetriable of nonRetriableErrors) {
		if (errorMessage.includes(nonRetriable)) {
			return false;
		}
	}

	// 检查是否为可重试的错误
	for (const retriable of retriableErrors) {
		if (errorMessage.includes(retriable)) {
			return true;
		}
	}

	// 默认情况下，网络相关错误可重试，其他错误不可重试
	return errorMessage.includes('network') || errorMessage.includes('timeout') || errorMessage.includes('connection');
}



export async function createNFT({
	name,
	description,
	image,
	symbol = METAPLEX_CONFIG.nft.symbol,
	externalUrl = METAPLEX_CONFIG.nft.externalUrl,
	attributes = [],
	privateKeyBytes = null
}) {
	try {
		const metadata = {
			name,
			description,
			image,
			external_url: externalUrl,
			attributes,
			properties: {
				files: [{
					uri: image,
					type: 'image/png'
				}],
				category: 'image',
			},
		};

		const umi = createUmi(getRpcUrl())
			.use(mplTokenMetadata())
			.use(mplToolbox());

		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		// 使用简化的元数据URI，避免Irys上传
		const metadataUri = 'https://healthn.ai/metadata/nft.json';

		const mint = generateSigner(umi);

		const nftInstruction = createProgrammableNft(umi, {
			mint,
			name: metadata.name,
			symbol,
			uri: metadataUri,
			sellerFeeBasisPoints: percentAmount(METAPLEX_CONFIG.nft.sellerFeeBasisPoints / 100),
			creators: [{
				address: umi.identity.publicKey,
				verified: true,
				share: 100,
			}, ],
			collection: null,
			ruleSet: null,
		});

		// 创建代币账户的指令
		const createTokenIx = createTokenIfMissing(umi, {
			mint: mint.publicKey,
			owner: umi.identity.publicKey,
			ataProgram: getSplAssociatedTokenProgramId(umi),
		});

		const transaction = await umi.transactions.create({
			version: 0,
			payer: umi.identity.publicKey,
			instructions: [
				...nftInstruction.getInstructions(),
				...createTokenIx.getInstructions()
			],
			blockhash: (await umi.rpc.getLatestBlockhash()).blockhash,
		});

		const signedTx = await umi.identity.signTransaction(transaction);
		const signature = signedTx.signatures && signedTx.signatures.length > 0 ?
			signedTx.signatures[0] :
			null;

		const serializedTransaction = umi.transactions.serialize(signedTx);

		// 调试信息：检查序列化交易数据的格式
		console.log('🔍 序列化交易数据类型:', typeof serializedTransaction);
		console.log('🔍 序列化交易数据:', serializedTransaction);
		if (serializedTransaction instanceof Uint8Array) {
			console.log('🔍 序列化交易数据是 Uint8Array，长度:', serializedTransaction.length);
		}

		return {
			success: true,
			// NFT 详情
			nftAddress: mint.publicKey,
			creatorAddress: keypair.publicKey,
			metadataUri: metadataUri,
			// 交易数据（Base58 格式）
			signature: ensureBase58Signature(signature),
			serializedTransaction: ensureBase58Signature(serializedTransaction), // 确保是 Base58 格式
			note: 'Programmable NFT 创建交易已签名但未发送（离线模式）'
		};

	} catch (error) {
		console.error('❌ Programmable NFT 创建失败:', error);
		return {
			success: false,
			error: error.message,
			details: error
		};
	}
}

export async function transferNFT({
	nftMintAddress,
	fromAddress,
	toAddress,
	privateKeyBytes = null
}) {
	try {
		if (!nftMintAddress || typeof nftMintAddress !== 'string') {
			throw new Error('Invalid NFT mint address');
		}
		if (!toAddress || typeof toAddress !== 'string') {
			throw new Error('Invalid recipient address');
		}

		const recipientPublicKey = publicKey(toAddress.trim());
		const nftPublicKey = publicKey(nftMintAddress);

		const umi = createUmi(getRpcUrl())
			.use(mplTokenMetadata())
			.use(mplToolbox());

		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		const sourceTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: nftPublicKey,
			owner: umi.identity.publicKey,
		}))[0];

		const sourceTokenRecord = (await findTokenRecordPda(umi, {
			mint: nftPublicKey,
			token: sourceTokenAccount,
		}))[0];

		const destinationTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: nftPublicKey,
			owner: recipientPublicKey,
		}))[0];

		const destinationTokenRecord = (await findTokenRecordPda(umi, {
			mint: nftPublicKey,
			token: destinationTokenAccount,
		}))[0];

		const transferParams = {
			mint: nftPublicKey,
			authority: umi.identity,
			tokenOwner: umi.identity.publicKey,
			destinationOwner: recipientPublicKey,
			destinationTokenRecord: destinationTokenRecord,
			tokenRecord: sourceTokenRecord,
			tokenStandard: TokenStandard.ProgrammableNonFungible,
		};

		const transferInstruction = transferV1(umi, transferParams);

		const transaction = await umi.transactions.create({
			version: 0,
			payer: umi.identity.publicKey,
			instructions: transferInstruction.getInstructions(),
			blockhash: (await umi.rpc.getLatestBlockhash()).blockhash,
		});

		const signedTx = await umi.identity.signTransaction(transaction);
		const signature = signedTx.signatures && signedTx.signatures.length > 0 ?
			signedTx.signatures[0] :
			null;

		const serializedTransaction = umi.transactions.serialize(signedTx);

		return {
			success: true,
			// 转移详情
			nftMintAddress: nftMintAddress,
			fromAddress: fromAddress,
			toAddress: toAddress,
			signerAddress: keypair.publicKey,
			destinationTokenAccount: destinationTokenAccount,
			destinationTokenRecord: destinationTokenRecord,
			tokenStandard: 'ProgrammableNonFungible',
			// 交易数据（Base58 格式）
			signature: ensureBase58Signature(signature),
			serializedTransaction: ensureBase58Signature(serializedTransaction), // 确保是 Base58 格式
			note: 'Programmable NFT 转移交易已签名但未发送（离线模式）'
		};

	} catch (error) {
		console.error('❌ Programmable NFT 转移失败:', error);
		return {
			success: false,
			error: error.message,
			details: error
		};
	}
}

export async function createSPLToken({
	name,
	symbol,
	description = '',
	image = '',
	decimals = METAPLEX_CONFIG.token.decimals,
	initialSupply = METAPLEX_CONFIG.token.initialSupply,
	privateKeyBytes = null
}) {
	try {
		if (!name || typeof name !== 'string') {
			throw new Error('Token name is required');
		}
		if (!symbol || typeof symbol !== 'string') {
			throw new Error('Token symbol is required');
		}
		if (typeof decimals !== 'number' || decimals < 0 || decimals > 9) {
			throw new Error('Decimals must be a number between 0 and 9');
		}
		if (typeof initialSupply !== 'number' || initialSupply <= 0) {
			throw new Error('Initial supply must be a positive number');
		}

		const umi = createUmi(getRpcUrl())
			.use(mplTokenMetadata())
			.use(mplToolbox());

		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		// 使用简化的元数据URI，避免Irys上传
		let metadataUri = '';
		if (description || image) {
			metadataUri = 'https://healthn.ai/metadata/token.json';
		}

		const mintSigner = generateSigner(umi);

		// 创建代币的指令
		const createFungibleIx = createFungible(umi, {
			mint: mintSigner,
			name: name,
			symbol: symbol,
			uri: metadataUri,
			sellerFeeBasisPoints: percentAmount(0),
			decimals: decimals,
		});

		// 创建代币账户的指令
		const createTokenIx = createTokenIfMissing(umi, {
			mint: mintSigner.publicKey,
			owner: umi.identity.publicKey,
			ataProgram: getSplAssociatedTokenProgramId(umi),
		});

		// 铸造代币的指令
		const mintAmount = BigInt(initialSupply * Math.pow(10, decimals));
		const mintTokensIx = mintTokensTo(umi, {
			mint: mintSigner.publicKey,
			token: (await findAssociatedTokenPda(umi, {
				mint: mintSigner.publicKey,
				owner: umi.identity.publicKey,
			}))[0],
			amount: mintAmount,
		});

		// 创建交易
		const transaction = await umi.transactions.create({
			version: 0,
			payer: umi.identity.publicKey,
			instructions: [
				...createFungibleIx.getInstructions(),
				...createTokenIx.getInstructions(),
				...mintTokensIx.getInstructions()
			],
			blockhash: (await umi.rpc.getLatestBlockhash()).blockhash,
		});

		// 签名交易
		const signedTransaction = await umi.identity.signTransaction(transaction);
		const signature = signedTransaction.signatures && signedTransaction.signatures.length > 0 ?
			signedTransaction.signatures[0] :
			null;

		const serializedTransaction = umi.transactions.serialize(signedTransaction);

		return {
			success: true,
			// Token详情
			mintAddress: mintSigner.publicKey,
			name,
			symbol,
			decimals,
			initialSupply,
			metadataUri,
			ownerAddress: keypair.publicKey,
			// 交易数据（Base58 格式）
			signature: ensureBase58Signature(signature),
			serializedTransaction: ensureBase58Signature(serializedTransaction), // 确保是 Base58 格式
			note: 'SPL Token 创建和铸造交易已签名但未发送（离线模式）'
		};

	} catch (error) {
		console.error('❌ SPL Token 创建失败:', error);
		return {
			success: false,
			error: error.message,
			details: error
		};
	}
}

export async function transferSPLToken({
	mintAddress,
	toAddress,
	amount,
	decimals = METAPLEX_CONFIG.token.decimals,
	privateKeyBytes = null
}) {
	try {
		if (!mintAddress || typeof mintAddress !== 'string') {
			throw new Error('Token mint address is required');
		}
		if (!toAddress || typeof toAddress !== 'string') {
			throw new Error('Recipient address is required');
		}
		if (typeof amount !== 'number' || amount <= 0) {
			throw new Error('Amount must be a positive number');
		}
		if (typeof decimals !== 'number' || decimals < 0 || decimals > 9) {
			throw new Error('Decimals must be a number between 0 and 9');
		}

		const recipientPublicKey = publicKey(toAddress.trim());
		const mintPublicKey = publicKey(mintAddress.trim());

		const umi = createUmi(getRpcUrl())
			.use(mplToolbox());

		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		const transferAmount = BigInt(amount * Math.pow(10, decimals));

		const sourceTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: mintPublicKey,
			owner: umi.identity.publicKey,
		}))[0];

		const destinationTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: mintPublicKey,
			owner: recipientPublicKey,
		}))[0];

		// 转移代币的指令
		const transferTokensIx = transferTokens(umi, {
			source: sourceTokenAccount,
			destination: destinationTokenAccount,
			amount: transferAmount,
		});

		// 创建交易
		const transaction = await umi.transactions.create({
			version: 0,
			payer: umi.identity.publicKey,
			instructions: transferTokensIx.getInstructions(),
			blockhash: (await umi.rpc.getLatestBlockhash()).blockhash,
		});

		// 签名交易
		const signedTransaction = await umi.identity.signTransaction(transaction);
		const signature = signedTransaction.signatures && signedTransaction.signatures.length > 0 ?
			signedTransaction.signatures[0] :
			null;

		const serializedTransaction = umi.transactions.serialize(signedTransaction);

		return {
			success: true,
			// 转移详情
			mintAddress,
			fromAddress: keypair.publicKey,
			toAddress,
			amount,
			decimals,
			transferAmount: Number(transferAmount),
			sourceTokenAccount,
			destinationTokenAccount,
			// 交易数据（Base58 格式）
			signature: ensureBase58Signature(signature),
			serializedTransaction: ensureBase58Signature(serializedTransaction), // 确保是 Base58 格式
			note: 'SPL Token 转移交易已签名但未发送（离线模式）'
		};

	} catch (error) {
		console.error('❌ SPL Token 转移失败:', error);
		return {
			success: false,
			error: error.message,
			details: error
		};
	}
}

export async function sendTransaction({
	serializedTransaction,
	signature = null,
	rpcUrl = getRpcUrl(),
	confirmTransaction = true,
	maxRetries = 3
}) {
	try {
		// 创建UMI实例并设置签名者身份
		const umi = createUmi(rpcUrl);

		// 获取钱包私钥并设置签名者身份
		const walletPrivateKey = getSystemWalletKeyPair();
		const secretKey = new Uint8Array(walletPrivateKey);
		const keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
		const signer = createSignerFromKeypair(umi, keypair);
		umi.use(keypairIdentity(signer));

		let retryCount = 0;
		let lastError = null;

		while (retryCount < maxRetries) {
			try {
				let txSignature;

				// 处理序列化的交易数据
				if (serializedTransaction) {
					let transactionBytes;

					if (serializedTransaction instanceof Uint8Array) {
						// 如果已经是 Uint8Array，直接使用
						transactionBytes = serializedTransaction;
					} else if (typeof serializedTransaction === 'string') {
						// 如果是 Base58 字符串，解码为 Uint8Array
						transactionBytes = bs58.decode(serializedTransaction);
					} else {
						throw new Error('序列化交易数据格式不正确');
					}

					// 验证解码后的数据格式
					if (!(transactionBytes instanceof Uint8Array)) {
						throw new Error('解码后的交易数据格式不正确');
					}

					console.log('🔍 发送交易数据长度:', transactionBytes.length);
					console.log('🔍 发送交易数据前10字节:', Array.from(transactionBytes.slice(0, 10)));

					// 反序列化为交易对象
					const transaction = umi.transactions.deserialize(transactionBytes);

					// 重新获取最新的blockhash并更新交易
					const latestBlockhash = await umi.rpc.getLatestBlockhash();

					// 安全地获取payer地址
					let payerAddress;
					if (transaction.message && transaction.message.staticAccountKeys &&
						transaction.message.staticAccountKeys.length > 0) {
						payerAddress = transaction.message.staticAccountKeys[0];
					} else {
						// 如果没有staticAccountKeys，使用当前身份的公钥
						payerAddress = umi.identity.publicKey;
					}

					// 创建新的交易，使用最新的blockhash
					const updatedTransaction = await umi.transactions.create({
						version: transaction.message?.version || 0,
						payer: payerAddress,
						instructions: transaction.message?.compiledInstructions?.map(instruction => ({
							programIdIndex: instruction.programIdIndex,
							accountKeyIndexes: instruction.accountKeyIndexes,
							data: instruction.data
						})) || [],
						blockhash: latestBlockhash.blockhash,
					});

					// 重新签名交易
					const reSignedTransaction = await umi.identity.signTransaction(updatedTransaction);

					// 发送交易
					const sigBytes = await umi.rpc.sendTransaction(reSignedTransaction);
					txSignature = sigBytes;
				} else {
					throw new Error('需要序列化的交易数据');
				}

				// 发送交易成功，现在等待确认
				if (txSignature) {
					// 确保返回的签名是 base58 字符串格式
					let signatureString;
					if (txSignature instanceof Uint8Array) {
						signatureString = bs58.encode(txSignature);
					} else if (typeof txSignature === 'string') {
						signatureString = txSignature;
					} else {
						signatureString = String(txSignature);
					}

					// 如果需要确认交易
					if (confirmTransaction) {
						try {
							// 获取最新的 blockhash
							const {
								blockhash,
								lastValidBlockHeight
							} = await umi.rpc.getLatestBlockhash();

							// 确认交易选项
							const confirmOptions = {
								strategy: {
									blockhash,
									lastValidBlockHeight,
									type: "blockhash"
								},
								commitment: "confirmed"
							};

							// 确认交易
							const confirmation = await umi.rpc.confirmTransaction(txSignature, confirmOptions);

							return {
								success: true,
								signature: signatureString,
								confirmed: confirmation.value ?? false,
								rpcUrl,
								note: confirmation.value ? '交易已成功发送并确认' : '交易已发送（确认失败）'
							};
						} catch (confirmError) {
							console.error('❌ 交易确认失败:', confirmError);
							console.error('确认错误详情:', {
								message: confirmError.message,
								stack: confirmError.stack,
								signature: signatureString,
								rpcUrl
							});

							return {
								success: true,
								signature: signatureString,
								confirmed: false,
								rpcUrl,
								note: '交易已成功发送到区块链（确认失败）',
								confirmError: confirmError.message
							};
						}
					} else {
						return {
							success: true,
							signature: signatureString,
							confirmed: false,
							rpcUrl,
							note: '交易已成功发送到区块链（未确认）'
						};
					}
				}

			} catch (error) {
				lastError = error;
				console.error(`❌ 第 ${retryCount + 1} 次尝试失败:`, error.message)

				if (isRetriableError(error)) {
					retryCount++;
					if (retryCount < maxRetries) {
						await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
					}
				} else {
					throw error;
				}
			}
		}

		throw lastError || new Error('Max retries exceeded');

	} catch (error) {
		console.error('❌ 发送交易失败:', error);
		return {
			success: false,
			error: error.message,
			details: error,
			rpcUrl,
			note: '交易发送失败'
		};
	}
}

export async function getTransactionStatus({
	signature,
	rpcUrl = getRpcUrl(),
	commitment = 'confirmed' // 默认查询 confirmed 级别
}) {
	try {
		if (!signature) {
			throw new Error('Transaction signature is required');
		}

		// 确保签名是字符串格式
		let signatureString;

		if (signature instanceof Uint8Array) {
			// 将 Uint8Array 转换为 base58 字符串
			signatureString = bs58.encode(signature);
		} else {
			// 其他情况，直接使用（假设已经是 Base58 字符串）
			signatureString = String(signature);
		}

		// 创建UMI实例
		const umi = createUmi(rpcUrl);

		// 使用UMI的rpc.getTransaction查询交易状态
		// UMI期望接收Uint8Array格式的签名，需要将Base58解码
		try {
			// 将Base58签名解码为Uint8Array
			const signatureBytes = bs58.decode(signatureString);

			// 获取交易详情
			const result = await umi.rpc.getTransaction(signatureBytes, {
				encoding: 'json',
				commitment: commitment,
				maxSupportedTransactionVersion: 0
			});

			if (!result) {
				return {
					success: false,
					signature: signatureString,
					error: 'Transaction not found',
					note: '交易未找到'
				};
			}

			// 获取交易状态
			// UMI的getSignatureStatuses也期望接收Uint8Array格式的签名
			const statuses = await umi.rpc.getSignatureStatuses([signatureBytes], {
				searchTransactionHistory: true
			});

			const txData = result;
			const status = statuses[0]; // 直接获取第一个状态对象

			// 从交易详情获取错误信息
			const hasError = txData.meta && txData.meta.err;

			// 从状态信息获取确认状态
			const confirmationStatus = status?.commitment || 'unknown';
			const isConfirmed = !hasError && (confirmationStatus === 'confirmed' || confirmationStatus ===
				'finalized');
			const isFinalized = !hasError && confirmationStatus === 'finalized';
			const isProcessed = !hasError && confirmationStatus === 'processed';

			// 根据查询的 commitment 级别返回相应的状态
			let statusNote = '';
			if (commitment === 'finalized') {
				statusNote = isFinalized ? '交易已最终确认' : '交易未最终确认';
			} else if (commitment === 'confirmed') {
				statusNote = isConfirmed ?
					(isFinalized ? '交易已最终确认' : '交易已确认但未最终确认') :
					'交易失败或未确认';
			} else if (commitment === 'processed') {
				statusNote = isProcessed ? '交易已初步确认' : '交易未初步确认';
			}

			// 提取更多重要字段
			const message = txData.message;
			const meta = txData.meta;

			return {
				success: true,
				signature: signatureString,
				confirmed: isConfirmed,
				finalized: isFinalized,
				processed: isProcessed,
				slot: txData.slot,
				blockTime: txData.blockTime,
				fee: meta?.fee,
				err: meta?.err,
				confirmationStatus: confirmationStatus,
				confirmations: status?.confirmations || 0,
				statusSlot: status?.slot,
				statusErr: status?.error,
				commitment: commitment,
				note: statusNote,
				// 新增字段
				message: {
					version: message?.version,
					header: message?.header,
					accounts: message?.accounts,
					blockhash: message?.blockhash,
					instructions: message?.instructions,
					addressLookupTables: message?.addressLookupTables
				},
				meta: {
					fee: meta?.fee,
					logs: meta?.logs,
					preBalances: meta?.preBalances,
					postBalances: meta?.postBalances,
					preTokenBalances: meta?.preTokenBalances,
					postTokenBalances: meta?.postTokenBalances,
					innerInstructions: meta?.innerInstructions,
					loadedAddresses: meta?.loadedAddresses,
					computeUnitsConsumed: meta?.computeUnitsConsumed,
					err: meta?.err
				},
				signatures: txData.signatures,
				serializedMessage: txData.serializedMessage
			};

		} catch (umiError) {
			console.error('❌ UMI查询失败，尝试使用fetch:', umiError);

			// 如果UMI失败，回退到使用fetch
			const response = await fetch(rpcUrl, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					jsonrpc: '2.0',
					id: 1,
					method: 'getTransaction',
					params: [
						signatureString,
						{
							encoding: 'json',
							commitment: commitment,
							maxSupportedTransactionVersion: 0
						}
					]
				})
			});

			const fetchResult = await response.json();

			if (fetchResult.error) {
				return {
					success: false,
					signature: signatureString,
					error: fetchResult.error.message,
					note: 'RPC 调用失败'
				};
			}

			if (!fetchResult.result) {
				return {
					success: false,
					signature: signatureString,
					error: 'Transaction not found',
					note: '交易未找到'
				};
			}

			const txData = fetchResult.result;

			// 使用fetch获取签名状态
			const statusResponse = await fetch(rpcUrl, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					jsonrpc: '2.0',
					id: 2,
					method: 'getSignatureStatuses',
					params: [
						[signatureString],
						{
							searchTransactionHistory: true
						}
					]
				})
			});

			const statusResult = await statusResponse.json();
			console.log('🔍 签名状态查询结果 (fetch):', statusResult);

			const statusData = statusResult.result?.value?.[0];
			const confirmationStatus = statusData?.confirmationStatus || 'unknown';

			// 从交易详情获取错误信息
			const hasError = txData.meta && txData.meta.err;

			// 从状态信息获取确认状态
			const isConfirmed = !hasError && (confirmationStatus === 'confirmed' || confirmationStatus ===
				'finalized');
			const isFinalized = !hasError && confirmationStatus === 'finalized';
			const isProcessed = !hasError && confirmationStatus === 'processed';

			// 安全地序列化交易数据，处理BigInt
			const safeTxData = JSON.parse(JSON.stringify(txData, (key, value) =>
				typeof value === 'bigint' ? value.toString() : value
			));
			console.log("🔍 交易状态详情 (fetch):", safeTxData);

			// 根据查询的 commitment 级别返回相应的状态
			let statusNote = '';
			if (commitment === 'finalized') {
				statusNote = isFinalized ? '交易已最终确认' : '交易未最终确认';
			} else if (commitment === 'confirmed') {
				statusNote = isConfirmed ?
					(isFinalized ? '交易已最终确认' : '交易已确认但未最终确认') :
					'交易失败或未确认';
			} else if (commitment === 'processed') {
				statusNote = isProcessed ? '交易已初步确认' : '交易未初步确认';
			}

			// 提取更多重要字段
			const message = txData.message;
			const meta = txData.meta;

			return {
				success: true,
				signature: signatureString,
				confirmed: isConfirmed,
				finalized: isFinalized,
				processed: isProcessed,
				slot: txData.slot,
				blockTime: txData.blockTime,
				fee: meta?.fee,
				err: meta?.err,
				confirmationStatus: confirmationStatus,
				commitment: commitment,
				note: statusNote,
				// 新增字段
				message: {
					version: message?.version,
					header: message?.header,
					accounts: message?.accounts,
					blockhash: message?.blockhash,
					instructions: message?.instructions,
					addressLookupTables: message?.addressLookupTables
				},
				meta: {
					fee: meta?.fee,
					logs: meta?.logs,
					preBalances: meta?.preBalances,
					postBalances: meta?.postBalances,
					preTokenBalances: meta?.preTokenBalances,
					postTokenBalances: meta?.postTokenBalances,
					innerInstructions: meta?.innerInstructions,
					loadedAddresses: meta?.loadedAddresses,
					computeUnitsConsumed: meta?.computeUnitsConsumed,
					err: meta?.err
				},
				signatures: txData.signatures,
				serializedMessage: txData.serializedMessage
			};
		}

	} catch (error) {
		console.error('❌ 查询交易状态失败:', error);
		return {
			success: false,
			signature: signature,
			error: error.message,
			details: error,
			note: '查询交易状态失败'
		};
	}
}

export async function requestCreateNFT({
	name,
	description,
	image,
	symbol = METAPLEX_CONFIG.nft.symbol,
	externalUrl = METAPLEX_CONFIG.nft.externalUrl,
	attributes = [],
	requestTimeout = 6000, // 6秒超时，与测试项目保持一致
	privateKeyBytes = null
}) {
	try {
		// 参数验证
		if (!name || typeof name !== 'string') {
			throw new Error('NFT name is required');
		}
		if (!description || typeof description !== 'string') {
			throw new Error('NFT description is required');
		}
		if (!image || typeof image !== 'string') {
			throw new Error('NFT image URL is required');
		}

		// 设置Umi实例
		const umi = createUmi(getRpcUrl())
			.use(mplTokenMetadata())
			.use(mplToolbox())
			.use(irysUploader());

		// 设置签名者
		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		// 上传图片到 Irys
		const imageUri = await uploadImageToIrys(umi, image, 'nft-image');

		// 创建元数据
		const metadata = {
			name,
			description,
			image: imageUri,
			external_url: externalUrl,
			attributes,
			properties: {
				files: [{
					uri: imageUri,
					type: 'image/png'
				}],
				category: 'image',
			},
		};

		console.log('📤 上传NFT元数据...');
		const metadataUri = await umi.uploader.uploadJson(metadata);
		console.log('✅ 元数据上传成功:', metadataUri);
		// const metadataUri = 'https://pro.healthn.ai/nft_metadata.json';
		// console.log('📄 使用自定义元数据URI:', metadataUri);

		// 生成NFT铸造者
		const mintSigner = generateSigner(umi);
		console.log('🔧 创建NFT铸造者:', mintSigner.publicKey);

		// 创建NFT的指令
		console.log('🔧 创建NFT指令...');
		const createNftIx = createProgrammableNft(umi, {
			mint: mintSigner,
			name: name,
			symbol,
			uri: metadataUri,
			sellerFeeBasisPoints: percentAmount(METAPLEX_CONFIG.nft.sellerFeeBasisPoints / 100),
			creators: [{
				address: umi.identity.publicKey,
				verified: true,
				share: 100,
			}],
			collection: null,
			ruleSet: null,
		});

		// 创建代币账户的指令
		console.log('🔧 创建代币账户指令...');
		const createTokenIx = createTokenIfMissing(umi, {
			mint: mintSigner.publicKey,
			owner: umi.identity.publicKey,
			ataProgram: getSplAssociatedTokenProgramId(umi),
		});

		// 发送并确认交易
		console.log('🚀 发送交易并等待确认...');
		const tx = await createNftIx
			.add(createTokenIx)
			.sendAndConfirm(umi, {
				commitment: 'confirmed',
				confirm: {
					commitment: 'confirmed',
					timeout: requestTimeout
				}
			});

		// 获取交易签名
		const signature = bs58.encode(tx.signature);
		console.log('✅ 交易确认成功，签名:', signature);

		// 验证交易状态
		console.log('🔍 验证交易状态...');
		const signatureBytes = bs58.decode(signature);
		const transactionStatus = await umi.rpc.getTransaction(signatureBytes, {
			commitment: 'confirmed'
		});

		if (!transactionStatus || transactionStatus.meta?.err) {
			throw new Error('Transaction failed or not confirmed');
		}

		console.log('🎉 NFT 创建成功!');

		return {
			success: true,
			nftMintAddress: mintSigner.publicKey,
			signature: signature,
            metadataUri: metadataUri,
		};

	} catch (error) {
		console.error('❌ NFT 创建失败:', error);

		// 根据错误类型提供更详细的错误信息
		let errorMessage = 'NFT creation failed';
		if (error.message) {
			if (error.message.includes('ERR_CONNECTION_CLOSED') || error.message.includes('Failed to fetch')) {
				errorMessage = '网络连接失败，请检查网络连接后重试';
			} else if (error.message.includes('insufficient funds')) {
				errorMessage = 'SOL余额不足，无法支付交易费用';
			} else if (error.message.includes('timeout') || error.message.includes('超时')) {
				errorMessage = '交易超时，请检查网络连接后重试';
			} else if (error.message.includes('blockhash')) {
				errorMessage = '网络问题：无法获取最新区块哈希，请重试';

			} else {
				errorMessage = error.message;
			}
		}

		return {
			success: false,
			error: errorMessage
		};
	}
}

export async function requestCreateSPLToken({
	name,
	symbol,
	description = '',
	image = '',
	decimals = METAPLEX_CONFIG.token.decimals,
	initialSupply = 1000,
	requestTimeout = 6000,
	privateKeyBytes = null
}) {
	try {
		// 参数验证
		if (!name || typeof name !== 'string') {
			throw new Error('Token name is required');
		}
		if (!symbol || typeof symbol !== 'string') {
			throw new Error('Token symbol is required');
		}
		if (typeof decimals !== 'number' || decimals < 0 || decimals > 9) {
			throw new Error('Decimals must be a number between 0 and 9');
		}
		if (typeof initialSupply !== 'number' || initialSupply <= 0) {
			throw new Error('Initial supply must be a positive number');
		}

		// 设置Umi实例
		const umi = createUmi(getRpcUrl())
			.use(mplTokenMetadata())
			.use(mplToolbox())
			.use(irysUploader());

		// 设置签名者
		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		// 上传图片到 Irys
		const imageUri = await uploadImageToIrys(umi, image, 'token-image');

		// 创建元数据
		const metadata = {
			name,
			symbol,
			description,
			image: imageUri,
		};

		console.log('📤 上传TOKEN元数据...');
		const metadataUri = await umi.uploader.uploadJson(metadata);
		console.log('✅ 元数据上传成功:', metadataUri);

		// 生成代币铸造者
		const mintSigner = generateSigner(umi);
		console.log('🔧 创建代币铸造者:', mintSigner.publicKey);

		// 创建代币的指令
		console.log('🔧 创建代币指令...');
		const createFungibleIx = createFungible(umi, {
			mint: mintSigner,
			name: name,
			symbol: symbol,
			uri: metadataUri,
			sellerFeeBasisPoints: percentAmount(0),
			decimals: decimals,
		});

		// 创建代币账户的指令
		console.log('🔧 创建代币账户指令...');
		const createTokenIx = createTokenIfMissing(umi, {
			mint: mintSigner.publicKey,
			owner: umi.identity.publicKey,
			ataProgram: getSplAssociatedTokenProgramId(umi),
		});

		// 铸造代币的指令
		const mintAmount = BigInt(initialSupply * Math.pow(10, decimals));
		console.log('🔧 创建铸造代币指令，数量:', mintAmount.toString());

		// 获取源代币账户PDA
		const sourceTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: mintSigner.publicKey,
			owner: umi.identity.publicKey,
		}))[0];

		const mintTokensIx = mintTokensTo(umi, {
			mint: mintSigner.publicKey,
			token: sourceTokenAccount,
			amount: mintAmount,
		});

		// 发送并确认交易
		console.log('🚀 发送交易并等待确认...');
		const tx = await createFungibleIx
			.add(createTokenIx)
			.add(mintTokensIx)
			.sendAndConfirm(umi, {
				commitment: 'confirmed',
				confirm: {
					commitment: 'confirmed',
					timeout: requestTimeout // 6秒超时
				}
			});

		// 获取交易签名
		const signature = bs58.encode(tx.signature);
		console.log('✅ 交易确认成功，签名:', signature);

		// 验证交易状态
		console.log('🔍 验证交易状态...');
		// 将Base58签名解码为Uint8Array
		const signatureBytes = bs58.decode(signature);
		const transactionStatus = await umi.rpc.getTransaction(signatureBytes, {
			commitment: 'confirmed'
		});

		if (!transactionStatus || transactionStatus.meta?.err) {
			throw new Error('Transaction failed or not confirmed');
		}

		console.log('🎉 SPL Token 创建成功!');

		return {
			success: true,
			tokenAddress: mintSigner.publicKey,
			name: name,
			symbol: symbol,
			decimals: decimals,
			initialSupply: initialSupply,
			metadataUri: metadataUri,
			ownerAddress: keypair.publicKey,
			signature: signature
		};

	} catch (error) {
		console.error('❌ SPL Token 创建失败:', error);

		// 根据错误类型提供更详细的错误信息
		let errorMessage = 'SPL Token creation failed';
		if (error.message) {
			if (error.message.includes('ERR_CONNECTION_CLOSED') || error.message.includes('Failed to fetch')) {
				errorMessage = '网络连接失败，请检查网络连接后重试';
			} else if (error.message.includes('insufficient funds')) {
				errorMessage = 'SOL余额不足，无法支付交易费用';
			} else if (error.message.includes('timeout') || error.message.includes('超时')) {
				errorMessage = '交易超时，请检查网络连接后重试';
			} else if (error.message.includes('blockhash')) {
				errorMessage = '网络问题：无法获取最新区块哈希，请重试';
			} else {
				errorMessage = error.message;
			}
		}

		return {
			success: false,
			error: errorMessage
		};
	}
}

export async function requestTransferNFT({
	nftMintAddress,
	toAddress,
	requestTimeout = 6000, // 6秒超时，与测试项目保持一致
	privateKeyBytes = null
}) {
	try {
		// 参数验证
		if (!nftMintAddress || typeof nftMintAddress !== 'string') {
			throw new Error('Invalid NFT mint address');
		}
		if (!toAddress || typeof toAddress !== 'string') {
			throw new Error('Invalid recipient address');
		}

		const recipientPublicKey = publicKey(toAddress.trim());
		const nftPublicKey = publicKey(nftMintAddress);

		// 设置Umi实例
		const umi = createUmi(getRpcUrl())
			.use(mplTokenMetadata())
			.use(mplToolbox());

		// 设置签名者
		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		console.log('🔍 查找源代币账户...');
		const sourceTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: nftPublicKey,
			owner: umi.identity.publicKey,
		}))[0];

		console.log('🔍 查找源代币记录...');
		const sourceTokenRecord = (await findTokenRecordPda(umi, {
			mint: nftPublicKey,
			token: sourceTokenAccount,
		}))[0];

		console.log('🔍 查找目标代币账户...');
		const destinationTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: nftPublicKey,
			owner: recipientPublicKey,
		}))[0];

		console.log('🔍 查找目标代币记录...');
		const destinationTokenRecord = (await findTokenRecordPda(umi, {
			mint: nftPublicKey,
			token: destinationTokenAccount,
		}))[0];

		// 添加详细的调试信息
		console.log('🔍 调试信息:');
		console.log('  NFT Mint Address:', nftPublicKey.toString());
		console.log('  发送方公钥 (umi.identity):', umi.identity.publicKey.toString());
		console.log('  接收方公钥:', recipientPublicKey.toString());
		console.log('  源代币账户 PDA:', sourceTokenAccount.toString());
		console.log('  源代币记录 PDA:', sourceTokenRecord.toString());
		console.log('  目标代币账户 PDA:', destinationTokenAccount.toString());
		console.log('  目标代币记录 PDA:', destinationTokenRecord.toString());

		// 创建目标代币账户的指令（如果不存在）
		console.log('🔧 创建目标代币账户指令...');
		const createDestinationTokenIx = createTokenIfMissing(umi, {
			mint: nftPublicKey,
			owner: recipientPublicKey,
			ataProgram: getSplAssociatedTokenProgramId(umi),
		});

		// 创建NFT转移指令
		console.log('🔧 创建NFT转移指令...');
		const transferParams = {
			mint: nftPublicKey,
			authority: umi.identity,
			tokenOwner: umi.identity.publicKey,
			destinationOwner: recipientPublicKey,
			destinationTokenRecord: destinationTokenRecord,
			tokenRecord: sourceTokenRecord,
			tokenStandard: TokenStandard.ProgrammableNonFungible,
		};

		const transferInstruction = transferV1(umi, transferParams);

		// 发送并确认转移交易（包含创建代币账户和转移两个指令）
		console.log('🚀 发送转移交易并等待确认...');
		const tx = await createDestinationTokenIx
			.add(transferInstruction)
			.sendAndConfirm(umi, {
				commitment: 'confirmed',
				confirm: {
					commitment: 'confirmed',
					timeout: requestTimeout
				}
			});

		// 获取交易签名
		const signature = bs58.encode(tx.signature);
		console.log('✅ 转移交易确认成功，签名:', signature);

		// 验证交易状态
		console.log('🔍 验证转移交易状态...');
		const signatureBytes = bs58.decode(signature);
		const transactionStatus = await umi.rpc.getTransaction(signatureBytes, {
			commitment: 'confirmed'
		});

		if (!transactionStatus || transactionStatus.meta?.err) {
			throw new Error('Transaction failed or not confirmed');
		}

		console.log('🎉 NFT 转移成功!');

		return {
			success: true,
			nftMintAddress: nftMintAddress,
			toAddress: toAddress,
			signature: signature
		};

	} catch (error) {
		console.error('❌ NFT 转移失败:', error);

		// 根据错误类型提供更详细的错误信息
		let errorMessage = 'NFT transfer failed';
		if (error.message) {
			if (error.message.includes('insufficient funds')) {
				errorMessage = 'Insufficient SOL balance for transaction fees';
			} else if (error.message.includes('token account not found')) {
				errorMessage = 'Source token account not found';
			} else if (error.message.includes('invalid owner')) {
				errorMessage = 'You do not own this NFT';
			} else if (error.message.includes('timeout')) {
				errorMessage = 'Transaction timeout, please try again';
			} else {
				errorMessage = error.message;
			}
		}

		return {
			success: false,
			error: errorMessage
		};
	}
}

export async function requestTransferSPLToken({
	mintAddress,
	toAddress,
	amount,
	decimals = METAPLEX_CONFIG.token.decimals,
	requestTimeout = 6000,
	privateKeyBytes = null
}) {
	try {
		if (!mintAddress || typeof mintAddress !== 'string') {
			throw new Error('Token mint address is required');
		}
		if (!toAddress || typeof toAddress !== 'string') {
			throw new Error('Recipient address is required');
		}
		if (typeof amount !== 'number' || amount <= 0) {
			throw new Error('Amount must be a positive number');
		}
		if (typeof decimals !== 'number' || decimals < 0 || decimals > 9) {
			throw new Error('Decimals must be a number between 0 and 9');
		}

		const recipientPublicKey = publicKey(toAddress.trim());
		const mintPublicKey = publicKey(mintAddress.trim());

		const umi = createUmi(getRpcUrl())
			.use(mplTokenMetadata())
			.use(mplToolbox());

		let keypair;
		if (privateKeyBytes && privateKeyBytes.length === 64) {
			keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(privateKeyBytes));
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		} else {
			const walletPrivateKey = getSystemWalletKeyPair();
			const secretKey = new Uint8Array(walletPrivateKey);
			keypair = umi.eddsa.createKeypairFromSecretKey(secretKey);
			const signer = createSignerFromKeypair(umi, keypair);
			umi.use(keypairIdentity(signer));
		}

		const transferAmount = BigInt(amount * Math.pow(10, decimals));

		const sourceTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: mintPublicKey,
			owner: umi.identity.publicKey,
		}))[0];

		const destinationTokenAccount = (await findAssociatedTokenPda(umi, {
			mint: mintPublicKey,
			owner: recipientPublicKey,
		}))[0];

		// 对于SPL Token转移，我们总是先创建目标代币账户，然后再转移
		// 这样可以避免"invalid account data"错误
		console.log('🔧 创建目标代币账户指令...');
		const createDestinationTokenIx = createTokenIfMissing(umi, {
			mint: mintPublicKey,
			owner: recipientPublicKey,
			ataProgram: getSplAssociatedTokenProgramId(umi),
		});

		// 转移代币的指令
		console.log('🔧 创建SPL Token转移指令...');
		const transferTokensIx = transferTokens(umi, {
			source: sourceTokenAccount,
			destination: destinationTokenAccount,
			amount: transferAmount,
		});

		// 发送并确认交易（包含创建代币账户和转移两个指令）
		console.log('🚀 发送创建账户+转移交易...');
		const tx = await createDestinationTokenIx
			.add(transferTokensIx)
			.sendAndConfirm(umi, {
				commitment: 'confirmed',
				confirm: {
					commitment: 'confirmed',
					timeout: requestTimeout // 6秒超时
				}
			});

		// 获取交易签名
		const signature = bs58.encode(tx.signature);
		console.log('✅ 交易确认成功，签名:', signature);

		// 验证交易状态
		console.log('🔍 验证交易状态...');
		// 将Base58签名解码为Uint8Array
		const signatureBytes = bs58.decode(signature);
		const transactionStatus = await umi.rpc.getTransaction(signatureBytes, {
			commitment: 'confirmed'
		});

		if (!transactionStatus || transactionStatus.meta?.err) {
			throw new Error('Transaction failed or not confirmed');
		}

		console.log('🎉 SPL Token 转移成功!');

		return {
			success: true,
			mintAddress: mintAddress,
			toAddress: toAddress,
			amount: amount,
			decimals: decimals,
			transferAmount: Number(transferAmount),
			sourceTokenAccount: sourceTokenAccount.toString(),
			destinationTokenAccount: destinationTokenAccount.toString(),
			signature: signature
		};

	} catch (error) {
		console.error('❌ SPL Token 转移失败:', error);

		// 根据错误类型提供更详细的错误信息
		let errorMessage = 'SPL Token transfer failed';
		if (error.message) {
			if (error.message.includes('insufficient funds')) {
				errorMessage = 'Insufficient SOL balance for transaction fees';
			} else if (error.message.includes('token account not found')) {
				errorMessage = 'Source token account not found';
			} else if (error.message.includes('invalid owner')) {
				errorMessage = 'You do not own this token';
			} else if (error.message.includes('timeout')) {
				errorMessage = 'Transaction timeout, please try again';
			} else {
				errorMessage = error.message;
			}
		}

		return {
			success: false,
			error: errorMessage
		};
	}
}

export async function requestGetTransactionStatus({
	signature,
	commitment = METAPLEX_CONFIG.status.commitment
}) {
	try {
		// 参数验证
		if (!signature) {
			throw new Error('Transaction signature is required');
		}

		// 确保签名是字符串格式
		let signatureString;

		if (signature instanceof Uint8Array) {
			// 将 Uint8Array 转换为 base58 字符串
			signatureString = bs58.encode(signature);
		} else {
			// 其他情况，直接使用（假设已经是 Base58 字符串）
			signatureString = String(signature);
		}

		console.log('🔍 开始查询交易状态...');
		console.log('📋 交易签名:', signatureString);
		console.log('📋 确认级别:', commitment);

		// 创建UMI实例
		const umi = createUmi(getRpcUrl());

		// 使用UMI的rpc.getTransaction查询交易状态
		// UMI期望接收Uint8Array格式的签名，需要将Base58解码
		const signatureBytes = bs58.decode(signatureString);

		// 获取交易详情
		const result = await umi.rpc.getTransaction(signatureBytes, {
			encoding: 'json',
			commitment: commitment,
			maxSupportedTransactionVersion: 0
		});

		if (!result) {
			return {
				success: false,
				signature: signatureString,
				error: 'Transaction not found',
				note: '交易未找到',
				commitment: commitment
			};
		}

		// 获取交易状态
		// UMI的getSignatureStatuses也期望接收Uint8Array格式的签名
		const statuses = await umi.rpc.getSignatureStatuses([signatureBytes], {
			searchTransactionHistory: true
		});

		const txData = result;
		const status = statuses[0]; // 直接获取第一个状态对象

		// 从交易详情获取错误信息
		const hasError = txData.meta && txData.meta.err;

		// 从状态信息获取确认状态
		const confirmationStatus = status?.commitment || 'unknown';
		const isConfirmed = !hasError && (confirmationStatus === 'confirmed' || confirmationStatus === 'finalized');
		const isFinalized = !hasError && confirmationStatus === 'finalized';
		const isProcessed = !hasError && confirmationStatus === 'processed';

		// 根据查询的 commitment 级别返回相应的状态
		let statusNote = '';
		if (commitment === 'finalized') {
			statusNote = isFinalized ? '交易已最终确认' : '交易未最终确认';
		} else if (commitment === 'confirmed') {
			statusNote = isConfirmed ?
				(isFinalized ? '交易已最终确认' : '交易已确认但未最终确认') :
				'交易失败或未确认';
		} else if (commitment === 'processed') {
			statusNote = isProcessed ? '交易已初步确认' : '交易未初步确认';
		}

		// 提取更多重要字段
		const message = txData.message;
		const meta = txData.meta;

		console.log('✅ 交易状态查询成功');

		return {
			success: true,
			signature: signatureString,
			confirmed: isConfirmed,
			finalized: isFinalized,
			processed: isProcessed,
			slot: txData.slot,
			blockTime: txData.blockTime,
			fee: meta?.fee,
			err: meta?.err,
			confirmationStatus: confirmationStatus,
			confirmations: status?.confirmations || 0,
			statusSlot: status?.slot,
			statusErr: status?.error,
			commitment: commitment,
			note: statusNote,
			// 新增字段
			message: {
				version: message?.version,
				header: message?.header,
				accounts: message?.accounts,
				blockhash: message?.blockhash,
				instructions: message?.instructions,
				addressLookupTables: message?.addressLookupTables
			},
			meta: {
				fee: meta?.fee,
				logs: meta?.logs,
				preBalances: meta?.preBalances,
				postBalances: meta?.postBalances,
				preTokenBalances: meta?.preTokenBalances,
				postTokenBalances: meta?.postTokenBalances,
				innerInstructions: meta?.innerInstructions,
				loadedAddresses: meta?.loadedAddresses,
				computeUnitsConsumed: meta?.computeUnitsConsumed,
				err: meta?.err
			},
			signatures: txData.signatures,
			serializedMessage: txData.serializedMessage
		};

	} catch (error) {
		console.error('❌ 查询交易状态失败:', error);

		// 根据错误类型提供更详细的错误信息
		let errorMessage = 'Transaction status query failed';
		if (error.message) {
			if (error.message.includes('ERR_CONNECTION_CLOSED') || error.message.includes('Failed to fetch')) {
				errorMessage = '网络连接失败，请检查网络连接后重试';
			} else if (error.message.includes('timeout') || error.message.includes('超时')) {
				errorMessage = '查询超时，请检查网络连接后重试';
			} else if (error.message.includes('blockhash')) {
				errorMessage = '网络问题：无法获取最新区块哈希，请重试';
			} else {
				errorMessage = error.message;
			}
		}

		return {
			success: false,
			signature: signature,
			error: errorMessage,
			details: error,
			commitment: commitment,
			note: '查询交易状态失败'
		};
	}
}
