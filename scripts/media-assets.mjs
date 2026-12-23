import { createHash } from "node:crypto";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const source = resolve(root, "node_modules/@mediapipe/tasks-vision/wasm");
const destination = resolve(root, "public/mediapipe/wasm");
const cache = resolve(root, ".local/mediapipe/wasm");
const artifacts = [
  {
    name: "vision_wasm_internal.wasm",
    url: "https://www.gstatic.com/mediapipe/tasks-vision/1.5.0/vision_wasm_internal.wasm",
    sha256: "fd2a4cce709eee8528a69a573e6c9f43e8a147fe23b11d6ee48a9a3df0bd31ec",
  },
  {
    name: "vision_wasm_module_internal.wasm",
    url: "https://www.gstatic.com/mediapipe/tasks-vision/1.5.0/vision_wasm_module_internal.wasm",
    sha256: "71a465bfdbb82d0add388d187027ceb577cdeb119ca4c76e5bab165ce9071c30",
  },
];

await mkdir(destination, { recursive: true });
for (const name of ["vision_wasm_internal.js", "vision_wasm_module_internal.js"]) {
  await cp(resolve(source, name), resolve(destination, name));
}
for (const artifact of artifacts) {
  const outputPath = resolve(destination, artifact.name);
  let bytes;
  for (const candidate of [resolve(cache, artifact.name), outputPath]) {
    try {
      const candidateBytes = await readFile(candidate);
      if (createHash("sha256").update(candidateBytes).digest("hex") === artifact.sha256) {
        bytes = candidateBytes;
        break;
      }
    } catch { /* Missing cache entries are fetched below. */ }
  }
  if (!bytes) {
    const response = await fetch(artifact.url, { signal: AbortSignal.timeout(240_000) });
    if (!response.ok) throw new Error(`MediaPipe asset fetch failed (${response.status}): ${artifact.url}`);
    bytes = Buffer.from(await response.arrayBuffer());
  }
  const actualHash = createHash("sha256").update(bytes).digest("hex");
  if (actualHash !== artifact.sha256) throw new Error(`MediaPipe asset hash mismatch for ${artifact.name}: ${actualHash}`);
  await writeFile(outputPath, bytes);
}
console.log("Prepared same-origin MediaPipe 1.5.0 runtime files.");
