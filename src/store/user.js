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
    isLoggedIn: false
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
    },
    
    /**
     * 退出登录
     */
    logout() {
      this.address = ''
      this.token = ''
      this.userId = null
      this.isLoggedIn = false
      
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
      }
    }
  }
})
