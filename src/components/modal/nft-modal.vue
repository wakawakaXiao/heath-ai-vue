<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 18:17:02
 * @LastEditTime: 2025-08-06 05:22:12
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \ai-healthn-vue\src\components\modal\nft-modal.vue
 * 
-->
<template>
    <section>
        <el-dialog v-model="visible" title="锻造NFT" width="620px" body-class="bodyCls" :before-close="hide">

            <div style="padding: 20px 30px 20px 0; height: auto; overflow: auto;">
                <el-form :model="formData" :rules="rules" size="large" label-width="140px" label-position="top" style="width: 100%">

                    <el-row :gutter="30">
                        <el-col :span="24">
                            <el-form-item label="NFT名称" prop="a">
                                <el-input v-model="formData.a" placeholder="请输入" />
                            </el-form-item>
                        </el-col>

                        <el-col :span="24">
                            <el-form-item label="NFT描述" prop="b">
                                <el-input v-model="formData.a" placeholder="请输入" type="textarea" :rows="3" resize="none">
                                    
                                </el-input>
                            </el-form-item>
                        </el-col>



                        <el-col :span="24">
                            <el-form-item label="图片URL" prop="b">
                                <el-input v-model="formData.a" placeholder="请输入" type="textarea" :rows="3" resize="none">
                                    
                                </el-input>
                            </el-form-item>
                        </el-col>


                        <el-col :span="24">
                            <el-form-item label="属性(JSON格式)" prop="b">
                                <el-input v-model="formData.a" placeholder="请输入" type="textarea" :rows="3" resize="none">
                                    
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
    padding: 15px 30px 30px 30px;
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