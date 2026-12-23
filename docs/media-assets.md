# Media asset provenance

| Asset | Source, pin and rights |
| --- | --- |
| Home for Christmas | Original backdrop generated for OneFrame with the built-in ImageGen tool. The committed WebP is 1536 × 1024, 204,592 bytes, SHA-256 `1ad67e66ed1d10feb0373543b6e05f2753c6aa2fdb5d6c4af52de767153f7850`. The image depicts an empty studio. |
| Inter Variable and Fraunces Variable | Self-hosted Fontsource npm packages. Both packages include the SIL Open Font License 1.1, distributed with the app under `public/licenses/`. The npm lockfile pins the installed versions and integrity hashes. |
| MediaPipe Selfie Segmenter | Google’s Square Selfie Segmentation float16 model, Apache 2.0 per the model card. The immutable model revision is `051d3732aad8fd018433520029e00ade7463aaea`. The 249,537-byte file has SHA-256 `191ac9529ae506ee0beefa6b2c945a172dab9d07d1e802a290a4e4038226658b`. [Model card](https://storage.googleapis.com/mediapipe-assets/Model%20Card%20MediaPipe%20Selfie%20Segmentation.pdf) · [Pinned distribution](https://huggingface.co/litert-community/MediaPipe-ImageSegmenter-Selfie-Square/resolve/051d3732aad8fd018433520029e00ade7463aaea/selfie_segmenter.tflite) |
| MediaPipe Vision Tasks runtime | Version `1.5.0`, with its Apache 2.0 license under `public/licenses/`. The preparation script copies the matching JS loaders from the npm-locked package and checks SHA-256 for the two official WASM binaries. Browser asset requests use the OneFrame origin. [MediaPipe release](https://github.com/google-ai-edge/mediapipe/releases/tag/v1.5.0) |

| Runtime asset | SHA-256 |
| --- | --- |
| `vision_wasm_internal.wasm` | `fd2a4cce709eee8528a69a573e6c9f43e8a147fe23b11d6ee48a9a3df0bd31ec` |
| `vision_wasm_module_internal.wasm` | `71a465bfdbb82d0add388d187027ceb577cdeb119ca4c76e5bab165ce9071c30` |

## Studio generation prompt

> Photorealistic editorial photography backdrop for OneFrame’s Home for Christmas studio, landscape 3:2 wide-angle straight-on eye-level composition designed to later place two to six people in the foreground. A thoughtful Filipino family living room dressed for Christmas, old warm medium wood, a muted evergreen wall, a small illuminated tree at the far left with warm tiny lights, subtle traditional capiz parol near a right-edge window, no bright center features, plenty of clean quiet middle floor and background for overlaying subjects. Warm amber practical lights and gentle cinematic evening falloff. Understated and welcoming, realistic material textures, warm cream, forest green and brown. The room is empty. No people, no portraits, no readable letters, no logo, no graphics. Deliver a polished realistic photographed set, not a UI mockup.
