import { expect, test } from '@playwright/test'

const routes = ['/', '/studios', '/room', '/camera', '/capture', '/edit', '/result', '/privacy']

test('all contracted routes load as same-origin pages without third-party requests', async ({ page, baseURL }) => {
  const baseOrigin = new URL(baseURL!).origin
  const thirdPartyRequests: string[] = []
  page.on('request', (request) => {
    const url = request.url()
    if (url.startsWith('http://') || url.startsWith('https://')) {
      if (new URL(url).origin !== baseOrigin) thirdPartyRequests.push(url)
    }
  })

  for (const route of routes) {
    await page.goto(route)
    expect(new URL(page.url()).pathname).toBe(route)
    await expect(page.locator('#root')).not.toBeEmpty()
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    if (route === '/privacy') {
      await expect(page.getByText(/design intentions for an experience still in development/i)).toBeVisible()
    }
  }
  expect(thirdPartyRequests).toEqual([])
})

test('camera route does not request camera access on initial load', async ({ page }) => {
  await page.addInitScript(() => {
    const mediaDevices = navigator.mediaDevices
    if (!mediaDevices) return
    Object.defineProperty(window, '__oneFrameGetUserMediaCalls', { value: 0, writable: true })
    Object.defineProperty(mediaDevices, 'getUserMedia', {
      configurable: true,
      value: () => {
        ;(window as Window & { __oneFrameGetUserMediaCalls: number }).__oneFrameGetUserMediaCalls += 1
        return Promise.reject(new DOMException('Blocked by test', 'NotAllowedError'))
      },
    })
  })
  await page.goto('/camera')
  await page.waitForTimeout(500)
  const calls = await page.evaluate(() =>
    (window as Window & { __oneFrameGetUserMediaCalls?: number }).__oneFrameGetUserMediaCalls ?? 0,
  )
  expect(calls).toBe(0)
})

test('production preview sends restrictive same-origin security headers', async ({ request }) => {
  const response = await request.get('/')
  expect(response.ok()).toBeTruthy()
  const headers = response.headers()
  const csp = headers['content-security-policy']
  expect(csp).toContain("script-src 'self' 'wasm-unsafe-eval'")
  expect(csp).toContain("style-src 'self'")
  expect(csp).toContain("img-src 'self'")
  expect(csp).toContain("worker-src 'self'")
  expect(csp).toContain("media-src 'self' blob:")
  expect(csp).not.toContain('unsafe-inline')
  expect(csp).not.toContain('worker-src blob:')
  expect(headers['permissions-policy']).toContain('camera=(self)')
  expect(headers['permissions-policy']).toContain('microphone=()')
  expect(headers['referrer-policy']).toBe('no-referrer')
})
