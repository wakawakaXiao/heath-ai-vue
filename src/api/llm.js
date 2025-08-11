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
