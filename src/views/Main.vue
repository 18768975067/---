<script setup>
import CommonAside from "@/components/CommonAside.vue";
import CommonHeader from "@/components/CommonHeader.vue";
import CommonTag from "@/components/CommonTag.vue";
</script>

<template>
  <div class="common-layout">
    <el-container class="lay-container">
      <!-- 左侧组件 -->
      <common-aside />

      <!-- 右侧组件 -->
      <el-container>
        <!-- header部分 -->
        <el-header class="el-header">
          <common-header />
        </el-header>

        <!-- tag部分 -->
        <common-tag></common-tag>
        
        <!-- main部分 -->
        <el-main class="right-main">
          <router-view></router-view>
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>

<style scoped>
.common-layout,
.lay-container {
  height: 100%;
}
.el-header {
  background-color: #333;
}
</style>
