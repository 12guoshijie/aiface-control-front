import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
        '@': path.resolve(__dirname, './src'),
        },
    },
    server: {
        host: true, // 监听所有地址
        port: 5173,
        open: true, // 自动打开浏览器
        proxy: {
        // 代理配置，解决跨域问题
        '/api': {
            target: 'https://superornamentally-shadowlike-desirae.ngrok-free.dev', // 你的后端地址
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/api/, '/api/v1'),
        },
        },
    },
    // css: {
    //     preprocessorOptions: {
    //     scss: {
    //         additionalData: `@import "@/assets/styles/variables.scss";`
    //     }
    //     }
    // }
})