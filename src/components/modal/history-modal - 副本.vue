<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-08 23:01:04
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \ai-healthn-vue\src\components\modal\history-modal.vue
 *
-->
<template>
	<section>
		<el-dialog v-model="visible" :title="t('编辑我的档案')" :width="isMobile?'90%':'50%'" body-class="bodyCls"
			:before-close="hide">
			<div style="padding: 20px 30px 20px 0;" :style="isMobile?'height: 650px; overflow: auto;':''">
				<el-form ref="formEl" :model="formData" :rules="rules" size="large"
					:label-position="isMobile?'top':'left'" label-width="100px" style="width: 100%">
					<el-row :gutter="30">
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('身高')" required prop="heightCm">
								<el-input v-model="formData.heightCm" :placeholder="t('请输入身高(cm)')" />
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('肠胃情况')" required prop="giStatus">
								<div class="flex">
									<div class="bg-item flex align-center justify-center"
										:class="{active:item.label==formData.giStatus}" v-for="(item,index) in bqList"
										:key="index" @click="formData.giStatus=item.label">
										<img :src="item.icon" alt="" :height="24">
										<span>{{t(item.label)}}</span>
									</div>
								</div>
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('体重')" required prop="weightKg">
								<el-input v-model="formData.weightKg" :placeholder="t('请输入体重(kg)')" />
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('皮肤情况')" required prop="skinStatus">
								<div class="flex">
									<div class="bg-item flex align-center justify-center"
										:class="{active:item.label==formData.skinStatus}" v-for="(item,index) in bqList"
										:key="index" @click="formData.skinStatus=item.label">
										<img :src="item.icon" alt="" :height="24">
										<span>{{t(item.label)}}</span>
									</div>
								</div>
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('体温')" required prop="bodyTempC">
								<el-input v-model="formData.bodyTempC" :placeholder="t('请输入体温(°C)')" />
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('心理健康')" required prop="mentalHealth">
								<div class="flex">
									<div class="bg-item flex align-center justify-center"
										:class="{active:item.label==formData.mentalHealth}"
										v-for="(item,index) in bqList" :key="index"
										@click="formData.mentalHealth=item.label">
										<img :src="item.icon" alt="" :height="24">
										<span>{{t(item.label)}}</span>
									</div>
								</div>
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('血糖')" required prop="bloodGlucoseMmol">
								<el-input v-model="formData.bloodGlucoseMmol" :placeholder="t('请输入血糖(mmol/L)')" />
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('呼吸情况')" required prop="respirationStatus">
								<div class="flex">
									<div class="bg-item flex align-center justify-center"
										:class="{active:item.label==formData.respirationStatus}"
										v-for="(item,index) in bqList" :key="index"
										@click="formData.respirationStatus=item.label">
										<img :src="item.icon" alt="" :height="24">
										<span>{{t(item.label)}}</span>
									</div>
								</div>
							</el-form-item>
						</el-col>
						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('收缩压')" required prop="bpSystolic">
								<el-input v-model="formData.bpSystolic" :placeholder="t('请输入收缩压(mmHg)')" />
							</el-form-item>
						</el-col>

						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('舒张压')" required prop="bpDiastolic">
								<el-input v-model="formData.bpDiastolic" :placeholder="t('请输入舒张压(mmHg)')" />
							</el-form-item>
						</el-col>

						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('心率')" required prop="heartRateBpm">
								<el-input v-model="formData.heartRateBpm" :placeholder="t('请输入心率(bpm)')" />
							</el-form-item>
						</el-col>

						<el-col :span="isMobile?24:12">
							<el-form-item :label="t('睡眠时长')" required prop="sleepMinutes">
								<el-input v-model="formData.sleepMinutes" :placeholder="t('请输入睡眠时长(分钟)')">
									<template #suffix>
										<div style="color: #FFF;">{{t('分钟')}}</div>
									</template>
								</el-input>
							</el-form-item>
						</el-col>
						<el-col :span="24">
							<el-form-item :label="t('性生活情况')" required prop="sexActivityDesc">
								<el-select v-model="formData.sexActivityDesc" :placeholder="t('请选择')"
									style="width: 100%">
									<el-option v-for="item in sexOptions" :key="item.value" :label="item.label"
										:value="item.value" />
								</el-select>
							</el-form-item>
						</el-col>
						<el-col :span="12" v-if="isReplace">
						    <el-form-item :label="t('时间')" prop="recordTime">
						        <el-date-picker v-model="formData.recordTime"
						                        type="datetime"
						                        :placeholder="t('请选择时间')"
						                        format="YYYY-MM-DD HH:mm:ss"
						                        style="width: 100%" />
						    </el-form-item>
						</el-col>
					</el-row>

				</el-form>
			</div>

			<template #footer>
				<div class="dialog-footer">
					<el-button round size="large" style="width: 96px;" @click="hide">{{t('取消')}}</el-button>
					<el-button round type="primary" size="large" style="width: 96px;" @click="submitForm"
						:loading="loading">
						{{t('确定')}}
					</el-button>
				</div>
			</template>

<<<<<<< HEAD
			<div class="flex align-center justify-center"
				style="width: 100%; height: 48px; font-size: 12px; position: absolute; bottom: 0; left: 0; background-color: rgba(40, 86, 250, 0.1);">
				<div style="line-height: 30px; margin-right: 8px; color: rgba(255, 255, 255, 0.5);">
					{{t('开通会员每日会为您推送每日身体保养方式及食膳。')}}
				</div>
				<el-button link @click="openVipModal">
					<span>{{t('去开通')}}</span>
					<el-icon>
						<ArrowRightBold />
					</el-icon>
				</el-button>
			</div>
		</el-dialog>


		<!-- 开通vip -->
		<Vip-modal ref="VipModalRef" />
	</section>
=======
                        <el-col :span="24">
                            <el-form-item label="收缩压" prop="bpSystolic">
                                <el-input v-model="formData.bpSystolic" placeholder="请输入收缩压(mmHg)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="舒张压" prop="bpDiastolic">
                                <el-input v-model="formData.bpDiastolic" placeholder="请输入舒张压(mmHg)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="心率" prop="heartRateBpm">
                                <el-input v-model="formData.heartRateBpm" placeholder="请输入心率(bpm)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="睡眠时长" prop="sleepMinutes">
                                <el-input v-model="formData.sleepMinutes" placeholder="请输入睡眠时长(分钟)">
                                    <template #suffix>
                                        <div style="color: #FFF;">分钟</div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="肠胃情况" prop="giStatus">
                                <el-select v-model="formData.giStatus" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="皮肤情况" prop="skinStatus">
                                <el-select v-model="formData.skinStatus" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="心理健康" prop="mentalHealth">
                                <el-select v-model="formData.mentalHealth" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="呼吸情况" prop="respirationStatus">
                                <el-select v-model="formData.respirationStatus" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="isReplace?12:24">
                            <el-form-item label="性生活情况" prop="sexActivityDesc">
                                <el-select v-model="formData.sexActivityDesc" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in sexOptions" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12" v-if="isReplace">
                            <el-form-item label="时间" prop="recordTime">
                                <el-date-picker v-model="formData.recordTime"
                                                type="datetime"
                                                placeholder="请选择时间"
                                                format="YYYY-MM-DD HH:mm:ss"
                                    style="width: 100%" />
                            </el-form-item>
                        </el-col>

                    </el-row>

                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide">取消</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="submitForm" :loading="loading">
                        确定
                    </el-button>
                </div>
            </template>

            <div class="flex align-center justify-center"
                style="width: 100%; height: 48px; font-size: 12px; position: absolute; bottom: 0; left: 0; background-color: rgba(40, 86, 250, 0.1);">
                <div style="line-height: 30px; margin-right: 8px; color: rgba(255, 255, 255, 0.5);">开通会员每日会为您推送每日身体保养方式及食膳。</div>
                <el-button link @click="openVipModal">
                    <span>去开通</span>
                    <el-icon><ArrowRightBold /></el-icon>
                </el-button>
            </div>
        </el-dialog>


        <el-dialog v-else v-model="visible" title="编辑我的档案" :before-close="hide">
            <div style="padding: 20px 30px 20px 0;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :span="12">
                            <el-form-item label="身高" prop="heightCm">
                                <el-input v-model="formData.heightCm" placeholder="请输入身高(cm)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="体重" prop="weightKg">
                                <el-input v-model="formData.weightKg" placeholder="请输入体重(kg)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="体温" prop="bodyTempC">
                                <el-input v-model="formData.bodyTempC" placeholder="请输入体温(°C)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="血糖" prop="bloodGlucoseMmol">
                                <el-input v-model="formData.bloodGlucoseMmol" placeholder="请输入血糖(mmol/L)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="收缩压" prop="bpSystolic">
                                <el-input v-model="formData.bpSystolic" placeholder="请输入收缩压(mmHg)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="舒张压" prop="bpDiastolic">
                                <el-input v-model="formData.bpDiastolic" placeholder="请输入舒张压(mmHg)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="心率" prop="heartRateBpm">
                                <el-input v-model="formData.heartRateBpm" placeholder="请输入心率(bpm)" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="睡眠时长" prop="sleepMinutes">
                                <el-input v-model="formData.sleepMinutes" placeholder="请输入睡眠时长(分钟)">
                                    <template #suffix>
                                        <div style="color: #FFF;">分钟</div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="肠胃情况" prop="giStatus">
                                <el-select v-model="formData.giStatus" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="皮肤情况" prop="skinStatus">
                                <el-select v-model="formData.skinStatus" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="心理健康" prop="mentalHealth">
                                <el-select v-model="formData.mentalHealth" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="呼吸情况" prop="respirationStatus">
                                <el-select v-model="formData.respirationStatus" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="isReplace?12:24">
                            <el-form-item label="性生活情况" prop="sexActivityDesc">
                                <el-select v-model="formData.sexActivityDesc" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in sexOptions" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12" v-if="isReplace">
                            <el-form-item label="时间" prop="recordTime">
                                <el-date-picker v-model="formData.recordTime"
                                                type="datetime"
                                                placeholder="请选择时间"
                                                format="YYYY-MM-DD HH:mm:ss"
                                                style="width: 100%" />
                            </el-form-item>
                        </el-col>
                    </el-row>

                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide">取消</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="submitForm" :loading="loading">
                        确定
                    </el-button>
                </div>
            </template>


            <div class="flex align-center justify-center"
                style="width: 100%; height: 48px; font-size: 12px; position: absolute; bottom: 0; left: 0; background-color: rgba(40, 86, 250, 0.1);">
                <div style="line-height: 30px; margin-right: 8px; color: rgba(255, 255, 255, 0.5);">开通会员每日会为您推送每日身体保养方式及食膳。</div>
                <el-button link @click="openVipModal">
                    <span>去开通</span>
                    <el-icon><ArrowRightBold /></el-icon>
                </el-button>
            </div>
        </el-dialog>


        <!-- 开通vip -->
        <Vip-modal ref="VipModalRef" />
    </section>
>>>>>>> b73bd9e3848632a8a792309e28b6edecfe22a48a

</template>

<script setup lang="ts">
	import { ref, reactive, computed } from 'vue'
	import { ElMessage } from 'element-plus'
	import { createHealthRecord } from '../../api/medical.js'
	import { useUserStore } from '../../store/user.js'

<<<<<<< HEAD
	import icon1 from '@/assets/images/dashboard/bq_1.png'
	import icon2 from '@/assets/images/dashboard/bq_1.png'
	import icon3 from '@/assets/images/dashboard/bq_1.png'
	import { useI18n } from "vue-i18n";
	const { t } = useI18n()
=======
const  props = defineProps({
    isReplace: {
        type: Boolean,
        default: false
    }
})

const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})
>>>>>>> b73bd9e3848632a8a792309e28b6edecfe22a48a

	const formEl = ref()
	const isMobile = computed(() => {
		const storeage = localStorage.getItem('isMobile') as string
		return JSON.parse(storeage)?.value
	})
	const bqList = ref([{ label: t('正常'), icon: icon1 },
	{ label: t('一般'), icon: icon2 },
	{ label: t('较差'), icon: icon3 }])
	// 获取用户状态
	const userStore = useUserStore()

	const VipModalRef = ref()
	const openVipModal = () => {
		VipModalRef.value.show()
	}

	const visible = ref(false)
	const loading = ref(false)

	const show = () => {
		visible.value = true
		// 重置表单数据
		// resetForm()
		if(formEl.value)formEl.value.resetFields()
	}

	const hide = () => {
		visible.value = false
		resetForm()
	}

	// 重置表单数据
	const resetForm = () => {
		Object.keys(formData).forEach(key => {
			if (Array.isArray(formData[key])) {
				formData[key] = []
			} else {
				formData[key] = ''
			}
		})
	}

<<<<<<< HEAD
	// 表单数据，与后端HealthMeasurementDto保持一致
	const formData = reactive({
		// 基础信息
		heightCm: '', // 身高(cm)
		weightKg: '', // 体重(kg)
		bodyTempC: '', // 体温(°C)
		bloodGlucoseMmol: '', // 血糖(mmol/L)
		bpSystolic: '', // 收缩压(mmHg)
		bpDiastolic: '', // 舒张压(mmHg)
		heartRateBpm: '', // 心率(bpm)
		sleepMinutes: '', // 睡眠时长(分钟)

		// 质性指标
		giStatus: '', // 肠胃情况
		skinStatus: '', // 皮肤情况
		mentalHealth: '', // 心理健康
		respirationStatus: '', // 呼吸情况
		sexActivityDesc: '', // 性生活情况描述
	})
=======
// 表单数据，与后端HealthMeasurementDto保持一致
const formData = reactive({
    // 基础信息
    heightCm: '', // 身高(cm)
    weightKg: '', // 体重(kg)
    bodyTempC: '', // 体温(°C)
    bloodGlucoseMmol: '', // 血糖(mmol/L)
    bpSystolic: '', // 收缩压(mmHg)
    bpDiastolic: '', // 舒张压(mmHg)
    heartRateBpm: '', // 心率(bpm)
    sleepMinutes: '', // 睡眠时长(分钟)
    // 质性指标
    giStatus: '', // 肠胃情况
    skinStatus: '', // 皮肤情况
    mentalHealth: '', // 心理健康
    respirationStatus: '', // 呼吸情况
    sexActivityDesc: '', // 性生活情况描述
    recordTime: '',// 记录时间
})

// 表单验证规则
const rules = reactive({
    heightCm: [
        { required: false, message: '请输入身高', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 50 || Number(value) > 250)) {
                    callback(new Error('身高范围50-250cm'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    weightKg: [
        { required: false, message: '请输入体重', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 20 || Number(value) > 300)) {
                    callback(new Error('体重范围20-300kg'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    bodyTempC: [
        { required: false, message: '请输入体温', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 30 || Number(value) > 45)) {
                    callback(new Error('体温范围30-45°C'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    bloodGlucoseMmol: [
        { required: false, message: '请输入血糖', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 1 || Number(value) > 30)) {
                    callback(new Error('血糖范围1-30mmol/L'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    bpSystolic: [
        { required: false, message: '请输入收缩压', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 60 || Number(value) > 250)) {
                    callback(new Error('收缩压范围60-250mmHg'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    bpDiastolic: [
        { required: false, message: '请输入舒张压', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 40 || Number(value) > 150)) {
                    callback(new Error('舒张压范围40-150mmHg'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    heartRateBpm: [
        { required: false, message: '请输入心率', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 40 || Number(value) > 200)) {
                    callback(new Error('心率范围40-200bpm'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    sleepMinutes: [
        { required: false, message: '请输入睡眠时长', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value && (isNaN(Number(value)) || Number(value) < 0 || Number(value) > 1440)) {
                    callback(new Error('睡眠时长范围0-1440分钟'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ]
})
>>>>>>> b73bd9e3848632a8a792309e28b6edecfe22a48a

	// 表单验证规则
	const rules = reactive({
		heightCm: [
			{ required: true, message: t('请输入身高'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 50 || Number(value) > 250)) {
						callback(new Error(t('身高范围50-250cm')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		weightKg: [
			{ required: true, message: t('请输入体重'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 20 || Number(value) > 300)) {
						callback(new Error(t('体重范围20-300kg')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		bodyTempC: [
			{ required: true, message: t('请输入体温'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 30 || Number(value) > 45)) {
						callback(new Error(t('体温范围30-45°C')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		bloodGlucoseMmol: [
			{ required: true, message: t('请输入血糖'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 1 || Number(value) > 30)) {
						callback(new Error(t('血糖范围1-30mmol/L')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		bpSystolic: [
			{ required: true, message: t('请输入收缩压'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 60 || Number(value) > 250)) {
						callback(new Error(t('收缩压范围60-250mmHg')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		bpDiastolic: [
			{ required: true, message: t('请输入舒张压'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 40 || Number(value) > 150)) {
						callback(new Error(t('舒张压范围40-150mmHg')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		heartRateBpm: [
			{ required: true, message: t('请输入心率'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 40 || Number(value) > 200)) {
						callback(new Error(t('心率范围40-200bpm')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		sleepMinutes: [
			{ required: true, message: t('请输入睡眠时长'), trigger: 'blur' },
			{
				validator: (rule, value, callback) => {
					if (value && (isNaN(Number(value)) || Number(value) < 0 || Number(value) > 1440)) {
						callback(new Error(t('睡眠时长范围0-1440分钟')));
					} else {
						callback();
					}
				},
				trigger: 'blur'
			}
		],
		giStatus: [{ required: true, message: t('请选择肠胃情况'), trigger: ['change'] }],
		skinStatus: [{ required: true, message: t('请选择皮肤情况'), trigger: ['change'] }],
		mentalHealth: [{ required: true, message: t('请选择心理健康'), trigger: ['change'] }],
		respirationStatus: [{ required: true, message: t('请选择呼吸情况'), trigger: ['change'] }],
		sexActivityDesc: [{ required: true, message: t('请选择性生活情况'), trigger: ['change'] }],


	})

	// 选项数据
	const options = [
		{ label: '良好', value: '良好' },
		{ label: '一般', value: '一般' },
		{ label: '较差', value: '较差' },
		{ label: '舒适', value: '舒适' },
		{ label: '腹胀', value: '腹胀' },
		{ label: '便秘', value: '便秘' },
		{ label: '腹泻', value: '腹泻' },
		{ label: '干燥', value: '干燥' },
		{ label: '过敏', value: '过敏' },
		{ label: '痤疮', value: '痤疮' },
		{ label: '焦虑', value: '焦虑' },
		{ label: '抑郁', value: '抑郁' },
		{ label: '正常', value: '正常' },
		{ label: '气促', value: '气促' },
		{ label: '咳嗽', value: '咳嗽' },
		{ label: '喘鸣', value: '喘鸣' }
	]

<<<<<<< HEAD
	// 性生活情况选项
	const sexOptions = [
		{ label: t('正常'), value: t('正常') },
		{ label: t('一般'), value: t('一般') },
		{ label: t('需要改善'), value: t('需要改善') },
		{ label: t('勃起正常'), value: t('勃起正常') },
		{ label: t('勃起不正常'), value: t('勃起不正常') },
		{ label: t('硬度正常'), value: t('硬度正常') },
		{ label: t('硬度不正常'), value: t('硬度不正常') }
	]

	// 提交表单
	const submitForm = async () => {

		formEl.value.validate(async (valid, fields) => {
			if (valid) {
=======
        // 构建提交数据 - 直接使用HealthMeasurementDto结构
        const submitData = {
            patientId: userStore.userId,
            userId: userStore.userId,
            recordTime: new Date().toISOString(), // 添加记录时间
            heightCm: formData.heightCm ? Number(formData.heightCm) : null,
            weightKg: formData.weightKg ? Number(formData.weightKg) : null,
            bodyTempC: formData.bodyTempC ? Number(formData.bodyTempC) : null,
            bloodGlucoseMmol: formData.bloodGlucoseMmol ? Number(formData.bloodGlucoseMmol) : null,
            bpSystolic: formData.bpSystolic ? Number(formData.bpSystolic) : null,
            bpDiastolic: formData.bpDiastolic ? Number(formData.bpDiastolic) : null,
            heartRateBpm: formData.heartRateBpm ? Number(formData.heartRateBpm) : null,
            sleepMinutes: formData.sleepMinutes ? Number(formData.sleepMinutes) : null,
            giStatus: formData.giStatus || null,
            skinStatus: formData.skinStatus || null,
            mentalHealth: formData.mentalHealth || null,
            respirationStatus: formData.respirationStatus || null,
            sexActivityDesc: formData.sexActivityDesc || null,
            extra: null // 额外字段
        }
        if (props.isReplace){
            submitData.recordTime = formData.recordTime
            debugger
        }
        console.log('原始表单数据:', formData)
        console.log('转换后的提交数据:', submitData)
        console.log('用户ID:', userStore.userId)
        console.log('用户登录状态:', userStore.isLoggedIn)

        // 调用API保存健康记录
        const result = await createHealthRecord(submitData)

        ElMessage.success('健康记录保存成功')

        // 关闭模态框
        hide()

        // 触发父组件刷新数据
        emit('success')

    } catch (error) {
        console.error('保存健康记录失败:', error)
        ElMessage.error('保存失败，请重试')
    } finally {
        loading.value = false
    }
}
>>>>>>> b73bd9e3848632a8a792309e28b6edecfe22a48a

				try {
					// 检查用户是否已登录
					if (!userStore.isLoggedIn || !userStore.userId) {
						ElMessage.error('请先登录')
						return
					}

					loading.value = true

					// 构建提交数据 - 直接使用HealthMeasurementDto结构
					const submitData = {
						patientId: userStore.userId,
						userId: userStore.userId,
						recordTime: new Date().toISOString(), // 添加记录时间
						heightCm: formData.heightCm ? Number(formData.heightCm) : null,
						weightKg: formData.weightKg ? Number(formData.weightKg) : null,
						bodyTempC: formData.bodyTempC ? Number(formData.bodyTempC) : null,
						bloodGlucoseMmol: formData.bloodGlucoseMmol ? Number(formData.bloodGlucoseMmol) : null,
						bpSystolic: formData.bpSystolic ? Number(formData.bpSystolic) : null,
						bpDiastolic: formData.bpDiastolic ? Number(formData.bpDiastolic) : null,
						heartRateBpm: formData.heartRateBpm ? Number(formData.heartRateBpm) : null,
						sleepMinutes: formData.sleepMinutes ? Number(formData.sleepMinutes) : null,
						giStatus: formData.giStatus || null,
						skinStatus: formData.skinStatus || null,
						mentalHealth: formData.mentalHealth || null,
						respirationStatus: formData.respirationStatus || null,
						sexActivityDesc: formData.sexActivityDesc || null,
						extra: null // 额外字段
					}

					console.log('原始表单数据:', formData)
					console.log('转换后的提交数据:', submitData)
					console.log('用户ID:', userStore.userId)
					console.log('用户登录状态:', userStore.isLoggedIn)

					// 调用API保存健康记录
					const result = await createHealthRecord(submitData)

					ElMessage.success('健康记录保存成功')

					// 关闭模态框
					hide()

					// 触发父组件刷新数据
					emit('success')

				} catch (error) {
					console.error('保存健康记录失败:', error)
					ElMessage.error('保存失败，请重试')
				} finally {
					loading.value = false
				}
			} else {
				console.log('error submit!', fields)
			}
		})


	}

	// 定义事件
	const emit = defineEmits(['success'])

	defineExpose({
		show, hide
	})
</script>


<style lang="css" scoped>
	::v-deep(.el-dialog) {
		background-color: #111120;
		border-radius: 25px;
		padding: 15px 30px 80px 30px;
	}

	::v-deep(.el-dialog__title) {
		font-size: 20px;
	}

	::v-deep(.el-dialog__close) {
		font-size: 24px;
	}

	::v-deep(.el-dialog__title),
	::v-deep(.el-dialog__body) {
		color: #FFF;
	}

	::v-deep(.el-form-item__label),
	::v-deep(.el-input__inner) {
		color: #ABAFBC;
	}

<<<<<<< HEAD
	::v-deep(.el-checkbox__label) {
		color: #ABAFBC;
	}

	.bg-item {
		padding: 2px 10px;
		margin-right: 12px;
		background-color: transparent;
		border: 1px solid transparent;
		border-radius: 8px;
		font-size: 12px;
		cursor: pointer;
	}

	.bg-item img {
		margin-right: 5px;
	}


	.bg-item.active {
		background-color: #0E1E46;
		border: 1px solid #158FCC;
	}
</style>
=======
::v-deep(.el-checkbox__label) {
    color: #ABAFBC;
}
</style>
>>>>>>> b73bd9e3848632a8a792309e28b6edecfe22a48a
