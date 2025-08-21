<template>
  <div class="body">
    <el-form :model="loginForm" class="login-container">
      <h1>亿通智航设备预约系统</h1>

      <!-- 手机号输入框 -->
      <el-form-item>
        <el-input
          type="input"
          placeholder="请输入手机号"
          v-model="loginForm.username"
        >
          <template #prefix> <span class="prefix-text">+86</span> </template>
        </el-input>
      </el-form-item>

      <!-- 验证码输入框 -->
      <el-form-item>
        <el-input
          type="input"
          placeholder="请输入验证码"
          v-model="loginForm.password"
        >
          <template #prefix> <span class="prefix-text">验证码</span> </template>
          <template #suffix>
            <el-button link type="primary" @click="sendVerificationCode">
              发送验证码
            </el-button>
          </template>
        </el-input>
      </el-form-item>

      <!-- 登录按钮 -->
      <el-form-item>
        <el-button class="login-button" type="primary" @click="handleLogin"
          >登录</el-button
        >
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { reactive, getCurrentInstance } from "vue";
import { useRouter } from "vue-router";
import { auth } from "@/utils/auth";
import { ElMessage, ElNotification } from "element-plus";

const { proxy } = getCurrentInstance();

const loginForm = reactive({
  username: "",
  password: "",
});

const sendVerificationCode = () => {
  ElNotification({
    title: "温馨提示",
    message: "请联系管理员获取验证码<br>管理员电话：1234567890",
    duration: 0,
    dangerouslyUseHTMLString: true,
  });
};

const router = useRouter();
const handleLogin = async () => {
  // 点击登录按钮时做一个初步的校验
  if (!loginForm.username || !loginForm.password) {
    ElMessage.error("请输入手机号或验证码");
    return;
  }

  // 请求登录接口
  console.log(loginForm);
  await proxy.$api.getLogin(loginForm);

  // 登录成功设置token信息
  auth.setToken("123");
  auth.setPhone(loginForm.username);
  router.push("/home");
};
</script>

<style lang="less" scoped>
.body {
  width: 100%;
  height: 100%;
  background-image: url("../assets/images/background.png");
  background-size: 100%;
  overflow: hidden;
}
.login-container {
  width: 350px;
  background-color: #fff;
  border: 1px solid #eaeaea;
  border-radius: 15px;
  padding: 35px 35px 15px 35px;
  box-shadow: 0 0 25px #cacaca;
  margin: 250px auto;
  h1 {
    font-size: 22px;
    text-align: center;
    margin-bottom: 20px;
    color: #505450;
  }
  :deep(.el-form-item__content) {
    justify-content: center;
  }
  :deep(.el-input) {
    width: 100%;
  }
  .login-button {
    width: 100%;
  }
  :deep(.el-input__prefix) {
    display: flex;
    align-items: center;
    min-width: 50px; /* 统一最小宽度 */
    margin-right: 10px;
  }
  .prefix-text {
    font-size: medium;
    color: #505450;
    width: 20px;
    white-space: nowrap; /* 防止换行 */
  }
}
</style>
