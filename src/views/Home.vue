<template>
  <el-row class="home" :gutter="20">
    <!-- 首页的左侧部分 -->
    <el-col :span="10" style="margin-top: 20px">
      <!-- 左侧-上侧的用户部分 -->
      <el-card shadow="hover">
        <div class="user">
          <img :src="getImageUrl('user')" class="user" />
          <div class="user-info">
            <p class="user-info-admin">Admin</p>
            <p class="user-info-p">超级管理员</p>
          </div>
        </div>
        <div class="login-info">
          <p>上次登录时间:<span>2025-7-23</span></p>
          <p>上次登录地点:<span>广州</span></p>
        </div>
      </el-card>

      <!-- 左侧-下侧的表格 -->
      <el-card shadow="hover" class="user-table">
        <el-table :data="tableData">
          <el-table-column
            v-for="(val, key) in tableLabel"
            :key="key"
            :prop="key"
            :label="val"
          >
          </el-table-column>
        </el-table>
      </el-card>
    </el-col>

    <!-- 首页的右侧部分，用于提交预约申请 -->
    <el-col :span="14" style="margin-top: 20px; padding-left: 50px">
      <el-form
        :model="form"
        :rules="rules"
        label-width="auto"
        label-position="right"
        style="max-width: 600px"
        class="appointment-table"
      >
        <el-form-item label="申请人姓名" prop="name" required>
          <el-input
            style="width: 300px"
            v-model="form.name"
            clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="联系方式" required>
          <el-input
            disabled
            style="width: 300px"
            v-model="form.phone"
          ></el-input>
        </el-form-item>

        <el-form-item label="所在单位" prop="addr" required>
          <el-input
            style="width: 300px"
            v-model="form.addr"
            clearable
          ></el-input>
        </el-form-item>

        <el-form-item label="申请设备" prop="device" required>
          <el-select
            v-model="form.device"
            style="width: 300px; padding-left: 10px"
            placeholder="please select device"
          >
            <el-option label="设备大厅" value="设备大厅" />
            <el-option label="多功能展览室" value="多功能展览室" />
          </el-select>
        </el-form-item>

        <el-form-item label="开始时间" required>
          <el-col :span="11">
            <el-date-picker
              v-model="form.beginDate"
              type="date"
              placeholder="Pick a date"
              style="width: 100%"
            />
          </el-col>
          <el-col
            :span="2"
            style="display: flex; justify-content: center; align-items: center"
          >
            <span>-</span>
          </el-col>
          <el-col :span="11">
            <el-time-picker
              v-model="form.beginTime"
              format="HH:mm"
              placeholder="Pick a time"
              style="width: 100%"
            />
          </el-col>
        </el-form-item>

        <el-form-item label="结束时间" required>
          <el-col :span="11">
            <el-date-picker
              v-model="form.endDate"
              type="date"
              placeholder="Pick a date"
              style="width: 100%"
            />
          </el-col>
          <el-col
            :span="2"
            style="display: flex; justify-content: center; align-items: center"
          >
            <span>-</span>
          </el-col>
          <el-col :span="11">
            <el-time-picker
              v-model="form.endTime"
              format="HH:mm"
              placeholder="Pick a time"
              style="width: 100%"
            />
          </el-col>
        </el-form-item>

        <el-form-item>
          <el-button
            :disabled="!form.name.trim()"
            type="primary"
            @click="onSubmit"
            >Create</el-button
          >
          <el-button>Cancel</el-button>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>

  <!-- 批准时，进行提示 -->
  <el-alert
    v-if="show"
    title="预约成功"
    type="primary"
    center
    show-icon
    class="show-created"
    @close="show = false"
  />
</template>

<script setup>
import { ref, getCurrentInstance, onMounted, reactive } from "vue";
import { auth } from "@/utils/auth";

const { proxy } = getCurrentInstance();

// 获取首页的头像
const getImageUrl = (user) => {
  return new URL(`../assets/images/${user}.png`, import.meta.url).href;
};

// 首页左下侧标签和数据
const tableData = ref([
  {
    name: "办公设备",
    todayBuy: "会议大厅",
    monthBuy: 1,
    totalBuy: "可预约",
  },
  {
    name: "办公设备",
    todayBuy: "多功能展览室",
    monthBuy: "1",
    totalBuy: "可预约",
  },
  {
    name: "办公设备",
    todayBuy: "桌椅",
    monthBuy: "50",
    totalBuy: "可预约",
  },
]);
const tableLabel = ref({
  name: "设备类型",
  todayBuy: "设备名称",
  monthBuy: "设备数量",
  totalBuy: "设备状态",
});

// 通过二次封装的方法拿到数据，不直接在这里调用axios
const getTableData = async () => {
  // const data = await proxy.$api.getTableData();
  // tableData.value = data.tableData;
};
onMounted(() => {
  getTableData();
});

// 预约表单数据
const form = reactive({
  name: "",
  phone: auth.getPhone(),
  addr: "",
  device: "",
  beginDate: "",
  beginTime: "",
  endDate: "",
  endTime: "",
});
// 表单格式校验
const rules = reactive({
  name: [{ required: true, message: "用户名不能为空", trigger: "blur" }],
  addr: [{ required: true, message: "所在单位不能为空", trigger: "blur" }],
  device: [{ required: true, message: "申请设备不能为空", trigger: "blur" }],
});
const show = ref(false);
const onSubmit = async () => {
  const data = await proxy.$api.addUserData(form);

  // 如果提交成功设置一个提示，并将值全部清空
  show.value = true;
  // setTimeout(() => (show.value = false), 1500);
  form.name = "";
  form.addr = "";
  form.device = "";
  form.beginDate = "";
  form.beginTime = "";
  form.endDate = "";
  form.endTime = "";
};
</script>

<style lang="less" scoped>
.home {
  height: 100%;
  overflow: hidden;
  .user {
    display: flex;
    align-items: center;
    border-bottom: 1px solid #ccc;
    margin-bottom: 20px;
  }
  img {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    margin-right: 40px;
  }
  .user-info {
    p {
      line-height: 40px;
    }
    .user-info-p {
      color: #999;
    }
    .user-info-admin {
      font-size: 35px;
    }
  }
  .login-info {
    p {
      line-height: 30px;
      font-size: 14px;
      color: #999;
      span {
        color: #666;
        margin-left: 60px;
      }
    }
  }
  .user-table {
    margin-top: 20px;
  }
  .el-input {
    padding-left: 10px;
  }
}
.show-created {
  position: fixed;
  top: 80px;
  left: 50%;
  width: 40%;
  transform: translateX(-50%);
  z-index: 2000;
}
</style>
