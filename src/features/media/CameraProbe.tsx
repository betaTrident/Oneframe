import { useCallback, useEffect, useRef, useState } from "react";
import type { ImageSegmenter } from "@mediapipe/tasks-vision";
import "./CameraProbe.css";

type Mode = "worker" | "main-thread";
type WorkerReply = { id: number; type: "ready" } | { id: number; type: "mask"; mask: ImageBitmap; elapsedMs: number } | { id: number; type: "error"; message: string };
const MAX_EDGE = 640;
const isSynthetic = new URLSearchParams(window.location.search).has("mediaSynthetic");

function explainError(error: unknown) {
  if (error instanceof DOMException && error.name === "NotAllowedError") return "Camera permission was blocked. Allow camera access for this site, then try again.";
  if (error instanceof DOMException && error.name === "NotFoundError") return "No camera was found. Open this page with ?mediaSynthetic=1 to check the local model without a camera.";
  if (error instanceof DOMException && error.name === "NotReadableError") return "The camera is busy in another app. Close that app and try again.";
  return error instanceof Error ? error.message : "Camera or segmentation could not start. Check that this page is served from localhost or HTTPS.";
}

export function CameraProbe() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const syntheticViewRef = useRef<HTMLCanvasElement>(null);
  const stillRef = useRef<HTMLCanvasElement>(null);
  const maskRef = useRef<HTMLCanvasElement>(null);
  const syntheticSourceRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const segmenterRef = useRef<ImageSegmenter | null>(null);
  const generationRef = useRef(0);
  const requestRef = useRef(0);
  const inferenceCountRef = useRef(0);
  const [running, setRunning] = useState(false);
  const [busy, setBusy] = useState(false);
  const [captured, setCaptured] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<Mode | "">("");
  const [coldMs, setColdMs] = useState<number | null>(null);
  const [firstFrameMs, setFirstFrameMs] = useState<number | null>(null);
  const [warmFrameMs, setWarmFrameMs] = useState<number | null>(null);

  const clearResources = useCallback(() => {
    generationRef.current += 1;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    workerRef.current?.postMessage({ id: requestRef.current++, type: "close" });
    workerRef.current?.terminate();
    workerRef.current = null;
    segmenterRef.current?.close();
    segmenterRef.current = null;
    syntheticSourceRef.current = null;
    for (const canvas of [stillRef.current, maskRef.current, syntheticViewRef.current]) {
      const context = canvas?.getContext("2d");
      if (canvas && context) context.clearRect(0, 0, canvas.width, canvas.height);
      if (canvas) { canvas.width = 0; canvas.height = 0; }
    }
    setRunning(false);
    setBusy(false);
    setCaptured(false);
  }, []);

  useEffect(() => () => {
    generationRef.current += 1;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    workerRef.current?.terminate();
    segmenterRef.current?.close();
  }, []);

  const start = async () => {
    if (busy || running) return;
    const generation = generationRef.current + 1;
    generationRef.current = generation;
    setBusy(true);
    setError("");
    setCaptured(false);
    setColdMs(null);
    setFirstFrameMs(null);
    setWarmFrameMs(null);
    inferenceCountRef.current = 0;
    setMode("");
    let stream: MediaStream | null = null;
    try {
      if (!isSynthetic) {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error("Camera access needs a secure page (HTTPS or localhost) and browser camera support.");
        stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: MAX_EDGE }, height: { ideal: MAX_EDGE }, facingMode: { ideal: "user" } }, audio: false });
        if (generationRef.current !== generation) { stream.getTracks().forEach((track) => track.stop()); return; }
        streamRef.current = stream;
        const video = videoRef.current;
        if (!video) throw new Error("Camera preview is unavailable.");
        video.srcObject = stream;
        await video.play();
      } else {
        const source = document.createElement("canvas");
        source.width = 480;
        source.height = 360;
        const context = source.getContext("2d");
        if (!context) throw new Error("Synthetic preview is unavailable.");
        context.fillStyle = "#b7d7e8";
        context.fillRect(0, 0, source.width, source.height);
        context.fillStyle = "#28364a";
        context.beginPath();
        context.arc(240, 115, 48, 0, Math.PI * 2);
        context.fill();
        context.fillRect(150, 170, 180, 190);
        syntheticSourceRef.current = source;
        const view = syntheticViewRef.current;
        if (view) {
          view.width = source.width;
          view.height = source.height;
          view.getContext("2d")?.drawImage(source, 0, 0);
        }
      }

      const modelStarted = performance.now();
      let selectedMode: Mode = "main-thread";
      if (typeof Worker !== "undefined" && typeof createImageBitmap === "function") {
        try {
          const worker = new Worker(new URL("./image-segmenter.worker.ts", import.meta.url), { type: "module" });
          workerRef.current = worker;
          const id = requestRef.current++;
          await new Promise<void>((resolve, reject) => {
            const timeout = window.setTimeout(() => reject(new Error("Worker initialization timed out.")), 15000);
            const onMessage = (event: MessageEvent<WorkerReply>) => {
              if (event.data.id !== id) return;
              window.clearTimeout(timeout);
              worker.removeEventListener("message", onMessage);
              if (event.data.type === "ready") resolve();
              else reject(new Error(event.data.type === "error" ? event.data.message : "Unexpected worker response."));
            };
            worker.addEventListener("message", onMessage);
            worker.postMessage({ id, type: "init" });
          });
          selectedMode = "worker";
        } catch {
          workerRef.current?.terminate();
          workerRef.current = null;
        }
      }
      if (generationRef.current !== generation) return;
      if (selectedMode === "main-thread") {
        const vision = await import("@mediapipe/tasks-vision");
        const files = await vision.FilesetResolver.forVisionTasks("/mediapipe/wasm");
        segmenterRef.current = await vision.ImageSegmenter.createFromOptions(files, {
          baseOptions: { modelAssetPath: "/models/selfie_segmenter.tflite", delegate: "CPU" },
          runningMode: "IMAGE",
          outputCategoryMask: true,
          outputConfidenceMasks: false,
        });
      }
      if (generationRef.current !== generation) {
        segmenterRef.current?.close();
        segmenterRef.current = null;
        workerRef.current?.terminate();
        workerRef.current = null;
        return;
      }
      setColdMs(performance.now() - modelStarted);
      setMode(selectedMode);
      setRunning(true);
    } catch (caught) {
      stream?.getTracks().forEach((track) => track.stop());
      if (generationRef.current === generation) setError(explainError(caught));
      workerRef.current?.terminate();
      workerRef.current = null;
      segmenterRef.current?.close();
      segmenterRef.current = null;
    } finally {
      if (generationRef.current === generation) setBusy(false);
    }
  };

  const capture = async () => {
    if (!running || busy) return;
    const generation = generationRef.current;
    const source = isSynthetic ? syntheticSourceRef.current : videoRef.current;
    const still = stillRef.current;
    const maskCanvas = maskRef.current;
    if (!source || !still || !maskCanvas) return;
    const sourceWidth = source instanceof HTMLVideoElement ? source.videoWidth : source.width;
    const sourceHeight = source instanceof HTMLVideoElement ? source.videoHeight : source.height;
    if (!sourceWidth || !sourceHeight) { setError("The camera has not produced a frame yet. Try again in a moment."); return; }
    const scale = Math.min(1, MAX_EDGE / Math.max(sourceWidth, sourceHeight));
    const width = Math.max(1, Math.round(sourceWidth * scale));
    const height = Math.max(1, Math.round(sourceHeight * scale));
    still.width = width;
    still.height = height;
    still.getContext("2d")?.drawImage(source, 0, 0, width, height);
    setBusy(true);
    setError("");
    try {
      let mask: ImageBitmap | undefined;
      if (workerRef.current) {
        const frame = await createImageBitmap(still);
        const id = requestRef.current++;
        const worker = workerRef.current;
        const reply = await new Promise<WorkerReply>((resolve, reject) => {
          const timeout = window.setTimeout(() => reject(new Error("Segmentation worker stopped responding.")), 5000);
          const onMessage = (event: MessageEvent<WorkerReply>) => {
            if (event.data.id !== id) return;
            window.clearTimeout(timeout);
            worker.removeEventListener("message", onMessage);
            resolve(event.data);
          };
          worker.addEventListener("message", onMessage);
          worker.postMessage({ id, type: "segment", frame }, [frame]);
        });
        if (reply.type === "error") throw new Error(reply.message);
        if (reply.type !== "mask") throw new Error("Unexpected worker response.");
        mask = reply.mask;
        if (inferenceCountRef.current === 0) setFirstFrameMs(reply.elapsedMs);
        else setWarmFrameMs(reply.elapsedMs);
      } else if (segmenterRef.current) {
        const startedInference = performance.now();
        const result = segmenterRef.current.segment(still);
        const values = result.categoryMask?.getAsUint8Array();
        const categoryMask = result.categoryMask;
        if (!values || !categoryMask) throw new Error("The model returned no category mask.");
        maskCanvas.width = categoryMask.width;
        maskCanvas.height = categoryMask.height;
        const context = maskCanvas.getContext("2d");
        if (!context) throw new Error("Mask preview is unavailable in this browser.");
        const pixels = context.createImageData(categoryMask.width, categoryMask.height);
        for (let i = 0; i < values.length; i += 1) {
          const offset = i * 4;
          pixels.data[offset] = pixels.data[offset + 1] = pixels.data[offset + 2] = 255;
          pixels.data[offset + 3] = values[i] === 1 ? 235 : 0;
        }
        context.putImageData(pixels, 0, 0);
        categoryMask.close();
        result.confidenceMasks?.forEach((item) => item.close());
        const elapsedMs = performance.now() - startedInference;
        if (inferenceCountRef.current === 0) setFirstFrameMs(elapsedMs);
        else setWarmFrameMs(elapsedMs);
      }
      if (mask) {
        if (generationRef.current !== generation) { mask.close(); return; }
        maskCanvas.width = mask.width;
        maskCanvas.height = mask.height;
        maskCanvas.getContext("2d")?.drawImage(mask, 0, 0);
        mask.close();
      }
      if (generationRef.current === generation) setCaptured(true);
      inferenceCountRef.current += 1;
    } catch (caught) {
      if (generationRef.current === generation) setError(explainError(caught));
    } finally {
      if (generationRef.current === generation) setBusy(false);
    }
  };

  const stop = () => {
    clearResources();
    setMode("");
    setColdMs(null);
    setFirstFrameMs(null);
    setWarmFrameMs(null);
  };

  return (
    <section className="camera-probe" aria-label="Camera and person mask preview">
      <div className="camera-probe__preview">
        <video ref={videoRef} muted playsInline aria-label="Local camera preview" className={isSynthetic ? "camera-probe__hidden" : "camera-probe__video"} />
        {isSynthetic && <canvas ref={syntheticViewRef} aria-label="Synthetic local preview" className="camera-probe__video" />}
      </div>
      <div className="camera-probe__actions">
        {!running ? <button type="button" onClick={() => void start()} disabled={busy}>{busy ? "Starting local preview…" : isSynthetic ? "Start synthetic model check" : "Start camera"}</button> : <>
          <button type="button" onClick={() => void capture()} disabled={busy}>{busy ? "Capturing and segmenting…" : "Capture still and make person mask"}</button>
          <button type="button" onClick={stop}>Stop camera and model</button>
        </>}
      </div>
      {mode && <p role="status">Preview active · {mode === "worker" ? "worker" : "main thread"}</p>}
      {coldMs !== null && <p>Model startup: {coldMs.toFixed(0)} ms{firstFrameMs !== null ? ` · first still: ${firstFrameMs.toFixed(1)} ms` : ""}{warmFrameMs !== null ? ` · latest warm still: ${warmFrameMs.toFixed(1)} ms` : ""}</p>}
      {error && <p role="alert">{error}</p>}
      <figure className={`camera-probe__result${captured ? " camera-probe__result--visible" : ""}`}>
        <div className="camera-probe__result-images">
          <canvas ref={stillRef} aria-label="Still captured locally on this device" />
          <canvas ref={maskRef} aria-label="On-device person mask" />
        </div>
        {captured && <figcaption>Still and person mask stay in this page’s memory.</figcaption>}
      </figure>
    </section>
  );
}
