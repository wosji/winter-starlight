// The WASM loader uses importScripts, which requires a classic worker.
let detector

self.onmessage = async ({ data: { options, image, timestamp } }) => {
  try {
    if (options) {
      const { FilesetResolver, HandLandmarker } = await import('./vision_bundle.mjs')
      const root = new URL('.', self.location.href).href.slice(0, -1)
      detector = await HandLandmarker.createFromOptions(
        await FilesetResolver.forVisionTasks(root),
        options,
      )
      self.postMessage({ ready: true })
    } else {
      const result = detector.detectForVideo(image, timestamp)
      self.postMessage({ points: result.landmarks[0], world: result.worldLandmarks[0] })
    }
  } catch (error) {
    self.postMessage({ error: error.message || '手势识别失败' })
  } finally {
    image?.close()
  }
}
