import {
	post,
	get
} from '../utils/request.js';

// 用户服务根路径
const USER_BASE_URL = '/user';

/**
 * 获取登录挑战（nonce）
 * 
 * @param {string} address - 钱包地址
 * @param {string} chain - 区块链网络
 * @returns {Promise<object>} 挑战信息 { nonce, expire }
 */
export function getChallenge(address, chain = 'solana') {
	return post(`${USER_BASE_URL}/challenge`, {
		address,
		chain
	});
}

/**
 * 用户登录
 * 
 * @param {string} address - 钱包地址
 * @param {string} chain - 区块链网络
 * @param {string} nonce - 随机数
 * @param {string} signature - 签名
 * @param {string} inviteCode - 邀请码（可选）
 * @returns {Promise<object>} 登录结果
 */
export function login(address, chain, nonce, signature, inviteCode = null) {
	const loginData = {
		address,
		chain,
		nonce,
		signature
	};

	// 如果有邀请码，添加到请求数据中
	if (inviteCode) {
		loginData.inviteCode = inviteCode;
	}

	return post(`${USER_BASE_URL}/login`, loginData);
}

/**
 * 查询被邀请用户列表
 * 
 * @param {number} userId - 邀请人用户ID
 * @returns {Promise<Array>} 被邀请用户列表
 */
export function getInvitedUsers(userId) {
	return get(`${USER_BASE_URL}/invited-users/${userId}`);
}