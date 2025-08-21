<template>
  <!-- 这个组件是页面的页头 -->
  <div class="header">
    <!-- 页头的左侧部分：收缩按钮 -->
    <div class="l-content">
      <el-button size="small" @click="handleCollapse">
        <component class="icons" is="menu"></component>
      </el-button>
      <el-breadcrumb separator="/" class="bread">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <!-- 页头的右侧部分：头像 -->
    <div class="r-content">
      <el-dropdown>
        <span class="el-down-link">
          <img :src="getImageUrl('user')" class="user" />
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item @click="handleMy">个人中心</el-dropdown-item>
            <el-dropdown-item @click="handleLogout">退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { useAllDataStore } from "@/stores";
import { useRouter } from "vue-router";
import { auth } from "@/utils/auth";

// 获取头像链接
const getImageUrl = (user) => {
  return new URL(`../assets/images/${user}.png`, import.meta.url).href;
};

// 监听收缩按钮，从pinia中拿出数据
const store = useAllDataStore();
const handleCollapse = () => {
  store.state.isCollapse = !store.state.isCollapse;
};

// 头像处的退出登录功能
const router = useRouter();
const handleLogout = () => {
  auth.clearToken();
  auth.clearPhone();
  router.push("/login");
};

// 头像处的个人中心
const handleMy = () => {
  router.push("/my");
};
</script>

<style lang="less" scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  height: 100%;
  background-color: #333;
}
.icons {
  width: 20px;
  height: 20px;
}
.l-content {
  display: flex;
  align-items: center;
  .el-button {
    margin-right: 20px;
  }
}
.r-content {
  .user {
    width: 40px;
    height: 40px;
    border-radius: 50%;
  }
}
:deep(.bread span) {
  color: #fff !important;
  cursor: pointer !important;
}
</style>
