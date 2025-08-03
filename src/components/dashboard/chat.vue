<!--
 * @Author: JiangYK
 * @Date: 2025-08-02 10:15:27
 * @LastEditTime: 2025-08-03 23:27:17
 * @LastEditors: JiangYK
 * @Description: 
 * @FilePath: \health\src\components\dashboard\chat.vue
 * 
-->
<template>
    <div>

        <div v-if="isMobile" style="width: 90%; margin: 0 auto; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center" style="font-size: 28px; font-weight: bold; line-height: 56px;">
                <div>历史AI对话记录</div>
                <div>
                    <el-button round class="ex-button" style="width: 108px; height: 40px; font-size: 20px;">查看更多</el-button>
                </div>
            </div>

            <div class="flex align-center"
                style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column label="记录时间" prop="a" width="140px" />
                    <el-table-column label="身体描述" prop="b" />
                    <el-table-column label="操作" width="120px">
                        <template #default="scope">
                            <el-button type="text">
                                继续提问
                            </el-button>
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


        <div v-else style="width: 100%; display: flex; flex-direction: column; ">
            <div class="flex justify-between align-center" style="font-size: 20px; font-weight: bold; line-height: 56px;">
                <div>历史AI对话记录</div>
                <div>
                    <el-button round class="ex-button">查看更多</el-button>
                </div>
            </div>

            <div class="flex align-center"
                style="height: 340px; background-color: #111120; border-radius: 15px; padding: 20px; box-sizing: border-box; border: 1px solid #555;">

                <el-table :data="tableData" :border="false" :height="300" style="width: 100%">
                    <el-table-column label="记录时间" prop="a" width="140px" />
                    <el-table-column label="身体描述" prop="b" />
                    <el-table-column label="操作" width="120px">
                        <template #default="scope">
                            <el-button type="text">
                                继续提问
                            </el-button>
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
        b: '这里有点不舒服',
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

::v-deep(.ex-button) {
    background: rgba(40, 86, 250, 1);
    border: none;
    color: #FFF;
}

</style>