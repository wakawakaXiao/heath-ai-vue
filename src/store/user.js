import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    // 钱包地址
    address: '',
    // 认证token
    token: '',
    // 是否已登录
    isLoggedIn: false
  }),
  
  getters: {
    // 用户信息
    userInfo: (state) => ({
      address: state.address,
      token: state.token,
      isLoggedIn: state.isLoggedIn
    })
  },
  
  actions: {
    /**
     * 设置登录状态
     * @param {string} address - 钱包地址
     * @param {string} token - 认证token
     */
    setLogin(address, token) {
      this.address = address
      this.token = token
      this.isLoggedIn = true
      
      // 保存到本地存储
      localStorage.setItem('auth_token', token)
      localStorage.setItem('auth_address', address)
    },
    
    /**
     * 退出登录
     */
    logout() {
      this.address = ''
      this.token = ''
      this.isLoggedIn = false
      
      localStorage.removeItem('auth_token')
      localStorage.removeItem('auth_address')
    },
    
    /**
     * 初始化状态（从本地存储恢复）
     */
    init() {
      const token = localStorage.getItem('auth_token')
      const address = localStorage.getItem('auth_address')
      
      if (token && address) {
        this.token = token
        this.address = address
        this.isLoggedIn = true
      }
    }
  }
})
