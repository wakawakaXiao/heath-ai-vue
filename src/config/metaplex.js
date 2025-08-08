// Metaplex 配置文件
// 包含钱包地址、RPC URL等配置

// Solana RPC URL 配置
export const RPC_URL = 'https://api.devnet.solana.com'; // 使用devnet，但可以考虑备用RPC

// 运营钱包地址配置
export const OPERATIONAL_WALLET_ADDRESS = 'FQnMNMoQJmMT9G6eZfUADXnyizX1vo2gMo4JBQjeWPU5';

// 默认NFT地址配置
export const DEFAULT_NFT_ADDRESS = 'CsrhnfdQZ68hv6xViW12dXAPoA8ZByoBanJTG8MNMGGh';

// 系统钱包密钥对和地址配置
export const SYSTEM_WALLET_CONFIG = {
	// 钱包私钥（64字节的Uint8Array）
	privateKey: new Uint8Array([
		251, 200, 25, 209, 192, 228, 9, 143, 186, 75, 77, 198, 211, 48, 29, 237, 95, 80, 115, 112, 176, 123,
		181, 240, 143, 213, 76, 179, 218, 199, 190, 24,
		194, 38, 181, 200, 46, 34, 107, 94, 12, 249, 48, 206, 35, 53, 235, 110, 135, 188, 122, 86, 209, 175,
		23, 160, 212, 201, 163, 168, 10, 79, 124, 183
	]),
	// 钱包公钥
	publicKey: 'E4tL4xNAmtrEMxd9yi2YupxzvB3XPV5eKo4z15oyphsk',
};

// 获取钱包私钥的函数
export function getWalletPrivateKey() {
	return SYSTEM_WALLET_CONFIG.privateKey;
}

// 获取钱包公钥的函数
export function getWalletPublicKey() {
	return SYSTEM_WALLET_CONFIG.publicKey;
}

// 获取运营钱包地址的函数
export function getOperationalWalletAddress() {
	return OPERATIONAL_WALLET_ADDRESS;
}

// 获取默认NFT地址的函数
export function getDefaultNFTAddress() {
	return DEFAULT_NFT_ADDRESS;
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