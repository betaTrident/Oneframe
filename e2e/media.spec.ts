import { expect, test } from '@playwright/test'

test.use({
  permissions: ['camera'],
  launchOptions: {
    executablePath: process.env.ONEFRAME_CHROMIUM_EXECUTABLE,
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  },
})

test('captures video only, processes a still locally, and releases the camera', async ({ context, page, baseURL }) => {
  test.setTimeout(45_000)
  const origin = new URL(baseURL!).origin
  const unexpectedRequests: string[] = []
  context.on('request', (request) => {
    const url = new URL(request.url())
    if (url.protocol === 'http:' || url.protocol === 'https:') {
      if (url.origin !== origin || request.method() !== 'GET') {
        unexpectedRequests.push(`${request.method()} ${url.origin}`)
      }
    }
  })
  await page.addInitScript(() => {
    const original = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
    const media = { calls: [] as MediaStreamConstraints[], streams: [] as MediaStream[] }
    Object.assign(window, { oneFrameMediaTest: media })
    navigator.mediaDevices.getUserMedia = async (constraints) => {
      media.calls.push(constraints ?? {})
      const stream = await original(constraints)
      media.streams.push(stream)
      return stream
    }
  })
  const cameraState = () => page.evaluate(() => {
    const { calls, streams } = (window as Window & {
      oneFrameMediaTest: { calls: MediaStreamConstraints[]; streams: MediaStream[] }
    }).oneFrameMediaTest
    return {
      calls: calls.length,
      audioRequested: calls.some((constraints) => constraints.audio !== false),
      audioTracks: streams.flatMap((stream) => stream.getAudioTracks()).length,
      liveVideoTracks: streams.flatMap((stream) => stream.getVideoTracks())
        .filter((track) => track.readyState === 'live').length,
    }
  })

  await page.goto('/camera')
  const start = page.getByRole('button', { name: /start camera/i })
  await expect(start).toBeVisible()
  expect((await cameraState()).calls).toBe(0)
  const maskResponse = page.waitForResponse((response) => response.url().includes('/models/selfie_segmenter.tflite'))
  await start.click()
  await expect.poll(async () => (await cameraState()).liveVideoTracks).toBe(1)
  expect(await cameraState()).toMatchObject({ calls: 1, audioRequested: false, audioTracks: 0 })

  const capture = page.getByRole('button', { name: /capture still/i })
  await expect(capture).toBeEnabled({ timeout: 25_000 })
  await capture.click()
  expect((await maskResponse).ok()).toBe(true)
  const mask = page.locator('.camera-probe__result canvas').last()
  await expect(mask).toBeVisible({ timeout: 10_000 })

  await page.getByRole('button', { name: /stop camera/i }).click()
  await expect.poll(async () => (await cameraState()).liveVideoTracks).toBe(0)
  expect(unexpectedRequests).toEqual([])
})

test('produces a local person mask when the worker is unavailable', async ({ page }) => {
  const pageErrors: string[] = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  await page.addInitScript(() => {
    Object.defineProperty(window, 'Worker', { value: undefined })
  })
  await page.goto('/camera?mediaSynthetic=1')
  await page.getByRole('button', { name: 'Start synthetic model check' }).click()
  await expect(page.getByRole('status')).toContainText('main thread', { timeout: 20_000 })
  await page.getByRole('button', { name: /capture still/i }).click()
  const mask = page.getByLabel('On-device person mask')
  await expect(mask).toBeVisible()
  expect(await mask.evaluate((canvas: HTMLCanvasElement) => [canvas.width, canvas.height])).toEqual([480, 360])
  expect(pageErrors).toEqual([])
})
