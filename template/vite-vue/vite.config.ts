import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";
import vueDevTools from "vite-plugin-vue-devtools";
import VueRouter from "vue-router/vite";
import tailwindcss from "@tailwindcss/vite";
import Components from "unplugin-vue-components/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    VueRouter({
      dts: "src/router/auto-routes.d.ts",
      routesFolder: "src/pages",
      exclude: ["**/layout.vue", "**/layouts/**", "**/components/**"],
    }),
    vue(),
    vueJsx(),
    vueDevTools(),
    tailwindcss(),
    Components({
      dirs: ["src/components", "src/**/components"], // 扫描你的目录
      deep: true, // 支持嵌套
      dts: true, // ⭐ 自动生成类型声明
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
