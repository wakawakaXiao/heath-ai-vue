import {post} from "@/utils/request.js";


const REPORT_BASE_URL = '/report'

/**
 * 用户邀请排行
 * @param data
 * @returns {Promise}
 */
export function userInviteRanking(data){
    return post(`${REPORT_BASE_URL}/user-invite-ranking`, data)
}
export function userInviteRankNum(userId){
    return post(`${REPORT_BASE_URL}/user-invite-ranking/${userId}`)
}

/**
 * 用户代币持仓排行
 * @param data
 * @returns {Promise}
 */
export function userTokenHoldingRanking(data){
    return post(`${REPORT_BASE_URL}/user-token-holding-ranking`, data)
}
