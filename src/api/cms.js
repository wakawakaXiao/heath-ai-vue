import {post} from "@/utils/request.js";
import {useI18nStore} from "@/store/i18n.js";

// 后端CMS服务根路径
const CMS_BASE_URL = '/cms';



/**
 * 分页查询分块列表
 * @param query
 * @returns {Promise}
 */
export function getCMSSections(query){
    const locale = useI18nStore();
    const req = {
        lang: locale.locale,
        visible: 0,
        orderByColumn:'sortOrder',
        isAsc:'ascending',
        ...query,
    }
    return post(`${CMS_BASE_URL}/sections?pageNum=1&pageSize=1000`,req)
}

/**
 * 分页查询页面列表
 * @param query
 * @returns {Promise}
 */
export function getCMSPages(query){
    const locale = useI18nStore();
    const req = {
        ...query,
        lang: locale.locale
    }
    return post(`${CMS_BASE_URL}/pages`,req)
}


/**
 * 分页查询内容列表
 * @param query
 * @returns {Promise}
 */
export function getCMSContents(query){
    const locale = useI18nStore();
    const req = {
        ...query,
        pageNum: 1,
        pageSize: 1000,
        lang: locale.locale,
        status: 'published',
        orderByColumn:'sortOrder',
        isAsc:'ascending'
    }
    return post(`${CMS_BASE_URL}/contents?pageNum=1&pageSize=1000`,req)
}

/**
 * 查询cms详情
 * @param id
 * @returns {Promise}
 */
export function getCMSContentsDetail(query){
    const locale = useI18nStore();
    const req = {
        ...query,
        lang: locale.locale,
        status: 'published',
        orderByColumn:'sortOrder',
        isAsc:'ascending'
    }
    return post(`${CMS_BASE_URL}/content/detail`,req)
}
