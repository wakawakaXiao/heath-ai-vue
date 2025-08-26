import bs58 from 'bs58';

export function getRpcUrl() {
	return import.meta.env.VITE_RPC_URL;
}
export function getSystemWalletKeyPairByConfig(publicKey,privateKey) {
    try {
        const publicKeyBase58 = publicKey;
        const privateKeyBase58 = privateKey;

        const publicKeyBytes = bs58.decode(publicKeyBase58);
        const privateKeyBytes = bs58.decode(privateKeyBase58);

        const fullKeyPair = new Uint8Array(64);
        fullKeyPair.set(privateKeyBytes, 0);
        fullKeyPair.set(publicKeyBytes, 32);

        return fullKeyPair;
    } catch (error) {
        console.error('解码钱包密钥失败:', error);
    }
}
// 获取钱包私钥的函数
export function getSystemWalletKeyPair() {
	try {
		const publicKeyBase58 = import.meta.env.VITE_SYSTEM_WALLET_PUBLIC_KEY;
		const privateKeyBase58 = import.meta.env.VITE_SYSTEM_WALLET_PRIVATE_KEY;

		const publicKeyBytes = bs58.decode(publicKeyBase58);
		const privateKeyBytes = bs58.decode(privateKeyBase58);

		const fullKeyPair = new Uint8Array(64);
		fullKeyPair.set(privateKeyBytes, 0);
		fullKeyPair.set(publicKeyBytes, 32);

		return fullKeyPair;
	} catch (error) {
		console.error('解码钱包密钥失败:', error);
	}
}

// 获取钱包公钥的函数
export function getSystemWalletPublicKey() {
	return import.meta.env.VITE_SYSTEM_WALLET_PUBLIC_KEY;
}

// 获取运营钱包地址的函数
export function getOperationalWalletAddress() {
	return import.meta.env.VITE_OPERATIONAL_WALLET_PUBLIC_KEY;
}

// 其他配置
export const METAPLEX_CONFIG = {
	// NFT 默认配置
	nft: {
		symbol: 'HEALTH',
		externalUrl: 'https://healthn.ai',
		sellerFeeBasisPoints: 550, // 5.5%
	},
	// 代币默认配置
	token: {
		decimals: 9,
		initialSupply: 1000000,
	},
	// 交易配置
	transaction: {
		commitment: 'confirmed',
		timeout: 6000, // 6秒
		maxRetries: 3,
	},
	// 交易状态查询配置
	status: {
		commitment: 'confirmed',
	},
	// 上传配置
	upload: {
		irys: {
			// 可以添加Irys相关配置
		},
	},
};
