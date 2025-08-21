<template>
  <!-- 这个组件是页面的左侧边栏 -->
  <el-aside :width="width">
    <el-menu
      background-color="#545c64"
      text-color="#fff"
      :collapse="isCollapse"
      :collapse-transition="false"
      :default-active="activeMenu"
    >
      <h3 v-show="!isCollapse">智航设备预约系统</h3>
      <h3 v-show="isCollapse">后台</h3>

      <!-- 没有子菜单的侧边栏 -->
      <el-menu-item
        v-for="item in noChildren"
        :index="item.path"
        :key="item.path"
        @click="handleMenu(item)"
      >
        <component class="icons" :is="item.icon" />
        <span>{{ item.label }}</span>
      </el-menu-item>

      <!-- 有子菜单的侧边栏 -->
      <el-sub-menu
        v-for="item in hasChildren"
        :key="item.path"
        :index="item.path"
        @click="handleMenu(subItem)"
      >
        <template #title>
          <component class="icons" :is="item.icon" />
          <span>{{ item.label }}</span>
        </template>
        <el-menu-item-group>
          <el-menu-item
            v-for="(subItem, subIndex) in item.children"
            :key="subItem.path"
            :index="subItem.path"
          >
            <component class="icons" :is="subItem.icon" />
            <span>{{ subItem.label }}</span>
          </el-menu-item>
        </el-menu-item-group>
      </el-sub-menu>
    </el-menu>
  </el-aside>
</template>

<script setup>
import { ref, computed } from "vue";
import { useAllDataStore } from "@/stores";
import { useRoute, useRouter } from "vue-router";
// 定义的静态数据;
const list = ref([
  {
    path: "/home",
    name: "home",
    label: "首页",
    icon: "house",
    url: "Home",
  },
  {
    path: "/user",
    name: "user",
    label: "用户预约",
    icon: "notebook",
    url: "User",
  },
  {
    path: "/my",
    name: "my",
    label: "我的预约",
    icon: "monitor",
    url: "Device",
  },
  {
    path: "/other",
    name: "other",
    label: "其他",
    icon: "operation",
    url: "Other",
  },
]);

// 无子菜单
const noChildren = computed(() => list.value.filter((item) => !item.children));
// 有子菜单
const hasChildren = computed(() => list.value.filter((item) => item.children));

// pinia存储不同组件的数据
const store = useAllDataStore();
// 是否收缩侧边栏
const isCollapse = computed(() => store.state.isCollapse);
// 侧边栏的宽度也需要动态设置
const width = computed(() => (store.state.isCollapse ? "64px" : "180px"));

// 处理tags的逻辑(高亮显示)
const activeMenu = computed(() => route.path);

// 处理侧边栏的跳转页面逻辑
const route = useRoute();
const router = useRouter();
const handleMenu = (item) => {
  router.push(item.path);
  store.selectMenu(item);
};
</script>

<style lang="less" scoped>
.icons {
  width: 18px;
  height: 18px;
  margin-right: 5px;
}
.el-menu {
  border-right: none;
  h3 {
    line-height: 48px;
    color: #fff;
    text-align: center;
  }
}
.el-aside {
  height: 100%;
  background-color: #545c64;
}
</style>
