# Project memory

## Product intent & audience

- Web project built with Vite + React (originated from a Lovable-style setup), deployed via an automated pipeline; user relies on deployment logs to diagnose failures.

## Brand personality & voice

- Not yet inferred.

## Visual design & UX direction

- Not yet inferred.

## Decisions, constraints & rationale

- Stack: vite-react; uses TanStack-oriented Vite config (`@lovable.dev/vite-tanstack-config` in `vite.config.ts`).
- Environment constraint: `node_modules` is not persisted between sessions and bun/npm availability is limited in this WebContainer; installing with bun worked when npm failed on peer-set resolution.
- Resolved issue: build failure was caused by uninstalled dependencies (missing config package), not app code; no source changes required.
- Verification habit: run production build and test suite (5 tests) before declaring fixes.

## Open questions & assumptions

- Assumption: `@lovable.dev/vite-tanstack-config` resolves from the registry on deploy; if deployments still fail, environment-level dependency installation may be the cause.
- A runtime version bump notice (`@rolldown/binding-wasm32-wasi` 1.4.0 available) was ignored — may matter later if the bundler misbehaves.