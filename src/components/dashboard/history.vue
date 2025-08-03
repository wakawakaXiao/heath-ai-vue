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
            <div class="flex justify-between align-center" style="font-size: 28px; font-weight: bold; line-height: 56px;">
                <div>健康档案管理</div>
                <div>
                    <el-button round class="ex-button" style="width: 108px; height: 40px; font-size: 20px;" @click="openHistoryModal">新增</el-button>         
                </div>
            </div>

            <div class="flex align-center"
                style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column label="时间" prop="a" />
                    <el-table-column label="身高" prop="b" />
                    <el-table-column label="体重" prop="b" />
                    
                    <!-- <el-table-column label="体温" prop="c" />
                    <el-table-column label="血糖" prop="d" />
                    <el-table-column label="血压" prop="e" />
                    <el-table-column label="心率" prop="f" />
                    <el-table-column label="睡眠时间" prop="g" />
                    <el-table-column label="肠胃情况" prop="h" />
                    <el-table-column label="皮肤情况" prop="i" />
                    <el-table-column label="心理健康" prop="j" />
                    <el-table-column label="呼吸情况" prop="k" />
                    <el-table-column label="性生活情况" prop="l" width="180px" /> -->
                    <el-table-column label="操作" width="70px">
                        <template #default="scope">
                            <span style="margin-right: 8px; cursor: pointer;">
                                <el-icon><EditPen /></el-icon>
                            </span>
                            
                            <span style="cursor: pointer;">
                                <el-icon><Delete /></el-icon>
                            </span>
                        </template>
                    </el-table-column>
                </el-table>
            </div>
        </div>


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center" style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>健康档案管理</div>
                <div>
                    <el-button round class="ex-button" style="width: 86px;" @click="openHistoryModal">新增</el-button>         
                </div>
            </div>

            <div class="flex align-center"
                style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column label="记录时间" prop="a" />
                    <el-table-column label="体重" prop="b" />
                    <el-table-column label="体温" prop="c" />
                    <el-table-column label="血糖" prop="d" />
                    <el-table-column label="血压" prop="e" />
                    <el-table-column label="心率" prop="f" />
                    <el-table-column label="睡眠时间" prop="g" />
                    <el-table-column label="肠胃情况" prop="h" />
                    <el-table-column label="皮肤情况" prop="i" />
                    <el-table-column label="心理健康" prop="j" />
                    <el-table-column label="呼吸情况" prop="k" />
                    <el-table-column label="性生活情况" prop="l" width="180px" />
                    <el-table-column label="操作" width="70px">
                        <template #default="scope">
                            <!-- :size="size" :color="color" -->
                            <span style="margin-right: 8px; cursor: pointer;">
                                <el-icon><EditPen /></el-icon>
                            </span>
                            
                            <span style="cursor: pointer;">
                                <el-icon><Delete /></el-icon>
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
        </div>

        <!-- 新增 -->
        <HistoryModal ref="HistoryModalRef" />
    </div>
</template>

<script setup lang="ts">
const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
localStorage.setItem('isMobile', JSON.stringify({
    value: isMobile
}))

const tableData = [
    {
        a: '2025-12-12',
        b: '75 kg',
        c: '36.5',
        d: '33',
        e: '33',
        f: '33',
        g: '33',
        h: '舒适',
        i: '良好',
        j: '抑郁',
        k: '正常',
        l: '1-5分钟、勃起正常',
    },
]

for (let i = 0; i < 10; i++) {
    tableData.push(tableData[i])
}


const HistoryModalRef = ref()
const openHistoryModal = ()=> {
    HistoryModalRef.value.show()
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

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

</style>