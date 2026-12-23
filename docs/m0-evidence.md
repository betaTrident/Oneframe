# M0 verification and open gates

The foundation uses one Vite app, eight static route previews, and a browser-local camera and still-image segmentation probe. Record test results separately from the physical-device and participant gates before marking the milestone complete.

| Roadmap task | Evidence or remaining gate |
| --- | --- |
| OF-001 | OneFrame-specific repository guidance, local Git and the GitHub origin. See the [README](../README.md). |
| OF-002 | Tooling and repeatable checks are under the npm lockfile and GitHub Actions workflow. Record checked commands and CI result below. |
| OF-003 | Eight route sketches and the click-through are available. Two representative participant walkthroughs are pending. [Walkthrough instructions](m0-design.md) |
| OF-004 | Studio, fonts and model/runtime provenance are documented. Inspect production-preview asset response headers and requests. [Asset inventory](media-assets.md) |
| OF-005 | A browser probe and a physical-device checklist are available. Actual iOS Safari and Android Chrome runs over trusted HTTPS are pending. |
| OF-006 | The data flow, threat model and acceptance evidence are documented. Independent reviewer scheduling and pilot participant arrangements are pending. [Privacy and threat model](m0-privacy.md) |

## Verified on 23 December 2026

- Windows with Chrome 159. The production build, typecheck, lint, Vitest and browser tests passed. The npm audit reported zero vulnerabilities at verification time.
- Browser checks exercised all eight direct routes, preview security headers, an initially inactive camera, video-only activation using a simulated camera, local still inference, and stopping the camera track.
- Local HTTPS synthetic runs produced 480 × 360 masks in both module-worker and main-thread modes. One observed run measured 451 ms startup and 74/20 ms first/warm still for the worker, and 3,884 ms startup and 75/17 ms first/warm still for the main-thread fallback. These measurements describe the desktop probe.
- The two HTTPS runs had no cross-origin or non-GET network requests, no local or session storage entries, and no browser exceptions. Desktop 1440 × 900 and narrow 390 × 844 layout previews were inspected. The narrow camera view had no horizontal overflow.
- The local HTTPS test used a test-only certificate exception. Physical-device checks require HTTPS trusted by each phone. No physical Android device was attached over ADB. iPhone Safari and Android Chrome checks, participant walkthroughs, and reviewer scheduling remain open.

## Physical-device run

Use one physical iPhone with Safari and one physical Android phone with Chrome. Use the trusted HTTPS LAN preview or an isolated HTTPS staging origin. Record device and browser versions, HTTPS origin type and pass/fail for each step. Keep any participant images under tester control.

1. Open the landing and camera routes with the device upright. Confirm that the preview fits the screen and that the browser has not requested permission.
2. Start the camera and confirm the selected camera is front-facing, the track count is one video and zero audio, and the preview remains upright. Try landscape and return to portrait. Test denial and successful retry on at least one device.
3. Capture a still and check that the displayed mask has valid dimensions and a visible subject for a normally framed consenting user. Run twice, record cold and warm timing, and exercise main-thread fallback separately if supported. Check that the capture step stays responsive.
4. Observe the network during activation and inference. Require zero photo uploads and zero cross-origin asset requests. Inspect browser storage for media. Stop the camera and navigate away; check that the browser’s camera indicator ends.
5. Run the desktop and narrow-viewport checks at 1440 × 900 and 390 × 844. Record any horizontal overflow or unusable focus state. Browser emulation and synthetic camera checks cover the implementation path and complement the physical-phone runs.
