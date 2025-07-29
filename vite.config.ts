/*
 * @Author: JiangYK
 * @Date: 2025-07-26 13:31:34
 * @LastEditTime: 2025-07-27 15:14:36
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
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";
// import IconsResolver from "unplugin-icons/resolver";
// import Icons from "unplugin-icons/vite";

// https://vite.dev/config/
export default defineConfig({
    assetsInclude: ["*.pdf", "*.csv"],

    plugins: [
        vue(),
        // vueDevTools(),
        AutoImport({
            imports: ["vue"],

            // eslintrc: {
            //     enabled: false,
            //     filepath: './.eslintrc-auto-import.json',
            //     globalsPropValue: true,
            // }

            resolvers: [
                ElementPlusResolver(),
            ]
        }),
        AutoComponents({
            dirs: ["src/components"],
            extensions: ["vue"],
            include: [/\.vue$/, /\.vue\?vue/],
            
            resolvers: [
                ElementPlusResolver(),
            ]
        }),
    ],
    resolve: {
        alias: {
            "@": fileURLToPath(new URL("./src", import.meta.url)),
        },
    },
});
