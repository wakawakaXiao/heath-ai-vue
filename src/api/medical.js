import {
	get,
	post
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
	const params = {
		pageNum: defaultPageQuery.pageNum,
		pageSize: defaultPageQuery.pageSize
	};
	
	return post(`${MEDICAL_BASE_URL}/health/measurements`, queryDto, { params });
}
