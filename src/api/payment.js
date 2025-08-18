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
export function getTransactionRecords(queryDto = {}, pageQuery = {}) {
	// 设置默认分页参数：查询最近10条交易记录
	const defaultPageQuery = {
		pageNum: 1,
		pageSize: 10,
		orderByColumn: 'createTime',
		isAsc: 'desc',
		...pageQuery
	};
	
	// 将 pageQuery 参数放在请求头中，queryDto 放在请求体中
	const headers = {
		'pageNum': defaultPageQuery.pageNum,
		'pageSize': defaultPageQuery.pageSize
	};
	
	// 如果有排序相关参数，也添加到请求头
	if (defaultPageQuery.orderByColumn) {
		headers['orderByColumn'] = defaultPageQuery.orderByColumn;
	}
	if (defaultPageQuery.isAsc) {
		headers['isAsc'] = defaultPageQuery.isAsc;
	}
	
	return post(`${PAYMENT_BASE_URL}/user/transactions`, queryDto, { headers });
}
