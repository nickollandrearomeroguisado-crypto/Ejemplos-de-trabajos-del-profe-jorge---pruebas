import { defineConfig } "vitest/config"

export default defineConfig({
    test: {
        environment: "node",
        include: ["tests/**/*.test.js"],
        env: {
            NODE_ENV: "test",
            JWT_SECRET: "secreto para pruebas",
            JWT_EXPIRA: "1h"
        },
        setupFiles: ["tests/helpers/setup-db.js"],
        hookTimeout: 60_000, 
        coverage: {
            provider: "v8", //motor
            reporter: ["text", "html"], //reportes
            include: ["controllers/**", "helpers/**", "middleware/**"]
        }   
    }
})