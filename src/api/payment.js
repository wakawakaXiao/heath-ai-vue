import {
	get,
	post
} from '../utils/request.js';

// 支付服务根路径
const PAYMENT_BASE_URL = '/payment';

/**
 * 翻页查询交易记录
 * 
 * @param {Object} params - 查询参数
 * @param {number} params.page - 页码
 * @param {number} params.size - 每页大小
 * @param {string} [params.userId] - 用户ID
 * @returns {Promise<Object>} 分页结果
 */
export function getTransactionRecords(params) {
	return get(`${PAYMENT_BASE_URL}/transactions`, params);
}

/**
 * 获取交易记录详情
 * 
 * @param {string} transactionId - 交易ID
 * @returns {Promise<Object>} 交易记录详情
 */
export function getTransactionDetail(transactionId) {
	return get(`${PAYMENT_BASE_URL}/transactions/${transactionId}`);
}

/**
 * 创建交易记录
 * 
 * @param {Object} data - 交易数据
 * @param {string} data.userId - 用户ID
 * @param {string} data.transactionType - 交易类型
 * @param {number} data.amount - 交易金额
 * @param {string} data.currency - 货币类型
 * @param {string} [data.description] - 交易描述
 * @param {string} [data.relatedId] - 关联ID
 * @returns {Promise<Object>} 创建结果
 */
export function createTransaction(data) {
	return post(`${PAYMENT_BASE_URL}/transactions`, data);
}

/**
 * 更新交易状态
 * 
 * @param {string} transactionId - 交易ID
 * @param {Object} data - 更新数据
 * @param {string} data.status - 新状态
 * @param {string} [data.remark] - 备注
 * @returns {Promise<Object>} 更新结果
 */
export function updateTransactionStatus(transactionId, data) {
	return post(`${PAYMENT_BASE_URL}/transactions/${transactionId}/status`, data);
}

/**
 * 获取用户钱包余额
 * 
 * @param {string} userId - 用户ID
 * @returns {Promise<Object>} 钱包余额信息
 */
export function getUserWalletBalance(userId) {
	return get(`${PAYMENT_BASE_URL}/wallet/balance/${userId}`);
}

/**
 * 获取交易统计信息
 * 
 * @param {Object} params - 查询参数
 * @param {string} params.userId - 用户ID
 * @param {string} [params.startDate] - 开始日期
 * @param {string} [params.endDate] - 结束日期
 * @returns {Promise<Object>} 统计信息
 */
export function getTransactionStatistics(params) {
	return get(`${PAYMENT_BASE_URL}/transactions/statistics`, params);
}
