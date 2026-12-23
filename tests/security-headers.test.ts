import { describe, expect, it } from 'vitest'
import { previewHeaders } from '../vite.config'

describe('production preview security headers', () => {
  it('allows same-origin app assets and WebAssembly workers without broad script exceptions', () => {
    const csp = previewHeaders['Content-Security-Policy']
    expect(csp).toContain("script-src 'self' 'wasm-unsafe-eval'")
    expect(csp).toContain("style-src 'self'")
    expect(csp).toContain("img-src 'self'")
    expect(csp).toContain("worker-src 'self'")
    expect(csp).toContain("media-src 'self' blob:")
    expect(csp).not.toContain('unsafe-inline')
    expect(csp).not.toContain("'unsafe-eval'")
  })

  it('limits permissions and referrer information', () => {
    expect(previewHeaders['Permissions-Policy']).toBe('camera=(self), microphone=(), geolocation=()')
    expect(previewHeaders['Referrer-Policy']).toBe('no-referrer')
  })
})
