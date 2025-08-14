/**
 * 通知API接口
 * 提供SSE实时通知功能，用于接收交易通知等实时消息
 */

/**
 * 建立SSE连接
 * @param {number} userId 用户ID
 * @param {Function} onNotification 通知回调函数，参数为通知数据
 * @param {Function} onError 错误回调函数，参数为错误事件
 * @returns {EventSource} SSE事件源对象
 */
export function connectSSE(userId, onNotification, onError) {
    const eventSource = new EventSource(`/api/v1/notification/sse/connect/${userId}`);
    
    // 连接建立成功
    eventSource.onopen = (event) => {
        console.log('SSE连接已建立', event);
    };
    
    // 监听连接建立事件（服务端会发送）
    eventSource.addEventListener('connect', (event) => {
        try {
            const data = JSON.parse(event.data);
            console.log('收到连接确认:', data);
        } catch (error) {
            console.error('解析连接消息失败:', error);
        }
    });
    
    // 监听通知事件
    eventSource.addEventListener('notification', (event) => {
        try {
            const data = JSON.parse(event.data);
            console.log('收到通知消息:', data);
            
            // 直接调用回调函数
            if (onNotification && typeof onNotification === 'function') {
                onNotification(data);
            }
            
        } catch (error) {
            console.error('解析通知消息失败:', error);
        }
    });
    
    // 监听心跳事件（服务端每30秒发送，用于保活）
    eventSource.addEventListener('heartbeat', (event) => {
        try {
            const data = JSON.parse(event.data);
            console.log('收到心跳:', data);
            // 心跳消息不需要特殊处理，保持连接即可
        } catch (error) {
            console.error('解析心跳消息失败:', error);
        }
    });
    
    // 连接错误
    eventSource.onerror = (event) => {
        console.error('SSE连接错误:', event);
        
        // 调用错误回调函数
        if (onError && typeof onError === 'function') {
            onError(event);
        }
    };
    
    // 连接关闭
    eventSource.onclose = (event) => {
        console.log('SSE连接已关闭:', event);
        
        // 调用错误回调函数
        if (onError && typeof onError === 'function') {
            onError(event);
        }
    };
    
    return eventSource;
}

/**
 * 关闭SSE连接
 * @param {EventSource} eventSource SSE事件源对象
 */
export function closeSSE(eventSource) {
    if (eventSource) {
        eventSource.close();
        console.log('SSE连接已关闭');
    }
}



export default {
    connectSSE,
    closeSSE
};
