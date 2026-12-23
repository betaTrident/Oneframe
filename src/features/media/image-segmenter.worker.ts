/// <reference lib="webworker" />

type Request = { id: number; type: "init" } | { id: number; type: "segment"; frame: ImageBitmap } | { id: number; type: "close" };
type Reply = { id: number; type: "ready" } | { id: number; type: "mask"; mask: ImageBitmap; elapsedMs: number } | { id: number; type: "error"; message: string };

const scope = self as unknown as DedicatedWorkerGlobalScope & { import: (specifier: string) => Promise<unknown>; ModuleFactory?: unknown };
let segmenter: import("@mediapipe/tasks-vision").ImageSegmenter | undefined;

scope.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if (data.type === "init") {
      const vision = await import("@mediapipe/tasks-vision");
      scope.import = (specifier: string) => {
        const url = new URL(specifier, scope.location.href);
        if (url.origin !== scope.location.origin || !url.pathname.startsWith("/mediapipe/wasm/")) {
          return Promise.reject(new Error("MediaPipe requested a runtime outside the same-origin asset directory."));
        }
        return import(/* @vite-ignore */ url.href);
      };
      const moduleLoader = await scope.import("/mediapipe/wasm/vision_wasm_module_internal.js") as { default?: unknown };
      scope.ModuleFactory = moduleLoader.default;
      const resolver = vision.FilesetResolver as { forVisionTasks: (path: string, useModule?: boolean) => Promise<unknown> };
      const ImageSegmenter = vision.ImageSegmenter as { createFromOptions: (files: unknown, options: unknown) => Promise<typeof segmenter> };
      const files = await resolver.forVisionTasks("/mediapipe/wasm", true);
      segmenter = await ImageSegmenter.createFromOptions(files, {
        baseOptions: { modelAssetPath: "/models/selfie_segmenter.tflite", delegate: "CPU" },
        runningMode: "IMAGE",
        outputCategoryMask: true,
        outputConfidenceMasks: false,
      });
      scope.postMessage({ id: data.id, type: "ready" } satisfies Reply);
      return;
    }
    if (data.type === "close") {
      segmenter?.close();
      segmenter = undefined;
      return;
    }
    if (!segmenter) throw new Error("The segmentation worker is not initialized.");
    const started = performance.now();
    const result = segmenter.segment(data.frame);
    data.frame.close();
    const values = result.categoryMask?.getAsUint8Array();
    if (!values || !result.categoryMask) throw new Error("The model returned no category mask.");
    const maskCanvas = new OffscreenCanvas(result.categoryMask.width, result.categoryMask.height);
    const context = maskCanvas.getContext("2d");
    if (!context) throw new Error("Mask preview is unavailable in this browser.");
    const pixels = context.createImageData(maskCanvas.width, maskCanvas.height);
    for (let i = 0; i < values.length; i += 1) {
      const offset = i * 4;
      pixels.data[offset] = 255;
      pixels.data[offset + 1] = 255;
      pixels.data[offset + 2] = 255;
      pixels.data[offset + 3] = values[i] === 1 ? 235 : 0;
    }
    context.putImageData(pixels, 0, 0);
    result.categoryMask.close();
    result.confidenceMasks?.forEach((mask) => mask.close());
    const bitmap = await createImageBitmap(maskCanvas);
    scope.postMessage({ id: data.id, type: "mask", mask: bitmap, elapsedMs: performance.now() - started } satisfies Reply, [bitmap]);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown segmentation error.";
    scope.postMessage({ id: data.id, type: "error", message } satisfies Reply);
  }
};

export {};
