<template>
  <!-- 这个组件是页面(不是header，是tag部分)上侧的--当前页面标识符 -->
  <div class="tags">
    <el-tag
      v-for="(tag, index) in tags"
      :key="tag.name"
      :closable="tag.name !== 'home'"
      :effect="route.name === tag.name ? 'dark' : 'plain'"
      @click="handleMenu(tag)"
      @close="handleClose(tag, index)"
    >
      {{ tag.label }}
    </el-tag>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { useAllDataStore } from "@/stores";
import router from "@/router";

const store = useAllDataStore();
const tags = computed(() => store.state.tags);

const route = useRoute();

// 点击tags跳转的逻辑
const handleMenu = (tag) => {
  router.push(tag.name);
  store.selectMenu(tag);
};

// 点击tags关闭的逻辑
const handleClose = (tag, index) => {
  // 通过pinia管理
  store.updateTags(tag);

  // 如果关闭的tag不是当前页面，直接关闭
  if (tag.name !== route.name) return;

  // 如果关闭的是最后一个页面，跳转到前一个标签
  // 如果关闭的是中间的页面，跳转到下一个标签
  if (index === store.state.tags.length) {
    store.selectMenu(tags.value[index-1])
    router.push(tags.value[index-1].name)
  }else{
    store.selectMenu(tags.value[index])
    router.push(tags.value[index].name)
  }
};
</script>

<style lang="less" scoped>
.tags {
  margin: 20px 0 0 20px;
}
</style>
