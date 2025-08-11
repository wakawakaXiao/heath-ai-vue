import { defineStore } from 'pinia'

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
    aiSessionId: ''
  }),
  
  getters: {
    // 用户信息
    userInfo: (state) => ({
      address: state.address,
      token: state.token,
      userId: state.userId,
      isLoggedIn: state.isLoggedIn
    })
  },
  
  actions: {
    /**
     * 设置登录状态
     * @param {string} address - 钱包地址
     * @param {string} token - 认证token
     * @param {number} userId - 用户ID
     */
    setLogin(address, token, userId) {
      this.address = address
      this.token = token
      this.userId = userId
      this.isLoggedIn = true
      
      // 保存到本地存储
      localStorage.setItem('auth_token', token)
      localStorage.setItem('auth_address', address)
      localStorage.setItem('auth_user_id', userId)
      
      // 为新用户生成AI会话ID
      this.generateAiSessionId()
    },
    
    /**
     * 退出登录
     */
    logout() {
      this.address = ''
      this.token = ''
      this.userId = null
      this.isLoggedIn = false
      
      // 清理AI会话ID
      this.clearAiSessionId()
      
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_address')
      localStorage.removeItem('auth_user_id')
    },
    
    /**
     * 初始化状态（从本地存储恢复）
     */
    init() {
      const token = localStorage.getItem('auth_token')
      const address = localStorage.getItem('auth_address')
      const userId = localStorage.getItem('auth_user_id')
      
      if (token && address) {
        this.token = token
        this.address = address
        this.userId = userId ? parseInt(userId) : null
        this.isLoggedIn = true
        
        // 恢复AI会话ID
        this.restoreAiSessionId()
      }
    },
    
    /**
     * 生成唯一的AI会话ID
     */
    generateAiSessionId() {
      if (!this.isLoggedIn) return
      
      const sessionId = `ai-session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      this.aiSessionId = sessionId
      this.saveAiSessionId()
      console.log('生成新的AI会话ID:', sessionId)
      return sessionId
    },
    
    /**
     * 保存AI会话ID到localStorage
     */
    saveAiSessionId() {
      if (this.aiSessionId && this.isLoggedIn) {
        localStorage.setItem('ai_session_id', this.aiSessionId)
        localStorage.setItem('ai_user_address', this.address)
      }
    },
    
    /**
     * 从localStorage恢复AI会话ID
     */
    restoreAiSessionId() {
      if (!this.isLoggedIn) return
      
      const savedSessionId = localStorage.getItem('ai_session_id')
      const savedUserAddress = localStorage.getItem('ai_user_address')
      
      // 检查用户地址是否匹配
      if (savedSessionId && savedUserAddress === this.address) {
        this.aiSessionId = savedSessionId
        console.log('恢复AI会话ID:', savedSessionId)
      } else if (savedUserAddress !== this.address) {
        // 用户地址不匹配，生成新的会话ID
        this.generateAiSessionId()
      }
    },
    
    /**
     * 清理AI会话ID
     */
    clearAiSessionId() {
      this.aiSessionId = ''
      localStorage.removeItem('ai_session_id')
      localStorage.removeItem('ai_user_address')
      console.log('清理AI会话ID')
    },
    
    /**
     * 检查并更新AI会话ID（用于检测用户切换）
     */
    checkAndUpdateAiSessionId() {
      if (!this.isLoggedIn) return
      
      const currentAddress = localStorage.getItem('auth_address') || ''
      
      // 如果用户地址发生变化，重置会话ID
      if (currentAddress !== this.address) {
        this.address = currentAddress
        if (currentAddress) {
          // 新用户登录，生成新的会话ID
          this.generateAiSessionId()
        } else {
          // 用户退出登录，清空会话ID
          this.clearAiSessionId()
        }
      }
    }
  }
})
