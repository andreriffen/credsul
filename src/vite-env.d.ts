/// <reference types="vite/client" />

declare global {
  interface ImportMetaEnv {
    readonly VITE_PDF_API_URL?: string
  }
}

export {}
