<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 17:54:24
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\dashboard\wallet.vue
 * 
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%; margin: 0 auto; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center" style="font-size: 28px; font-weight: bold; line-height: 56px;">
                <div>钱包明细</div>
                <!-- <div>
                    <el-button round class="ex-button">新增</el-button>         
                </div> -->
            </div>

            <div class="flex flex-direction align-center"
                style="height: auto; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" size="large" :height="300" style="width: 100%">
                    <el-table-column label="收支类型" prop="a" />
                    <el-table-column label="金额" prop="b" />
                    <el-table-column label="时间" prop="c" />
                    <el-table-column label="余额" prop="d" />
                </el-table>

                <!-- <div class="flex align-center" style="padding-top: 30px;">
                    <div style="font-size: 14px; color: #595959; margin-right: 30px;">共 233 条数据 </div>

                    <el-pagination background layout="prev, pager, next" :total="50" />
                </div> -->
            </div>
        </div>


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center" style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>钱包明细</div>
                <!-- <div>
                    <el-button round class="ex-button">新增</el-button>         
                </div> -->
            </div>

            <div class="flex flex-direction align-center"
                style="height: auto; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column label="收支类型" prop="a" />
                    <el-table-column label="金额" prop="b" />
                    <el-table-column label="时间" prop="c" />
                    <el-table-column label="余额" prop="d" />
                </el-table>

                <div class="flex align-center" style="padding-top: 30px;">
                    <div style="font-size: 14px; color: #595959; margin-right: 30px;">共 233 条数据 </div>

                    <el-pagination background layout="prev, pager, next" :total="50" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const isMobile = computed(() => {
    const storeage = localStorage.getItem('isMobile') as string
    return JSON.parse(storeage)?.value
})

const pageData = reactive({
    page: 1,

})

const tableData = [
    {
        a: '收入',
        b: '233',
        c: '2025-12-12',
        d: '2233',
    },
]

for (let i = 0; i < 10; i++) {
    tableData.push(tableData[i])
}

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

::v-deep(.number)  {
    background-color: rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
}

::v-deep(.btn-next) {
    background-color: rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
}

::v-deep(.btn-prev) {
    background-color: rgba(255, 255, 255, 0.1) !important;
    color: #FFF;
}

::v-deep(.is-active) {
    background: rgba(40, 86, 250, 1) !important;
    border: none;
    color: #FFF;
}

/* ::v-deep(.el-table) {
    color: #FFF;
    --el-table-border-color: trasparent;
    background-color: transparent;
}

::v-deep(.el-table) .el-table__header {
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
}

::v-deep(.el-table) .cell {
    font-size: 12px;
}



::v-deep(.el-table) th {
    background-color: transparent;
}

::v-deep(.el-table) tr {
    background-color: transparent !important;

}

::v-deep(.el-table) td {
    background-color: transparent !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1) !important;
}

::v-deep(.el-table) .el-table__cell {
    border: none;
}


::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

::v-deep(.ex-button):hover {
    color: #aaa;
}


 */

</style>