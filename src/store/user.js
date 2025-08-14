import { defineStore } from 'pinia'
import { connectSSE, closeSSE } from '../api/notification.js'

export const useUserStore = defineStore('user', {
  state: () => ({
    // 钱包地址
    address: '',
    // 认证token
    token: '',
    // 用户ID
    userId: null,
    // 是否已登录
    isLoggedIn: false,
    // AI会话ID
    aiSessionId: '',
    // 用户自己的邀请码（用于分享给其他人）
    myInviteCode: '',
    // 用户自己的邀请链接（用于分享给其他人）
    myInviteLink: '',
    // SSE通知连接
    notificationEventSource: null
  }),
  
           getters: {
           // 用户信息
           userInfo: (state) => ({
             address: state.address,
             token: state.token,
             userId: state.userId,
             isLoggedIn: state.isLoggedIn,
             myInviteCode: state.myInviteCode,
             myInviteLink: state.myInviteLink,
             aiSessionId: state.aiSessionId
           })
         },
  
  actions: {
         /**
      * 设置登录状态
      * @param {string} address - 钱包地址
      * @param {string} token - 认证token
      * @param {number} userId - 用户ID
      * @param {string} myInviteCode - 用户自己的邀请码（可选）
      * @param {string} myInviteLink - 用户自己的邀请链接（可选）
      */
          setLogin(address, token, userId, myInviteCode = null, myInviteLink = null) {
        this.address = address
        this.token = token
        this.userId = userId
        this.isLoggedIn = true
        
        // 保存用户自己的邀请信息（用于分享）
        if (myInviteCode) {
          this.myInviteCode = myInviteCode
        }
        if (myInviteLink) {
          this.myInviteLink = myInviteLink
        }
        
        // 保存token到localStorage，供request.js使用
        localStorage.setItem('auth_token', token)
        
        // 为新用户生成AI会话ID
        this.generateAiSessionId()
        
        // 建立通知连接
        this.connectNotification()
      },
    
         /**
      * 设置用户自己的邀请码
      * @param {string} myInviteCode - 用户自己的邀请码
      */
     setMyInviteCode(myInviteCode) {
       this.myInviteCode = myInviteCode
     },
     
     /**
      * 获取用户自己的邀请码
      * @returns {string} 邀请码
      */
     getMyInviteCode() {
       return this.myInviteCode
     },
     
     /**
      * 获取用户自己的邀请链接
      * @returns {string} 邀请链接
      */
     getMyInviteLink() {
       return this.myInviteLink
     },
    
    /**
     * 退出登录
     */
         logout() {
       this.address = ''
       this.token = ''
       this.userId = null
       this.isLoggedIn = false
       this.myInviteCode = ''
       this.myInviteLink = ''
       
       // 清理localStorage中的token
       localStorage.removeItem('auth_token')
       
                // 清理AI会话ID
         this.aiSessionId = ''
       
               // 断开通知连接
        if (this.notificationEventSource) {
          closeSSE(this.notificationEventSource)
          this.notificationEventSource = null
          console.log('通知连接已断开')
        }
     },
    
    /**
     * 初始化状态
     * 注意：页面刷新后需要重新登录，状态不会持久化
     */
         init() {
       // 页面刷新后，所有状态都会重置
       // 用户需要重新登录才能获取状态
       console.log('用户状态已初始化，需要重新登录')
     },
    
    
    
    /**
     * 生成唯一的AI会话ID
     */
    generateAiSessionId() {
      if (!this.isLoggedIn) return
      
      const sessionId = `ai-session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      this.aiSessionId = sessionId
      console.log('生成新的AI会话ID:', sessionId)
      return sessionId
    },
    
    
    
    /**
     * 建立通知连接
     */
    connectNotification() {
      if (!this.isLoggedIn || !this.userId) return
      
      try {
        // 如果已有连接，先断开
        if (this.notificationEventSource) {
          closeSSE(this.notificationEventSource)
          this.notificationEventSource = null
        }
        
                 // 建立新的通知连接，直接传递回调函数
         this.notificationEventSource = connectSSE(this.userId, (data) => {
           this.showNotificationAlert(data)
         })
         console.log('通知连接已建立，用户ID:', this.userId)
        
      } catch (error) {
        console.error('建立通知连接失败:', error)
      }
    },
    

    
    /**
     * 显示通知提示
     * @param {Object} notification - 通知数据
     */
    showNotificationAlert(notification) {
      const { title, content } = notification
      
      // 如果title和content都为空，不显示提示
      if (!title && !content) return
      
      // 构建提示内容
      let message = ''
      if (title) {
        message += title
      }
      if (content) {
        if (message) message += '\n\n'
        message += content
      }
      
      // 在页面顶部显示提示条
      const toast = document.createElement('div')
      toast.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        background: #007bff;
        color: white;
        padding: 12px 20px;
        text-align: center;
        font-size: 14px;
        z-index: 9999;
        transform: translateY(-100%);
        transition: transform 0.3s ease;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
      `
      toast.textContent = message
      
      // 添加到页面
      document.body.appendChild(toast)
      
      // 显示动画
      setTimeout(() => {
        toast.style.transform = 'translateY(0)'
      }, 100)
      
      // 自动隐藏
      setTimeout(() => {
        toast.style.transform = 'translateY(-100%)'
        setTimeout(() => {
          if (document.body.contains(toast)) {
            document.body.removeChild(toast)
          }
        }, 300)
      }, 4000)
    },
    
    

  }
})
