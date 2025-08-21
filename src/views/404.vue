<template>
  <el-result title="404" sub-title="Sorry, request error">
    <template #icon>
      <el-image :src="localImage" class="error-image" fit="contain" />
    </template>

    <template #extra>
      <el-button type="primary" @click="handle404">Back</el-button>
    </template>
  </el-result>
</template>

<script setup>
import errorImage from "@/assets/images/error.png";
import { useRouter } from "vue-router";

const localImage = errorImage;

const router = useRouter();
const handle404 = () => {
    // 等同于 router.go(-1)
    router.back();
};
</script>

<style scoped>
.error-image {
  width: 90%; /* 设置宽度 */
  height: auto; /* 高度自动保持比例 */
  max-width: 100%; /* 确保不超过容器宽度 */
  margin: 20px 0;
}
</style>
