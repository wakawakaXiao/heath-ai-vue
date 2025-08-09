/**
 * 签名工具类
 * 使用HMAC-SHA256算法生成签名，与后端保持一致
 * 
 * 基于 frontend-signature-example.js
 */

import CryptoJS from 'crypto-js'

/**
 * 前端签名配置
 */
const SIGNATURE_CONFIG = {
  // 签名密钥 - 应该与后端保持一致
  SECRET: 'ai-healthn-signature-secret-key-2024',
  
  // 分隔符 - 与后端buildSignatureMessage方法保持一致
  SEPARATOR: '|'
}

/**
 * 签名工具类
 */
export class SignatureUtils {
  
  /**
   * 构建待签名的消息
   * 格式：address|chain|nonce
   * 
   * @param {string} address - 钱包地址
   * @param {string} chain - 区块链网络
   * @param {string} nonce - 随机数
   * @returns {string} 待签名消息
   */
  static buildSignatureMessage(address, chain, nonce) {
    return `${address}${SIGNATURE_CONFIG.SEPARATOR}${chain}${SIGNATURE_CONFIG.SEPARATOR}${nonce}`
  }
  
  /**
   * 生成HMAC-SHA256签名
   * 
   * @param {string} message - 待签名消息
   * @returns {string} 签名结果（十六进制字符串）
   */
  static generateSignature(message) {
    const hmac = CryptoJS.HmacSHA256(message, SIGNATURE_CONFIG.SECRET)
    return hmac.toString(CryptoJS.enc.Hex)
  }
  
  /**
   * 为登录请求生成签名
   * 
   * @param {string} address - 钱包地址
   * @param {string} chain - 区块链网络
   * @param {string} nonce - 从服务端获取的随机数
   * @returns {string} 签名结果
   */
  static signLoginRequest(address, chain, nonce) {
    const message = this.buildSignatureMessage(address, chain, nonce)
    return this.generateSignature(message)
  }
  
  /**
   * 验证签名（可选，用于前端调试）
   * 
   * @param {string} address - 钱包地址
   * @param {string} chain - 区块链网络
   * @param {string} nonce - 随机数
   * @param {string} signature - 签名
   * @returns {boolean} 验证结果
   */
  static verifySignature(address, chain, nonce, signature) {
    const expectedSignature = this.signLoginRequest(address, chain, nonce)
    return signature === expectedSignature
  }
}
