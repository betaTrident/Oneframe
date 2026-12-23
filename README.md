# OneFrame

OneFrame is a free, account-free portrait studio for people in different places. The M0 foundation includes eight responsive route previews and a local camera and person-mask feasibility probe. A local portrait editor is the next milestone. The private beta and public MVP add reviewed, invitation-only photo sharing.

## Run locally

Use Node 24.14.1 with npm 11.11.0 from the pinned toolchain, then run:

```sh
npm ci
npm run dev
```

Open the address printed by Vite. The camera probe is at `/camera`. On desktop, loopback can use the browser’s camera secure-context exception. Open `/camera?mediaSynthetic=1` to run the model with a generated input and skip camera access.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Use the production preview to verify real static assets and response headers:

```sh
npm run build
npm run preview
```

For a physical phone on the same network, provision a certificate trusted on the phone for the computer’s LAN hostname or IP. Keep the certificate and its private key in the ignored `.local/` directory. With PowerShell:

```powershell
$env:ONEFRAME_TLS_CERT = (Resolve-Path .local/oneframe-cert.pem).Path
$env:ONEFRAME_TLS_KEY = (Resolve-Path .local/oneframe-key.pem).Path
npm run build
node node_modules/vite/bin/vite.js preview --host 0.0.0.0
```

Open the HTTPS LAN address and port shown by Vite, then use the checklist in the [M0 evidence](docs/m0-evidence.md). An isolated HTTPS staging origin can also be used. Use consented test subjects or synthetic inputs.

## Project references

- Product requirements and privacy commitments are in the [blueprint](OneFrame_Project_Blueprint.md).
- The [roadmap](OneFrame_Development_Roadmap.md) tracks development phases and acceptance criteria.
- The [M0 evidence](docs/m0-evidence.md), [design walkthrough](docs/m0-design.md), [media provenance](docs/media-assets.md), and [privacy boundaries](docs/m0-privacy.md) support the current implementation.

**Decision owner** · Kent Bryan Colina
