import {
	get,
	post,
	put,
	del
} from '../utils/request.js';

// 医疗服务根路径
const MEDICAL_BASE_URL = '/medical';

/**
 * 录入身体健康数据
 *
 * @param {Object} measurementDto - 健康测量数据 (HealthMeasurementDto)
 * @param {string} measurementDto.patientId - 患者ID
 * @param {string} measurementDto.userId - 记录人ID
 * @param {string} measurementDto.recordTime - 记录时间
 * @param {number|null} measurementDto.heightCm - 身高(cm)
 * @param {number|null} measurementDto.weightKg - 体重(kg)
 * @param {number|null} measurementDto.bodyTempC - 体温(°C)
 * @param {number|null} measurementDto.bloodGlucoseMmol - 血糖(mmol/L)
 * @param {number|null} measurementDto.bpSystolic - 收缩压(mmHg)
 * @param {number|null} measurementDto.bpDiastolic - 舒张压(mmHg)
 * @param {number|null} measurementDto.heartRateBpm - 心率(bpm)
 * @param {number|null} measurementDto.sleepMinutes - 睡眠时长(分钟)
 * @param {string|null} measurementDto.giStatus - 肠胃情况
 * @param {string|null} measurementDto.skinStatus - 皮肤情况
 * @param {string|null} measurementDto.mentalHealth - 心理健康
 * @param {string|null} measurementDto.respirationStatus - 呼吸情况
 * @param {string|null} measurementDto.sexActivityDesc - 性生活情况描述
 * @param {string|null} measurementDto.extra - 额外信息
 * @returns {Promise<Object>} 健康测量结果 (HealthMeasurementResultDto)
 */
export function createHealthRecord(measurementDto) {
	return post(`${MEDICAL_BASE_URL}/health/measurement`, measurementDto);
}

/**
 * 分页查询健康记录
 *
 * @param {Object} queryDto - 查询条件参数 (HealthMeasurementQueryDto)
 * @param {string} queryDto.patientId - 患者ID
 * @param {string} queryDto.userId - 记录人ID
 * @param {Object} pageQuery - 分页查询参数
 * @param {number} pageQuery.pageNum - 页码，默认1
 * @param {number} pageQuery.pageSize - 每页大小，默认10
 * @param {string} pageQuery.orderByColumn - 排序列
 * @param {string} pageQuery.isAsc - 排序顺序，默认降序
 * @returns {Promise<Object>} 分页结果 (TableDataInfo<HealthMeasurementResultDto>)
 */
export function getHealthRecords(queryDto = {}, pageQuery = {}) {
	// 设置默认分页参数
	const defaultPageQuery = {
		pageNum: 1,
		pageSize: 10,
		...pageQuery
	};

	// 将分页参数作为查询参数传递
	const params = defaultPageQuery;

	return post(`${MEDICAL_BASE_URL}/health/measurements`, queryDto, { params });
}

/**
 * 根据用户ID查询患者档案
 *
 * @param {number} userId - 用户ID
 * @returns {Promise<Object>} 患者档案信息 (PatientProfileDto)
 */
export function getPatientProfile(userId) {
	return get(`${MEDICAL_BASE_URL}/patient/profile/${userId}`);
}

/**
 * 更新患者档案
 *
 * @param {Object} patientProfileDto - 患者档案数据 (PatientProfileDto)
 * @param {number} patientProfileDto.id - 患者档案ID (必填)
 * @param {number} patientProfileDto.userId - 用户ID (必填)
 * @param {string} patientProfileDto.patientCode - 患者编号
 * @param {string} patientProfileDto.name - 患者姓名
 * @param {number} patientProfileDto.heightCm - 身高(cm)
 * @param {number} patientProfileDto.weightKg - 体重(kg)
 * @param {number} patientProfileDto.age - 年龄
 * @param {string} patientProfileDto.hasUnderlyingDisease - 是否有基础病：0否、1是
 * @param {string} patientProfileDto.underlyingDisease - 基础病描述
 * @param {string} patientProfileDto.otherDescription - 其他描述
 * @param {string} patientProfileDto.patientType - 患者类型
 * @param {string} patientProfileDto.insuranceInfo - 保险信息
 * @param {string} patientProfileDto.emergencyContactRelationship - 紧急联系人关系
 * @param {string} patientProfileDto.preferredLanguage - 首选语言
 * @param {string} patientProfileDto.communicationPreference - 沟通偏好
 * @param {string} patientProfileDto.medicalAlert - 医疗警示信息
 * @param {string} patientProfileDto.dietaryRestrictions - 饮食限制
 * @param {string} patientProfileDto.mobilityIssues - 行动不便情况
 * @param {string} patientProfileDto.visionHearing - 视力听力情况
 * @param {string} patientProfileDto.status - 状态
 * @returns {Promise<Object>} 更新后的患者档案信息 (PatientProfileDto)
 */
export function updatePatientProfile(patientProfileDto) {
	return post(`${MEDICAL_BASE_URL}/patient/profile`, patientProfileDto);
}

export function getUserMeasurementsDates(userId){
    return get(`${MEDICAL_BASE_URL}/health/measurements/dates`,{userId})
}

/**
 * 获取用户连续天数
 * @param userId
 * @returns {Promise}
 */
export function getUserContinuousDays(userId){
    return get(`${MEDICAL_BASE_URL}/health/measurements/continuousDays/${userId}`)
}

// 删除健康档案记录
export function delHealthRecords(id){
    return del(`${MEDICAL_BASE_URL}/health/measurement/${id}`)
}
// 修改健康档案记录
export function modifyHealthRecords(patientProfileDto){
    return put(`${MEDICAL_BASE_URL}/health/measurement`,patientProfileDto)
}
