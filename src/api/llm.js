import { stream, buildUserRequest } from '../utils/request.js';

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
    const userId = localStorage.getItem('auth_user_id');
    const token = localStorage.getItem('auth_token');
    const address = localStorage.getItem('auth_address');
    
    return {
      isLoggedIn: !!(userId && token && address),
      userId: userId ? parseInt(userId) : null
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
 * 查询用户所有聊天会话的记录
 * @param {number} userId - 用户ID
 * @param {number} limit - 查询条数限制，默认20条，最大100条
 * @returns {Promise<Array>} 返回聊天记录列表
 */
export function queryUserAllChatSessions(userId, limit = 20) {
  try {
    // 参数校验
    if (!userId) {
      return Promise.reject(new Error('用户ID不能为空'));
    }
    if (limit && (limit <= 0 || limit > 100)) {
      return Promise.reject(new Error('查询条数限制必须在1-100之间'));
    }
    
    const params = { limit };
    return get(`${LLM_BASE_URL}/chat/session/${userId}`, params);
  } catch (error) {
    return Promise.reject(error);
  }
}
