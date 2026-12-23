# OneFrame
## Product requirements, technical architecture & development roadmap

**Document version:** 1.0  
**Prepared:** December 23, 2026  
**Project owner:** Kent Bryan Colina  
**Status:** Planning / not yet implemented  
**Launch theme:** Christmas  
**Tagline:** Miles apart. Together in one frame.

> OneFrame is a free, account-free virtual photography studio that allows loved ones in different locations to create an authentic group portrait in one shared scene, without OneFrame storing their photographs.

---

## Table of contents

1. [Executive summary](#1-executive-summary)
2. [Product vision and principles](#2-product-vision-and-principles)
3. [Audience and product scope](#3-audience-and-product-scope)
4. [User experience and application pages](#4-user-experience-and-application-pages)
5. [Functional requirements](#5-functional-requirements)
6. [Privacy and security by design](#6-privacy-and-security-by-design)
7. [System architecture](#7-system-architecture)
8. [Technology stack](#8-technology-stack)
9. [Portrait engine specification](#9-portrait-engine-specification)
10. [Real-time room and capture protocol](#10-real-time-room-and-capture-protocol)
11. [Data model and anonymous analytics](#11-data-model-and-anonymous-analytics)
12. [Branding and UI design system](#12-branding-and-ui-design-system)
13. [Repository structure](#13-repository-structure)
14. [Implementation roadmap](#14-implementation-roadmap)
15. [Testing and release acceptance criteria](#15-testing-and-release-acceptance-criteria)
16. [Deployment, operations and cost](#16-deployment-operations-and-cost)
17. [Risks, trade-offs and open decisions](#17-risks-trade-offs-and-open-decisions)
18. [Immediate next steps](#18-immediate-next-steps)
19. [Technical references](#19-technical-references)

---

# 1. Executive summary

## 1.1 The problem

Families, friends and loved ones separated by distance often cannot create a shared photograph during Christmas or other meaningful occasions. Video-call screenshots and individual photo collages capture people, but do not create the feeling of being physically together.

## 1.2 The solution

OneFrame brings participants into a temporary, invitation-only virtual studio. Each person uses their own browser and camera, poses with the others, and captures a still photograph. The application removes each person's background on their own device, securely transfers the resulting transparent cutouts to the host's browser, and composes an authentic-looking portrait in a shared festive environment.

The resulting photograph can be downloaded to participants' own devices. OneFrame itself does not retain the photographs.

## 1.3 Key product decisions

| Decision | Direction |
| --- | --- |
| Product name | OneFrame |
| Platform | Mobile-first responsive website; desktop also supported |
| Core experience | Authentic virtual group portrait, not a collage or AI-generated replacement of people |
| Access | Free, no accounts, no login, no registration |
| Initial audience | Long-distance families, OFWs, friends, couples and peers |
| Launch theme | Christmas; extensible to other occasions |
| Initial room capacity | 2–6 participants, subject to performance testing |
| Photo processing | Browser-local person segmentation and composition |
| Photo transport | Encrypted WebRTC Data Channels between authorized browsers, using a TURN relay when required |
| Photo retention | No server-side storage, gallery, backup or database |
| Analytics | Aggregate visitor and product usage counts only |
| Initial export | 2400 × 1600 pixels where source quality permits; JPEG and optionally PNG |
| Primary success measure | Completed, successfully exported group portraits |
| Initial release | Working local portrait-engine proof of concept, followed by secure multiplayer MVP |

**Important:** These are proposed design decisions, not claims about an implemented or audited system. Infrastructure providers may process network metadata or transport encrypted traffic. Public-facing privacy claims must match the tested implementation.

# 2. Product vision and principles

## 2.1 Mission

Make life's meaningful moments accessible to people regardless of geographical distance, while respecting their privacy, autonomy and authentic appearance.

## 2.2 Product principles

1. **Privacy first.** No accounts, permanent user records, photo storage, ad tracking, facial recognition or unnecessary permissions.
2. **Free and inclusive.** No paywall for the basic experience; support common smartphones and computers.
3. **Authenticity over spectacle.** Preserve real faces, expressions, clothing and identities. Use deterministic image processing instead of generating artificial people.
4. **Effortless participation.** A guest should be able to open an invite, prepare their camera and join without learning unfamiliar software.
5. **Memories, not meetings.** Focus on the photograph rather than becoming a video conferencing platform.
6. **Premium but warm.** A calm, visually distinct identity, authentic imagery and carefully designed interactions.
7. **Transparent limitations.** Explain privacy, camera access, connection failures and participant-controlled downloads honestly.

## 2.3 Positioning

**OneFrame:** Different places. One precious moment.

Suggested homepage message: “Far apart, never far from home.” / “Create a Christmas portrait together, wherever life has taken you.”

Suggested privacy message (only after validation): “No account needed. Your portraits are processed on your devices and are not stored by OneFrame.”

# 3. Audience and product scope

## 3.1 Target users

| Segment | Primary need | Design implication |
| --- | --- | --- |
| OFW and long-distance families | Family photos despite separation | Low-bandwidth support, simple invites, mobile-first UI |
| Relatives and older family members | Easy participation | Large actions, understandable instructions, permission recovery |
| Friends and former classmates | Group memories across cities/countries | Quick room creation, shareable link |
| Long-distance couples | Shared keepsakes | Two-person layouts, retakes |
| Students and peers | Accessible group photographs | Free use without registration |

## 3.2 Scope priorities

### Proof of concept (P0: prove the photograph)

- Local camera capture and a local file-picker fallback for development/unsupported cameras.
- In-browser person segmentation.
- One festive studio backdrop.
- Composition of 2–3 cutouts from local test images.
- Positioning, scale, layer order and basic warmth/brightness adjustments.
- Export a composed photograph locally.

### Secure multiplayer MVP (P0: launch essentials)

- Temporary private rooms, unguessable invitation links and host approval.
- Camera preparation and readiness indicators.
- Shared studio selection and preview of explicitly shared cutouts.
- Synchronized group countdown and still-image capture.
- Encrypted transfer of approved cutouts to the host.
- Automatic initial placement and manual refinement.
- Final portrait distribution and local export for participants.
- Room expiration, cancellation, reconnection handling and cleanup.
- Privacy page, aggregate analytics, accessibility and mobile testing.

### Enhancements (P1: after secure MVP)

- Multiple seasonal studios, larger resolution and improved edge refinement.
- Better multi-row placement and exposure harmonization.
- Portrait aspect ratios and optional greeting text.
- Optional camera-free local photo selection, with explicit sharing.
- Additional occasions: birthdays, graduations, anniversaries, weddings and reunions.

### Out of scope for first release

- Accounts, profiles, public galleries, search, cloud photo storage and subscriptions.
- Continuous high-resolution video/audio calls, meeting recording and public rooms.
- Generative face editing, face replacement and identity recognition.
- Large groups beyond the tested capacity.
- A multi-day asynchronous room archive. A future asynchronous mode can use participant-owned local files without OneFrame storing images.

# 4. User experience and application pages

## 4.1 Primary journey

1. Host opens OneFrame and starts creating a portrait.
2. Host selects a Christmas studio and creates a private room.
3. OneFrame generates a temporary invitation link. Host shares it through their preferred messaging app.
4. Guests open the link and enter an optional display name. No sign-up is required.
5. Host approves each guest; pending guests cannot receive images or initiate capture.
6. Each participant deliberately enables their camera and previews themselves locally.
7. Participants follow framing/light guidance and mark themselves ready.
8. Host starts a short synchronized countdown; participants can cancel before committing.
9. Each device captures a local still, removes its background and displays the local preview. On explicit consent, the cutout is transferred securely to the host.
10. Host sees the shared composition and arranges the participants, applying subtle visual adjustments.
11. Host finalizes the portrait. Approved participants receive it over the encrypted channel and can download or retake it.
12. Room closes or expires; the application releases media tracks, object URLs and in-memory image buffers.

## 4.2 Page specification

| Route / view | Purpose | Main content and action |
| --- | --- | --- |
| `/` | Landing | Hero portrait, concise privacy promise, Create a room, Join a room, short how-it-works explanation |
| `/studios` | Studio selection | Studio previews, group size guidance, accessible selection, Continue |
| `/room` | Invitation lobby | Share/copy invite, pending approvals, participant list, ready state, room expiration |
| `/camera` | Camera preparation | Explicit camera activation, local preview, framing guide, device selection, ready button |
| `/capture` | Shared studio | Studio backdrop, approved previews, readiness, countdown, cancel or retake |
| `/edit` | Portrait editor | Composition canvas, select/click participants, position/scale/layer controls, undo and preview |
| `/result` | Final photograph | Full portrait, download, retake, close room |
| `/privacy` | Privacy transparency | Data handling, analytics, limitations, retention and contact information |

Room views require a temporary session, not an account. Avoid placing private room information or invite secrets in analytics-visible URLs. Navigation, reload and expired-link handling must be intentional; local session data cannot be assumed recoverable.

## 4.3 Experience requirements

- Minimum 44 px touch targets where practical; keyboard and screen reader support.
- No microphone request in the still-photo MVP.
- Countdown communicated visually and via accessible live status; optional sound can be added later with a mute control.
- No camera or photograph publication without a clear user action.
- Loading indicators for model download, segmentation, image transfer and export.
- Explain denied camera permissions, missing cameras, unsupported browsers and lost connectivity without blame.
- Host can remove a participant before sharing, cancel capture, retake or close the room.
- If an invite is expired, show a friendly explanation and ask the guest to request a fresh link.
- Participants should know that an approved peer may save or screenshot an image already shared with them.

# 5. Functional requirements

Requirements are identified so implementation tasks and tests can reference them.

| ID | Priority | Requirement / acceptance condition |
| --- | --- | --- |
| FR-01 | P0 | A visitor can create or join an invitation-only room without a login. |
| FR-02 | P0 | A guest remains pending until the host approves them; denied or removed guests cannot receive new photo data. |
| FR-03 | P0 | Host can select a studio and copy a temporary invitation; invite sharing does not require access to contacts. |
| FR-04 | P0 | Camera is requested only after an explicit action, and users can review local framing before sharing. |
| FR-05 | P0 | Person segmentation executes on the participant device; input camera frames never reach application photo-processing endpoints. |
| FR-06 | P0 | Authorized devices coordinate countdown/readiness and can handle a missed capture without exporting a misleading complete portrait. |
| FR-07 | P0 | Each participant can approve, retake or decline sharing a captured cutout. |
| FR-08 | P0 | Cutouts and final portraits are transferred through encrypted, authorized device channels, not stored on an application server. |
| FR-09 | P0 | Host can arrange 2–6 participants, adjust scale/layers, undo edits and preview the composition. |
| FR-10 | P0 | Participants can download the finalized image locally; the app offers a clear retake or close action. |
| FR-11 | P0 | Closing or expiring a room revokes access, terminates channels and releases app-held media resources. |
| FR-12 | P0 | Only aggregate product metrics are persisted; no individual participant history or photo-specific record is kept. |
| FR-13 | P0 | Reconnect handling supports temporary interruptions; an unrecoverable host/session loss displays a clear restart path. |
| FR-14 | P1 | Users choose multiple themes, aspect ratios and optional greeting text. |
| FR-15 | P1 | Users receive improved edge/lighting refinements and low-resource device fallbacks after testing. |

# 6. Privacy and security by design

## 6.1 Non-negotiable requirements

- No registration, authentication account, profiles, email addresses or passwords for end users. Anonymous, short-lived room authorization is still essential.
- No photo uploads to a OneFrame photo-processing API, object-storage bucket, database or server file system.
- No photo persistence in browser localStorage, sessionStorage, IndexedDB, service-worker caches or analytics reports. Downloads are deliberate user-controlled copies.
- Process raw photographs and person masks locally. Send only consented cutouts and final composites to approved devices.
- Self-host application scripts, model files, fonts and studio assets; pin and review dependencies.
- No third-party ad trackers, facial recognition, session replay, cloud AI inference or analytics scripts inside private room views.
- Use HTTPS/WSS, secure random invitation capabilities, short-lived credentials and verified room membership.
- Never log invite secrets, SDP/ICE payloads, raw images, cutout bytes, display names or personalized room analytics.
- The deployment and networking infrastructure must be reviewed for default HTTP/WebSocket logs, crash collection and retention settings. No absolute claim of zero infrastructure metadata.

## 6.2 Data lifecycle

| Data | Processing / location | Intended retention |
| --- | --- | --- |
| Camera stream | Participant browser | While user enables camera; stop when leaving/capture finishes as appropriate |
| Raw photograph and segmentation mask | Participant browser memory | Current capture/retake only |
| Transparent cutout | Relevant authorized browsers | Current portrait session only |
| Final composite | Host and approved guest browser memory | Until export, retake or room closure |
| User-downloaded file | Participant's own device | User controls retention; OneFrame cannot erase it |
| Display name and temporary peer ID | Limited room/session state | Until leave/expiry; no durable participant records |
| Room ID, access proofs and status | Temporary room coordination and browser memory | Proposed 30-minute idle expiry / 2-hour maximum, subject to testing |
| Network address / connection metadata | Internet and relay providers | Provider-dependent; minimize application logging and disclose relevant limits |
| Event type, date, aggregate count | Analytics database | Long-term aggregate statistics only |

Cleanup releases application references and browser resources on a best-effort basis. It does not guarantee forensic erasure from device memory, browser histories, downloaded files or any intended recipient's device.

## 6.3 Invitation and communication security

- Create random room identifiers and separate unguessable join and host capabilities using browser/server cryptographic randomness.
- Use a static room entry path and a URL fragment for invite material where practical; fragments are not included in the initial HTTP request. The client must still explicitly pass the necessary room routing/authorization material to the signaling service. Do not embed secrets in logs, query strings or analytics.
- Host capability must not be included in guest invitations.
- Authenticate room actions by role and connection membership; verify admission before delivering peer signaling.
- WebRTC data channels use DTLS encryption. In addition, authenticate the signaling-to-peer binding so a compromised or impersonated signaling endpoint cannot silently substitute a peer. Evaluate a reviewed protocol/library or vetted cryptographic signaling design; avoid inventing a bespoke encryption protocol. Do not market an audited E2EE guarantee before verification.
- Default to relay-only ICE (`iceTransportPolicy: "relay"`) to reduce direct IP exposure among participants; the relay provider still sees network metadata. Consider direct peer-to-peer mode only as an explicit, documented option later.
- Generate short-lived TURN credentials on the server only after authorization; do not expose a long-lived TURN secret.
- Rate-limit room creation, join attempts, signaling message volume, credential issuance and transfer size; restrict room capacity.
- Enforce allowlisted message types, per-message size limits and role-based checks.
- Use a strict Content Security Policy compatible with the self-hosted MediaPipe/WASM runtime; use restrictive referrer and Permissions-Policy headers. Test rather than assume compatibility.
- Add a privacy-aware dependency audit and security abuse testing before public release.

## 6.4 Consent and privacy messaging

Guests must actively consent to joining and sending selected portraits. Provide a preview and a chance to decline. For family photos involving children, present an appropriate parent/guardian participation and sharing reminder.

The downloadable portrait belongs to the recipients, but OneFrame cannot prevent screenshots, forwarding or copies after sharing. A removed participant cannot receive future content, but previously received content cannot reliably be revoked.

**Proposed user-facing wording:** “OneFrame processes photos on your devices, never saves them to a OneFrame photo database, and uses encrypted connections to share them with the people you approve. Network providers may relay encrypted traffic and process ordinary connection metadata. People you share with can save their own copies.”

Do not use absolute promises such as “completely anonymous,” “no data ever touches a server,” or “proof that all copies are deleted.” The security and privacy claims need verification and applicable privacy/legal review before launch.

# 7. System architecture

## 7.1 Architectural pattern

A local-first web application with a temporary control plane and a separate encrypted peer-image data plane. The host is the composition coordinator; the backend is never an image composition service.

```mermaid
flowchart TD
    A[Browser users] --> W[OneFrame static web app]
    W --> L[Camera and local segmentation]
    W --> S[Worker API and WSS signaling]
    S --> R[Temporary room coordinator]
    S --> T[Short-lived TURN credentials]
    S --> D[(Daily aggregate metric counts)]
    L --> P[Authorized encrypted WebRTC image channels]
    P --> H[Host browser portrait compositor]
    H --> F[Final portrait in browser memory]
    F --> P
    F --> X[User-controlled local download]
    P -. encrypted relay if needed .-> N[TURN relay]
```

## 7.2 Responsibilities

| Component | Responsibilities | Must not do |
| --- | --- | --- |
| Browser app | UI, preview, capture, processing, composition, download | Upload photographs to app backend or persist media |
| Media processing worker | Local segmentation, mask handling and image preparation | Contact a remote inference endpoint |
| Host coordinator | Initial placement, editing, preview and finalization | Save a permanent gallery |
| Cloudflare Worker API | Serve app assets, validate requests, route room connections, issue short-lived TURN credentials, increment metrics | Accept image upload endpoints or log private payloads |
| Durable Object per room | Membership, roles, approvals, ready state, countdown, signaling | Persist photo bytes |
| TURN relay | Relay encrypted network traffic | Act as application photo editor or store |
| D1 | Persist aggregate daily counters | Store room histories, photo metadata or user records |
| Public web analytics | Aggregate public landing traffic | Capture private room URLs or session data |

## 7.3 Topology and resilience

Use a host-centered star topology: each approved guest establishes an authenticated WebRTC data channel with the host. This avoids the full peer mesh for images and reduces connection count. The host sends a shared composition preview/result as needed. All browsers can render a common background using the same versioned static asset.

Room state is intentionally ephemeral. Keep only active metadata in memory; if a chosen Durable Object lifecycle strategy must persist minimal control-plane state for hibernation, disclose it, enforce expiry/deletion and keep it free of media and unnecessary personal details. Start with active-lifecycle state for the prototype; a process eviction may require room recreation.

A short interruption may allow reconnect if the host and room are still active. If the host leaves permanently, close the room in v1 rather than implementing implicit host migration. Explain that photos already downloaded remain with the users.

# 8. Technology stack

| Layer | Selected technology | Rationale |
| --- | --- | --- |
| UI | React | Component-based interactive studio |
| Language | TypeScript | Strongly typed room events and application state |
| Build | Vite | Lightweight client-side development and static deployment |
| Styling | Tailwind CSS | Consistent responsive design tokens |
| UI primitives | Radix UI | Accessible foundational interactions |
| Icons | Lucide React | Consistent lightweight vector icon set |
| Client state | Zustand | Local UI/session state without a persistence middleware |
| Routing | React Router | Page and studio flow navigation |
| Camera | `navigator.mediaDevices.getUserMedia()` | Browser camera API; requires secure context and user permission |
| Capture | Video frame → Canvas / Blob | Real still images at available source resolution |
| Segmentation | `@mediapipe/tasks-vision` (person / selfie model) | On-device image segmentation; self-host model and WASM resources |
| Background processing | Web Workers | Offload segmentation/preparation where browser support allows |
| Editor | `react-konva` / Konva + Canvas 2D | Drag, scale, select, layer and export image objects |
| Networking | Native WebRTC Data Channels | Encrypted cutout and final-image transfer |
| Coordination | WebSockets | Temporary room signaling and countdown control |
| API | Cloudflare Workers | Lightweight serverless endpoints |
| Per-room state | Cloudflare Durable Objects | Coordinate temporary WebSocket room connections |
| Relay | Cloudflare Realtime TURN | Connectivity on restrictive networks and relay-only privacy mode |
| Hosting | Cloudflare Workers Static Assets | Static SPA and API deployment |
| Public visitor analytics | Cloudflare Web Analytics | Public landing traffic, configured without private room pages |
| Product metrics | Cloudflare D1 | Aggregate daily usage count table |
| Tests | Vitest + Playwright | Unit, integration and browser smoke tests |
| Repository / CI | GitHub + GitHub Actions | Version control, automated checks |
| Deploy | Wrangler | Worker builds, bindings and secrets |

### Stack decisions and caveats

- **React + Vite over Next.js:** browser-interactive SPA; no initial SSR or user dashboards need a full-stack framework.
- **MediaPipe over cloud AI APIs:** local person segmentation instead of sending personal images to a third-party inference service. Model accuracy, mobile performance, WASM/worker compatibility and licensing must be validated.
- **Canvas / Konva over server composition:** keeps pixels on devices and supports editable layer placement.
- **Workers/Durable Objects over Express + persistent application server:** small coordination backend, one logical room actor and static hosting.
- **No Firebase/Supabase Auth or storage:** not needed. D1 holds only approved counters.
- **Native WebRTC vs conferencing SDK:** still-photo transfer is the primary need. A hosted/selective forwarding service may be reconsidered for future live video, after examining encryption, privacy and cost.
- Use supported stable package versions, pinned lockfiles and checked-in model hashes. Exact package versions are to be selected and tested when scaffolding; this document does not invent a lockfile.

# 9. Portrait engine specification

## 9.1 Goal

Create a believable group photograph instead of a tiled video-call screenshot. Keep people recognizable and unchanged while achieving a shared composition.

```mermaid
flowchart LR
  C[Local camera still] --> M[Person segmentation mask]
  M --> E[Edge refinement and cutout]
  E --> A[Explicit preview and consent]
  A --> N[Encrypted transfer]
  N --> P[Host auto placement]
  P --> V[Manual edits and tonal adjustments]
  V --> B[High resolution canvas export]
```

## 9.2 Processing pipeline

1. **Capture:** choose a front/user-facing camera by default on mobile, capture the actual available camera still via video frame/canvas rather than screen capture; ensure orientation is correct. Mirror only the preview where appropriate, not the output unless intentionally selected.
2. **Segmentation:** load the self-hosted MediaPipe person model and infer an alpha/person confidence mask from a still image. Use lower-resolution inference if required and map mask back to source resolution.
3. **Refinement:** soften and clean mask edges, crop transparent bounds, retain fine hair where possible, avoid obvious halos, and remove temporary buffers.
4. **Cutout creation:** encode a bounded, transparent image (PNG or tested WebP fallback). Preview locally and secure consent before sharing.
5. **Automatic placement:** choose a template based on group size; position cutout anchors and normalize subject scale from visible bounding geometry. Start with chest-up/waist-up framing to reduce body-proportion issues.
6. **Composition:** render static backdrop, individual people layers, subtle compatible contact/ambient shadows where visually appropriate, and optional foreground decorations.
7. **Harmonization:** adjust exposure, warmth, contrast and mild color temperature within reasonable boundaries. Never alter identity or invent missing faces/body parts.
8. **Editing:** allow host to drag, scale, reorder, reset, undo/redo and preview. Keep keyboard-accessible numerical/stepper alternatives to drag gestures.
9. **Export:** render at an intentional output resolution, default target 2400 × 1600; offer JPEG for a finished photo and optional PNG. Raster export locally; download through a Blob/object URL and revoke it afterward.

## 9.3 Studio asset specification

| Studio | Visual direction | Initial priority |
| --- | --- | --- |
| Home for Christmas | Cozy family living room, warm tree lights and fireplace | P0; first backdrop |
| Golden Christmas | Ivory/gold minimalist holiday studio | P1 |
| Winter Wonderland | Snowy pine trees and soft festive lights | P1 |
| Paskong Pinoy | Warm Filipino home with parol lanterns and holiday details | P1; culturally distinctive |

Each backdrop should be original, licensed for this purpose or generated with suitable commercial-use rights; avoid using unauthorized copyrighted assets or people as implied testimonials.

Template manifest example:

```ts
type StudioTemplate = {
  id: string;
  version: string;
  title: string;
  backdrop: string;
  foreground?: string;
  aspectRatio: "3:2" | "4:5";
  placementsByGroupSize: Record<number, Array<{
    x: number; y: number; scale: number; z: number;
  }>>;
  warmth: number;
};
```

Coordinates are normalized to the output canvas. Placement presets are heuristics requiring visual testing; allow host adjustment.

## 9.4 Performance and quality

- Use efficient local still processing, not continuous full-resolution video inference.
- Lazy-load segmentation when the camera/studio flow needs it; show progress when downloading assets.
- Cache only static app/model/studio resources, never photo data.
- Bound decoded image dimensions, file size and concurrent transfers to protect memory.
- Test hair, glasses, varied skin tones, headwear, different lighting and backgrounds.
- Offer useful recapture guidance when person detection or segmentation is poor.
- Test low-end phones; if workers/WASM features are unsupported, use a measured compatible fallback or explain limitations.
- Prefer stable successful 2–6 person portraits to impressive but unreliable full-body compositing.
- Do not upscale and claim camera-native detail. Export dimensions are not a guarantee of photographic resolution.

# 10. Real-time room and capture protocol

## 10.1 Proposed state machine

```mermaid
stateDiagram-v2
    [*] --> Lobby
    Lobby --> Preparing: Host admits guests
    Preparing --> Countdown: Required participants ready
    Countdown --> Preparing: Cancel or timeout
    Countdown --> Capturing: Agreed capture time
    Capturing --> Reviewing: Local cutouts transferred
    Capturing --> Preparing: Missing capture / retry
    Reviewing --> Composing: Host accepts
    Composing --> Finalized: Host confirms result
    Finalized --> Preparing: Retake
    Lobby --> Closed: Close or expire
    Preparing --> Closed: Close or expire
    Countdown --> Closed: Close or expire
    Capturing --> Closed: Close or expire
    Reviewing --> Closed: Close or expire
    Composing --> Closed: Close or expire
    Finalized --> Closed: Close or expire
    Closed --> [*]
```

## 10.2 Control-plane endpoints (proposed)

| Endpoint | Responsibility |
| --- | --- |
| `POST /api/rooms` | Create short-lived room, issue distinct host/join access capabilities |
| `GET /api/room-status` or authenticated WSS event | Check room availability without exposing private state |
| `GET /api/rooms/socket` (WSS upgrade) | Authorized room events and signaling |
| `POST /api/turn-credentials` | Issue short-lived TURN credentials to admitted peers |
| `POST /api/metrics` | Accept allowlisted aggregate event increments with validation |

Use a consistent request/response envelope, input limits, role checks and origin verification. For WebSocket authorization, select an appropriate browser-compatible approach (short-lived token or first-message authentication); avoid query-string secrets. Establish a deadline for unauthenticated connections.

There is intentionally no photo-upload endpoint or photo retrieval API.

## 10.3 Room events

| Event family | Example purpose |
| --- | --- |
| `join.request`, `join.approve`, `join.deny` | Pending guest and host-controlled admission |
| `member.ready`, `member.leave`, `member.remove` | Manage roster and participation |
| `studio.select` | Synchronize static studio template ID/version |
| `rtc.offer`, `rtc.answer`, `rtc.ice` | Authorized peer signaling; authenticate peer binding |
| `clock.ping`, `clock.pong` | Estimate clock offsets and round-trip delay |
| `capture.schedule`, `capture.cancel` | Start/cancel a future capture time |
| `capture.status` | Track readiness and transfer completion, not image contents |
| `portrait.finalize`, `room.close` | Complete portrait or terminate session |

Use TypeScript discriminated unions, runtime schema validation, room-state preconditions and unique transient event/capture IDs for idempotency. Only the host may approve, remove, schedule or finalize. Validate every received event server-side where applicable.

## 10.4 Countdown and reliability

- Estimate relative clock offsets and choose a capture deadline sufficiently in the future; test across high-latency links.
- Broadcast capture ID and target time, confirm receipt/readiness, and use local monotonic timer mapping.
- Capture locally when the timer completes. A suspended browser tab, network delay or device slowdown may miss the intended moment.
- On missing participant, failed segmentation or transfer error, allow retry/retake; do not silently present an incomplete photo as complete.
- Capture alignment should be suitable for posed stills; never claim frame-perfect global sync.

## 10.5 Image-transfer design

- Use validated, authorized WebRTC Data Channels for photo bytes, with signaling server kept out of the photo-payload path.
- Chunk large binary blobs to respect channel message-size limits; apply `bufferedAmount` backpressure and bounded concurrency.
- Transfer metadata includes ephemeral capture ID, type, encoding, dimensions, expected byte size and integrity digest. Validate values and decoded images before display.
- Use per-transfer acknowledgements, timeouts and cancellation; reject unsupported or overly large content.
- Keep cutouts in memory. Send the final composite to each approved guest for saving.
- Avoid embedding EXIF/location metadata in exports; Canvas-based generation should produce newly encoded output, verify this in tests.
- On host loss, close the session; any locally saved portrait remains available on its owner's device.

# 11. Data model and anonymous analytics

## 11.1 Measurement philosophy

Measure adoption and success, not individuals. Cloudflare Web Analytics is proposed for public traffic; confirm its configuration does not send private paths, invite material or identifiers. For product events, use a first-party endpoint and store only day/event/counter aggregates.

## 11.2 Metrics

| Metric | Definition |
| --- | --- |
| Website visits | Public-site visit estimate; not an exact lifetime count of humans |
| Rooms created | Successful room creation operations |
| Participants joined | Approved joins; repeat joins may affect counts |
| Capture attempts | Accepted capture schedules |
| Successful compositions | Finalized composites |
| Portrait export actions | User-triggered export/download attempts; browser reports cannot prove the file was ultimately saved |
| Group size | Sum of group sizes at finalization and count of finalized groups for average |
| Categorized errors | Allowlisted coarse errors such as capture_failure, network_failure, segmentation_failure |

Do not persist raw events, participant names, room IDs, screenshots, device identifiers, precise location or user-level histories. Operational anti-abuse counters, if needed, should be short-lived, separate and disclosed. Avoid passing identifying error messages to analytics.

## 11.3 Initial D1 schema

```sql
CREATE TABLE daily_metrics (
    date TEXT NOT NULL,
    event_type TEXT NOT NULL,
    count INTEGER NOT NULL DEFAULT 0 CHECK (count >= 0),
    PRIMARY KEY (date, event_type)
);
```

Example atomic increment using bound parameters and a server-generated UTC date:

```sql
INSERT INTO daily_metrics (date, event_type, count)
VALUES (?, ?, ?)
ON CONFLICT (date, event_type)
DO UPDATE SET count = count + excluded.count;
```

Allowlist event types and tightly validate increments. Room creation and approvals can be counted server-side; export and segmentation events are best-effort client reports. Deduplicate within an active ephemeral session where practical and apply abuse controls without durable per-user identifiers. The metrics are not fraud-proof or suitable for individual attribution.

## 11.4 Admin reporting

An internal, access-controlled admin view (never an end-user sign-in requirement) can show:

- Daily/weekly public visits and rooms created.
- Approved participant joins.
- Capture and successful composition counts.
- Export action count; separate from successful compositions.
- Completed rooms / created rooms proxy (report definition and time-window limitations).
- Average finalized group size.
- Coarse failure categories and approximate networking costs.

No public personal data dashboard, individual activity timeline or customer photo gallery. Use actual measured figures; do not publish illustrative metrics as real usage. An exact unique-person count conflicts with avoiding persistent user identification.

# 12. Branding and UI design system

## 12.1 Brand identity

**Name:** OneFrame (domain and trademark availability not yet verified)  
**Primary tagline:** Miles apart. Together in one frame.  
**Supporting message:** Far apart, never far from home.  
**Personality:** Warm, considerate, trustworthy, modern, emotionally meaningful.

Think premium editorial photography, simple layouts and restrained holiday accents rather than a generic template or an imitation of proprietary software.

## 12.2 Color palette

| Token | Hex | Use |
| --- | --- | --- |
| Evergreen | `#234638` | Primary action and brand |
| Ivory | `#F4F1EA` | Warm main surface |
| Gold | `#D4B78E` | Subtle festive accent |
| Cranberry | `#8F343B` | Seasonal accents / sparing emphasis |
| Charcoal | `#222722` | Main text |

Add accessible neutral, error, warning, focus and disabled tokens; validate contrast instead of assuming all colors can be paired.

## 12.3 Typography and interaction

- Self-host Geist or Inter with an appropriately licensed editorial serif for select headlines.
- Use consistent spacing, restrained iconography, clear typography and plenty of whitespace.
- Prefer real or properly licensed/generated photography and original brand assets.
- Use one primary CTA per screen; no fake trust badges or decorative technical claims.
- Studio/editor UI should prioritize the photograph and provide easy-to-discover tools.
- Design mobile breakpoints first with a simple, step-by-step progress flow; desktop can provide an expanded preview/editor.
- Respect reduced motion preferences and avoid excessive festive animations.

## 12.4 UI deliverables

Before implementation, design low-fidelity mobile and desktop flows for landing, lobby, camera, studio, editor, result and privacy. Validate with at least a few representative users (including less technical family members); iteratively refine the layouts rather than building every possible visual detail first.

# 13. Repository structure

Use a single TypeScript repository and split concerns by feature.

```text
oneframe/
├── src/
│   ├── components/
│   │   └── ui/
│   ├── pages/
│   │   ├── Landing.tsx
│   │   ├── StudioSelection.tsx
│   │   ├── Lobby.tsx
│   │   ├── CameraSetup.tsx
│   │   ├── Studio.tsx
│   │   ├── PortraitEditor.tsx
│   │   ├── Result.tsx
│   │   └── Privacy.tsx
│   ├── features/
│   │   ├── camera/
│   │   ├── segmentation/
│   │   ├── composition/
│   │   ├── rooms/
│   │   ├── webrtc/
│   │   └── analytics/
│   ├── workers/
│   ├── hooks/
│   ├── stores/
│   └── types/
├── shared/
│   ├── protocol.ts
│   └── validation.ts
├── server/
│   ├── index.ts
│   ├── room.ts
│   ├── turn.ts
│   └── analytics.ts
├── migrations/
│   └── 0001_daily_metrics.sql
├── public/
│   ├── models/
│   ├── studios/
│   └── fonts/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── docs/
│   └── OneFrame_Project_Blueprint.md
├── .github/workflows/
├── .env.example
├── .gitignore
├── wrangler.jsonc
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

Keep credentials out of Git and client bundles. Store only public assets in `public/`; private test portraits should be consented or synthetic and handled locally, not checked into the project or copied into logs.

# 14. Implementation roadmap

**Planning assumption:** One developer, staged delivery, estimates in focused development effort rather than guaranteed calendar dates. With Christmas two days away, December 25 is a prototype milestone; a secure public multiplayer release must meet all release gates.

## Milestone 0 — Foundation and technical spikes

**Estimated:** 0.5–1 day

- [ ] M0.1 Confirm product scope, brand direction and initial studio.
- [ ] M0.2 Create a Git repository, scaffold React/TypeScript/Vite, linting, formatting, tests and CI.
- [ ] M0.3 Define design tokens, responsive shell, route skeleton and reusable accessible UI components.
- [ ] M0.4 Select and document licensed studio assets and MediaPipe model/version.
- [ ] M0.5 Verify model loading, camera permissions, HTTPS and mobile browser constraints.
- [ ] M0.6 Establish privacy threat model and explicit source/data paths.

**Exit gate:** Application builds, tests run, one static studio loads, camera/model feasibility has been demonstrated locally.

## Milestone 1 — Portrait-engine proof of concept

**Estimated:** 1–2 focused days  
**Dependencies:** M0

- [ ] M1.1 Implement camera permission, preview, orientation and still capture.
- [ ] M1.2 Integrate local segmentation and visible loading/error states.
- [ ] M1.3 Create transparent cutout and local retake preview.
- [ ] M1.4 Compose 2–3 local test cutouts into one Christmas background.
- [ ] M1.5 Implement auto-placement and manual drag/scale/layer controls.
- [ ] M1.6 Export image locally and verify no media network requests or photo persistence.
- [ ] M1.7 Test multiple lighting conditions and mobile devices.

**Exit gate:** Produce a convincing, downloadable group portrait from people captured separately, entirely within the browser. Demonstrate with consented or synthetic test photos. If quality is poor, improve composition before networking.

## Milestone 2 — Private room control plane

**Estimated:** 1–2 focused days  
**Dependencies:** M0; can be designed independently, but integrate after M1

- [ ] M2.1 Configure Worker static assets, development environment and staging deployment.
- [ ] M2.2 Implement room creation, temporary capabilities, expiration and host/guest roles.
- [ ] M2.3 Implement join lobby, pending approval, removal and invite copy/share.
- [ ] M2.4 Add typed WebSocket messages, validation, state transitions and rate limits.
- [ ] M2.5 Test expired links, unauthorized actions, room limits and room teardown.

**Exit gate:** Two browsers can create/join a private room, receive correct membership state and leave safely; pending or unauthorized guests cannot access peer signaling.

## Milestone 3 — Encrypted photo exchange and coordinated capture

**Estimated:** 2–4 focused days, with security protocol work potentially requiring longer  
**Dependencies:** M1, M2

- [ ] M3.1 Implement authorized peer connection negotiation and evaluate vetted peer-authentication design.
- [ ] M3.2 Configure relay-only TURN and short-lived server-issued credentials.
- [ ] M3.3 Implement binary chunking, backpressure, acknowledgements, transfer size checks and cancellation.
- [ ] M3.4 Implement readiness, clock estimates, scheduled countdown and retake flow.
- [ ] M3.5 Present local cutout review/consent before transfer.
- [ ] M3.6 Compose received images on host, share final result with admitted guests.
- [ ] M3.7 Test real connections across home Wi-Fi, mobile data and restrictive networks; test reconnect and host disconnect.

**Exit gate:** Two geographically separated approved participants can capture, transfer, compose and download a portrait without plaintext image payloads reaching the backend. Verify signaling authentication and participant consent before expansion to six users.

## Milestone 4 — Integrated MVP experience

**Estimated:** 1–3 focused days  
**Dependencies:** M1–M3

- [ ] M4.1 Implement final landing, studio, lobby, camera, studio editor, result and privacy pages.
- [ ] M4.2 Support 2–6 participants and composition presets.
- [ ] M4.3 Add useful error messages, progress indicators, accessibility and mobile layouts.
- [ ] M4.4 Add valid aggregate metric increments and public landing analytics only.
- [ ] M4.5 Add cleanup on close/expiry/navigation and intentional export behavior.
- [ ] M4.6 Validate the complete user journey with pilot families/friends.

**Exit gate:** Representative users can navigate the full flow without developer intervention, subject to measured network/browser limitations.

## Milestone 5 — Production readiness and launch

**Estimated:** 1–2 additional weeks; security/quality findings may extend this  
**Dependencies:** M4

- [ ] M5.1 Complete security threat-model review, dependency audit, header configuration and abuse tests.
- [ ] M5.2 Audit logs/network requests/caches/storage for privacy violations.
- [ ] M5.3 Test device/browser matrix, high latency, disconnections and capacity limits.
- [ ] M5.4 Review studio asset/model licenses, brand/name availability, privacy wording and applicable obligations.
- [ ] M5.5 Test rate limits, relay budget, observability, service degradation and rollback.
- [ ] M5.6 Conduct small private beta; triage critical defects.
- [ ] M5.7 Launch only after all release gates are met.

**Exit gate:** No unresolved critical security/privacy defects; accepted portrait quality, verified supported device behavior, cost controls and accurate public disclosures.

## Milestone 6 — Expansion

After stabilization, prioritize measurable user needs: more studios, Paskong Pinoy, higher-quality segmentation, print/export formats, larger groups, and additional occasions. Evaluate optional asynchronous local-file participation without introducing permanent image storage.

## Dependency summary

```mermaid
flowchart LR
  M0[Foundation] --> M1[Portrait engine]
  M0 --> M2[Private room]
  M1 --> M3[Secure transfer and capture]
  M2 --> M3
  M3 --> M4[Integrated MVP]
  M4 --> M5[Production gates]
  M5 --> M6[Expansion]
```

# 15. Testing and release acceptance criteria

## 15.1 Testing strategy

| Area | Test approach | Expected outcome |
| --- | --- | --- |
| Segmentation | Consented/synthetic portraits with varied backgrounds, hair, accessories, lighting and skin tones | No major subject loss or unnatural identity changes; useful recapture guidance |
| Composition | 2–6 people, portrait aspect ratios and output exports | Predictable placement, editable layers, correct visual order and image size |
| Camera | Real devices and mocked streams in automation | Explicit permission, correct orientation, no unintended microphone access |
| Networking | Two or more physical devices on different networks; latency and disconnect simulations | Authorized transfer, bounded retries and understandable errors |
| Authorization | Attempt pending, removed, expired, non-host and unauthorized actions | Reject before sharing or modifying room state |
| Privacy | Inspect request payloads, browser storage, logs, caches, crash reports and metrics | No photo persistence, no plaintext photo backend processing, no private data analytics |
| Accessibility | Keyboard navigation, screen reader checks, contrast and touch target checks | Major flows usable without dragging or relying solely on color |
| Device support | Mobile Safari, Android Chrome, desktop Chrome/Edge, Firefox; other browsers as tested | Publish actual support limits and fallback guidance |
| Analytics | Synthetic and real event flow, duplicate/invalid inputs | Aggregate-only rows and predictable metric definitions |
| Performance | Low-end device tests, six-user room tests, bandwidth/cost simulation | Measured acceptable latency, memory stability and operating limits |

Vitest covers pure composition layout math, message validation, state transitions, expiration and metric behavior. Playwright covers overall navigation, permissions with browser mocks, editor actions, and multi-browser workflows; real devices remain mandatory for WebRTC/camera validation.

## 15.2 Launch checklist

- [ ] A new user can create and join a room without account or registration.
- [ ] Camera only activates after permission and deliberate action.
- [ ] Photos and masks are processed on-device; no photo endpoint or cloud photo storage exists.
- [ ] Authorized peer connection and invite security are independently reviewed; no known critical bypasses.
- [ ] Pending, removed and expired users cannot receive new content.
- [ ] 2–6-person capture and export succeeds on the published supported browsers.
- [ ] User can decline to share, retake, download and close the room.
- [ ] Room timeout and cleanup are tested, including disconnect behavior.
- [ ] No personal/private data or photo content appears in analytics or application logs.
- [ ] Privacy messaging reflects actual infrastructure behavior and residual risks.
- [ ] Abuse limits, capacity caps, budget alerts and operational controls are enabled.
- [ ] Accessibility smoke tests pass and actual unsupported-browser behavior is visible.
- [ ] Asset/model licensing and OneFrame naming questions have been reviewed.
- [ ] Security, mobile usability and visual quality defects blocking launch are resolved.

Do not remove or bypass privacy gates to meet a holiday deadline. If a gate fails, keep the release as a limited prototype or private beta rather than making misleading production claims.

# 16. Deployment, operations and cost

## 16.1 Deployment plan

- Local development: Vite, Wrangler development/staging environment and non-production bindings.
- Staging: HTTPS host, temporary room instances, isolated metrics database, separate TURN credentials and synthetic/consented pilot data.
- Production: reviewed Worker deployment, D1 migrations, approved assets, secrets configured through Wrangler/provider secret handling, privacy-safe analytics and cost controls.
- GitHub Actions: typecheck, lint, tests and build on pull requests; deploy reviewed versions and retain a rollback procedure.
- Never put TURN administrative keys, production credentials, private image bytes or invite secrets in repository files, client bundles or CI logs.

## 16.2 Free access vs infrastructure cost

The product can remain free for end users. Running it has potential infrastructure costs.

| Category | Approach |
| --- | --- |
| Static hosting/API | Cloudflare free or paid usage-based plan, subject to current limits |
| Image processing | Local browsers; no per-image cloud inference bill |
| Photo storage | None |
| Analytics | Public web analytics + small D1 aggregate counters |
| Room coordination | Durable Objects/WebSockets usage depends on active sessions |
| Relay traffic | TURN bandwidth; relay-only approach favors participant IP privacy but may increase cost |
| Domain | Optional custom domain registration/renewal |

Cloudflare's referenced documentation currently described $0.05/GB TURN outbound relay pricing and a 1,000 GB free allowance before charges in its applicable offering. Treat this as a planning reference, not a guaranteed future price or account entitlement; verify the current terms, billing units, free-tier eligibility and plan limits before deploying.

## 16.3 Cost controls and operations

- Estimate relay consumption from cutout transfers, exports and any shared preview traffic; use coarse usage measurements instead of collecting photo details.
- Prefer still image capture to continuous media streaming in v1.
- Bound participant count, room duration, transfer sizes and credential lifetime.
- Rate-limit room creation and TURN credential issuance.
- Configure budget alerts and a graceful room creation limit or service pause if necessary; disclose temporary availability issues.
- Track aggregate successful portraits and infrastructure expenditure per completed portrait.

# 17. Risks, trade-offs and open decisions

| Risk / decision | Impact | Mitigation or validation |
| --- | --- | --- |
| Segmentation quality | Cutouts may look unnatural, especially hair and occlusions | Early quality spike, simple waist-up guidance, manual edits |
| Mobile performance | WASM/model memory and browser suspension | Test lower-resource devices, worker/fallback approach, still photos |
| WebRTC connectivity | NAT, firewalls and mobile networks can prevent direct connection | Verified TURN relay, clear retries, real network tests |
| Signaling integrity | Standard media transport encryption alone does not authenticate intended peers against malicious signaling | Evaluate vetted peer authentication; security review before claims |
| Relay-only cost | More bandwidth billed through relay | Short-lived rooms, bounded transfers, budget controls |
| Ephemeral state loss | Browser reload/host exit/server eviction may lose portraits in progress | Clear warning, downloadable result, explicit restart behavior |
| Participant misuse | Invited recipients can save and redistribute photos | Host approval, consent messaging and transparent limits |
| Analytics fidelity | No exact lifetime unique users or attribution without identifying data | Explicit aggregate metrics, report approximation and counting semantics |
| Holiday deadline | Secure multi-device experience may not be ready by Christmas | Deliver local portrait-engine prototype first; pilot before public launch |
| Branding | OneFrame name/domain might already be used in a conflicting way | Verify availability and relevant rights before public branding |
| Asset licensing | Models, fonts or imagery may carry obligations | Keep a license inventory and review before distribution |
| Legal/privacy obligations | Applicability varies by audience, providers and processing | Obtain appropriate policy review; this blueprint is not a legal determination |

### Proposed defaults requiring validation

- Maximum group size: six people.
- Room lifetime: 30 minutes idle, two hours hard expiry.
- Capture countdown: short, configurable; determine latency-safe defaults in networking tests.
- Export target: 2400 × 1600, JPEG, optional PNG.
- Initial studio: Home for Christmas; others follow after successful MVP.
- Relay-only connectivity by default.
- Host-centered topology and no host migration in v1.
- Product analytics stored as daily counters, public analytics only on public landing page.

Maintain these as explicit engineering defaults rather than silently changing the privacy promise or scope.

# 18. Immediate next steps

## First development session

1. Create the repository and place this blueprint in `docs/` as the project source of truth.
2. Set up React + TypeScript + Vite, TypeScript checks, Vitest, Playwright and basic CI.
3. Implement the brand tokens and minimal two-screen prototype: camera setup and portrait editor.
4. Select one licensed festive background and self-host one tested person-segmentation model.
5. Capture a local still and generate a transparent cutout without any image-upload request.
6. Import two consented/synthetic local cutouts and compose a photograph on the browser canvas.
7. Export the portrait, inspect quality, inspect network/storage behavior and record findings.
8. Evaluate the proof against Milestone 1 exit criteria before starting multiplayer infrastructure.

## Decision rule

If the local portrait does not look natural, improve capture guidance, segmentation and composition. If it does, proceed to private rooms and authenticated encrypted transfer. Do not build unnecessary login systems, galleries or cloud photo APIs as shortcuts.

## Overall definition of success

OneFrame is ready for its intended public audience when a small group of people in different places can easily create and download an authentic shared photograph, the privacy promises are verified by tests and a security review, and the operating costs remain sustainable without charging users.

**The photograph is the product. Privacy is part of the product. Everything else serves those two commitments.**

# 19. Technical references

These official documentation sources informed the previously discussed architecture. Product behavior, browser support and prices must be checked again when implementation begins.

- [MDN — MediaDevices.getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia): camera permissions and secure contexts.
- [Google AI Edge — MediaPipe Image Segmenter](https://developers.google.com/edge/mediapipe/solutions/vision/image_segmenter): person segmentation for images and video.
- [MDN — WebRTC Data Channels](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Using_data_channels): arbitrary encrypted peer data and buffering.
- [MDN — WebRTC ICE connectivity](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API/Connectivity): network candidate negotiation.
- [MDN — RTCIceCandidate address security](https://developer.mozilla.org/en-US/docs/Web/API/RTCIceCandidate/address): relay-only policy and peer IP exposure.
- [MDN — URI fragment](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Fragment): fragment handling and initial HTTP requests.
- [Cloudflare Workers — Best practices](https://developers.cloudflare.com/workers/best-practices/): application deployment and serverless coordination.
- [Cloudflare Durable Objects — WebSockets](https://developers.cloudflare.com/durable-objects/best-practices/websockets/): room signaling.
- [Cloudflare Realtime — TURN service](https://developers.cloudflare.com/realtime/turn/): relay infrastructure.
- [Cloudflare Realtime — TURN credentials](https://developers.cloudflare.com/realtime/turn/generate-credentials/): short-lived access.
- [Cloudflare Realtime — TURN FAQ](https://developers.cloudflare.com/realtime/turn/faq/): cost and free-tier reference.
- [Cloudflare Web Analytics — Overview](https://developers.cloudflare.com/web-analytics/about/): privacy-focused public website analytics.
- [Cloudflare D1 — Pricing](https://developers.cloudflare.com/d1/platform/pricing/): aggregate metrics database costs.

---

**End of project blueprint — v1.0**

Update this document as technical spikes produce evidence. Planned features, estimates, defaults and privacy assurances must not be mistaken for completed implementation or a security certification.
