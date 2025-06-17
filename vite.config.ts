import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  
  // 库模式配置
  build: {
    lib: {
      // 入口文件
      entry: resolve(__dirname, 'src/wallet-sdk/index.ts'),
      // 库名称
      name: 'MetaNodeWalletSDK',
      // 输出文件名
      fileName: (format) => `metanode-wallet-sdk.${format}.js`,
      // 输出格式
      formats: ['es', 'umd', 'cjs']
    },
    rollupOptions: {
      // 外部依赖 - 不打包进 SDK
      external: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'ethers'
      ],
      output: {
        // UMD 模式下的全局变量映射
        globals: {
          'react': 'React',
          'react-dom': 'ReactDOM',
          'react/jsx-runtime': 'React',
          'ethers': 'ethers'
        },
        // 输出目录
        dir: 'dist',
        // 保留模块结构
        preserveModules: false,
        // 代码分割
        manualChunks: undefined
      }
    },
    // 输出目录
    outDir: 'dist',
    // 清空输出目录
    emptyOutDir: true,
    // 生成类型声明文件
    // Note: 需要安装 @types/node 和配置 TypeScript
    target: 'es2015',
    minify: 'terser',
    sourcemap: true
  },
  
  // TypeScript 配置
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production')
  }
});
