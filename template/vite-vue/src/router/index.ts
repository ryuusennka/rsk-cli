import { createRouter, createWebHistory } from "vue-router";
import { routes } from "vue-router/auto-routes";
import { useTitle } from "@vueuse/core";
// import { useAuthStore } from '@/stores';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
// 路由守卫：更新页面标题和权限控制
const title = useTitle();
// 定义需要登录权限的路径
// const needsAuthPath = ['/admin/'];

router.beforeEach((to) => {
  // 检查是否需要登录权限
  // const requiresAuth = needsAuthPath.some((path) => to.path.startsWith(path));

  // 检查是否在白名单中
  // const isWhitelisted = whitelistPath.some(path => to.path.startsWith(path));

  // 综合判断：需要登录权限且不在白名单中
  // const shouldCheckAuth = requiresAuth; //&& !isWhitelisted;

  // 在路由守卫内部调用useAuthStore()，确保Pinia实例已经创建
  // const authStore = useAuthStore();
  // const isLoggedIn = authStore.isLoggedIn;

  // 如果需要登录且未登录，重定向到登录页面，并记录原始目标路径
  // if (shouldCheckAuth && !isLoggedIn) {
  //   return {
  //     name: 'AuthLoginPage', // 登录页面的路由名称硬编码
  //     query: { redirect: to.fullPath },
  //   };
  // }

  // 更新页面标题
  const pageTitle = to.meta?.title || "";
  title.value = pageTitle ? `${pageTitle} | My Hub` : "My Hub";
  return true;
});

export default router;
