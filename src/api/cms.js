import {post} from "@/utils/request.js";

// 后端CMS服务根路径
const CMS_BASE_URL = '/cms';


/**
 * 分页查询分块列表
 * @param query
 * @returns {Promise}
 */
export function getCMSSections(query){
    return post(`${CMS_BASE_URL}/sections`,query)
}

/**
 * 分页查询页面列表
 * @param query
 * @returns {Promise}
 */
export function getCMSPages(query){
    return post(`${CMS_BASE_URL}/pages`,query)
}


/**
 * 分页查询内容列表
 * @param query
 * @returns {Promise}
 */
export function getCMSContents(query){
    return post(`${CMS_BASE_URL}/contents`,query)
}

