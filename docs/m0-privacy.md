# M0 privacy and threat model

## Data flow

| Data | Current destination | Lifetime and exposure control |
| --- | --- | --- |
| Camera tracks | The current browser’s video element | Camera starts after a deliberate action. Audio is disabled. Stop releases the acquired tracks. |
| Still frame and mask | Browser memory during local inference and the current mask preview | Bound the frame size and keep the working bitmap or canvas local. Discard obsolete frames and clear previews on stop or exit. |
| Code, fonts, studio, WASM and model | Same-origin static GET responses | Pin dependencies and publish model provenance. Treat the asset server as trusted application infrastructure. |
| Claims and verification | Local browser network, storage and browser test evidence | Exercise the full probe with synthetic input and inspect host/origin, request methods, CSP and observed media behavior. Commit no real test photos. |

## Threats and controls

| Threat | M0 control or release gate |
| --- | --- |
| Camera activates before consent or remains live | Intentional start, video-only constraints, visible controls and resource cleanup; verify activation and stop in the browser. |
| Personal photo leaves the device or persists | Local inference, same-origin static dependencies and an in-memory preview. Check the browser’s request and storage activity. |
| Tampered dependency or model | Versioned npm lock, immutable model URL and hash, same-origin assets, and restrictive preview headers. |
| Large input or unsupported camera/device | Bounded still size, explicit failure message and retry or stop. Record real-phone limitations in the M0 evidence. |
| Room impersonation, stale permission or unauthorized photo delivery | The future room phase owns membership, expiry and consent enforcement. Evaluate reviewed intended-peer verification or an established authenticated channel library before remote photo sharing. Evidence must cover correct peer confirmation, rejection after invalid or stale membership, logout/expiry cleanup and clear guest consent. Keep new protocol design outside this milestone. |

**Review scheduling** · The independent reviewer and pilot participants remain to be arranged by the project owner. Record scope, acceptance evidence and fixture consent before the pilot. The initial public GitHub push publishes source code and documentation.
