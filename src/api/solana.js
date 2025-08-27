import {get, post} from "@/utils/request.js";

// 后端SOLANA服务根路径
const SOLANA_BASE_URL = '/solana';


export function saveNftMint(data){
    return post(`${SOLANA_BASE_URL}/nft/mint`, data);
}

export function getUserNftNints(walletAddress){
    return get(`${SOLANA_BASE_URL}/nft/user/${walletAddress}`);
}
