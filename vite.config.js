import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom']
        }
      }
    }
  },
  // base: './'
  server: {
    // Khi chay npm run dev: moi request bat dau bang /gym-api
    // duoc chuyen sang Apache cua XAMPP (http://127.0.0.1/gym-api/...)
    // => React va PHP chung mot dia chi, cookie session dung duoc.
    proxy: {
      '/gym-api': 'http://127.0.0.1'
    }
  }
})

