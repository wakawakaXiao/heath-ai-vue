<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-04 00:22:32
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\modal\record-modal.vue
 * 
-->
<template>
    <section>

        <el-dialog v-if="isMobile" v-model="visible" top="30vh" title="编辑我的档案" width="90%" :before-close="hide">

            <div style="padding: 20px 30px 20px 0;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="top" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :xs="24" :sm="12">
                            <el-form-item label="身高" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="是否有基础病" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%" popper-class="base-dropdown">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="体重" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入">
                                    <template #suffix>
                                        <div style="color: #FFF;">Kg</div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="基础病是什么" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%" popper-class="base-dropdown">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="年龄" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>


                        <el-col :span="24">
                            <el-form-item label="不适详细描述" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" type="textarea" :rows="6" resize="none">
                                    
                                </el-input>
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
        </el-dialog>


        <el-dialog v-else v-model="visible" title="编辑我的档案" :before-close="hide">

            <div style="padding: 20px 30px 20px 0;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="left" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :xs="24" :sm="12">
                            <el-form-item label="身高" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="是否有基础病" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="体重" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入">
                                    <template #suffix>
                                        <div style="color: #FFF;">Kg</div>
                                    </template>
                                </el-input>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="基础病是什么" prop="b">
                                <el-select v-model="formData.b" placeholder="请选择" style="width: 100%">
                                    <el-option v-for="item in options" :key="item.value" :label="item.label"
                                        :value="item.value" />
                                </el-select>
                            </el-form-item>
                        </el-col>

                        <el-col :xs="24" :sm="12">
                            <el-form-item label="年龄" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>


                        <el-col :span="24">
                            <el-form-item label="不适详细描述" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" type="textarea" :rows="6" resize="none">
                                    
                                </el-input>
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
        </el-dialog>
    </section>
</template>

<script setup lang="ts">
const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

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
    padding: 15px 30px 25px 30px;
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