import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

function normalizeBasePath(value: string | undefined) {
  const segments = value?.split('/').filter(Boolean) ?? []
  return segments.length > 0 ? `/${segments.join('/')}/` : '/'
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const basePath = normalizeBasePath(
    process.env.VITE_BASE_PATH ?? env.VITE_BASE_PATH,
  )
  const pdfServerPort =
    process.env.PDF_SERVER_PORT ?? env.PDF_SERVER_PORT ?? '4174'

  return {
    base: basePath,
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          target: `http://127.0.0.1:${pdfServerPort}`,
          changeOrigin: true,
        },
      },
    },
  }
})
