<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 23:27:03
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\src\components\dashboard\history.vue
 *
-->
<template>
	<div>

		<div v-if="isMobile" style="width: 90%; margin: 0 auto; display: flex; flex-direction: column; ">
			<div class="flex justify-between align-center text-white"
				style="font-size: 28px; font-weight: bold; line-height: 56px;margin-bottom: 10px;">
				<div>{{ t('健康档案管理') }}</div>
				<div>
					<el-button round class="ex-button" style="width: 108px; height: 40px; font-size: 20px;"
						@click="openHistoryModal">{{ t('新增') }}</el-button>
				</div>
			</div>

			<div class="flex align-center"
				style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

				<el-table :data="healthRecords" :border="false" :height="300" style="width: 100%" v-loading="loading">
					<el-table-column :label="t('记录时间')" prop="recordTime" width="180">
						<template #default="scope">
							{{ formatDateTime(scope.row.recordTime) }}
						</template>
					</el-table-column>
					<!-- <el-table-column :label="t('身高')" prop="heightCm">
						<template #default="scope">
							{{ scope.row.heightCm ? `${scope.row.heightCm} cm` : '-' }}
						</template>
					</el-table-column>
					<el-table-column :label="t('体重')" prop="weightKg">
						<template #default="scope">
							{{ scope.row.weightKg ? `${scope.row.weightKg} kg` : '-' }}
						</template>
					</el-table-column> -->
					<el-table-column :label="t('体温')" prop="bodyTempC">
						<template #default="scope">
							{{ scope.row.bodyTempC ? `${scope.row.bodyTempC}°C` : '-' }}
						</template>
					</el-table-column>
					<el-table-column :label="t('血糖')" prop="bloodGlucoseMmol">
						<template #default="scope">
							{{ scope.row.bloodGlucoseMmol ? `${scope.row.bloodGlucoseMmol} mmol/L` : '-' }}
						</template>
					</el-table-column>
					<!-- 
                    <el-table-column :label="t('收缩压')" prop="bpSystolic">
                        <template #default="scope">
                            {{ scope.row.bpSystolic ? `${scope.row.bpSystolic} mmHg` : '-' }}
                        </template>
                    </el-table-column>
                    <el-table-column :label="t('舒张压')" prop="bpDiastolic">
                        <template #default="scope">
                            {{ scope.row.bpDiastolic ? `${scope.row.bpDiastolic} mmHg` : '-' }}
                        </template>
                    </el-table-column>
                    <el-table-column :label="t('心率')" prop="heartRateBpm">
                        <template #default="scope">
                            {{ scope.row.heartRateBpm ? `${scope.row.heartRateBpm} bpm` : '-' }}
                        </template>
                    </el-table-column>
                    <el-table-column :label="t('睡眠时间')" prop="sleepMinutes">
                        <template #default="scope">
                            {{ formatSleepTime(scope.row.sleepMinutes) }}
                        </template>
                    </el-table-column>
                    <el-table-column :label="t('肠胃情况')" prop="giStatus" />
                    <el-table-column :label="t('皮肤情况')" prop="skinStatus" />
                    <el-table-column :label="t('心理健康')" prop="mentalHealth" />
                    <el-table-column :label="t('呼吸情况')" prop="respirationStatus" />
                    <el-table-column :label="t('性生活情况')" prop="sexActivityDesc" width="180px" /> -->
					<el-table-column :label="t('操作')" width="70px">
						<template #default="scope">
							<span style="margin-right: 8px; cursor: pointer;" @click="handleEdit(scope.row)">
								<el-icon>
									<EditPen />
								</el-icon>
							</span>

							<span style="cursor: pointer;" @click="handleDelete(scope.row)">
								<el-icon>
									<Delete />
								</el-icon>
							</span>
						</template>
					</el-table-column>
				</el-table>
			</div>
			<div class="flex-row align-center justify-center" style="padding: 20px 10px;" v-if="pageData.total">
				<!-- hide-on-single-page -->
				<!-- <div class="text-white" style="font-size: 14px; margin-right: 30px;">{{ t('共') }}
					{{ pageData.total }} {{ t('条数据') }} </div> -->
				<el-pagination hide-on-single-page background layout=" prev, pager, next,sizes," :total="pageData.total"
					:current-page="pageData.pageNum" :page-size="pageData.pageSize" :page-sizes="[10, 20, 50]"
					@current-change="handlePageChange" @size-change="handleSizeChange"
					:disabled="pageData.loading" />
			</div>
		</div>


		<div v-else style="width: 100%; display: flex; flex-direction: column; ">
			<div class="flex justify-between align-center text-white"
				style="font-size: 20px; font-weight: bold; line-height: 56px;">
				<div>{{ t('健康档案管理') }}</div>
				<div>
					<el-button round class="ex-button" style="width: 86px;"
						@click="openHistoryModal">{{ t('新增') }}</el-button>
				</div>
			</div>

			<div class="flex align-center" style="height: 340px;  border-radius: 15px; box-sizing: border-box; ">

				<el-table :data="healthRecords" :border="false" :height="300" style="width: 100%" element-loading-background="rgba(0, 0, 0, 0.5)" v-loading="loading">
					<el-table-column :label="t('记录时间')" prop="createTime" width="180">
						<template #default="scope">
							{{ formatDateTime(scope.row.createTime) }}
						</template>
					</el-table-column>
					<!-- <el-table-column :label="t('身高')" prop="heightCm">
                        <template #default="scope">
                            {{ scope.row.heightCm ? `${scope.row.heightCm} cm` : '-' }}
                        </template>
                    </el-table-column>
                    <el-table-column :label="t('体重')" prop="weightKg">
                        <template #default="scope">
                            {{ scope.row.weightKg ? `${scope.row.weightKg} kg` : '-' }}
                        </template>
                    </el-table-column> -->
					<el-table-column :label="t('体温')" prop="bodyTempC">
						<template #default="scope">
							{{ scope.row.bodyTempC ? `${scope.row.bodyTempC}°C` : '-' }}
						</template>
					</el-table-column>
					<el-table-column :label="t('血糖')" prop="bloodGlucoseMmol">
						<template #default="scope">
							{{ scope.row.bloodGlucoseMmol ? `${scope.row.bloodGlucoseMmol} mmol/L` : '-' }}
						</template>
					</el-table-column>
					<el-table-column :label="t('收缩压')" prop="bpSystolic">
						<template #default="scope">
							{{ scope.row.bpSystolic ? `${scope.row.bpSystolic} mmHg` : '-' }}
						</template>
					</el-table-column>
					<el-table-column :label="t('舒张压')" prop="bpDiastolic">
						<template #default="scope">
							{{ scope.row.bpDiastolic ? `${scope.row.bpDiastolic} mmHg` : '-' }}
						</template>
					</el-table-column>
					<el-table-column :label="t('心率')" prop="heartRateBpm">
						<template #default="scope">
							{{ scope.row.heartRateBpm ? `${scope.row.heartRateBpm} bpm` : '-' }}
						</template>
					</el-table-column>
					<el-table-column :label="t('睡眠时间')" prop="sleepMinutes">
						<template #default="scope">
							{{ formatSleepTime(scope.row.sleepMinutes) }}
						</template>
					</el-table-column>
					<el-table-column :label="t('肠胃情况')" prop="giStatus">
						<template #default="scope">
							{{ returnValue(scope.row.giStatus) }}
						</template>
					</el-table-column>
					<el-table-column :label="t('皮肤情况')" prop="skinStatus">
						<template #default="scope">
							{{ returnValue(scope.row.skinStatus) }}
						</template>
					</el-table-column>
					<el-table-column :label="t('心理健康')" prop="mentalHealth">
						<template #default="scope">
							{{ returnValue(scope.row.mentalHealth) }}
						</template>
					</el-table-column>
					<el-table-column :label="t('呼吸情况')" prop="respirationStatus">
						<template #default="scope">
							{{ returnValue(scope.row.respirationStatus) }}
						</template>
					</el-table-column>
					<el-table-column :label="t('性生活情况')" prop="sexActivityDesc" width="180px">
						<template #default="scope">
							{{ returnSexValue(scope.row.sexActivityDesc) }}
						</template>
					</el-table-column>
					<el-table-column :label="t('操作')" width="70px">
						<template #default="scope">
							<!-- :size="size" :color="color" -->
							<span style="margin-right: 8px; cursor: pointer;" @click="handleEdit(scope.row)">
								<el-icon>
									<EditPen />
								</el-icon>
							</span>

							<span style="cursor: pointer;" @click="handleDelete(scope.row)">
								<el-icon>
									<Delete />
								</el-icon>
							</span>

							<!-- <el-button size="small" @click="handleEdit(scope.$index, scope.row)">
                                Edit
                            </el-button>
                            <el-button size="small" type="danger" @click="handleDelete(scope.$index, scope.row)">
                                Delete
                            </el-button> -->
						</template>


					</el-table-column>
				</el-table>
				
			</div>
			<div class="flex-row align-center justify-center" style="padding: 20px 10px;" v-if="pageData.total">
				<!-- hide-on-single-page -->
				<!-- <div class="text-white" style="font-size: 14px; margin-right: 30px;">{{ t('共') }}
					{{ pageData.total }} {{ t('条数据') }} </div> -->
				<el-pagination hide-on-single-page background layout=" prev, pager, next,sizes," :total="pageData.total"
					:current-page="pageData.pageNum" :page-size="pageData.pageSize" :page-sizes="[10, 20, 50]"
					@current-change="handlePageChange" @size-change="handleSizeChange"
					:disabled="pageData.loading" />
			</div>
		</div>
		<el-dialog v-model="delVisible" :width="400" :show-close="false">
			<div class=""
				style="border-radius: 15px; padding: 20px; border: 1px solid #2D6C9D;background-color: rgba(7, 13, 50, 0.33);backdrop-filter:  blur(5px);">
				<div class="text-center" style="padding: 20px;font-size: 20px">
					{{t('您确定要删除这条记录？')}}
				</div>
				<div class="flex justify-center align-center " style="margin-top: 20px;">
					<el-button round type="" style="padding: 0 30px;background: #c5c5c5;color: #111120;"
						@click="delVisible=false">
						{{t('取消')}}
					</el-button>
					<el-button round type="primary" class="ex-button" style="padding: 0 30px;margin-left: 30px;"
						@click="handleConfirmDel">
						{{t('确定')}}
					</el-button>
				</div>
			</div>
		</el-dialog>
		<!-- 新增 -->
		<HistoryModal ref="HistoryModalRef" @success="searchHealthRecords" />
	</div>
</template>

<script setup lang="ts">
	import { ref, onMounted, watch } from 'vue'
	import { getHealthRecords, delHealthRecords } from '../../api/medical.js'
	import { useUserStore } from '../../store/user.js'
	import { useI18n } from 'vue-i18n'
	import { ElMessage, ElMessageBox } from 'element-plus'

	const { t } = useI18n()

	const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
	localStorage.setItem('isMobile', JSON.stringify({
		value: isMobile
	}))
	const delVisible = ref(false)

	// 获取用户状态
	const userStore = useUserStore()

	// 定义健康记录的类型，与后端HealthMeasurementResultDto保持一致
	interface HealthRecord {
		id ?: number
		patientId ?: number
		userId ?: number
		recordTime ?: string
		heightCm ?: number
		weightKg ?: number
		bodyTempC ?: number
		bloodGlucoseMmol ?: number
		bpSystolic ?: number
		bpDiastolic ?: number
		heartRateBpm ?: number
		sleepMinutes ?: number
		giStatus ?: string
		skinStatus ?: string
		mentalHealth ?: string
		respirationStatus ?: string
		sexActivityDesc ?: string
		extra ?: Record<string, any>
		createTime ?: string
		[key : string] : any
	}

	// 响应式数据
	const healthRecords = ref<HealthRecord[]>([])
	const loading = ref(false)

	// 格式化血压显示
	const formatBloodPressure = (systolic ?: number, diastolic ?: number) => {
		if (systolic && diastolic) {
			return `${systolic}/${diastolic} mmHg`
		} else if (systolic) {
			return `${systolic} mmHg`
		} else if (diastolic) {
			return `${diastolic} mmHg`
		}
		return '-'
	}

	// 格式化睡眠时间显示
	const formatSleepTime = (minutes ?: number) => {
		return `${minutes}${t('小时')}`
		// if (!minutes) return '-'
		// const hours = Math.floor(minutes / 60)
		// const mins = minutes % 60
		// if (hours > 0 && mins > 0) {
		// 	return `${hours}小时${mins}分钟`
		// } else if (hours > 0) {
		// 	return `${hours}小时`
		// } else {
		// 	return `${mins}分钟`
		// }
	}

	// 格式化日期时间显示
	const formatDateTime = (timestamp ?: string) => {
		if (!timestamp) return '-'
		const date = new Date(timestamp)
		const year = date.getFullYear()
		const month = String(date.getMonth() + 1).padStart(2, '0')
		const day = String(date.getDate()).padStart(2, '0')
		const hours = String(date.getHours()).padStart(2, '0')
		const minutes = String(date.getMinutes()).padStart(2, '0')
		return `${year}-${month}-${day} ${hours}:${minutes}`
	}
	const delInfo = ref({
		id: ""
	})
	const pageData = reactive({
		pageNum: 1,
		pageSize: 10,
		total: 0,
		loading: false,
		orderByColumn: 'createTime',
		isAsc: 'desc'
	})
	const handleDelete = (e) => {
		delInfo.value = e;
		delVisible.value = true;
	}
	const handleConfirmDel = async () => {
		const res = await delHealthRecords(delInfo.value.id)
		console.log(res);
		if (res) {
			pageData.pageNum = 1;
			fetchHealthRecords()
			ElMessage.error(t('删除成功'))
		} else {
			ElMessage.error(t('删除失败'))
		}
	}
	const handleEdit = (e) => {
		HistoryModalRef.value.show(e)
	}
	// 处理分页变化
	const handlePageChange = (page : number) : void => {
		pageData.pageNum = page
		fetchHealthRecords()
	}

	// 处理每页大小变化
	const handleSizeChange = (size : number) : void => {
		pageData.pageSize = size
		pageData.pageNum = 1 // 重置到第一页
		fetchHealthRecords()
	}
	const searchHealthRecords=()=>{
		pageData.pageNum = 1 // 重置到第一页
		fetchHealthRecords()
	}
	// 性生活情况选项
	const returnSexValue = (number : number) => {
		const obj = [
			{ label: t('正常'), value: 1 },
			{ label: t('一般'), value: 2 },
			{ label: t('需要改善'), value: 3 },
			{ label: t('勃起正常'), value: 4 },
			{ label: t('勃起不正常'), value: 5 },
			{ label: t('硬度正常'), value: 6 },
			{ label: t('硬度不正常'), value: 7 }
		].find(item => {
			return item.value == number
		})
		if (obj?.label) return obj?.label
		return ''
	}
	const returnValue = (number : number) => {
		const obj = [{ label: t('正常'), value: 1 },
		{ label: t('一般'), value: 2, },
		{ label: t('较差'), value: 3, }].find(item => {
			return item.value == number
		})
		if (obj?.label) return obj?.label
		return 'label'
	}
	// 获取健康记录数据
	const fetchHealthRecords = async () => {
		// 检查用户是否已登录
		if (!userStore.isLoggedIn || !userStore.userId) {
			console.log('用户未登录，跳过健康记录查询')
			healthRecords.value = []
			return
		}

		try {
			loading.value = true
			// 使用当前登录用户的ID查询健康记录
			const result = await getHealthRecords({
				patientId: String(userStore.userId),
				userId: String(userStore.userId)
			}, pageData)
			 pageData.total = result.total || 0
			if (result && result.rows) {
				healthRecords.value = result.rows
			} else {
				healthRecords.value = []
			}
		} catch (error) {
			console.error('获取健康记录失败:', error)
			// 如果接口调用失败，清空数据
			healthRecords.value = []
		} finally {
			loading.value = false
		}
	}

	// 清空健康记录数据
	const clearHealthRecords = () => {
		healthRecords.value = []
		loading.value = false
	}

	// 监听用户登录状态变化
	watch(
		() => userStore.isLoggedIn,
		(newIsLoggedIn) => {
			if (newIsLoggedIn) {
				// 用户登录后，获取健康记录
				console.log('用户已登录，开始获取健康记录')
				fetchHealthRecords()
			} else {
				// 用户退出登录后，清空数据显示
				console.log('用户已退出登录，清空健康记录')
				clearHealthRecords()
			}
		},
		{ immediate: true }
	)

	// 监听用户ID变化
	watch(
		() => userStore.userId,
		(newUserId) => {
			if (newUserId && userStore.isLoggedIn) {
				// 用户ID变化且已登录，重新获取健康记录
				console.log('用户ID变化，重新获取健康记录')
				fetchHealthRecords()
			}
		}
	)

	const HistoryModalRef = ref()
	const openHistoryModal = () => {
		HistoryModalRef.value.show()
	}

	// 组件挂载时检查登录状态并获取数据
	onMounted(() => {
		if (userStore.isLoggedIn && userStore.userId) {
			fetchHealthRecords()
		}
	})
</script>

<style lang="css" scoped>
	::v-deep(.el-table) .el-table__header {
		background-color: rgba(255, 255, 255, 0.1);
		border-radius: 8px;
	}

	::v-deep(.el-table) td {
		background-color: transparent !important;
		border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
		color: #FFF;
		font-size: 12px;
	}

	::v-deep(.ex-button) {
		background: rgba(40, 86, 250, 1);
		border: none;
		color: #FFF;
	}

	::v-deep(.el-message-box) {
		border: 1px solid red !important;
	}
</style>