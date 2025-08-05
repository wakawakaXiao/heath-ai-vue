import { stream } from '../utils/request.js';

// 后端LLM服务根路径
const LLM_BASE_URL = '/llm';

export function chatStream(request, onMessage, onError, onComplete) {
  return stream(`${LLM_BASE_URL}/chat/stream`, request, onMessage, onError, onComplete);
}

// 如果需要其他接口，可以在这里添加
export function chatCompletion(request, onMessage, onError, onComplete) {
  return stream(`${LLM_BASE_URL}/chat/completion`, request, onMessage, onError, onComplete);
}
