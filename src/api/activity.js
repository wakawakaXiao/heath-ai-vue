import {
	post,
	get
} from '../utils/request.js';

import {useI18nStore} from "@/store/i18n.js";
// 活动服务根路径
const ACTIVITY_BASE_URL = '/activity';

/**
 * 查询用户待领取的奖励
 *
 * @param {number} userId - 用户ID
 * @returns {Promise<object>} 用户待领取奖励信息
 * {
 *   mintableNftCount: number,           // 可以铸造的NFT数量
 *   claimableTokens: Array<TokenReward>, // 可以领取的Token数量列表
 *   availableActivities: Array<ActivityInfo> // 可以参与的活动列表
 * }
 */
export function getUserPendingReward(userId) {
	return get(`${ACTIVITY_BASE_URL}/pending-reward/${userId}`);
}

/**
 * 查询用户参与的活动进度
 *
 * @param {number} userId - 用户ID
 * @returns {Promise<Array>} 用户活动进度列表
 * [
 *   {
 *     activityId: number,        // 活动ID
 *     activityName: string,      // 活动名称
 *     totalValue: number,        // 进度总数
 *     currentValue: number,      // 当前进度值
 *     percentage: number,        // 进度百分比
 *     status: string,            // 活动状态
 *     completed: boolean,        // 是否完成
 *     completedTime: string      // 完成时间
 *   }
 * ]
 */
export function getUserActivityProgress(userId) {
	return get(`${ACTIVITY_BASE_URL}/progress/${userId}`);
}

/**
 * 用户报名活动
 *
 * @param {object} request - 报名请求参数
 * @param {number} request.strategyId - 活动策略ID（必填）
 * @param {number} request.userId - 用户ID（必填）
 * @param {string} request.registrationSource - 报名来源，默认"web"
 * @param {string} request.registrationChannel - 报名渠道，默认"direct"
 * @param {number} request.inviterId - 邀请人用户ID（可选）
 * @returns {Promise<object>} 报名响应结果
 * {
 *   id: number,                    // 报名记录ID
 *   strategyId: number,            // 活动策略ID
 *   userId: number,                // 用户ID
 *   registrationNo: string,        // 报名编号
 *   registrationTime: string,      // 报名时间
 *   registrationSource: string,    // 报名来源
 *   registrationChannel: string,   // 报名渠道
 *   inviterId: number,             // 邀请人用户ID
 *   participationStatus: string,   // 参与状态
 *   startDate: string,             // 实际开始参与日期
 *   endDate: string,               // 实际结束参与日期
 *   currentProgress: number,       // 当前进度值
 *   targetProgress: number,        // 目标进度值
 *   rewardStatus: string,          // 奖励状态
 *   rewardTime: string,            // 奖励发放时间
 *   message: string,               // 报名结果消息
 *   isNewRecord: boolean           // 是否新创建的记录
 * }
 */
export function registerActivity(request) {
	return post(`${ACTIVITY_BASE_URL}/register`, request);
}

/**
 * 获取用户活动奖励列表
 * @param query
 * @returns {Promise}
 */
export function activityRewardList(query) {
	const locale = useI18nStore();
	const req = {
	    lang: locale.locale,
	    visible: 0,
	    ...query,
	}
	return get(`${ACTIVITY_BASE_URL}/reward/list/${query.userId}`, req);
}




/**
 * 获取所有活动策略
 * @param userId {string|number} 用户ID
 * @returns {Promise}
 */
export function getAllStrategys(userId){
    return get(`${ACTIVITY_BASE_URL}/strategy/list/${userId}`);
}

/**
 * 获取活动奖励
 * @param userId {string|number} 用户ID
 * @returns {Promise}
 */
export function getUserReward(userId){
    return get(`${ACTIVITY_BASE_URL}/pending-reward/${userId}`);
}

/**
 * 参加铸造NFT活动
 * @param data
 * @returns {Promise<object>} 报名响应结果
 * {
 *   freeCount: number,                    // 报名记录ID
 *   freeStrategyId: number,            // 活动策略ID
 *   amount: number,                // 用户ID
 *   unit: string,        // 报名编号
 *   strategyId: number,      // 报名时间
 *   rewardId: number,    // 报名来源
 * }
 */
export function nftRegistration(data){
    return post(`${ACTIVITY_BASE_URL}/nft/registration`, data);
}

export function nftRegistrationFinish(data){
    return post(`${ACTIVITY_BASE_URL}/nft/registration/finish`, data);
}

/**
 * 获取用户邀请数量
 * @param userId
 * @param strategyCode
 * @returns {Promise}
 */
export function getUserInvitationCount(userId,strategyCode){
    return get(`${ACTIVITY_BASE_URL}/invite-count/${userId}`, strategyCode?{strategyCode} : {});
}

export function getUserInvitationRewardList(userId,strategyCode){
    return get(`${ACTIVITY_BASE_URL}/claim-invite-reward/list`, {strategyCode,userId});
}
export function distributeRewardToWallet(data){
    return post(`${ACTIVITY_BASE_URL}/distribute-reward-to-wallet`, data);
}
