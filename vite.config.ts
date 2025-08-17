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






// import { ElementPlusResolver } from "unplugin-vue-components/resolvers";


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
            "stream": "stream-browserify",
            "buffer": "buffer",
        },
    },
    define: {
        global: 'globalThis',
        'process.env': {},
    },
    optimizeDeps: {
        include: [
            'stream-browserify',
            'buffer',
            'bs58',
        ],
        exclude: ['@irys/query', '@irys/bundles']
    },
    server: {
		host: '0.0.0.0',
		allowedHosts: [
		    'localhost',
		    '127.0.0.1',
		    '56.155.135.199',
		    '.serveo.net',  // 以点开头表示允许所有子域名
		    '.ngrok.io',
		    '.trycloudflare.com'
		],
		cors: true,
		headers: {
			'Cross-Origin-Embedder-Policy': 'credentialless',
			'Cross-Origin-Opener-Policy': 'same-origin'
		},
        proxy: {
            '/api/v1': {
                // target: 'http://localhost:8080',
                target: 'http://56.155.135.199:8080',
                changeOrigin: true,
                secure: false,
                configure: (proxy, options) => {
                    proxy.on('error', (err, req, res) => {
                        console.log('代理错误:', err);
                    });
                },
            }
        }
    }
})


// import IconsResolver from "unplugin-icons/resolver";
// import Icons from "unplugin-icons/vite";

// https://vite.dev/config/
// export default defineConfig({
//     assetsInclude: ["*.pdf", "*.csv"],

//     plugins: [
//         vue(),
//         // vueDevTools(),
//         AutoImport({
//             imports: ["vue"],

//             // eslintrc: {
//             //     enabled: false,
//             //     filepath: './.eslintrc-auto-import.json',
//             //     globalsPropValue: true,
//             // }

//             resolvers: [
//                 ElementPlusResolver(),
//             ]
//         }),
//         AutoComponents({
//             dirs: ["src/components"],
//             extensions: ["vue"],
//             include: [/\.vue$/, /\.vue\?vue/],

//             resolvers: [
//                 ElementPlusResolver(),
//             ]
//         }),
//     ],
//     resolve: {
//         alias: {
//             "@": fileURLToPath(new URL("./src", import.meta.url)),
//         },
//     },
// });
