import {get, post} from "@/utils/request.js";

// 后端SOLANA服务根路径
const SOLANA_BASE_URL = '/solana';

/**
 * 保存NFT的Mint信息
 * @param data
 * @returns {Promise}
 */
export function saveNftMint(data){
    return post(`${SOLANA_BASE_URL}/nft/mint`, data);
}

/**
 * 获取用户NFT的Mint信息
 * @param walletAddress
 * @returns {Promise}
 */
export function getUserNftNints(walletAddress){
    return get(`${SOLANA_BASE_URL}/nft/user/${walletAddress}`);
}

/**
 * 获取用户资产信息
 * @param walletAddress
 * @returns {Promise}
 */
export function getUserAssets(walletAddress){
    return get(`${SOLANA_BASE_URL}/assets/user/${walletAddress}`);
}
