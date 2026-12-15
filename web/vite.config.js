import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { env } from 'node:process'

export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    server: {
        port: 5173,
        // En desarrollo, /api se redirige a la API: el navegador no ve dos orígenes
        proxy: {
            '/api': 'http://localhost:3000',
        },
    },
    test: {
        environment: "jsdom", //para fronted 
        include: ["tests/**/*.test.js"],
        setupFiles: ["tests/helpers/setup.js"], //configuracion del fronted
        coverage: {
            provider: "v8", //motor
            reporter: ["text", "html"], //reportes
            include: ["src/**", "helpers/**"]
        }   
    }
})
