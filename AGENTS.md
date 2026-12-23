# OneFrame repository guidance

OneFrame is a free, account-free portrait studio. The [blueprint](OneFrame_Project_Blueprint.md) defines product and privacy requirements. The [roadmap](OneFrame_Development_Roadmap.md) defines milestone scope and release gates.

## Workspace and commands

- Use React, Vite, TypeScript strict mode and the npm lockfile. Use the Node version in the repository.
- Run `npm ci`, `npm run dev`, `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and `npm run test:e2e` as relevant.
- Keep route composition under `src/`, browser media features under `src/features/media/`, self-hosted static assets under `public/`, true browser journeys under `e2e/`, and milestone evidence under `docs/`.
- Start and verify the application locally when a task needs runtime evidence. Distinguish emulation from physical-device checks.

## Media, assets and release scope

- Ask for camera access only after a deliberate action. Request video only, stop tracks on exit, and keep photos and masks in memory.
- Keep runtime assets same-origin and record versions, sources, licenses and hashes. Use synthetic fixtures for CI and explicit consent for physical-device checks.
- Keep credentials, certificates, private notes, participant images and room secrets outside Git.
- M0 covers the static experience and the device-local feasibility probe. Follow the roadmap gates before enabling secure rooms, real photo exchange or production deployment.
