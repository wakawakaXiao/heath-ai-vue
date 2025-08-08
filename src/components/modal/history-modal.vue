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
        <el-dialog v-if="isMobile" v-model="visible" title="编辑我的档案" width="90%" body-class="bodyCls" :before-close="hide">

            <div style="padding: 20px 30px 20px 0; height: 650px; overflow: auto;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="top" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :span="24">
                            <el-form-item label="体重" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="肠胃情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="体温" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="皮肤情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="血糖" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="心理健康" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="心率" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="呼吸系统情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="睡眠时间" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入">
                                    <template #suffix>
                                        <div style="color: #FFF;">小时</div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="身体不适情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="步数" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入">
                                    <template #suffix>
                                        <div class="flex align-center" style="color: #FF9500;">
                                            <el-icon :size="16" style="margin-right: 4px;"><Refresh /></el-icon>
                                            敬请期待后期可以同步手环步数
                                        </div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="性生活情况" prop="c">
                                <el-checkbox-group v-model="formData.c" style="width: 70%;">
                                    <el-checkbox v-for="(item, i) in checkList" :key="i" :label="item.label"
                                        :value="item.value" />
                                </el-checkbox-group>
                            </el-form-item>
                        </el-col>
                    </el-row>

                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide">取消</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="hide">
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
                            <el-form-item label="体重" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="肠胃情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="体温" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="皮肤情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="血糖" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="心理健康" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="心率" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="呼吸系统情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="睡眠时间" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入">
                                    <template #suffix>
                                        <div style="color: #FFF;">小时</div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="12">
                            <el-form-item label="身体不适情况" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="步数" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入">
                                    <template #suffix>
                                        <div class="flex align-center" style="color: #FF9500;">
                                            <el-icon :size="16" style="margin-right: 4px;"><Refresh /></el-icon>
                                            敬请期待后期可以同步手环步数
                                        </div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="性生活情况" prop="c">
                                <el-checkbox-group v-model="formData.c" style="width: 70%;">
                                    <el-checkbox v-for="(item, i) in checkList" :key="i" :label="item.label"
                                        :value="item.value" />
                                </el-checkbox-group>
                            </el-form-item>
                        </el-col>
                    </el-row>

                </el-form>
            </div>

            <template #footer>
                <div class="dialog-footer">
                    <el-button round size="large" style="width: 96px;" @click="hide">取消</el-button>
                    <el-button round type="primary" size="large" style="width: 96px;" @click="hide">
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

</template>

<script setup lang="ts">
const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})


const VipModalRef = ref()
const openVipModal = ()=> {
    VipModalRef.value.show()
}


const visible = ref(false)

const show = () => {
    visible.value = true
}

const hide = () => {
    visible.value = false
}


const options = [
    {
        label: '良好',
        value: 1
    }, {
        label: '一般',
        value: 2
    }
]

const checkList = [
    {
        label: '1-5分钟',
        value: 1,
    }, {
        label: '5-10分钟',
        value: 2,
    }, {
        label: '10分钟以上',
        value: 3,
    }, {
        label: '勃起正常',
        value: 4,
    }, {
        label: '勃起不正常',
        value: 5,
    }, {
        label: '硬度正常',
        value: 6,
    }, {
        label: '硬度不正常',
        value: 7,
    },
]

const formData = reactive({
    a: '',
    b: '',
    c: [],
})

const rules = ref({
    a: { required: true, message: '', trigger: 'blur' },
    b: { required: true, message: '', trigger: 'blur' },
    c: { required: true, message: '', trigger: 'blur' },
})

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

::v-deep(.el-checkbox__label) {
    color: #ABAFBC;
}
</style>