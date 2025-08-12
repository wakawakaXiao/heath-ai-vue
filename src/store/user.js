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
    aiSessionId: '',
    // 用户自己的邀请码（用于分享给其他人）
    myInviteCode: '',
    // 用户自己的邀请链接（用于分享给其他人）
    myInviteLink: ''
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
       this.clearAiSessionId()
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
     * 清理AI会话ID
     */
    clearAiSessionId() {
      this.aiSessionId = ''
    },
    
    /**
     * 检查并更新AI会话ID
     * 如果会话ID不存在，则生成新的
     */
    checkAndUpdateAiSessionId() {
      if (!this.isLoggedIn) return
      
      if (!this.aiSessionId) {
        this.generateAiSessionId()
      }
    },
    

  }
})
