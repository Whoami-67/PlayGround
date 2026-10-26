import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

// 把前端 /api 请求代理到本地 FastAPI 后端，避免开发/预览时跨域
const apiProxy = {
  "/api": {
    target: "http://127.0.0.1:8000",
    changeOrigin: true,
  },
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: apiProxy,
  },
  // npm run preview 也走同样的代理，保证构建产物可本地完整联调
  preview: {
    port: 4173,
    proxy: apiProxy,
  },
});
