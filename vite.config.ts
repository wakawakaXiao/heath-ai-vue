/*
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-07-30 22:59:09
 * @LastEditors: JiangYK
 * @Description:
 * @FilePath: \health\vite.config.ts
 *
 */
import { fileURLToPath, URL } from "node:url";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueDevTools from "vite-plugin-vue-devtools";


import AutoImport from "unplugin-auto-import/vite";
import AutoComponents from "unplugin-vue-components/vite";


export default defineConfig({
    plugins: [
        vue(),

        AutoComponents({
            dirs: ["src/components", "src/layouts"],
            extensions: ["vue", "jsx"],
            resolvers: [],
            dts: "src/auto-components.d.ts"
        }),

        AutoImport({
            imports: ["vue", "vue-router", "vuex", "@vueuse/head"],
            dts: "src/auto-import.d.ts",
            eslintrc: {
                enabled: false,
                globalsPropValue: true,
            },
        }),
    ],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
})