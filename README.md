# Loan Application — Multi-step Fintech Demo

This repository contains a production-grade multi-step loan application built with:

- React 18 + TypeScript
- Vite
- React Hook Form + Zod
- Zustand for orchestration
- Tailwind CSS
- React Dropzone + image compression utilities
- React Signature Canvas for e-sign
- Cypress for E2E testing

Quick start

1. Install dependencies

```bash
npm install
```

2. Start the dev server

```bash
npm run dev
# opens at http://localhost:5174/
```

3. Run Cypress UI

```bash
npm run e2e
```

4. Run Cypress headless

```bash
npm run test:e2e
```

Notes

- Auto-save persists AES-GCM encrypted state to `localStorage` for 72 hours.
- PAN/Aadhaar/GST validation utilities live in `src/validation`.
- Sensitive data is masked in the UI and not logged to console.
- Cypress specs are under `cypress/e2e` and include a basic happy path and resume test.

Project structure highlights

- Entry: `src/main.tsx`
- Wizard core: `src/components/Wizard.tsx`
- Steps: `src/steps/*` (lazy-loaded)
- Validation schemas: `src/validation/schemas.ts`
- Shared components: `src/components/form/*`
- Store: `src/stores/useLoanFormStore.ts`
- Persistence utilities: `src/utils/persistence.ts`, `src/utils/crypto.ts`

Want more???

I can expand test coverage (accessibility, keyboard navigation, network failure and stress tests), add CI config, or prepare a production build pipeline. Tell me which you'd like next.
