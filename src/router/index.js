// 页面路由导航文件
import { createRouter, createWebHashHistory } from "vue-router";
import { auth } from "@/utils/auth";

const routes = [
  {
    path: "/",
    name: "main",
    component: () => import("@/views/Main.vue"),
    redirect: "/home",
    children: [
      {
        path: "home",
        name: "home",
        component: () => import("@/views/Home.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "user",
        name: "user",
        component: () => import("@/views/User.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "my",
        name: "my",
        component: () => import("@/views/My.vue"),
        meta: { requiresAuth: true },
      },
      {
        path: "other",
        name: "other",
        component: () => import("@/views/Other.vue"),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/Login.vue"),
    meta: { public: true },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "404",
    component: () => import("@/views/404.vue"),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// 路由守卫
function isRoute(to) {
  let res = router.getRoutes();
  let resFil = res.filter((item) => item.path === to.path);
  return resFil.length > 0;
}
router.beforeEach((to, from, next) => {
  // 情况1：未登录且访问非登录页 → 跳转到登录页
  if (to.meta.requiresAuth && !auth.isAuthenticated()) {
    return next({ name: "login" });
  }
  // 情况2：访问未注册的路径 → 跳转到404页
  if (!isRoute(to)) {
    return next({
      name: "404",
      replace: true, // 这行确保不保存跳转记录
    });
  }
  next();
});

export default router;
