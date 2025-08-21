<template>
  <!-- 用户页面的页头(新增和搜索部分) -->
  <div class="user-header">
    <el-button type="primary">新增</el-button>
    <el-form :inline="true" :model="formInline" @submit.prevent>
      <el-form-item>
        <el-input
          placeholder="请输入用户名"
          v-model="formInline.keyWord"
          @keyup.enter="handleSearch"
        ></el-input>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
      </el-form-item>
    </el-form>
  </div>

  <!-- 用户页面的表格 -->
  <div class="table">
    <el-table :data="tableData" style="width: 100%">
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
      <el-table-column prop="status" label="状态" width="100" />
      <el-table-column fixed="right" label="Operations" min-width="200">
        <template #default="scope">
          <!-- 批准和拒绝按钮 -->
          <el-button
            type="primary"
            size="small"
            @click="handleApproved(scope.row)"
            >批准</el-button
          >
          <el-button
            type="danger"
            size="small"
            @click="handleRejected(scope.row)"
            >拒绝</el-button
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
  </div>

  <!-- 拒绝时，弹出该对话框，填写拒绝原因 -->
  <el-dialog
    v-model="rejectState.dialogVisible"
    title="拒绝原因"
    width="40%"
    align-center
  >
    <el-form>
      <el-form-item>
        <el-input
          v-model="rejectState.reason"
          style="width: 600px"
          :autosize="{ minRows: 4, maxRows: 8 }"
          type="textarea"
          placeholder="Please input"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="rejectState.dialogVisible = false">Cancel</el-button>
        <el-button type="primary" @click="submitReason"> Confirm </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, getCurrentInstance, onMounted } from "vue";
import { ElMessage } from "element-plus";

// 向后端API发出请求，查询所有数据进行展示
const tableData = ref([]);
const { proxy } = getCurrentInstance();
const getUserData = async () => {
  let data = await proxy.$api.getUserData(config);
  tableData.value = data.list;
  config.total = data.count;
};

// 输入框的信息
const formInline = reactive({
  keyWord: "",
});

// 配置信息
const config = reactive({
  name: "",
  total: 0,
  page: 1,
});

// 监听搜索按钮
const handleSearch = () => {
  config.name = formInline.keyWord;
  config.page = 1;
  getUserData();
};

// 监听换页按钮
const handleChange = (page) => {
  config.page = page;
  getUserData();
};

// 监听批准按钮
const show = ref(false);
const handleApproved = async (row) => {
  console.log(row.id);
  let data = await proxy.$api.approvedUserData(row.id);

  ElMessage.success("操作成功");
  getUserData();
};

// 监听拒绝按钮
const rejectState = reactive({
  id: null,
  reason: "",
  dialogVisible: false,
});
const handleRejected = (row) => {
  rejectState.id = row.id;
  rejectState.reason = "";
  rejectState.dialogVisible = true;
};
// 拿到拒绝原因，进行后续处理
const submitReason = async () => {
  let data = await proxy.$api.rejectedUserData(
    rejectState.id,
    rejectState.reason
  );
  rejectState.dialogVisible = false;
  if (data !== 0) {
    console.log(data);
    ElMessage.success("操作成功");
    getUserData();
  }
};

onMounted(() => {
  getUserData();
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
