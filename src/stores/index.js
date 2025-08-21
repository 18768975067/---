// 跨组件通信文件
import { defineStore } from "pinia";
import { ref } from "vue";

function initState() {
  return {
    // 侧边栏折叠数据
    isCollapse: false,
    // 主页面tags数据
    tags: [
      {
        path: "/home",
        name: "home",
        label: "首页",
        icon: "home",
      },
    ],
    currentMenu: null,
  };
}
export const useAllDataStore = defineStore("allData", () => {
  // ref state属性
  // computed getters
  // function actions
  const state = ref(initState());

  // tags点击调转的逻辑
  function selectMenu(val) {
    if (val.name === "home") {
      state.value.currentMenu = null;
    } else {
      let index = state.value.tags.findIndex((item) => item.name === val.name);
      index === -1 ? state.value.tags.push(val) : "";
    }
  }

  // tags点击关闭的逻辑
  function updateTags(tag) {
    let index = state.value.tags.findIndex((item) => item.name === tag.name);
    state.value.tags.splice(index, 1);
  }

  return {
    state,
    selectMenu,
    updateTags,
  };
});
