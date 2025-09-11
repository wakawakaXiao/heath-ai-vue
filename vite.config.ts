import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { nodePolyfills } from 'vite-plugin-node-polyfills'
import AutoImport from 'unplugin-auto-import/vite'
import AutoComponents from 'unplugin-vue-components/vite'

export default defineConfig({
  plugins: [
    vue(),
    nodePolyfills({
      include: ['stream', 'util', 'buffer', 'process', 'crypto', 'path'],
      globals: {
        Buffer: true,
        global: true,
        process: true,
      },
    }),
    AutoComponents({
      dirs: ['src/components', 'src/layouts'],
      extensions: ['vue', 'jsx'],
      resolvers: [],
      dts: 'src/auto-components.d.ts',
    }),
    AutoImport({
      imports: ['vue', 'vue-router', 'vuex', '@vueuse/head'],
      dts: 'src/auto-import.d.ts',
      eslintrc: {
        enabled: false,
        globalsPropValue: true,
      },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      'stream/promises': fileURLToPath(new URL('./src/utils/stream-promises.js', import.meta.url)),
      'fs': 'browserify-fs',
      'path': 'path-browserify',
      'stream': 'stream-browserify',
      'util': 'util',
      'buffer': 'buffer',
      'crypto': 'crypto-browserify',
      'http': 'stream-http',
      'https': 'https-browserify',
      'os': 'os-browserify/browser',
      'process': 'process/browser',
      'zlib': 'browserify-zlib',
    } as Record<string, string>,
  },
  optimizeDeps: {
    esbuildOptions: {
      define: {
        global: 'globalThis',
      },
    },
    include: [
      '@metaplex-foundation/umi-bundle-defaults',
      '@metaplex-foundation/mpl-token-metadata',
      '@metaplex-foundation/mpl-toolbox',
      '@metaplex-foundation/umi',
      '@metaplex-foundation/umi-uploader-irys',
      '@metaplex-foundation/umi-signer-wallet-adapters',
      'browserify-fs',
      'stream-browserify',
      'util',
      'buffer',
      'crypto-browserify',
    ],
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router', 'pinia'],
          metaplex: ['@metaplex-foundation/umi', '@metaplex-foundation/umi-bundle-defaults']
        }
      },
      external: ['fs']
    }
  },
  server: {
    host: '0.0.0.0',
	port: 3001,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '56.155.135.199',
      '.serveo.net',
      '.ngrok.io',
      '.trycloudflare.com'
    ],
    cors: true,
    headers: {
      'Cross-Origin-Embedder-Policy': 'credentialless',
      'Cross-Origin-Opener-Policy': 'same-origin'
    },
    proxy: {
      // '/api/v1': {
      //   // target: 'http://localhost:8080',
		// // target: 'http://56.155.135.199:8080',
		// target: 'https://api.healthn.ai',
		// // target: 'http://192.168.1.33:8080',
      //   changeOrigin: true,
      //   secure: false,
      //   configure: (proxy: any, _options: any) => {
      //     proxy.on('error', (err: Error) => {
      //       console.log('代理错误:', err);
      //     });
      //     return proxy;
      //   },
      // }
    }
  }
})
