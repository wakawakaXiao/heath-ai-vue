import {
	stream,
	buildUserRequest,
	get
} from '../utils/request.js';
import {
	useUserStore
} from '../store/user.js';

// 后端LLM服务根路径
const LLM_BASE_URL = '/llm';

/**
 * 流式聊天接口
 * @param {Object} request - 请求参数，包含以下字段：
 *   - sessionId: 会话ID
 *   - modelName: 模型名称
 *   - promptText: 用户输入内容
 *   - history: 历史对话记录
 *   - extraParams: 额外参数
 * @param {Function} onMessage - 消息回调函数
 * @param {Function} onError - 错误回调函数
 * @param {Function} onComplete - 完成回调函数
 * @returns {Promise} 返回流式请求Promise
 */
export function chatStream(request, onMessage, onError, onComplete) {
	try {
		const requestData = buildUserRequest(request);
		return stream(`${LLM_BASE_URL}/chat/stream`, requestData, onMessage, onError, onComplete);
	} catch (error) {
		onError && onError(error);
		return Promise.reject(error);
	}
}

/**
 * 聊天完成接口
 * @param {Object} request - 请求参数，包含以下字段：
 *   - sessionId: 会话ID
 *   - modelName: 模型名称
 *   - promptText: 用户输入内容
 *   - history: 历史对话记录
 *   - extraParams: 额外参数
 * @param {Function} onMessage - 消息回调函数
 * @param {Function} onError - 错误回调函数
 * @param {Function} onComplete - 完成回调函数
 * @returns {Promise} 返回流式请求Promise
 */
export function chatCompletion(request, onMessage, onError, onComplete) {
	try {
		const requestData = buildUserRequest(request);
		return stream(`${LLM_BASE_URL}/chat/completion`, requestData, onMessage, onError, onComplete);
	} catch (error) {
		onError && onError(error);
		return Promise.reject(error);
	}
}

/**
 * 获取用户认证状态
 * @returns {Object} 用户认证信息
 */
export function getUserAuthStatus() {
	try {
		// 使用 userStore 而不是直接访问 localStorage
		const userStore = useUserStore()

		return {
			isLoggedIn: userStore.isLoggedIn,
			userId: userStore.userInfo.userId
		};
	} catch (error) {
		return {
			isLoggedIn: false,
			userId: null,
			error: error.message
		};
	}
}

/**
 * 查询用户会话列表
 * @param {number} userId - 用户ID
 * @param {number} limit - 查询条数限制，默认10条，最大50条
 * @returns {Promise<Array>} 返回会话列表，每个会话包含第一条消息
 */
export function queryUserChatSessions(userId, limit = 10) {
	try {
		// 参数校验
		if (!userId) {
			return Promise.reject(new Error('用户ID不能为空'));
		}
		if (limit && (limit <= 0 || limit > 50)) {
			return Promise.reject(new Error('查询条数限制必须在1-50之间'));
		}

		const params = {
			limit
		};
		return get(`${LLM_BASE_URL}/chat/session/${userId}`, params);
	} catch (error) {
		return Promise.reject(error);
	}
}

/**
 * 查询用户历史对话记录
 * @param {number} userId - 用户ID
 * @param {string} sessionId - 会话ID（可选，不指定则查询所有会话）
 * @param {number} limit - 查询条数限制，默认20条，最大100条
 * @returns {Promise<Array>} 返回聊天记录列表
 */
export function queryUserChatMessageList(userId, sessionId = null, limit = 20) {
	try {
		// 参数校验
		if (!userId) {
			return Promise.reject(new Error('用户ID不能为空'));
		}
		if (limit && (limit <= 0 || limit > 100)) {
			return Promise.reject(new Error('查询条数限制必须在1-100之间'));
		}

		const params = {
			limit
		};
		
		// 如果指定了会话ID，添加到查询参数中
		if (sessionId) {
			params.sessionId = sessionId;
		}
		
		return get(`${LLM_BASE_URL}/chat/message/${userId}`, params);
	} catch (error) {
		return Promise.reject(error);
	}
}

/**
 * 多模态对话接口（支持图片）
 * @param {Object} request - 请求参数，包含以下字段：
 *   - sessionId: 会话ID
 *   - modelName: 模型名称
 *   - promptText: 用户输入内容
 *   - imageUrl: 图片URL（可选）
 *   - history: 历史对话记录
 *   - extraParams: 额外参数
 * @param {Function} onMessage - 消息回调函数
 * @param {Function} onError - 错误回调函数
 * @param {Function} onComplete - 完成回调函数
 * @returns {Promise} 返回流式请求Promise
 */
export function multimodalChatStream(request, onMessage, onError, onComplete) {
	try {
		const requestData = buildUserRequest(request);
		return stream(`${LLM_BASE_URL}/chat/multimodal/stream`, requestData, onMessage, onError, onComplete);
	} catch (error) {
		onError && onError(error);
		return Promise.reject(error);
	}
}