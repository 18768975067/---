<template>
  <!-- 用户页面的表格 -->
  <div class="table">
    <el-table :data="myData" style="width: 100%">
      <template #empty>
        <el-empty description="未查找到相关数据" />
      </template>
      <el-table-column fixed prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="姓名" width="100" />
      <el-table-column prop="phone" label="联系方式" width="150" />
      <el-table-column prop="addr" label="单位" width="300" />
      <el-table-column prop="beginDate" label="开始日期" width="100" />
      <el-table-column prop="beginTime" label="开始时间" width="100" />
      <el-table-column prop="endDate" label="结束日期" width="100" />
      <el-table-column prop="endTime" label="结束时间" width="100" />
      <el-table-column prop="status" label="预约状态" width="100" />
      <el-table-column fixed="right" label="Operations" min-width="200">
        <template #default="scope">
          <el-button type="primary" size="small" @click="handlePay(scope.row)"
            >支付</el-button
          >
          <el-button type="danger" size="small" @click="handleCancel(scope.row)"
            >取消</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      class="pager"
      background
      layout="prev, pager, next"
      :total="config.total"
      @current-change="handleChange"
    />

    <!-- 弹出支付界面 -->
    <el-dialog
      v-model="centerDialogVisible"
      title="支付时请备注姓名或单位"
      width="500"
      align-center
    >
      <!-- <span>Open the dialog from the center from the screen</span> -->
      <img
        src="@/assets/images/pay.png"
        alt="支付提示"
        style="max-width: 50%; display: block; margin: 0 auto"
      />
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="centerDialogVisible = false">Cancel</el-button>
          <el-button type="primary" @click="centerDialogVisible = false">
            Confirm
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, getCurrentInstance, onMounted } from "vue";
import { ElMessage } from "element-plus";
import { auth } from "@/utils/auth";

const { proxy } = getCurrentInstance();

// 配置信息
const config = reactive({
  total: 0,
  page: 1,
});

const myData = ref();
const centerDialogVisible = ref(false);

// 向后端获取数据
const getMyData = async () => {
  let data = await proxy.$api.getMyData(auth.getPhone(), config.page);

  myData.value = data.list;
  config.total = data.count;
};

// 监听换页按钮
const handleChange = (page) => {
  config.page = page;
  getMyData();
};

// 监听支付按钮，实现支付功能
const handlePay = (row) => {
  console.log(row.id);
  centerDialogVisible.value = true;
  // ElMessage.success("支付成功");
};

// 监听取消预约按钮
const handleCancel = async (row) => {
  await proxy.$api.cancelAppoint(row.id);
  getMyData();
  ElMessage.info("取消成功");
};

onMounted(() => {
  getMyData();
});
</script>

<style lang="less" scoped>
.user-header {
  display: flex;
  justify-content: space-between;
}
.table {
  position: relative;
  height: 520px;
  .pager {
    position: absolute;
    right: 10px;
    bottom: 30px;
  }
  .el-table {
    width: 100%;
    height: 500px;
  }
  .show-approved {
    position: fixed;
    top: 80px;
    left: 50%;
    width: 40%;
    transform: translateX(-50%);
    z-index: 2000;
  }
}
</style>
