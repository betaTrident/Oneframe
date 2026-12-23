# OneFrame Development Roadmap

**Status** · M0 foundation implemented locally, device and participant gates open · Version 1.2 · 23 December 2026  
**Project owner** · Kent Bryan Colina  
**Primary source** · [OneFrame Project Blueprint v1.0](OneFrame_Project_Blueprint.md)  
**Planning unit** · Eight hours for the local prototype. Focused developer-days for later milestones.

**Contents** · [One-day delivery](#one-day-delivery-plan) · [Assessment and scope](#project-assessment) · [Architecture](#architectural-recommendations) · [Phases and dependencies](#development-roadmap-overview) · [Quality gates](#testing-and-quality-assurance-strategy) · [Risks](#risk-assessment-and-mitigation) · [Release](#deployment-and-release-strategy) · [Post-launch](#post-launch-improvement-roadmap) · [Definition of done](#definition-of-done)

## Executive summary

OneFrame is a free, account-free virtual photo studio for families, overseas Filipino workers (OFWs), friends and couples separated by distance. Participants pose on their own devices. Each browser captures a still, removes its background locally and shares a transparent cutout after its owner approves it. The host edits the group portrait in a shared Christmas scene. Participants receive the finished image and choose whether to save a copy.

The one-day finish line is a downloadable two-person portrait assembled on one device. The following M1 milestone extends this prototype to local segmentation, a camera workflow and broader device validation. The next milestone proves that two approved participants on separate networks can exchange photos with authenticated peers through relay-only WebRTC. Only then expand to a tested 2–6-person MVP. Public launch depends on independent security review, pilot usability, a verified browser support matrix, an audited data lifecycle and relay spending controls.

Keep the blueprint’s proposed React/Vite and Cloudflare stack. Stills, a host-centered topology and daily aggregate counters give a solo developer a bounded first release. Peer authentication, mobile memory and restrictive networks are the largest uncertainties. Budget **25–42 focused developer-days** for foundation through public launch, plus reviewer scheduling, pilot availability and any redesign needed to clear the gates. The one-day prototype contributes to that schedule.

## One-day delivery plan

**Day-one deliverable** · A working OneFrame portrait prototype for two people. In a single browser, choose two local images, place the people on one festive backdrop, adjust their position and size, and download a JPEG. Provide an example using two clearly labeled synthetic or consented images. The baseline supports transparent PNG cutouts. Local background removal for ordinary photos is a time-limited stretch task. All photo processing and editing stay in browser memory until the user downloads the result.

The eight-hour target assumes one developer, a working Node setup, one backdrop cleared for this demo and access to a phone or narrow desktop viewport for testing. Use React, TypeScript, Vite and Canvas 2D with one screen. Secure invite rooms, transfers between devices, production analytics and public launch stay in M2–M5. The one-day result demonstrates composition and export. It completes part of M0/M1 and leaves the wider portrait proof and multiplayer gates in place.

### Eight-hour schedule

| Elapsed time | Task | Outcome and decision |
| --- | --- | --- |
| 00:00–00:45 | **OF-D01** · Prepare a runnable shell | Resolve the OneFrame repository guidance mismatch, set up the smallest build, and select a cleared or original festive backdrop and two representative cutouts. If a suitable external backdrop is unavailable, use an original Canvas-drawn festive scene. |
| 00:45–02:30 | **OF-D02** · Make one complete portrait | Use two file inputs, decode bounded transparent PNGs, and draw the scene with two fixed starting positions on a 3:2 canvas. Add a JPEG download. By hour 2½, the example and user-selected replacement cutouts should both export. Prioritize this path if time slips. |
| 02:30–04:00 | **OF-D03** · Make it usable | Add labeled position and scale controls, image replacement and reset. Ensure controls work by keyboard or touch. Add clear messages for invalid or oversized files, and keep the last working preview when an input is rejected. |
| 04:00–05:00 | **OF-D04** · Test optional background removal | Attempt local still-image segmentation only after the core portrait and export work on the baseline. Merge it only if ordinary JPEG inputs yield usable cutouts within this window and the original PNG path still works. At hour five, freeze the confirmed input modes. |
| 05:00–07:00 | **OF-D05** · Verify and fix | Run the production build. Test a desktop browser and a physical phone if available, or record narrow-viewport coverage. Verify successful export, keyboard and touch-sized controls, invalid input, replacement, reset, and privacy in the network/storage panels. Fix issues affecting the demo path first. |
| 07:00–08:00 | **OF-D06** · Package the result | Record how to run the prototype and which inputs/devices were verified. Save one example JPEG and rehearse the flow from a fresh load in the production build. Record camera and segmentation status in the demo notes and carry remaining M0/M1 tasks forward. |

### Day-one definition of done

- [ ] The production build starts and a first-time user can create and save a two-person portrait from local cutouts in one session. Both user-supplied inputs can be replaced, repositioned and scaled.
- [ ] The saved JPEG opens with both subjects in the shared scene and the declared output dimensions. Start at 1200 × 800 for the demo and verify the actual file. The M1 production-quality measurement retains the blueprint’s 2400 × 1600 target.
- [ ] Invalid and oversized input produces a readable recovery message. Reset clears the composition’s photo references and allows another successful export. Object URLs are released when their consumers finish.
- [ ] A clean demo run shows zero photo network requests and zero app photo persistence in browser storage. Camera access, accounts and analytics are outside the day-one flow.
- [ ] The handoff includes a runnable build, example output, verified input formats and device results. Describe it as a local portrait prototype. If segmentation misses its time limit, label the file inputs “Transparent PNG cutout” and demonstrate that workflow end to end.


| Area | Assessment | Product implication |
| --- | --- | --- |
| User need | A family wants a keepsake that feels like a single photograph. Guests may arrive through a chat app, use a phone on mobile data or need help with permissions. | Lead with a single invite, short instructions and an obvious next action. Use a group portrait, clear recovery and successful export as the primary tests of product value. |
| Image feasibility | A single camera still, a person mask and template placement are a reasonable starting point. Hair, accessories, shadows, mixed exposures and inconsistent framing can make a technically correct export feel artificial. | Use a waist-up framing guide and a warm, compatible backdrop. Judge photo quality on diverse inputs before building rooms. |
| Multiplayer feasibility | WebSockets can coordinate a small room. WebRTC and TURN handle transport, while membership, consent, peer identity, retries and application-level delivery still need explicit design. | Prove two-device delivery, peer authentication and revocation before adding six-person load. Build a still-photo workflow with bounded bytes per room. |
| Scale and cost | The host holds the working composition and sends one rendition to each guest. Each room actor and at most five host–guest channels isolate most workload by room. TURN traffic and active room duration drive usage. | Impose caps and measure the real cost of a completed portrait. Fit limits to devices and budget while keeping access free. Workload spikes can be handled by a temporary room-creation pause. |
| Maintainability | One TypeScript repo and one deployment keep overhead low. Browser media, room state and peer connections have different lifetimes. | Keep ownership of each lifetime explicit, use shared runtime protocol validation and test the three boundaries separately. |
| Planning baseline | The OneFrame directory contains the blueprint, a skill lock and an `AGENTS.md` whose Next.js guidance names Kr4ftLabs. It has no working application scaffold or Git repository. | Resolve the instruction mismatch during foundation. The blueprint explicitly selects React/Vite for OneFrame. |

### Requirements, defaults and decisions

“Blueprint requirement” means the source sets a binding product or release constraint. “Blueprint default” means the source proposes a starting choice to validate. “Roadmap recommendation” marks a new implementation choice or target that needs recorded evidence.

| Classification | Items |
| --- | --- |
| Blueprint requirements | Free, account-free access. Private invitations and explicit host approval. Camera activation on deliberate user action, local preview and explicit consent to send a cutout. Local still capture, segmentation and composition. Authenticated, encrypted exchange among approved browsers. Room expiry and cleanup. No microphone or cloud photo processing/storage. No browser persistence of media. Daily aggregate usage only, no tracking in private views. Responsive and accessible journeys. Verified public claims and independent review of invite and peer security. |
| Blueprint defaults | React/Vite/TypeScript, MediaPipe, Konva/Canvas, Cloudflare Workers + Durable Objects + TURN, D1 counters. Home for Christmas, waist-up poses, host-centered topology with no host migration, relay-only ICE, 30-minute idle expiry and two-hour maximum, tested 2–6 people, 2400 × 1600 where source quality permits, JPEG with optional PNG. |
| Roadmap recommendations | Separate short feasibility probes from the deliverables of each phase. Freeze capture membership and scope consent to the identified recipients and capture. Use memory-only room state initially, with explicit reset behavior and bounded authorization leases. Make landing measurements first-party unless the proposed provider beacon demonstrably satisfies script and routing requirements. Keep analytics semantics and acceptance targets in decision records. |
| Changes requiring a product decision | A public capacity below six, a reduced supported-device promise, changes to expiry or export target, public use of an external beacon, any persistence of temporary room metadata, or a later change in core privacy behavior. Record rationale, impact, and corresponding blueprint updates before the change ships. Authenticated peer exchange remains a public launch gate. |

### MVP scope and prioritization

| Priority | Scope | Value, effort and sequence |
| --- | --- | --- |
| P0 proof of concept | Camera and a local fixture/file picker, one Home for Christmas backdrop, local person segmentation, 2–3 cutouts, simple auto-placement, position/scale/layers, warmth/brightness, local JPEG export. | Highest product uncertainty. Modest effort to learn on real devices. The prototype file picker is local-only. |
| P0 secure multiplayer | Free entry, host create / guest join, invite share/copy, host approval and removal, studio selection, camera/readiness, scheduled countdown and cancellation, private review and sharing, approved preview, host editor with accessible manual controls and undo/redo, final delivery and download, retakes, temporary reconnection and clean expiry. Test every group size from 2 to 6. | Highest implementation risk. First prove authorization without media, then prove a two-person capture and export. Expand only after the authenticated path works. |
| P0 public readiness | Landing, studio selection, lobby, camera, capture, editor, result and privacy views. Device and accessibility verification, data-lifecycle audit, aggregate analytics, cost and abuse controls, runbook, beta and reviewed release. | Required for a reliable public experience. Start inexpensive accessibility and privacy checks in the first phase. |
| P1 after launch | Paskong Pinoy and other licensed studios, new occasions, portrait aspect ratios, optional greeting text/PNG, print formats, better edges/exposure, wider device support and optional camera-free participation with explicit consent. | Sequence from pilot and aggregate evidence. Some format and template changes are relatively cheap once the engine is stable. |
| Defer indefinitely unless separately scoped | Accounts, profiles, public rooms or galleries, search, subscriptions, cloud photo storage/inference, audio/video conferencing, facial recognition, generated people, large groups, and multi-day server archives. | These change the economics, security model or product intent. A later asynchronous study can evaluate participant-owned files. |

## Architectural recommendations

### Boundaries and stack

```mermaid
flowchart LR
    Site["Static assets and public landing"] --> Guest["Guest browser"]
    Site --> Host["Host browser and compositor"]
    Guest <-->|"WSS and HTTPS control"| Worker["Worker and per-room Durable Object"]
    Host <-->|"WSS and HTTPS control"| Worker
    Worker -->|"Server-issued credentials"| Turn["TURN provider"]
    Guest <-->|"Encrypted consented cutouts and finished JPEG"| Turn
    Turn <--> Host
    Worker -->|"Daily counts only"| Metrics["D1"]
    Host --> HostFile["Host-controlled download"]
    Guest --> GuestFile["Guest-controlled download"]
```

| Layer | Recommendation and rationale |
| --- | --- |
| SPA and UI | React, TypeScript strict mode, Vite, React Router, Tailwind, Radix and Lucide. Load routes by feature. Create small, semantic primitives for status, dialogs, progress and errors. Use Zustand without persistence for serializable transient UI state. Keep live media and connections in feature-owned controllers with explicit disposal. This client-heavy journey needs no initial SSR or framework server. |
| Media and export | Pin a MediaPipe Image Segmenter package, suitable person model and WASM assets. Self-host the exact assets with license and hashes. Evaluate a dedicated worker using the real pinned build. Keep a measured still-image fallback or clear unsupported state if needed. Konva handles interactive layers and a shared render model drives a separate Canvas 2D export. Peak memory and time-to-preview drive sizing. [MediaPipe Image Segmenter](https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter), [MDN canvas export](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob) |
| Application infrastructure | One Worker serves static assets and routes same-origin APIs, with one Durable Object per active room and one D1 counter table. Test request routing so SPA navigation can fall back to HTML and API/WSS routes receive their expected protocol responses. Use one documented D1 migration and Wrangler environment bindings. Leave dedicated admin UI, queues and extra datastores for demonstrated needs. [Workers SPA routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/), [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) |
| Room runtime | Start with standard WebSockets and in-memory state, using a SQLite-backed namespace for free-plan compatibility. Leave its room storage empty. Cloudflare can reset an object and hibernation clears in-memory state. Fail closed and give users a fresh-room path. Reconsider Hibernation only if reset rates or active compute costs justify reviewed minimal metadata, retention and deletion. Never put media in actor storage or socket attachments. [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/), [Durable Objects WebSockets](https://developers.cloudflare.com/durable-objects/best-practices/websockets/), [Durable Object lifecycle](https://developers.cloudflare.com/durable-objects/concepts/durable-object-lifecycle/) |
| Peer transport | Use native data channels in a star: guests send approved cutouts to the host, who sends the shared preview or final portrait to eligible guests. Use relay-only ICE and a short-lived server-issued TURN credential for each admitted participant. Treat signaling authorization, intended-peer authentication and actual transport selection as separate acceptance checks. [MDN data channels](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels), [MDN ICE address privacy](https://developer.mozilla.org/en-US/docs/Web/API/RTCIceCandidate/address), [Cloudflare TURN credentials](https://developers.cloudflare.com/realtime/turn/generate-credentials/) |

### Repository and component ownership

Once foundation starts, retain the blueprint’s single TypeScript repository and its feature boundaries. Keep platform-specific build inputs separate so the client cannot import provider credentials or server-only bindings.

| Location | Responsibility |
| --- | --- |
| `src/pages/` and `src/components/ui/` | Route shells and accessible primitives. Map `/`, `/studios`, `/room`, `/camera`, `/capture`, `/edit`, `/result` and `/privacy` to the blueprint’s views. Keep valid session details out of route URLs after invite intake. |
| `src/features/camera/`, `segmentation/`, `composition/`, `rooms/`, `webrtc/`, `analytics/` | Own actions, data adapters, feature components and cleanup. Camera owns tracks. Segmentation owns model instances and temporary buffers. Composition owns normalized geometry and edit history. Room session owns membership/membership leases. Transport owns channels, transfer queues and partial buffers. |
| `src/workers/`, `src/stores/` | Isolate inference/processing and coordinate transient UI state. Keep Blob/ImageBitmap/track references in the owning service, with explicit revoke/close and abort hooks. Keep client camera/room debug state out of persistence and telemetry. |
| `shared/`, `server/`, `migrations/` | Versioned message unions, runtime schemas and state transition contracts in shared code. Server owns Worker routing, role checks, the room actor, TURN issuance and metrics writes. Migrations own D1 schema. |
| `public/`, `tests/`, `docs/`, `.github/workflows/` | Fingerprinted static assets and licenses, unit/integration/end-to-end tests, decision records and evidence, and CI. Use synthetic CI fixtures and store consented real-device photos under tester control. Keep this roadmap linked if the blueprint later moves to `docs/`. |

Use a common page heading, step status, progress, retry/leave action and status announcer. Give the camera preview, capture review, participant roster, portrait canvas and layer controls separate components. The host editor keeps its layer list and steppers in the DOM and represents undo history as layout/style commands referencing media already in memory. Use normalized coordinates, so mobile and desktop preserve the same output geometry. Validate brand palettes for contrast, use self-hosted licensed fonts, honor reduced motion and preserve visible focus.

### Image pipeline and browser strategy

1. Start with a secure-context capability check. Open video only after a user action with audio disabled. Use a front-facing preference and forgiving resolution constraints. Offer an explicit switch after permission, stop abandoned tracks and handle permission denial, waiting, missing/busy hardware and visibility changes. Wait for nonzero video dimensions and a live frame before capture. Mirror only the preview. Test physically rotated iOS and Android devices and use open-in-browser guidance for chat webviews. [MDN camera API](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
2. Capture a single oriented frame. Lazy-load the pinned model at camera preparation. Infer a person mask at a measured input size, map it back to capture space, crop to transparent bounds and softly refine mask edges. Compare a baseline mask with refined output across varied hair, headwear, glasses, skin tones, busy backgrounds and poor lighting. Ask for a retake when the subject is absent, clipped or ambiguous. Keep effects deterministic and limited to mask, placement, shadows and tonal adjustment.
3. Preview the exact cutout and current recipients before consent. Start with PNG cutouts and evaluate alpha-preserving WebP only if the measured bandwidth savings justify codec/device verification. Re-encode untrusted local fixture images through canvas in the prototype. Admit only bounded supported raster formats. Inspect encoding and dimensions before full decode where the image format permits, then cross-check decoded dimensions. Reject mismatches, excessive pixel counts and malformed payloads.
4. Place people from normalized chest/waist anchors and visible bounds using a versioned studio manifest with tested presets for each group size. Draw the backdrop, ordered person layers, subtle compatible shadows and any licensed foreground. Use the same layout and tonal parameters for preview/export. Offer drag, tap/select and keyboard steppers for position, scale and layer order, plus undo/redo and reset.
5. Render a fresh 3:2 canvas. Target 2400 × 1600 JPEG where source quality and device support permit. Use a declared smaller output if the tested fallback is needed and show actual dimensions before sharing. Validate MIME type, dimensions, orientation, absence of imported device metadata and successful download/Share Sheet behavior per supported device. Handle null Blob, encode error, unavailable download flow and retry from in-memory result. Use same-origin studio assets to keep the canvas exportable. [MDN canvas export](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob)
6. Limit decoded pixels and simultaneous work as well as encoded bytes. A 2400 × 1600 RGBA surface needs about 14.6 MiB before extra canvases, textures and model allocations. Use a downscaled preview, release the raw frame and mask after cutout creation, and cancel work from old captures. Close image bitmaps where available, revoke object URLs after their consumers are done and terminate dedicated processing on teardown. Verify actual fallback behavior for worker/WASM, bitmap decode, mobile memory pressure and background suspension. Use standard Canvas 2D on the main thread as the composition baseline and adopt optional worker rendering only if profiling justifies it.

### Room state, access and delivery

**Control contract.** Keep the Worker APIs for room creation, WSS negotiation, admitted-only TURN credentials and allowlisted metrics. Use the authenticated WSS status flow initially. Use a static guest entry path with a URL fragment, parse it before telemetry or user navigation and remove it from the displayed URL with history replacement. Keep separate high-entropy host and guest capabilities, then exchange them for bounded session authority. Send authorization in an approved HTTPS body or the first WSS message, never in query strings. In a first-message flow, cap unauthenticated sockets, enforce a short deadline, check origin and validate membership before subscribing or forwarding anything. Protect the host authority from guest invitations. Treat fragments as sensitive even though the initial HTTP request excludes them. [MDN URI fragments](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment)

| State or event | Authority and expected behavior |
| --- | --- |
| Created / pending | Room actor creates an expiring room. Pending guests can request admission and receive their own decision. Only the host admits, denies or removes. Server checks schema, role, room state, capacity and rate limits on each transition. Pending members receive no roster details beyond what is needed for the pending view, TURN credentials, peer signaling or image access. |
| Preparing / scheduled | Host sets the studio and schedules only when selected members are admitted, connected and ready. Actor records a capture ID, roster version and deadline. Estimate clock offset and round trip, map to a local monotonic deadline and require acknowledgements before commit. Display accessible countdown status. Missing acknowledgement, background suspension or a stale membership version cancels or fails the attempt visibly. |
| Captured / local review | Each participant can retake or decline. They see the cutout and recipient context on each fresh capture before sending; the guest cutout goes to the host and can appear in the shared portrait preview and final. If membership changes, abort or invalidate the active round. Start a new confirmed roster and obtain fresh consent. Represent a missing capture explicitly, with retry or an explicitly agreed new round for a smaller admitted group of at least two. |
| Composing / finalized | Host edits only consented received cutouts for the current attempt; send a bounded shared composite preview to the consented roster when approved content is ready. Host finalizes once per attempt. Deliver the result to eligible guests individually, expose per-recipient delivery state to the host, and retry within TTL and current membership. Local result views offer download, retake and close. |
| Disconnect / close / expire | A brief interruption can reconnect with jitter and bounded in-memory credentials while the original room and host still exist. Refresh membership and phase before re-establishing any channel. Restart incomplete transfers within the capture deadline. Explicit host exit revokes the room immediately; a lost host receives a short measured recovery window. Refresh or durable actor reset may require a new room. Display a clear new-invite/restart path. |

**Peer authentication.** DTLS protects the channel. The blueprint also requires binding the connection to the intended, admitted browser despite unauthorized substitution via signaling. Before any real participant media is enabled, use a reviewed protocol or library with a trust anchor independent of the signaling data it authenticates. Evaluate a documented peer-verification mechanism, including any participant verification step, with the reviewer and pilot users. Record who trusts which component, how room/role/peer/session context is bound, freshness and reconnect behavior, and what verification failure looks like. Review compromised app delivery and endpoint control as separate trust boundaries and document residual risks. If no suitable design passes review, keep the multiplayer path limited to controlled synthetic evidence and retain the local demo. [IETF WebRTC Security Architecture](https://www.rfc-editor.org/rfc/rfc8827.html)

**Transfer contract.** Start with one ordered reliable channel per pair. Validate a bounded transfer header containing protocol version, transient transfer/capture ID, type, codec, dimensions, byte count and integrity digest. Approve it before allocating a bounded receive buffer. Send binary chunks within negotiated message limits, pause at a buffered high-water mark, resume on the low-threshold notification and bound concurrency. Check framing, total bytes, decoded result and capture identity before displaying or acknowledging delivery. Reject stale or mismatched payloads, time out incomplete data, discard partial buffers on cancel, and make retries idempotent for the same active transfer. The digest checks integrity and is separate from intended-peer authentication. Keep photo bytes and content-derived metadata on the peer channel. [MDN data channels](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels)

**Revocation.** Keep current roster state and a short live-authorization deadline at each sending client. Stop queuing new content on removal, cancellation, expired authorization or loss of verified signaling state. Close affected channels and discard partials. Resume only after fresh authenticated membership. A peer may already have received, buffered or saved bytes before revocation takes effect. Use relay-only ICE throughout, including reconnect, and verify candidate-pair selection on real networks. Temporary TURN credentials and authenticated application channels have independent lifetimes. Closing the room must close the app channels even when relay credentials still have time remaining.

### Data handling, analytics and security

| Data | Handling and cleanup |
| --- | --- |
| Raw frame and person mask | Participant browser memory only, current attempt. Release after producing the cutout or abandoning the attempt. Stop live camera when leaving camera/capture or when it is no longer needed. |
| Cutout, shared preview and final | Approved browsers only, held in memory and sent only over authorized peer channels. Release when superseded or on removal, close or expiry. Users control explicit downloaded copies. Browser cleanup releases app resources on a best-effort basis. |
| Room controls and optional names | Temporary room/browser memory with server-checked idle and hard expiry. Keep names plain text and bounded. A timestamp or alarm used for housekeeping requires explicit review of what the platform persists. Check expiry on every protected actor action, schedule teardown while the room actor is active, and bound peer authorization by the server expiry regardless of socket health. Heartbeats confirm liveness while real room activity renews the idle clock. |
| Operational metadata | Inspect provider HTTP/WSS, relay, platform log, trace, crash and retention settings. Keep full URLs, credentials, names, room history, SDP/ICE, binary data and personal context out of logging. Disable request-level invocation logs, private traces and error exports for the room Worker initially. Use aggregate provider metrics and allowlisted coarse operational statuses. Time-bound any separate abuse-control state, test configuration and document provider metadata. [Cloudflare Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/) |
| Analytics | Persist only UTC date, allowlisted event type and aggregate count in D1. No user-, room-, device- or photo-level durable analytics identifiers. No ad trackers, replay or third-party analytics script in private views. |

Record authoritative counts on successful room create, approval, accepted capture and accepted finalization, with in-memory deduplication per state transition and separate counters for group-size sum and finalization count. Use a first-party allowlisted endpoint for coarse client reports such as segmentation failure and explicit export action after a Blob is ready. Validate ranges, payload shape, membership when applicable and rate limits. Send an event type with a bounded increment, derive the UTC date on the server and upsert atomically. Treat counters as best effort: analytics errors never block capture, finalization or download. Avoid durable retry, raw events and personally identifying query dimensions. Use finalized compositions per period as the completed-portrait proxy. Export actions count deliberate attempts. A completed/created ratio uses totals in a time window, so room creation and finalization may fall in different periods. Use restricted provider-side reporting initially.

**Public visits.** Prefer a first-party landing-only count to satisfy the blueprint’s self-hosted-script policy and keep a beacon out of the private SPA lifecycle. Treat the result as a rough count of landing loads. If Cloudflare Web Analytics is chosen, approve how its script fits the policy and isolate it in a separate public document with a verified navigation boundary. Check initial loads and all SPA transitions for private path, invite and session leakage; provider defaults are insufficient evidence. [Cloudflare Web Analytics overview](https://developers.cloudflare.com/web-analytics/about/)

**Headers and review.** Use HTTPS/WSS, restrictive same-origin API access, explicit origin checks for WebSockets, least-privilege secrets and documented timeouts/rate limits for creation, joins, signaling, credential issuance and bytes. Apply CSP suited to the pinned scripts, model, worker and WASM using the smallest tested scope, `Referrer-Policy: no-referrer`, `Permissions-Policy` for same-origin camera with microphone disabled, and framing protections. Ensure API and sensitive responses have suitable no-store behavior. Audit security/privacy configuration at both static and Worker response paths. Test browser history and clipboard behavior, so invite sharing is deliberate. Before launch, review privacy copy, participant saving and redistribution, parent/guardian participation, provider metadata and relevant obligations with an appropriate reviewer. Avoid audited-security or absolute anonymity claims without evidence.

## Development roadmap overview

Phase IDs preserve the blueprint’s milestone sequence. A checklist item has one stable `OF-NNN` ID. Keep the parent ID if implementation issues are split. Use the one-day delivery plan first and carry its work into M0/M1. Each milestone closes after its exit gate is demonstrated and recorded. The same developer can do implementation and self-checks; schedule the independent security reviewer and real-device participants at foundation.

| Phase | Deliverable and exit gate | Dependencies | Difficulty | Focused developer-days |
| --- | --- | --- | --- | --- |
| M0 Foundation | Reproducible builds, tested on-device feasibility and agreed release risks | Blueprint | Low–medium | 1–2 |
| M1 Portrait proof | Convincing, fully local 2–3-person JPEG on priority devices | M0 | Medium–high | 3–5 |
| M2 Private rooms | Two browsers with correct role, membership, expiry and reset behavior | M0; implementation after M1 | Medium | 3–5 |
| M3 Secure exchange | Authenticated two-person capture, share and export across distinct networks | M1 + M2 | High and uncertain | 7–12 |
| M4 Integrated MVP | Supported 2–6-person workflow with meaningful recovery and aggregate metrics | M3 | Medium–high | 5–8 |
| M5 Beta and production | Reviewed release, tested rollback, published support and sustainable operations | M4 + external reviews | High | 6–10 |
| M6 Stabilize and improve | Measured improvements on prioritized issues | M5 | Variable | 3–5 for first stabilization cycle |

**Critical path** · M0 → M1 → M2 → M3 → M4 → M5. The M2 protocol can be sketched during M1. Asset verification, benchmark planning and reviewer scheduling can start early. M3 has the greatest schedule uncertainty. A failing gate creates a focused follow-up and rerun with the same fixtures. Higher effort estimates than the blueprint’s prototype estimates reflect browser validation, the peer-security spike, real-network retries and operational rehearsals. They assume a usable reviewed peer-authentication option, accessible test devices and a bounded scope.

### M0 · Foundation and feasibility

**Implementation evidence** · The source foundation and simulated browser path are in place. See the [M0 evidence and remaining gates](docs/m0-evidence.md).

**Objective and scope.** Establish an executable development baseline, a clear milestone boundary and evidence that a camera frame can reach the selected local segmentation runtime on priority phones. Use a minimal responsive shell and static studio.

**Technical approach and dependencies.** Use the blueprint’s TypeScript/Vite stack and local or temporary HTTPS for physical devices. The blueprint is the only prerequisite. Model feasibility during this phase can use synthetic inputs or locally captured consenting subjects.

- [x] **OF-001** Resolve the workspace guidance mismatch before scaffolding. Establish the OneFrame Git repository and link the blueprint and roadmap from a short project README. Record current scope, decision owner and the distinction between local demo, beta and public MVP.
- [x] **OF-002** Scaffold the Vite/React TypeScript app, strict typecheck, lint, Vitest, Playwright and PR checks using a locked runtime and dependency install. Add the base route shell and document clean setup and physical-device HTTPS startup.
- [ ] **OF-003** Sketch all eight screens for mobile and desktop. Walk through invite, camera permission and consent using the sketches with at least two representative users, including one less technical participant. Record confusing actions and update the flow. Define brand tokens and the minimal accessible button, status and dialog primitives.
- [x] **OF-004** Inventory Home for Christmas, fonts, model and WASM license/redistribution requirements. Pin the chosen model/runtime, record its hash and load the asset same-origin under staging-like CSP. Record source URL, versions, size, license and intended use.
- [ ] **OF-005** Run a camera and inference probe on physical iOS Safari and Android Chrome using HTTPS. Check user activation, front-facing capture, portrait orientation, zero audio tracks and feature detection. Compare worker startup and one compatible fallback path; capture cold/warm timing and failure modes.
- [ ] **OF-006** Draft the threat model and data-flow matrix. Book the independent reviewer, list peer-authentication candidates and define what evidence counts. Record proposed thresholds, test devices/network profiles, pilot participation and capture fixture consent.

**Deliverables and acceptance.** A clean setup runs build and test commands; CI checks repeat. One same-origin studio loads and an HTTPS phone session produces a local mask or a documented device blocker. One physical iOS and one Android test record show the camera pre- and post-activation behavior. The threat model, source inventory, design flows and open decisions are discoverable.

**Testing and risks.** Do clean-install, static route and no-camera-on-load smoke checks. Inspect requests and audio/video tracks during the probe. A blocked model/worker path pauses M1 until a pinned compatible option or an explicit support decision is recorded. An unlicensed asset is replaced with a licensed fixture before it becomes distributable. **Effort** · 1–2 days, low–medium.

### M1 · Local portrait-engine proof of concept

**Objective and scope.** Produce a believable, editable group portrait on a real phone from separately captured images. Complete the entire photo pipeline locally using one studio, 2–3 people and JPEG export.

**Technical approach and dependencies.** Requires M0’s camera/runtime probe and asset license evidence. Use a local file picker for synthetic or consented fixtures, a still-image segmentation worker where viable and Canvas/Konva for the editor.

- [ ] **OF-101** Build camera preview and still capture with framing instructions, rotation/mirror verification, device switch and explicit permission recovery. Add a local-only fixture picker behind the prototype route.
- [ ] **OF-102** Implement local mask generation, confidence/quality cues, mask mapping, light edge cleanup, transparent crop and a cutout review with retake. Measure cold/warm inference and processing memory on priority phones.
- [ ] **OF-103** Implement versioned Home for Christmas assets, 2–3-person placement, layer selection, drag and keyboard controls, scale, ordering, basic brightness/warmth and reset. Keep coordinates independent of viewport.
- [ ] **OF-104** Produce a JPEG from the same composition model, show actual dimensions and verify orientation. Make a deliberate local download and release temporary frames, URLs and canvas resources after use.
- [ ] **OF-105** Execute the product-quality, performance and privacy checks below, including at least five consecutive capture/retake cycles on each priority phone. Record fixtures, device results, representative outputs kept under tester control and the proceed-or-iterate decision.

**Deliverables and acceptance.** Demonstrate both two- and three-person poses with automatic placement, one manual adjustment and a locally saved JPEG. With appropriate sources, validate 2400 × 1600 output. Both priority phones complete the warm path without a crash or input lockup under the agreed timing budget. Outputs pass the portrait rubric. Network and storage inspection show zero photo, cutout or mask requests and zero photo persistence.

**Testing and risks.** Unit-test crop, coordinate mapping, transform history and bounded dimensions. Compare varied fixtures and portrait orientations on real devices. Work on framing and assets first if portraits look unnatural. If memory or inference stalls dominate, measure smaller buffers, one-at-a-time work and a compatible model/runtime before adding features. **Effort** · 3–5 days, medium–high.

### M2 · Private room control plane

**Objective and scope.** Prove private room creation, correct membership and server-checked role transitions using control messages on two separate browsers.

**Technical approach and dependencies.** Requires M0. Prepare the protocol separately, then build the room after the M1 gate. Use the Worker, an in-memory room actor, WSS and shared runtime schemas. A staging deployment must mirror relevant routing and header behavior.

- [ ] **OF-201** Configure static SPA routing and isolated local/staging Worker bindings. Verify real HTTPS/WSS, no-store responses and proper API errors for invalid routes and requests.
- [ ] **OF-202** Define and implement versioned schemas, room transition table, separate host and guest capabilities, bounded connection authorization, role assertions and deadlines. Add idle/hard expiry, bounded pending slots, explicit close and fresh-room paths after actor reset.
- [ ] **OF-203** Build invite copy/share and generic join entry. Parse/clear the fragment, support an optional display name as text, and implement host approval/deny/removal and accurate pending/connected UI. Use the selected Home for Christmas manifest version.
- [ ] **OF-204** Block unauthorized forwarding, invalid roles/states and over-limit actions. Add recent-event idempotency in memory and tunable admission, WSS and room-creation limits. Implement temporary reconnect with current membership check and bounded backoff.
- [ ] **OF-205** Exercise create/join/approve/remove/close, invalid and expired invitations, server-authoritative expiry, resuming after interruption and forced actor reset. Record private request/log/storage inspection and rejected action outcomes.

**Deliverables and acceptance.** A host creates, copies and shares an invite. A pending guest reaches only the pending flow, sees admission after approval, and loses future privileges after removal. Unauthorized cases in the role matrix fail closed. Fast-clock tests prove both expiry policies; a staging disconnect/reset demonstrates restart. No photo payload or endpoint exists in this phase.

**Testing and risks.** Test validation and actor transitions independently from browser routing. Run a staging WSS test for fragment redaction, admission races, duplicate events and capacity. Runtime resets and mobile reconnect are expected; demonstrate clear recovery before adding image transfer. **Effort** · 3–5 days, medium.

### M3 · Authenticated photo exchange and coordinated capture

**Objective and scope.** Prove a two-person portrait exchange across separate networks with verified peer identity, relay-only transport, explicit consent and a repeatable fail-closed path.

**Technical approach and dependencies.** Requires M1 and M2. Run an early staging transport probe with synthetic data only. Review the intended-peer binding approach before enabling media. Test timing, reliability and per-transfer budgets on disclosed network profiles.

- [ ] **OF-301** Compare reviewed peer-authentication options against the threat model. Demonstrate intended-peer confirmation and rejection of invalid peer bindings with the chosen library/protocol in the synthetic probe. Review the trust anchor, reconnect, usability and residual boundaries with the reviewer. Record design approval or the blocker.
- [ ] **OF-302** Issue expiring TURN credentials through an admitted-only Worker endpoint. Open the room-authorized host–guest data channel with relay-only ICE. Confirm actual nominated relay candidates on home Wi-Fi, mobile data and at least one restrictive tested network configuration. Measure credential refresh/expiry and reconnect behavior.
- [ ] **OF-303** Implement versioned bounded transfer framing, acknowledgement, channel backpressure, total/decoded bounds, timeouts and cancellation. Measure PNG byte sizes, encoding, preview packet sizes and relay overhead before deciding whether to add WebP.
- [ ] **OF-304** Implement readiness, clock sampling, a scheduled deadline tied to the capture ID and roster version, acknowledgements and cancel/missed-capture states. Test local scheduling without publishing a frame-perfect sync promise.
- [ ] **OF-305** Add local preview consent, retake and decline. Permit only the consented current cutout to enter the queue. Compose the host view, send a bounded approved preview and deliver the finalized JPEG to the approved guest with per-recipient acknowledgement and deliberate download.
- [ ] **OF-306** Exercise different physical networks, lost host, slow transfers, removal during transfer, invalid or expired membership, stale roster and reconnect. Confirm both browsers clear affected queues, accept only validated results and stop sharing when control authority is stale.

**Deliverables and acceptance.** Two people on different networks can enter, capture, consent, share, compose and download. Signoff on the peer-authentication design is recorded. Data channels selected for tests are relayed. Pending, removed, stale-identity and unverified peers cannot receive newly queued photo data. Decline and missed capture cannot produce a silently incomplete result. WSS and API inspection shows zero image bytes, and a mid-transfer failure moves to a recoverable or closed state.

**Testing and risks.** Run schema/transfer tests with synthetic bounded and malformed samples; Playwright for consent and state; physical iOS/Android tests for TURN and download. If a restrictive network has no viable relay path, capture the support limit and provide a retry or network-switch path. Keep real photo sharing disabled if intended-peer verification is unresolved. Re-estimate if the chosen authentication design requires a new guest-verification flow. **Effort** · 7–12 days, high.

### M4 · Integrated 2–6-person MVP

**Objective and scope.** Deliver the complete journey for the planned capacity, with a usable portrait editor, understandable mobile recovery and measured product signals.

**Technical approach and dependencies.** Requires M3 approval and evidence. Reuse the established path for additional guests, schedule bounded send/decode work and use consented previews under the same policy as the final. Use strongly typed D1 counter event definitions and keep reporting first-party initially.

- [ ] **OF-401** Finish landing, studio, lobby, camera, capture, editor, result and privacy routes and guarded transitions. Add the mobile open-in-browser and expired/restart flows, clear progress for inference, transfer and export, and distinct guidance for absent/denied cameras.
- [ ] **OF-402** Add presets for groups of 2–6, predictable edit selection, undo/redo, keyboard equivalents and responsive controls. Verify preview and final share the same people, layout and tone. Evaluate placement and transfer at all supported capacities.
- [ ] **OF-403** Implement final-delivery status and bounded retry for each eligible guest. Add teardown for tracks, workers, bitmaps, URLs, channels, sockets, timers, frame/mask/cutout and transfer buffers on the relevant transitions. Handle retake, visibility suspension, navigation and refresh.
- [ ] **OF-404** Migrate the D1 aggregate schema. Implement creation, approval, capture, finalization, group size, export actions and coarse failures. Configure landing measurement and verify that metrics cannot join records on private room data or block the photo flow.
- [ ] **OF-405** Test 2–6 groups, including one six-person physical-device session with a baseline phone hosting, and one with mobile-data/restricted-network guests. Check 320 px viewport, rotation, keyboard-only operation, two screen-reader environments, reduced motion, touch target sizing and errors. Apply the portrait and reliability targets.
- [ ] **OF-406** Run at least three moderated, different-household sessions outside the development setup using the end-to-end workflow. Include a less technical participant. Fix blockers and update the support list, consent copy and operator notes.

**Deliverables and acceptance.** Every planned capacity succeeds on the supported matrix. Host and guest roles have next actions on all eight views; photo review clearly identifies who receives content. The authorized final portrait can be downloaded by each approved participant with the same dimensions/content. Teardown, browser/accessibility results and aggregate-only D1 rows are captured in the evidence log. A cap below six requires an explicit scope decision before public use.

**Testing and risks.** Automate multicontext journeys and simulated reconnect, then verify six real devices, mobile Safari saving and browser suspension manually. If a device stalls, measure decoded pixel/transfer concurrency costs before changing limits. If a participant fails, distinguish retry, an acknowledged smaller roster or room closure. **Effort** · 5–8 days, medium–high.

### M5 · Private beta, release readiness and deployment

**Objective and scope.** Verify OneFrame is safe, usable, affordable and operable on the exact release candidate. Roll out through HTTPS staging, an invitation-limited pilot and production after signoff.

**Technical approach and dependencies.** Requires M4 and independent security, content/license and applicable privacy review. Use isolated environment bindings, a production-like staging domain, versioned assets, small deploy batches and rehearsed rollback.

- [ ] **OF-501** Complete independent invite/peer security review and resolve blockers. Re-audit frontend bundles, static and API headers, dependency/model pins, secrets, roles, origin checks, expiry, abuse limits and verified transport/consent gates on the release candidate.
- [ ] **OF-502** Inspect the full data lifecycle on release-candidate staging. Observe network, filesystem-facing endpoints, storage, cached resources, analytics, server and provider logs and crash/trace configuration. Verify zero persisted photos, personal product analytics or forbidden logs. Confirm final privacy copy, model and asset redistribution, project name/domain and applicable obligations with appropriate reviewers.
- [ ] **OF-503** Run the supported browser, capacity, network impairment, memory, quality and accessibility matrix. Capture evidence with synthetic or controlled consented inputs and publish actual supported browsers and known limitations.
- [ ] **OF-504** Set a budget owner, verify provider terms and quota/alert settings, measure relay overhead and rehearse room-creation pause, credential rotation, relay outage messaging, deployment drain, failed D1 write and rollback.
- [ ] **OF-505** Run a small invitation-limited beta with at least ten eligible group attempts, including a six-person run and at least two independent network mixes. Record aborted or excluded attempts and why. Triage and retest blockers on the intended release version.
- [ ] **OF-506** Approve the go/no-go record as owner with reviewer evidence. Deploy the tested commit, smoke-test create/join/consent/export/close on two physical devices, confirm metrics and alerts, and open production gradually using the verified room limits. Monitor first-day signals and pause if a rollback trigger occurs.

**Deliverables and acceptance.** Release evidence, support statement, privacy page, budget and incident runbook are complete. No open correctness blocker or known security/privacy issue that could expose a participant or image. Agreed pilot and performance gates pass. Independent review covers peer binding, capabilities and revocation. Production smoke and a staging rollback rehearsal are recorded, and the team can pause new rooms without requiring users to pay or register.

**Testing and risks.** Cover the test matrix below and rerun changed privacy and media paths after fixes. If a holiday date arrives first, publish only an accurately described, gated demo if it is ready. Platform resets, relay quota and provider setting drift are operational scenarios to rehearse. **Effort** · 6–10 days, high, plus external scheduling and pilot time.

### M6 · Stabilization and evidence-led improvements

**Objective and scope.** Make the live experience more reliable and choose expansion based on aggregate outcomes and voluntary qualitative feedback.

**Technical approach and dependencies.** Requires the M5 production gate. Use existing aggregate/provider metrics and repeat representative manual sessions. Carry forward the consent, account-free, privacy and architecture gates on every change.

- [ ] **OF-601** During the first week, review aggregate capture/finalization/export proxies, coarse failure counts, relay usage and support feedback daily. Reconcile cost against measured session traffic and record which bottleneck to fix first.
- [ ] **OF-602** Fix highest-impact reliability and accessibility issues. Re-run documented device, privacy and network checks for changed paths, and update the support/cost runbook.
- [ ] **OF-603** Use the post-launch queue below to choose one incremental improvement. Write a bounded acceptance test and report the resulting evidence before increasing capacity, changing retention or adding a new data flow.

**Deliverables and acceptance.** A first-week evidence summary links production metrics to documented limitations, fixes, any incidents and a prioritized next decision. Each subsequent update clears the regression and privacy gates.

**Testing and risks.** Re-run real-device and privacy checks when primitives or models change. Combine sparse aggregate data with voluntary feedback and repeated measurements before expanding scope. **Effort** · 3–5 days for initial stabilization, then estimate individual improvements.

### Requirement-to-milestone mapping

| Blueprint ID | Implementation and evidence |
| --- | --- |
| FR-01, FR-02, FR-03 | M2 · OF-202–OF-205 · Host and guest roles, approval, invitation, studio selection and pending/removed controls. |
| FR-04, FR-05 | M0/M1 · OF-005, OF-101–OF-105 · Intentional camera access, still segmentation and absence of photo requests. |
| FR-06, FR-07, FR-08 | M3 · OF-301–OF-306 · Scheduled capture and failure path, reviewed consent and authenticated relayed delivery. |
| FR-09, FR-10 | M1/M3/M4 · OF-103–OF-105, OF-305, OF-402–OF-405 · Editable layouts, automatic placement, downloads and retake. |
| FR-11, FR-13 | M2/M3/M4 · OF-202, OF-204–OF-205, OF-306, OF-403 · Server expiry, local resource release and reconnect or restart. |
| FR-12 | M4/M5 · OF-404, OF-502 · Daily aggregate persistence and a verified full data lifecycle. |
| FR-14, FR-15 | M6+ · OF-603 · Prioritized expansion with a fresh quality, device and privacy check. |

## Testing and quality assurance strategy

Automate checks that are repeatable and use physical devices for camera, WebRTC, memory pressure and downloads. Treat a release candidate’s commit, dependency lock, model hash, browser/OS versions, device model, network profile, fixture set and outcome as one evidence record. Record aggregates and findings in release notes or internal QA evidence. Store test photos only under agreed tester control.

| Layer | Coverage and evidence |
| --- | --- |
| Unit · Vitest | Mask coordinate mapping, crop bounds, canvas sizing, layout/undo, event/type schemas, permissions/state transitions, TTL boundaries, capture timing under a fake clock, message validation, transfer reassembly/limits and metric definitions. Keep model accuracy tests on a separate fixture set. |
| Integration · Worker and browser harness | Worker routing, role and origin checks, WSS admission, rate limits, temporary credential issuance, room resets/expiry, aggregate D1 upserts, duplicate/invalid events, canceled/stale transfers, replayed application events, and complete teardown. Use short synthetic TTLs in tests and validate configured production values. |
| Browser journeys · Playwright | Simulate two browser contexts, explicit camera and share actions, host approvals, guest denial and removal, role-gated edits, missing capture, restart after loss, retries, keyboard editor, and export. Run representative Chromium, Firefox and WebKit jobs. Browser mocks cover predictable flows; versioned staging evidence covers browser APIs and network behavior on real devices. |
| Physical devices and networks | Test current and lowest intended supported versions of iOS Safari and Android Chrome on actual phones, including one lower-resource phone as host. Test desktop Chrome/Edge, Firefox and macOS Safari before claiming support. Cover invite from a chat webview, front/rear camera, orientation, background/resume, permissions, data-channel delivery and save UX. Use home Wi-Fi to mobile data, restrictive relay connectivity and a repeatable impairment profile. |
| Accessibility | Target WCAG 2.2 AA for the supported journey, with 44 CSS px touch targets where practical as the blueprint requests. Use automated axe checks plus keyboard-only and manual screen reader tests (for example, VoiceOver on iOS and NVDA on Windows). Check focus after transitions/dialogs, labels, touch/drag alternatives, contrast, zoom, 320 CSS px reflow, reduced motion and nonvisual countdown/transfer progress. [WCAG 2.2](https://www.w3.org/TR/WCAG22/) |
| Privacy and security | With synthetic tokens and images, verify zero raw/cutout/final photo data in HTTP/WSS, app/server stores, logs, analytics, crash settings or service-worker caches. Inspect origin, authenticated peer verification, pending/removed/expired behaviors and relay candidate selection. Verify logs omit room secrets, names and SDP/ICE. Independently review trust boundaries and consent/revocation. |
| Visual quality and performance | Measure the still-to-cutout and encode paths, first model load, accepted portrait exports and retained resources over repeated retakes. Compare preview with exported compositions for each group size. Use known decodes for orientation, alpha, dimensions and metadata, plus independent visual scoring for naturalness and identity preservation. |
| Release and operations | CI verifies the bundle and tests on a clean environment. Staging verifies headers, secrets/bindings, asset versions, isolation, budget/rate controls, provider errors, presence/reconnection, deploy disruption and rollback. Production smoke uses synthetic or consenting testers on the deployed version. |

### Starting acceptance targets

These provisional engineering targets guide spike measurements and beta acceptance. Record real device names and network conditions at M0, calibrate at M1/M3, and approve the final values before beta. If a target changes, record the measurements, user impact and resulting support statement.

| Area | Proposed target and measurement |
| --- | --- |
| Portrait quality | Prepare at least 12 still fixtures plus 2–6-person layouts across lighting, backgrounds, hair, glasses, headwear and skin tones. Two reviewers score recognizable appearance, preservation of face and hair, plausible relative size and edge/lighting consistency. Require at least 10 of 12 fixtures accepted by both reviewers, and appropriate recapture guidance for failures. Demonstrate an acceptable output at every planned group size. |
| Mobile work | On the baseline iOS and Android phones, time 10 warm captures per phone with pinned assets and record median and worst observed time. Aim for at least 9/10 capture-to-review attempts within 5 seconds, including mask and encode, and at least 9/10 M4 host exports within 5 seconds. Measure cold-model bytes/load time separately. Complete five consecutive retakes with released resource handles, a responsive UI and no crash or unrecoverable state. |
| Group capture | Start with a visible 5-second countdown after participants are ready, allow a longer measured lead time when needed and require acknowledgement before committing. For 10 two-device attempts on the normal profile, aim for at least 9 paired local captures within 500 ms of one another as estimated by controlled test instrumentation. Inject background suspension, lost readiness and increased delay. Each must result in clear cancellation, missed capture or a recoverable retake. |
| Transport and envelope | As trial limits, use at most five guest peers, 16 KiB total messages for image chunks including framing or the smaller negotiated limit, 2 MiB per cutout, 3 MiB per JPEG, and declared decoded pixel limits (initial trial 1.5 MP per cutout and 3.84 MP per final). Start with two concurrent uploads or sends at the host. Validate representative file sizes and still quality before adopting caps; transparently downsize with user review if needed. |
| Recovery and expiry | Trial an approximately 20-second reconnect window and a 10-second stale-authorization deadline. Server-driven test times enforce 30-minute idle and two-hour maximum independently of client clocks, including while P2P remains open. Measure WSS stability and tune; revoked or expired sessions always fail closed. |
| Reliability | Run 10 eligible beta attempts across the declared matrix. Target at least 9 successful finalized-and-available-for-download outcomes without moderator intervention. Confirm deliberate download in at least one test per supported browser family. Record excluded attempts, causes and support changes separately. Under reproducible impairment (for example, 300 ms round trip, 2% packet loss and constrained upload), require completion or a clear, bounded retry/leave path. |
| Privacy and access | Run the full allowed/denied matrix per connection/session stage. Require zero app-held photo persistence, zero photo payloads in app HTTP/WSS, zero forbidden log/analytics fields and zero private-view beacon calls. Exercise simultaneous approval/removal, expiry and late data on real and simulated sessions. |
| Release quality | Require zero unresolved launch blockers across access, consent, privacy, security, still capture/export and core accessibility. Record a signed go/no-go decision, actual supported versions, and accepted nonblocking limitations. |

### Failure and recovery cases

| Failure | Expected experience and enforcement |
| --- | --- |
| Camera denied, ignored, busy or absent | Explain the permission/site setting or hardware step; allow retry, leave and open in a supported browser. A pending permission prompt never marks a user ready. Stop a stream that resolves after leaving. Keep the local file picker in the prototype until camera-free multiplayer has its own consent flow. |
| Mask fails, subject clipped, unsupported codec/worker or low memory | Preserve the navigation flow and explain retake in better framing/light. Clear preceding work and attempt only the tested smaller compatible path. Offer explicit browser/device guidance when the path cannot run. |
| Guest declines, loses readiness or misses the deadline | Keep outcome visible to the host. Allow retake or a newly confirmed roster of at least two. Old capture data is discarded or invalidated. |
| Invite expired, host lost or stale tab resumed | Present request-new-invite or recreate-room action. Verify membership before restoring controls, and close or reset channels with stale authority. Show state derived from the current actor, with no promise of recovering a refreshed local portrait. |
| TURN failure, credential expiry or stalled transfer | Retry within bounds with current admission and freshly authorized credentials if required. Show connectivity guidance. Stop when peer verification or control authorization fails; offer a clear restart path. |
| Save flow unsupported or export failed | Explain the device’s verified save/share action, show the actual format and dimensions, and let the user retry from the current in-memory result while the room is valid. Release resources on closure. |
| Metrics/database unavailable | Keep the photo flow available and drop the failed aggregate write. Use coarse infrastructure monitoring, with no queued user-level telemetry. |

### Working decisions to close before public release

| Decision | Owner and evidence | Due |
| --- | --- | --- |
| Model/runtime and compatible path | Developer compares local quality, bundle size, warm latency, peak resource use and asset rights. | M1 |
| Intended-peer mechanism and user verification UX | Developer and independent reviewer approve the trust model and test results; representative guests can complete verification. | M3 design and M5 release signoff |
| Transfer codec, caps and restrictive network support | Developer measures output/user quality, actual ICE path, retries and TURN usage. | M3, recheck M4 |
| Capacity, room lifetimes, export fallback and support matrix | Product owner approves measured device and beta outcomes, with limits documented in the product. | M4, confirm M5 |
| Public landing measurement and privacy disclosure | Owner and privacy reviewer verify the chosen implementation and infrastructure retention before making claims. | M5 |
| Beta availability, spend and abuse tolerance | Owner sets sustainable monthly limits, alert and pause thresholds, and rehearsal criteria. | M5 |

## Risk assessment and mitigation

| Risk | Likelihood / impact | Trigger | Response |
| --- | --- | --- | --- |
| Low-quality portrait or uneven results | High / high | Rubric failures or visible subject loss | Improve framing guidance/backdrop, compare licensed models and simplify to waist-up presets. Delay networking work while the local proof fails. |
| Browser memory, heat or suspension | High / high | Retake loop grows resource usage, devices reload, or capture fails in background | Bound decoded pixels/copies, release after each stage, delay next transfer until buffers clear and use a measured fallback or narrower support after a decision. |
| Intended-peer verification complexity | Medium / high | Review fails, intended-peer test fails, or guests cannot complete verification | Pause real photo exchange. Change the reviewed implementation or verification UX, update estimates, and rerun the gate. |
| Restrictive network or relay outage | Medium / high | Mobile data or TCP/TLS-only test cannot establish a relay path | Test zones/ports supported by the provider and target devices, publish support limits, cap retries and provide network-switch guidance or temporary pause. |
| TURN and actor usage spikes | Medium / high | Pilot measurements exceed forecast or budgets approach alert threshold | Reduce preview/transfer bytes within quality targets, enforce caps and expiry, verify alert latency and pause new rooms if needed. |
| Ephemeral state loss during deploy or host refresh | Medium / medium | Staging deploy or device restart breaks a room | Drain active rooms where feasible, keep version compatibility and rehearse fresh-room copy. Consider minimal reviewed state only after repeated impact. |
| Logging and analytics reveal private context | Medium / high | Unexpected URL, name, identifier, payload or provider trace setting | Disable the affected path promptly, inspect affected data boundaries, remediate, and require new evidence before re-enabling. |
| Recipients redistribute images | Medium / high | Test users misunderstand who can save | Show recipients before consent and explain that already shared images can be saved by intended recipients. Remove future access promptly. |
| Asset rights, brand or privacy obligations | Medium / high | Missing redistribution documentation or review finding | Substitute licensed assets or route the decision to the owner and appropriate reviewer. Clear the items before public release. |
| Incomplete pilot or seasonal deadline | High / medium | Review/devices unavailable or a launch gate remains open | Narrow the event milestone to a tested local demo. Schedule public release after evidence is complete. |

## Deployment and release strategy

1. **Local and CI.** Use locked dependency installation and documented Node/tool versions. On pull requests run lint, typecheck, Vitest, Worker integration tests, production build and essential Playwright smokes. Run broader browser coverage on release candidates. Audit dependency changes and model hashes, scan for secrets and keep CI traces and screenshots synthetic or redacted.
2. **Staging.** Create isolated HTTPS, Worker/DO, D1 and TURN bindings with separate provider credentials. Restrict beta access through the operator’s distribution controls. Apply the D1 migration, verify no-store/API routes and headers, run synthetic smoke tests and repeat real-device photo and network paths with consent. Record resource and provider behavior on the exact candidate.
3. **Budget and release controls.** Confirm billed TURN scope and quotas in the actual account. Cloudflare documents outbound TURN-to-client bytes including overhead, `$0.05/GB`, and a `1,000 GB` free tier. Verify eligibility and limits again near launch. Measure bytes from provider aggregates during controlled test windows. For a six-person planning example, five 1 MiB cutouts plus five 2 MiB final deliveries total 15 MiB application payload in the delivery direction. A 25% provisional allowance yields about 19 MiB before separately budgeting previews, retakes, retries, and abandoned attempts. Model peak and typical usage using all room attempts; compute actual spend per completed portrait from aggregate charges and finalized compositions. Include active actor duration, Worker requests, D1 and domain costs. Standard sockets keep room actors billable while connected. At approximately 0.125 GB per active actor, a 30-minute room consumes about 225 GB-s. The documented free limit of 13,000 GB-s per day would cover about 57 such rooms if they were the only duration usage. Validate observed durations and actual quota. Use a capped beta, then choose paid capacity or a separately reviewed hibernation design if needed. Set owner-approved monthly spending and actionable alert thresholds, and rehearse pausing new rooms. [Cloudflare TURN FAQ](https://developers.cloudflare.com/realtime/turn/faq/), [Durable Objects pricing](https://developers.cloudflare.com/durable-objects/platform/pricing/), [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/)
4. **Promote and observe.** From a reviewed commit, apply backward-compatible migrations and deploy a versioned Worker plus matching static assets. Record binding/environment values by name, smoke tests, previous good version and rollback operator. Keep protocol/asset versions compatible with surviving sessions; if a change is incompatible, pause room creation and drain before rollout. Actor restarts can terminate in-memory sessions. Confirm photo handling, support copy, basic functionality and budget alerting on production immediately after deploy. [Durable Object code updates](https://developers.cloudflare.com/durable-objects/deployments/durable-objects-code-updates/)
5. **Rollback and incident handling.** If a privacy/control failure arises, pause new rooms and shut down affected exchange. Rotate/revoke provider credentials as appropriate and route privacy response to the owner and reviewer. For broken capture or download, sustained relay errors or spend threshold breaches, pause or roll back to the last verified Worker/assets with compatible D1 schema. If session state is incompatible or lost, surface the new-room path. Record timestamps, deployment version, coarse symptoms, impact and remediation. Repeat production smoke and the affected gate before reopening.

## Post-launch improvement roadmap

| Order | Candidate | Evidence to start | Release gate |
| --- | --- | --- | --- |
| 1 | Camera permission recovery, accessibility, reconnection and transfer reliability | Support feedback or repeated aggregate error categories | Repeat the relevant real-device cases and demonstrate recovery with the same privacy and security properties. |
| 2 | Better edge handling, tone and lower-resource devices | Repeated fixture failures, slower cold/warm timing or memory resets | Model and asset rights verified; improve the fixture rubric and baseline phone timings or support documented device profiles. |
| 3 | Paskong Pinoy and other studios/occasions | User demand and tested appetite for another festive backdrop | Licensed assets, accessible previews and all group sizes visually checked. |
| 4 | Alternative ratios, optional greeting text and PNG/print outputs | Evidence of export/print or sharing needs | Accurate output format, quality/file-size labels, repeat mobile download and prove acceptable memory/relay cost. |
| 5 | Camera-free local photo import with explicit sharing | Permission/camera barriers or demand for voluntary alternative | Local encode, input bounds, metadata cleanup and consent verification across devices and authorized recipients. |
| 6 | Larger groups or asynchronous participant-owned files | Sustained demand and support budget | Separate feasibility decision, scalability and threat model. Validate privacy, retention and account-free access before implementation. |

## Definition of done

A task is done when its checklist outcome is demonstrable through the normal entry point, the relevant functional requirements and evidence are linked, and failures have a defined safe state. A phase is done when its acceptance gate passes in the named environment. Record estimates, blockers, scope changes and support decisions as evidence accumulates.

- [ ] A host and approved guests on the published devices and networks can create and download an authentic group portrait for the stated capacity, with a clear path to retake, recover or close.
- [ ] The room, media and analytics boundaries match the blueprint. Photos stay in browser memory until users choose a download. Consent precedes sharing, membership and peer identity are verified, and teardown and provider limits are tested.
- [ ] Independent security review and appropriate privacy, asset and naming review findings are addressed. Release claims are based on the deployed configuration and observed behavior.
- [ ] CI and real-device tests, portrait and usability assessments, deployment smoke and rollback evidence are recorded. Launch has no open blockers; accepted limitations are documented.
- [ ] A named owner can pause new rooms, triage a relay or privacy incident, operate within an approved budget and maintain the system without charging users or requiring their accounts.

**First development session** · Follow the [one-day delivery plan](#one-day-delivery-plan). Carry verified prototype work into M0/M1, then review the M1 evidence before starting the multiplayer build.
