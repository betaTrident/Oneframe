import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function optionalHttps(env: Record<string, string | undefined>) {
  const certPath = env.ONEFRAME_TLS_CERT
  const keyPath = env.ONEFRAME_TLS_KEY
  if (Boolean(certPath) !== Boolean(keyPath)) {
    throw new Error('Set both ONEFRAME_TLS_CERT and ONEFRAME_TLS_KEY to enable HTTPS.')
  }
  if (!certPath || !keyPath) return undefined
  return { cert: readFileSync(certPath), key: readFileSync(keyPath) }
}

export const previewHeaders = {
  'Content-Security-Policy': [
    "default-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "script-src 'self' 'wasm-unsafe-eval'",
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self' blob:",
    "worker-src 'self'",
    "object-src 'none'",
  ].join('; '),
  'Permissions-Policy': 'camera=(self), microphone=(), geolocation=()',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const https = optionalHttps({ ...process.env, ...env })
  return {
    plugins: [react()],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    server: { host: '127.0.0.1', ...(https ? { https } : {}) },
    preview: {
      host: '127.0.0.1',
      headers: previewHeaders,
      ...(https ? { https } : {}),
    },
    build: { target: 'es2022', sourcemap: false },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./tests/setup.ts'],
      include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.{ts,tsx}'],
    },
  }
})
