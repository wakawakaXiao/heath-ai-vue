import {
	get,
	post
} from '../utils/request.js';

// 支付服务根路径
const PAYMENT_BASE_URL = '/payment';

/**
 * 查询用户交易数据
 * 
 * @param {Object} queryDto - 查询条件参数 (UserTransactionQueryDto)
 * @param {Object} pageQuery - 分页查询参数 (PageQuery)
 * @param {number} pageQuery.pageNum - 页码
 * @param {number} pageQuery.pageSize - 每页大小
 * @returns {Promise<Object>} 分页结果 (TableDataInfo<UserTransactionResultDto>)
 */
export function getTransactionRecords(queryDto, pageQuery) {
	return post(`${PAYMENT_BASE_URL}/user/transactions`, {
		...queryDto,
		...pageQuery
	});
}
