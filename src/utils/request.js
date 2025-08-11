import axios from 'axios';
import { useUserStore } from '../store/user.js';

// 创建axios实例
const request = axios.create({
  baseURL: '/api/v1', // 基础URL，会被代理到 http://56.155.135.199:8080
  timeout: 30000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json',
  }
});

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 在发送请求之前做些什么
    console.log('发送请求:', config.method?.toUpperCase(), config.url);
    
    // 自动添加认证token
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    // 对请求错误做些什么
    console.error('请求错误:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 对响应数据做点什么
    console.log('收到响应:', response.status, response.config.url);
    
    // 如果后端返回的是R对象格式，直接返回data
    if (response.data && response.data.code !== undefined) {
      if (response.data.code === 200) {
        return response.data.data;
      } else {
        // 业务错误
        const error = new Error(response.data.msg || '请求失败');
        error.code = response.data.code;
        error.data = response.data;
        return Promise.reject(error);
      }
    }
    
    return response.data;
  },
  (error) => {
    // 对响应错误做点什么
    console.error('响应错误:', error);
    
    if (error.response) {
      // 服务器返回了错误状态码
      const { status, data } = error.response;
      
      switch (status) {
        case 401:
          // 未授权，可以跳转到登录页
          console.error('未授权，请重新登录');
          break;
        case 403:
          console.error('禁止访问');
          break;
        case 404:
          console.error('请求的资源不存在');
          break;
        case 500:
          console.error('服务器内部错误');
          break;
        default:
          console.error(`请求失败: ${status}`);
      }
      
      error.message = data?.message || `请求失败: ${status}`;
    } else if (error.request) {
      // 请求已发出但没有收到响应
      error.message = '网络连接失败，请检查网络';
    } else {
      // 请求配置出错
      error.message = '请求配置错误';
    }
    
    return Promise.reject(error);
  }
);

/**
 * 通用GET请求
 * @param {string} url 请求URL
 * @param {Object} params 查询参数
 * @param {Object} config 额外配置
 * @returns {Promise}
 */
export function get(url, params = {}, config = {}) {
  return request.get(url, { params, ...config });
}

/**
 * 通用POST请求
 * @param {string} url 请求URL
 * @param {Object} data 请求数据
 * @param {Object} config 额外配置
 * @returns {Promise}
 */
export function post(url, data = {}, config = {}) {
  return request.post(url, data, config);
}

/**
 * 通用PUT请求
 * @param {string} url 请求URL
 * @param {Object} data 请求数据
 * @param {Object} config 额外配置
 * @returns {Promise}
 */
export function put(url, data = {}, config = {}) {
  return request.put(url, data, config);
}

/**
 * 通用DELETE请求
 * @param {string} url 请求URL
 * @param {Object} config 额外配置
 * @returns {Promise}
 */
export function del(url, config = {}) {
  return request.delete(url, config);
}

/**
 * 流式请求（用于SSE）
 * @param {string} url 请求URL
 * @param {Object} data 请求数据
 * @param {Function} onMessage 消息回调
 * @param {Function} onError 错误回调
 * @param {Function} onComplete 完成回调
 * @returns {Promise}
 */
export function stream(url, data = {}, onMessage, onError, onComplete) {
  // 构建完整的URL，使用baseURL
  const baseURL = '/api/v1';
  const fullUrl = url.startsWith('http') ? url : `${baseURL}${url}`;
  
  // 构建请求头，包含认证token
  const headers = {
    'Content-Type': 'application/json',
  };
  
  // 自动添加认证token
  const token = localStorage.getItem('auth_token');
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  
  return fetch(fullUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify(data)
  })
  .then(response => {
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    
    function readStream() {
      return reader.read().then(({ done, value }) => {
        if (done) {
          onComplete && onComplete();
          return;
        }
        
        // 解码新的数据块并添加到缓冲区
        buffer += decoder.decode(value, { stream: true });
        
        // 处理SSE消息，保留换行符
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // 保留最后一个不完整的行
        
        lines.forEach((line, index) => {
          const originalLine = line;
          line = line.trim();
          
          // 跳过空行
          if (!line) return;
          
          // 处理SSE格式数据
          if (line.startsWith('data:')) {
            const data = line.substring(5).trim();
            if (data) {
              onMessage && onMessage(data);
            }
          } else {
            // 处理纯文本内容
            onMessage && onMessage(line);
          }
        });
        
        return readStream();
      });
    }
    
    return readStream();
  })
  .catch(error => {
    console.error('流式请求失败:', error);
    onError && onError(error);
  });
}

/**
 * 构建用户请求参数，自动添加用户ID（如果用户已登录）
 * @param {Object} request - 原始请求参数
 * @returns {Object} 请求参数，登录用户会包含用户ID
 */
export function buildUserRequest(request) {
  try {
    // 使用 userStore 而不是直接访问 localStorage
    const userStore = useUserStore()
    
    // 确保request是对象
    const requestData = request || {}
    
    // 如果用户已登录且有用户ID，则添加用户ID
    if (userStore.isLoggedIn && userStore.userInfo.userId) {
      return {
        ...requestData,
        userId: requestData.userId || userStore.userInfo.userId
      };
    }
    
    // 如果用户未登录，直接返回原始请求参数，不添加用户ID
    return requestData;
  } catch (error) {
    console.error('构建用户请求参数失败:', error)
    // 出错时返回原始请求参数
    return request || {}
  }
}

// 导出axios实例，以便需要时直接使用
export { request as default };