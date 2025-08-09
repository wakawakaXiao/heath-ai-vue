import { post } from '../utils/request.js';

// 用户服务根路径
const USER_BASE_URL = '/user';

/**
 * 获取登录挑战（nonce）
 * 
 * @param {string} address - 钱包地址
 * @param {string} chain - 区块链网络
 * @returns {Promise<object>} 挑战信息 { nonce, expire }
 */
export function getChallenge(address, chain = 'solana') {
  return post(`${USER_BASE_URL}/challenge`, {
    address,
    chain
  });
}

/**
 * 用户登录
 * 
 * @param {string} address - 钱包地址
 * @param {string} chain - 区块链网络
 * @param {string} nonce - 随机数
 * @param {string} signature - 签名
 * @returns {Promise<object>} 登录结果
 */
export function login(address, chain, nonce, signature) {
  return post(`${USER_BASE_URL}/login`, {
    address,
    chain,
    nonce,
    signature
  });
}
