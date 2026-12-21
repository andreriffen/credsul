/// <reference types="vite/client" />

declare global {
  interface ImportMetaEnv {
    readonly VITE_AUTH_MODE?: 'demo' | 'server'
    readonly VITE_DEMO_PASSWORD?: string
    readonly VITE_PDF_API_URL?: string
  }
}

export {}
