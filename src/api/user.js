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
 * @param {number|string} userId - 邀请人用户ID
 * @returns {Promise<Array>} 被邀请用户列表
 */
export function getInvitedUsers(userId) {
	return get(`${USER_BASE_URL}/invited-users/${userId}`);
}

/**
 * 图片上传接口
 * @param {File} file - 要上传的图片文件
 * @returns {Promise<object>} 上传结果，包含图片URL
 */
export function uploadImage(file) {
	// 创建FormData对象
	const formData = new FormData();
	formData.append('file', file);

	// 使用post方法上传文件，不设置Content-Type让浏览器自动设置
	return post(`${USER_BASE_URL}/upload-image`, formData, {
		headers: {
			'Content-Type': undefined // 让浏览器自动设置multipart/form-data
		}
	});
}

export function getMembershipPackages(userId){
    return get(`${USER_BASE_URL}/membership-packages/${userId}`);
}

/**
 * 购买会员
 * @param data
 * @returns {Promise}
 */
export function purchaseMembership(data){
    return post(`${USER_BASE_URL}/purchase-membership`,data);
}

/**
 * 获取系统配置
 * @param keys key数组
 * @returns {Promise}
 */
export function getSystemConfigs(keys){
    return post(`${USER_BASE_URL}/system-config`, {
        configKeys: keys
    });
}
/**
 * 查询每日推荐信息
 * @param {Object} userId
 */
export function getRecommendInfo(userId){
    return get(`${USER_BASE_URL}/recommendations/${userId}`);
}
/**
 *  获取当前会员信息
 * @param {Object} userId
 */
export function getCurrentVipInfo(userId){
    return get(`${USER_BASE_URL}/current-membership/${userId}`);
}