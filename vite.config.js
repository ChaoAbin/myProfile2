import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'node:path' 

// 讀取 .env.*（可用 VITE_* 變數控制，例如 VITE_ENV=mock）
const stamp = Date.now()

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  // 你的原本 publicPath 對應：預設用 '/'，若想相對路徑可改 './' 或用 VITE_BASE 調整
  const base = env.VITE_BASE ?? '/'

  // dev server port（優先 npm_config_port，其次自訂 PORT，再來 9528）
  const port =
    Number(process.env.npm_config_port) ||
    Number(process.env.PORT) ||
    9528

  const isMock = env.VITE_ENV === 'mock'

  return {
    base, // ≈ publicPath
    plugins: [
      vue()
    ],

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@img': path.resolve(__dirname, './src/assets/images'),
        // 你原本依 ENV 切換 mock/api；這裡先簡化為固定 src/api
        // 若要依環境切換，建議在 import 時用條件匯入或用額外 alias 邏輯
        api: path.resolve(__dirname, isMock ? './src/api/mock' : './src/api'),
      },
      // 讓 import 可省略 .vue（可選；若不想省略就刪掉這行）
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    },

    server: {
      port,
      open: true,
      // overlay 設定：Vite 預設會顯示錯誤 overlay；警告不會擋畫面
      // hmr: { overlay: true },
    },

    // 對應 assetsDir / 檔名加時間戳
    build: {
      outDir: 'docs',       // ≈ outputDir
      assetsDir: 'static',  // 與 CLI 的 assetsDir 對齊
      sourcemap: false,     // ≈ productionSourceMap: false
      rollupOptions: {
        output: {
          // JS 檔名加時間戳
          entryFileNames: `js/[name].${stamp}.js`,
          chunkFileNames: `js/[name].${stamp}.js`,
          // CSS 與其餘資產：依副檔名分類到對應資料夾並加時間戳
          assetFileNames: (assetInfo) => {
            const ext = assetInfo.name?.split('.').pop() || 'bin'
            if (ext === 'css') return `css/[name].${stamp}.css`
            return `static/[name].${stamp}.[ext]`
          },
          // 手動切分 vendor（對應你原本的 splitChunks 思路；可按需再細分）
          manualChunks(id) {
            if (id.includes('node_modules')) return 'vendor'
          },
        },
      },
      // 若你真的想像 CLI 一樣抽出多個 CSS chunk，可保留預設（true）
      // cssCodeSplit: true,
    },

    // Vite 不支援 lintOnSave；若要 dev 時 ESLint，可加外掛：
    // plugins: [..., eslintPlugin()]
    // 另外：Vite 無 chainWebpack / configureWebpack；上面已用等價配置取代
  }
})
