import { defineConfig } from 'electron-vite'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig({
  main: {
    build: {
      rollupOptions: {
        input: {
          index: resolve(rootDir, 'src/main/index.js')
        }
      }
    }
  },
  preload: {
    build: {
      rollupOptions: {
        input: {
          index: resolve(rootDir, 'src/preload/index.js')
        }
      }
    }
  },
  renderer: {
    root: resolve(rootDir, 'src/renderer'),
    build: {
      rollupOptions: {
        input: {
          index: resolve(rootDir, 'src/renderer/index.html'),
          error: resolve(rootDir, 'src/renderer/error.html')
        }
      }
    }
  }
})
